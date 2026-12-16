<!--
  Project: SEREPA
  File: architecture/isa-and-trackers.md
  Component / Stage: Documentation
  Description: Documents compile-time annotations, LENC*/SENC* ISA extensions, and 3-stage register/cacheline trackers.
  Author: Mohammad Ismael
-->

# ISA Extensions & Sensitivity Trackers

## Compile-Time Security Enforcement

In SEREPA's hardware–software co-design model:
- Programmers annotate sensitive data at source level (`[[sensitive]]`).
- Sensitivity propagates across data dependencies, function arguments/returns, and conservative pointer/alias analysis.
- Sensitive objects are allocated in **64-byte cache-line-aligned** regions, zero-padding unused trailing bytes so sensitive and non-sensitive data never share the same cache line.

## Custom RISC-V Instructions

SEREPA adds cache-aware encrypted load and store instructions decoded in `core/decoder.sv` (try encoding/decoding them in the [LENC* / SENC* Instruction Codec](/tools/instruction-codec)):

| Family | Instructions | Opcode | `funct3` | Behavior |
| :--- | :--- | :---: | :---: | :--- |
| **Encrypted Loads** | `lencb`, `lench`, `lencw`, `lencd`, `lencbu`, `lenchu`, `lencwu` | `0x0b` (`Custom-0`) | `000`..`110` | Reads D$ on hit (0 crypto); on miss, fetches ciphertext + 32B metadata, runs ASCON-128a decrypt+auth, fills D$ as `Sensitive=1`, and marks `rd` sensitive. |
| **Encrypted Stores** | `sencb`, `sench`, `sencw`, `sencd` | `0x5b` (`Custom-2`) | `000`..`011` | Updates D$ on hit and marks line `Sensitive=1, Dirty=1`; on cold write miss, authenticates & decrypts target 64B line via ASCON before merging store. |

## Three-Stage Register Protection Pipeline

<div class="serepa-diagram-frame">
  <img src="/diagrams/serepa_register_pipeline.svg" alt="SEREPA 3-Stage Register Protection Pipeline" />
  <div class="serepa-diagram-caption">
    Decode (serepa_smu) → Issue (AND read-gating & scrubbing) → Commit (non-speculative secure_gprs). Try it live in the Register Taint Simulator.
  </div>
</div>

1. **Decode Stage (`core/id_stage.sv` / `core/serepa_smu.sv`):**
   - The combinational **Security Management Unit (`u_serepa_smu`)** inspects decoded source/destination operands (`rs1`, `rs2`, `rs3`, `rd`, `LENC*`/`SENC*`) against committed `gpr_sens_q` and `fpr_sens_q` vectors from `commit_stage.sv` and generates Issue-stage read-gating masks (`gpr_read_gate_mask_o`, `fpr_read_gate_mask_o`).
2. **Issue Stage (`core/issue_read_operands.sv` / `core/ariane_regfile_ff.sv`):**
   - Combinational operand read-gating (`AND`-masking via `gpr_read_gate_mask_i` / `fpr_read_gate_mask_i`) zeroes sensitive regfile read ports on trap/privilege-return boundaries (`exception_o.valid || eret_i`), paired with physical register scrubbing (`scrub_mask_i`) inside `ariane_regfile_ff.sv`.
3. **Commit Stage (`core/commit_stage.sv` / `core/secure_gprs.sv`):**
   - Maintains non-speculative `gpr_sens_q[31:1]` (`x0` hardwired `0`) and `fpr_sens_q[31:0]` (`f0`–`f31`), enforcing `mcause = 24` on standard stores of sensitive GPRs/FPRs:
     - **Set (`1`):** `LENC*` sets `rd`.
     - **Propagate (`rs1 | rs2` / `| rs3`):** ALU, M-ext, AMO, and FPU operations (including `FMV`) propagate taint; self-canceling `XOR`/`SUB rd, rs1, rs1` clears `rd`.
     - **Clear (`0`):** Standard loads, `LUI`, `AUIPC`, `JAL`, `JALR`, and CSR writes clear `rd`.

> Try stepping through taint propagation, FPU bypass attempts, and `MRET` scrubbing interactively in the **[3-Stage Register Taint Simulator](/tools/taint-simulator)**.

## Cacheline Sensitivity Tracker (`core/cache_subsystem/secure_cachelines.sv`)

Tracks `valid`, `sensitive`, and `dirty` state across all `64 sets × 8 ways` (`32 KB`, `64-byte` lines) plus in-flight write-back slots:
- Marks lines `Sensitive=1` on `LENC*` fills and `SENC*` hits/fills.
- Marks lines `Dirty=1` on `SENC*` or normal store hits to an existing line.
- On victim eviction (`wb_query_valid_i`), signals `wb_is_sensitive_o` so **any** dirty sensitive victim—whether dirtied by `SENC*` or a standard store—is encrypted with a fresh PRNG nonce before leaving the chip.
- Preserves dirty sensitive state across `FENCE.I` / D$ flushes (`flush_i` .. `flush_ack_i`) until write-backs complete.
