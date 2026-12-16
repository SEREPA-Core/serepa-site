<!--
  Project: SEREPA
  File: architecture/memory-and-metadata.md
  Component / Stage: Documentation
  Description: Documents memory map, metadata addressing, and dual-FSM ASCON-128a architecture.
  Author: Mohammad Ismael
-->

# Memory Map & ASCON Metadata Lifecycle

## Linker Memory Map (`config/gen_from_riscv_config/linker/serepa.ld`)

Every 64-byte encrypted cache line in `.ciphertext_space` maps 2:1 to a **32-byte metadata entry** in `.metadata_space` (128-bit Nonce + 128-bit ASCON-128a Authentication Tag):

| Region | Address Range | Size | Alignment | Contents |
| :--- | :--- | :---: | :---: | :--- |
| **Code & RO** | `0x8000_0000` – `0x8007_FFFF` | 512 KB | 4 KB | `.text.init`, `.tohost`, `.text`, `.rodata`, page tables, stacks |
| **`.ciphertext_space`** | `0x8008_0000` – `0x800F_FFFF` | 512 KB | 64 B | Encrypted 64-byte cache lines (`CRYPTO_CT_BASE`..`CRYPTO_CT_END`) |
| **`.metadata_space`** | `0x8010_0000` – `0x8013_FFFF` | 256 KB | 32 B | `{128-bit Nonce, 128-bit Tag}` per 64B line (`CRYPTO_META_BASE`) |
| **Standard Data** | `0x8014_0000`+ | — | — | `.data`, `.sdata`, `.bss`, heap |

## Hardware Bounds-Checked Addressing

In `core/cache_subsystem/serepa_d_security_controller.sv`:

```systemverilog
in_ct_window = (line_paddr >= CRYPTO_CT_BASE) && (line_paddr < CRYPTO_CT_END);
meta_addr    = CRYPTO_META_BASE + ((line_paddr - CRYPTO_CT_BASE) >> 1);
```

- Any cold `LENC*` or `SENC*` miss outside `[CRYPTO_CT_BASE, CRYPTO_CT_END)` suppresses off-chip metadata reads, discards the fill (`HPDCACHE_MEM_RESP_NOK`), and immediately raises `mcause = 26` (`SEREPA_SEC_AUTH_FAILURE`).

## Cryptographic FSM Flows

- **Sensitive Miss (`DEC_*` FSM):** `DEC_IDLE` → `DEC_GATHER_META` (4 beats = 32 B; starts ASCON `dec_nonce_rdy` as soon as the 128-bit nonce arrives) → `DEC_REQ_DATA` → `DEC_GATHER` (8 beats = 64 B) → `DEC_PROCESS` → `DEC_FILL_CACHE_LINE` (commits plaintext on tag match, or traps `mcause = 26` on mismatch).
- **Dirty Sensitive Eviction (`ENC_*` FSM):** `ENC_IDLE` (`wb_is_sensitive_i == 1`) → requests fresh 128-bit nonce from `prng_top` → `ENC_CACHE_LINE_REQ`/`ENC_CACHE_LINE` → ASCON encrypt + tag → `ENC_STORE_CT` (64 B) → `ENC_META_STORE_REQ`/`ENC_STORE_META` (32 B) → `ENC_DONE`.

## Dual-FSM ASCON-128a Engine & Concurrent Execution

### 1. Parallel vs. Shared ASCON-128a Core (`core/ascon/ascon_core.sv`)

`ascon_core` is parameterized via `PARALLEL_ENC_DEC` (set to `1` in SEREPA's configuration package):
- **`PARALLEL_ENC_DEC = 1` (Dual Datapath):** Instantiates independent `gen_enc_path` and `gen_dec_path` 320-bit ASCON state registers and permutation round logic. Victim encryption and miss-refill decryption execute simultaneously with zero crypto-engine contention.
- **`PARALLEL_ENC_DEC = 0` (Shared Datapath):** Shares a single 320-bit ASCON state register and permutation unit, reducing ASCON flip-flop and combinational area by roughly half at the cost of serializing overlapping eviction and refill crypto passes.

### 2. Decoupled `enc_fsm_q` and `dec_fsm_q` Controllers (`serepa_d_security_controller.sv`)

`serepa_d_security_controller` separates off-chip read refills and write-backs into two independent state machines with dedicated ASCON buses (`ascon_enc_*` / `ascon_dec_*`):
- **`dec_fsm_q` (AXI Read `AR`/`R` Miss Path):** Handles `LENC*` and cold `SENC*` misses (`DEC_IDLE` → `DEC_GATHER_META` → `DEC_REQ_DATA` → `DEC_GATHER` → `DEC_PROCESS` → `DEC_FILL_CACHE_LINE` → `DEC_DONE`).
- **`enc_fsm_q` (AXI Write `AW`/`W`/`B` Eviction Path):** Handles dirty sensitive victim evictions (`ENC_IDLE` → `ENC_CACHE_LINE_REQ` → `ENC_CACHE_LINE` → `ENC_STORE_CT` → `ENC_META_STORE_REQ` → `ENC_STORE_META` → `ENC_DONE`).

### 3. End-to-End Eviction, Refill & Concurrent Overlap Flow

1. **Eviction / Write-Back Path (`WB_EVICT`):**
   - Triggered whenever HPDCache evicts a dirty, sensitive victim line (`wb_is_sensitive_i == 1` from `secure_cachelines.sv`), whether dirtied by `SENC*` or a standard store.
   - `enc_fsm_q` latches a fresh 128-bit nonce (`used_nonce_d = fresh_nonce`) from `prng_top`, collects all 8 × 64-bit victim write beats (`ENC_CACHE_LINE_REQ`), runs ASCON-128a encryption and tag generation (`ENC_CACHE_LINE`), writes the 64-byte ciphertext (`ENC_STORE_CT`) and 32-byte `{tag, nonce}` metadata (`ENC_META_STORE_REQ` / `ENC_STORE_META`) to memory, and pulses `wb_done_o` to clear the shadow entry in `secure_cachelines`.
2. **Refill / Decryption & Authentication Path (`LENC*` / `SENC*`):**
   - Checks `in_ct_window`, fetches the 32-byte metadata (`DEC_GATHER_META`) and 64-byte ciphertext (`DEC_REQ_DATA` / `DEC_GATHER`), overlaps ASCON initialization as soon as the 128-bit nonce arrives, and verifies `tag_gen_from_dec == in_tag` (`DEC_PROCESS`).
   - In `DEC_FILL_CACHE_LINE`, authenticated lines commit plaintext into HPDCache and mark `secure_cachelines` (`fill_done_o = ~dec_auth_fail_q`). On tag mismatch, the fill is zeroed with `HPDCACHE_MEM_RESP_NOK`, `fill_done_o` is suppressed, and `mcause = 26` (`SEREPA_SEC_AUTH_FAILURE`) traps cleanly before any GPR/FPR write-back.
3. **Concurrent Overlap Scenario:**
   - When a `LENC*` or `SENC*` miss causes HPDCache to evict an existing dirty, sensitive victim line, HPDCache issues the refill on AXI Read (`dcache_read_valid`) and the victim write-back on AXI Write (`dcache_write_valid`).
   - `dec_fsm_q` and `enc_fsm_q` run simultaneously on independent AXI read/write channels and independent ASCON encrypt/decrypt datapaths (`PARALLEL_ENC_DEC = 1`), while `normal_r_pending_q` and `normal_w_pending_q` keep non-sensitive AXI beats cleanly serialized.
