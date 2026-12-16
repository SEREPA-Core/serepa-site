<!--
  Project: SEREPA
  File: architecture/isa-and-trackers.md
  Component / Stage: Documentation
  Description: Documents LENC*/SENC* ISA extensions, 3-stage register protection, and interactive codec.
  Author: Mohammad Ismael
-->

# ISA Extensions & Sensitivity Trackers

## Custom RISC-V Instructions

SEREPA adds cache-aware encrypted load and store instructions decoded in `core/decoder.sv`:

| Family | Instructions | Opcode | `funct3` | Behavior |
| :--- | :--- | :---: | :---: | :--- |
| **Encrypted Loads** | `lencb`, `lench`, `lencw`, `lencd`, `lencbu`, `lenchu`, `lencwu` | `0x0b` (`Custom-0`) | `000`..`110` | Reads D$ on hit (0 crypto); on miss, fetches ciphertext + 32B metadata, runs ASCON-128a decrypt+auth, fills D$ as `Sensitive=1`, and marks `rd` sensitive. |
| **Encrypted Stores** | `sencb`, `sench`, `sencw`, `sencd` | `0x5b` (`Custom-2`) | `000`..`011` | Updates D$ on hit and marks line `Sensitive=1, Dirty=1`; on cold write miss, authenticates & decrypts target 64B line via ASCON before merging store. |

### Interactive `LENC*` / `SENC*` Encoder & Decoder

<SerepaInstructionCodec />

## Register Sensitivity Tracker (`core/secure_gprs.sv`)

Instantiated in `core/commit_stage.sv`, `secure_gprs` maintains non-speculative taint bits:
- **`gpr_sens_q[31:1]`**: 31-bit integer sensitivity vector (`x0` is hardwired `0` and cannot be tainted).
- **`fpr_sens_q[31:0]`**: 32-bit floating-point sensitivity vector (`f0`–`f31`), closing `FMV.W.X`/`FMV.D.X` → `FSW`/`FSD` bypass paths.

### Propagation & Sanitization Rules
- **Set (`1`):** Destination `rd` is marked sensitive on `LENC*` commit.
- **Propagate (`rs1 | rs2` / `| rs3`):** ALU, multiply/divide, atomic, and FPU operations propagate taint from any sensitive source operand (with self-canceling `XOR`/`SUB rd, rs1, rs1` clearing `rd`).
- **Clear (`0`):** Standard loads (`LB`–`LD`, `FLW`/`FLD`), `LUI`, `AUIPC`, `JAL`, `JALR`, and CSR writes clear `rd`.
- **Trap Scrubbing:** On trap entry or `MRET`/`SRET` (`clear_all_i`), `gpr_sens_q` and `fpr_sens_q` are cleared and `ariane_regfile_ff.sv` zeroes sensitive architectural registers via `scrub_mask_i`.

## Cacheline Sensitivity Tracker (`core/cache_subsystem/secure_cachelines.sv`)

Tracks `valid`, `sensitive`, and `dirty` state across all `64 sets × 8 ways` (`32 KB`, `64-byte` lines) plus in-flight write-back slots:
- Marks lines `Sensitive=1` on `LENC*` fills and `SENC*` hits/fills.
- Marks lines `Dirty=1` on `SENC*` or normal store hits to an existing line.
- On victim eviction (`wb_query_valid_i`), signals `wb_is_sensitive_o` so **any** dirty sensitive victim—whether dirtied by `SENC*` or a standard store—is encrypted with a fresh PRNG nonce before leaving the chip.
- Preserves dirty sensitive state across `FENCE.I` / D$ flushes (`flush_i` .. `flush_ack_i`) until write-backs complete.

## Three-Stage Register Protection Pipeline (`SEREPA_HOST_2026` Fig. 1)

SEREPA enforces register confidentiality across three coordinated pipeline stages while keeping all architectural taint updates strictly non-speculative:

1. **Decode Stage (`core/id_stage.sv` / `core/serepa_smu.sv`):**
   - The combinational **Security Management Unit (`u_serepa_smu`)** inspects decoded source/destination operands (`rs1`, `rs2`, `rs3`, `rd`, `LENC*`/`SENC*`) against the committed `gpr_sens_q` and `fpr_sens_q` vectors from `commit_stage.sv`, evaluating operand sensitivity (`src_is_sensitive_o`, `rd_sets_sensitive_o`, `rd_clears_sensitive_o`) and generating Issue-stage read-gating masks (`gpr_read_gate_mask_o`, `fpr_read_gate_mask_o`).
2. **Issue Stage (`core/issue_read_operands.sv` / `core/ariane_regfile_ff.sv`):**
   - Combinational operand read-gating (`AND`-masking via `gpr_read_gate_mask_i` / `fpr_read_gate_mask_i`) zeroes sensitive regfile read ports on trap/privilege-return boundaries (`exception_o.valid || eret_i`), paired with physical register scrubbing (`scrub_mask_i`) inside `ariane_regfile_ff.sv`.
3. **Commit Stage (`core/commit_stage.sv` / `core/secure_gprs.sv`):**
   - Performs non-speculative `gpr_sens_q` / `fpr_sens_q` bitvector updates and architectural policy enforcement (`mcause = 24, 25`), immune to branch-misprediction taint corruption.
