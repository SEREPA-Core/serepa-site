# Verification & Cross-Simulator Equivalence

The SEREPA RTL is verified across **57 self-checking assembly tests** (`verif/tests/serepa_tests/`) covering:
- **Group A (`baseline`):** RV64IMAFDC instructions, caches, and RoT startup key derivation (`rot_key_derivation.S`).
- **Group B (`lenc`):** All 7 `LENC*` widths (`lencb`–`lencd`, `lencbu`–`lencwu`), `x0` sink, cache hits after miss, and auth-fail recovery.
- **Group C (`gpr`):** Transitive ALU/ABI taint propagation, branch comparison on decrypted data, misprediction rollback, and overwrite sanitization.
- **Group D (`senc`):** All 4 `SENC*` widths, cold `SENC*` write-miss ASCON authentication, `SENC*`/`LENC*` interleaving, and miss contention.
- **Group E (`cache_exceptions`):** `mcause = 25` load/store cache faults, `mcause = 26` ASCON auth failures, and out-of-CT-bounds traps.
- **Group F (`gpr_exceptions`):** `mcause = 24` direct/transitive store leaks, FPU taint store violations (`FMV`+`FSW`), and trap-boundary register scrubbing.
- **Group Hazards (`hazards`):** RAW/WAW/WAR hazards, store-buffer forwarding, `FENCE.I` dirty-sensitive flush preservation, and multi-way dirty victim evictions.

## VCS vs. Verilator Results

| Simulator | Tests | PASS | FAIL | `tohost = 0` | Discrepancies |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Synopsys VCS** (`vcs-testharness`) | 57 | **57** | **0** | 57 / 57 | — |
| **Verilator v5.008** (`veri-testharness`) | 57 | **57** | **0** | 57 / 57 | **0** vs. VCS |

## Running a Single Test

```bash
./zetraa_run.sh vcs verif/tests/serepa_tests/group_a_baseline/rot_key_derivation.S
./zetraa_run.sh verilator verif/tests/serepa_tests/group_a_baseline/rot_key_derivation.S
```
