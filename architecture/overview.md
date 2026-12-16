<!--
  Project: SEREPA
  File: architecture/overview.md
  Component / Stage: Documentation
  Description: System overview, threat and attack model, core configuration, and hardware module stack.
  Author: Mohammad Ismael
-->

# Overview & Threat Model

**SEREPA** extends the 64-bit, 6-stage, in-order **CVA6** (`RV64IMAFDC`, `Sv39`, `32 KB` 8-way write-back HPDCache, `16 KB` I-Cache) processor to protect sensitive data against off-chip memory probing, ciphertext tampering, unencrypted spill/eviction leaks, and intra-core data leakage.

## On-Chip Trust Boundary & Threat Model

<div class="serepa-diagram-frame">
  <img src="/diagrams/serepa_trust_boundary.svg" alt="SEREPA On-Chip Trust Boundary" />
  <div class="serepa-diagram-caption">
    Trusted Computing Base (on-chip core, caches, RoT, Key Manager/Storage, SMU, ASCON, PRNG) vs. untrusted external world.
  </div>
</div>

- **Trusted Computing Base (TCB):** CVA6 pipeline, I-Cache (`16 KB`), D-Cache (`32 KB`), `serepa_rot`, `serepa_key_manager`, `serepa_key_storage`, `serepa_smu`, `secure_gprs`, `secure_cachelines`, `u_ascon_core`, and `prng_top`.
- **Untrusted Components:** Off-chip DRAM, AXI4 system bus, boot firmware, operating system, user applications, JTAG/debug interfaces, and peripherals.
- **Mitigated Attacks:**
  1. **Cold-Boot Attacks:** DRAM holds only authenticated ciphertext + `{nonce, tag}` metadata.
  2. **Bus Snooping Attacks:** External AXI4 traffic exposes only encrypted cache lines and metadata.
  3. **Off-Chip Memory Tampering:** Any ciphertext or metadata modification fails ASCON-128a tag verification (`mcause = 26`) and discards the line.
  4. **Unauthorized Memory Access:** Standard loads/stores targeting sensitive cache lines (`mcause = 25`) or leaking sensitive registers (`mcause = 24`) trap cleanly.
  5. **Debug-Interface (JTAG) & Firmware / Malicious OS Attacks:** Hardware root and session keys have zero CSR, AXI, or JTAG readback paths; privilege-boundary scrubbing zeroes sensitive registers on traps and `MRET`/`SRET`.
  6. **Code-Injection Attacks:** Hardware taint tracking prevents arithmetic/logical or FPU moves from laundering sensitive values into non-sensitive stores.
- **Out-of-Scope Attacks:** Fully invasive physical chip de-packaging/micro-probing, power/EM/timing side channels, replay/freshness attacks, and fault-injection attacks.

## Core Design Principles

1. **Cache-Line Granularity:** Cryptographic operations run **only** when sensitive 64-byte cache lines cross the processor trust boundary during refills or dirty victim write-backs. Cache hits execute at native L1 speed.
2. **Non-Speculative Security State:** Register sensitivity (`secure_gprs.sv`) updates strictly at instruction **commit**, eliminating speculative taint corruption from branch mispredictions or flushed instructions.
3. **Hardware Privilege-Boundary Scrubbing:** On trap entry (`exception_o.valid`) and trap return (`MRET`/`SRET`), hardware clears `gpr_sens_q` and `fpr_sens_q`, enables Issue-stage AND read-gating, and zeroes sensitive architectural registers directly in `ariane_regfile_ff.sv`.

## Hardware Module Stack

| Block | RTL Module | Location | Responsibility |
| :--- | :--- | :--- | :--- |
| **Root of Trust** | `serepa_rot` | `core/serepa_rot.sv` | Isolated 128-bit hardware root key boundary (`rot_root_key_i`) |
| **Key Manager** | `serepa_key_manager_fsm` | `core/serepa_key_manager.sv` | 12-round ASCON startup KDF with one-shot lock (`key_locked_q`) |
| **Key Storage** | `serepa_key_storage` | `core/serepa_key_storage.sv` | Volatile protected `enc_key_q`/`dec_key_q` wired only to ASCON |
| **Nonce Generator** | `prng_top` | `core/prng/prng.sv` | 128-bit cycle-counter PRNG ensuring unique nonces per key |
| **Crypto Engine** | `ascon_core` | `core/ascon/ascon_core.sv` | Parameterized 512-bit ASCON-128a AEAD encrypt/decrypt/tag core |
| **Security Controller** | `serepa_d_security_controller` | `core/cache_subsystem/serepa_d_security_controller.sv` | Dual-FSM AXI miss/eviction interceptor and bounds checker |
| **Cacheline Tracker** | `secure_cachelines` | `core/cache_subsystem/secure_cachelines.sv` | Tracks `valid`, `sensitive`, `dirty` per `(set, way)` in 32 KB D$ |
| **Decode SMU** | `serepa_smu` | `core/serepa_smu.sv` | Combinational operand taint inspection and Issue read-gating masks |
| **Register Tracker** | `secure_gprs` | `core/secure_gprs.sv` | Non-speculative `gpr_sens_q[31:1]` and `fpr_sens_q[31:0]` tracking |

## Microarchitecture Block Diagram

<div class="serepa-diagram-frame">
  <img src="/images/SEREPA_MIC_ARCH.gif" alt="SEREPA Microarchitecture Block Diagram" />
  <div class="serepa-diagram-caption">
    SEREPA Microarchitecture: TCB placement across CVA6 pipeline, GPR/FPR/Cacheline trackers, Key Manager/RoT, and ASCON-128a controller.
  </div>
</div>
