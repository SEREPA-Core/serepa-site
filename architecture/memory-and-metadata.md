<!--
  Project: SEREPA
  File: architecture/memory-and-metadata.md
  Component / Stage: Documentation
  Description: Documents memory map, metadata addressing, and dual-FSM ASCON-128a architecture.
  Author: Mohammad Ismael
-->

# Memory Map, Metadata & Dual-FSM ASCON Engine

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

## Dual-FSM ASCON-128a Engine & Concurrent Execution

<div class="serepa-diagram-frame">
  <img src="/diagrams/serepa_cache_fsm.svg" alt="SEREPA Dual-FSM ASCON-128a Engine" />
  <div class="serepa-diagram-caption">
    Independent dec_fsm_q (AXI Read miss refill) and enc_fsm_q (AXI Write dirty victim eviction) driving parallel ASCON-128a datapaths.
  </div>
</div>

### 1. Parallel vs. Shared ASCON-128a Core (`core/ascon/ascon_core.sv`)

`ascon_core` is parameterized via `PARALLEL_ENC_DEC` (set to `1` in SEREPA's configuration package):
- **`PARALLEL_ENC_DEC = 1` (Dual Datapath):** Instantiates independent `gen_enc_path` and `gen_dec_path` 320-bit ASCON state registers and permutation round logic. Victim encryption and miss-refill decryption execute simultaneously with zero crypto-engine contention.
- **`PARALLEL_ENC_DEC = 0` (Shared Datapath):** Shares a single 320-bit ASCON state register and permutation unit, reducing ASCON logic at the cost of serializing overlapping eviction and refill passes.

### 2. Decoupled `enc_fsm_q` and `dec_fsm_q` Controllers (`serepa_d_security_controller.sv`)

- **`dec_fsm_q` (AXI Read `AR`/`R` Miss Path):** `DEC_IDLE` → `DEC_GATHER_META` (4 beats = 32 B; starts ASCON `dec_nonce_rdy` immediately when the 128-bit nonce arrives) → `DEC_REQ_DATA` → `DEC_GATHER` (8 beats = 64 B) → `DEC_PROCESS` → `DEC_FILL_CACHE_LINE` → `DEC_DONE`.
- **`enc_fsm_q` (AXI Write `AW`/`W`/`B` Eviction Path):** `ENC_IDLE` (`wb_is_sensitive_i == 1`) → `ENC_CACHE_LINE_REQ` (8 victim beats) → `ENC_CACHE_LINE` (ASCON encrypt + tag with fresh PRNG nonce) → `ENC_STORE_CT` (64 B) → `ENC_META_STORE_REQ` → `ENC_STORE_META` (32 B) → `ENC_DONE`.

### 3. Eviction, Refill & Concurrent Overlap Flow

1. **Eviction / Write-Back (`WB_EVICT`):** Triggered whenever HPDCache evicts a dirty, sensitive victim line (`wb_is_sensitive_i == 1` from `secure_cachelines.sv`), whether dirtied by `SENC*` or a standard store. `enc_fsm_q` latches a fresh 128-bit nonce from `prng_top`, encrypts the 64-byte line, writes ciphertext + `{tag, nonce}` to DRAM, and pulses `wb_done_o`.
2. **Refill / Authentication (`LENC*` / `SENC*`):** Overlaps ASCON decryption with incoming ciphertext beats. Authenticated lines commit plaintext and mark `secure_cachelines`; tag mismatches discard the line (`HPDCACHE_MEM_RESP_NOK`, zeroed data) and trap with `mcause = 26` before register write-back.
3. **Concurrent Overlap:** When a `LENC*` or `SENC*` miss triggers a dirty sensitive victim eviction, `dec_fsm_q` and `enc_fsm_q` run simultaneously on independent AXI read/write channels and dual ASCON datapaths, while `normal_r_pending_q` and `normal_w_pending_q` serialize non-sensitive AXI beats cleanly.

> Explore this interactively in the **[Dual-FSM Cache & `WB_EVICT` Simulator](/tools/cache-fsm-simulator)** and **[ASCON-128a CT & Tag Generator](/tools/ascon-generator)**.
