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
