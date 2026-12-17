<!--
  Project: SEREPA
  File: security/exceptions.md
  Component / Stage: Security Policy Documentation
  Description: SEREPA synchronous security exceptions (mcause 24-27) and privilege-boundary register scrubbing.
  Author: Mohammad Ismael
-->

# Synchronous Security Exceptions (`mcause` 24–27)

SEREPA defines four custom synchronous RISC-V exception causes in `core/include/riscv_pkg.sv`:

<div class="serepa-wide-table">

| `mcause` | Plain-English Summary (When & Why) | Constant | Status | Triggering Path | Trigger Condition & Hardware Action |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **`64'd24`** | **Plaintext leak from sensitive register:** Software tries to store a sensitive GPR/FPR (`sens == 1`) using a normal unencrypted store (`sb`–`sd`, `fsw`/`fsd`) instead of `senc*`. Because normal stores are not encrypted by ASCON-128a, writing to DRAM would expose plaintext. | `SEREPA_SEC_STORE_GPR_VIOLATION` | **Active** | `secure_gprs.sv` → `commit_stage.sv` → `csr_regfile.sv` | Standard store (`SB`–`SD`, `FSW`–`FSD`) reading a sensitive GPR (`rs2 != x0`) or FPR. Suppresses `commit_lsu_o` and `commit_ack_o[0]`; traps to M-mode (`mcause = 24`) and scrubs sensitive registers. |
| **`64'd25`** | **Unencrypted access to a protected cache line or invalid encrypted region:** Even if `rs2` is clean, a normal load/store targets a 64B D$ line marked `Sensitive = 1`, OR a `senc*`/`lenc*` targets outside `.ciphertext_space` (`[0x8008_0000, 0x8010_0000)`) where no `.metadata_space` exists. | `SEREPA_SEC_CACHE_ACCESS_FAULT` | **Active** | `secure_cachelines.sv` → `load_unit.sv` / `store_unit.sv` | Standard load (`LB`–`LD`) or standard store (`SB`–`SD`) accessing a D$ line with `sensitive == 1`, or `lenc*`/`senc*` out of bounds. Zeroes load result / blocks store commit; traps to M-mode (`mcause = 25`). |
| **`64'd26`** | **Tampered ciphertext, nonce, or authentication tag:** Off-chip data fetched during a `LENC*` or cold `SENC*` miss fails ASCON-128a authenticated decryption (`tag_gen != in_tag`), preventing corrupted or spoofed secrets from entering the D$ or registers. | `SEREPA_SEC_AUTH_FAILURE` | **Active** | `serepa_d_security_controller.sv` → `load_unit.sv` / `commit_stage.sv` | ASCON-128a tag mismatch on `LENC*` or cold `SENC*` fill. Discards unauthenticated fill (`HPDCACHE_MEM_RESP_NOK`), never writes `rd`, and traps to M-mode (`mcause = 26`). |
| **`64'd27`** | **Secret-dependent control flow (optional):** A branch or indirect jump uses a sensitive GPR as its condition/target when `ENABLE_CTRL_FLOW_TRAP = 1'b1`. Disabled by default (`0`) so decrypted values can be compared normally in software. | `SEREPA_SEC_CTRL_FLOW_VIOLATION` | **Gated (`0`)** | `secure_gprs.sv` (`ENABLE_CTRL_FLOW_TRAP`) | Optional branch/jump check on sensitive GPRs when `ENABLE_CTRL_FLOW_TRAP = 1'b1`. |


</div>

## When Does a Sensitive Store Leak vs. Succeed?

- **Normal store of a sensitive register (`rs2` / `frs2` `sens == 1`):** Traps **`mcause = 24`** — prevents unencrypted secret data from reaching memory.
- **Normal store to a sensitive D-Cache line (`Sensitive == 1`):** Traps **`mcause = 25`** — blocks unencrypted writes into protected cache lines even when `rs2` is clean.
- **Encrypted store (`senc*`) inside `.ciphertext_space` (`[0x8008_0000, 0x8010_0000)`):** **Allowed (No Leak)** — marks the on-chip D-Cache line `Dirty = 1, Sensitive = 1`; on eviction (`WB_EVICT`), ASCON-128a encrypts the 64B line with a fresh PRNG nonce and writes `CT + {Nonce, Tag}` to off-chip DRAM.
- **Normal store with sensitive base pointer (`rs1` `sens == 1`) and clean data (`rs2` `sens == 0`):** Permitted by the `rs2` data-taint check (`mcause = 24` checks the stored value `rs2`).

## Privilege-Boundary Register Scrubbing

On any synchronous trap entry (`exception_o.valid`, including `mcause` 24/25/26) or trap return (`MRET`/`SRET`), `commit_stage.sv` asserts `serepa_clear_all`, which:
1. Clears `gpr_sens_q` and `fpr_sens_q` in `secure_gprs.sv`.
2. Drives `gpr_scrub_mask_o` and `fpr_scrub_mask_o` into `ariane_regfile_ff.sv` (`scrub_mask_i`) to zero all sensitive architectural registers in hardware.
