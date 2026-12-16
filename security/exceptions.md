# Synchronous Security Exceptions (`mcause` 24–27)

SEREPA defines four custom synchronous RISC-V exception causes in `core/include/riscv_pkg.sv`:

| `mcause` | Constant | Status | Triggering Path | Trigger Condition & Hardware Action |
| :---: | :--- | :---: | :--- | :--- |
| **`64'd24`** | `SEREPA_SEC_STORE_GPR_VIOLATION` | **Active** | `secure_gprs.sv` → `commit_stage.sv` → `csr_regfile.sv` | Standard store (`SB`–`SD`, `FSW`–`FSD`) reading a sensitive GPR (`rs2 != x0`) or FPR. Suppresses `commit_lsu_o` and `commit_ack_o[0]`; traps to M-mode (`mcause = 24`). |
| **`64'd25`** | `SEREPA_SEC_CACHE_ACCESS_FAULT` | **Active** | `secure_cachelines.sv` → `load_unit.sv` / `store_unit.sv` | Standard load (`LB`–`LD`) or standard store (`SB`–`SD`) accessing a D$ line with `sensitive == 1`. Zeroes load result / blocks store commit; traps to M-mode (`mcause = 25`). |
| **`64'd26`** | `SEREPA_SEC_AUTH_FAILURE` | **Active** | `serepa_d_security_controller.sv` → `load_unit.sv` / `commit_stage.sv` | ASCON-128a tag mismatch or out-of-CT-bounds miss on `LENC*` or `SENC*`. Discards unauthenticated fill (`HPDCACHE_MEM_RESP_NOK`); traps to M-mode (`mcause = 26`). |
| **`64'd27`** | `SEREPA_SEC_CTRL_FLOW_VIOLATION` | **Gated (`0`)** | `secure_gprs.sv` (`ENABLE_CTRL_FLOW_TRAP`) | Optional branch/jump check on sensitive GPRs when `ENABLE_CTRL_FLOW_TRAP = 1'b1`. Disabled by default (`1'b0`) so decrypted-value comparisons work normally. |

## Privilege-Boundary Register Scrubbing

On any synchronous trap entry (`exception_o.valid`, including `mcause` 24/25/26) or trap return (`MRET`/`SRET`), `commit_stage.sv` asserts `serepa_clear_all`, which:
1. Clears `gpr_sens_q` and `fpr_sens_q` in `secure_gprs.sv`.
2. Drives `gpr_scrub_mask_o` and `fpr_scrub_mask_o` into `ariane_regfile_ff.sv` (`scrub_mask_i`) to zero all sensitive architectural registers in hardware.
