# Overview & Threat Model

**SEREPA** extends the 64-bit **CVA6** (`RV64IMAFDC`, `Sv39`, `32 KB` 8-way write-back HPDCache) processor to protect sensitive data against off-chip memory probing, ciphertext tampering, unencrypted spill/eviction leaks, and intra-core data leakage.

## Core Design Principles

1. **On-Chip Trust Boundary:** Plaintext sensitive data is permitted **only** inside on-chip architectural registers and the L1 Data Cache. All sensitive lines crossing off-chip into DRAM are authenticated and encrypted at **64-byte cache-line granularity** using **ASCON-128a**.
2. **Zero Overhead on Cache Hits & Non-Sensitive Workloads:** `LENC*` and `SENC*` execute at normal L1 D-Cache speed on cache hits. ASCON-128a activates strictly on cold sensitive misses and dirty sensitive victim evictions.
3. **Non-Speculative Security State:** Register sensitivity (`secure_gprs.sv`) updates strictly at instruction **commit** (`commit_stage.sv`), eliminating speculative taint corruption from branch mispredictions or flushed instructions.
4. **Hardware Privilege-Boundary Scrubbing:** On trap entry (`exception_o.valid`) and trap return (`MRET`/`SRET`), hardware clears `gpr_sens_q` and `fpr_sens_q` and zeroes sensitive architectural registers directly in `ariane_regfile_ff.sv` via `scrub_mask_i`.

## Hardware Module Stack

| Block | RTL Module | Location | Responsibility |
| :--- | :--- | :--- | :--- |
| **Root of Trust** | `serepa_rot` | `core/serepa_rot.sv` | Isolated 128-bit hardware root key boundary (`rot_root_key_i`) |
| **Key Manager** | `serepa_key_manager_fsm` | `core/serepa_key_manager.sv` | 12-round ASCON startup KDF with one-shot lock (`key_locked_q`) |
| **Key Storage** | `serepa_key_storage` | `core/serepa_key_storage.sv` | Volatile protected `enc_key_q`/`dec_key_q` wired only to ASCON |
| **Nonce Generator** | `prng_top` | `core/prng/prng.sv` | 128-bit cycle-counter PRNG ensuring unique nonces per key |
| **Crypto Engine** | `ascon_core` | `core/ascon/ascon_core.sv` | Parameterized 512-bit ASCON-128a AEAD encrypt/decrypt/tag core |
| **Security Controller** | `serepa_d_security_controller` | `core/cache_subsystem/serepa_d_security_controller.sv` | Intercepts AXI misses/evictions, bounds-checks CT window, drives ASCON |
| **Cacheline Tracker** | `secure_cachelines` | `core/cache_subsystem/secure_cachelines.sv` | Tracks `valid`, `sensitive`, `dirty` per `(set, way)` in 32 KB D$ |
| **Register Tracker** | `secure_gprs` | `core/secure_gprs.sv` | Non-speculative `gpr_sens_q[31:1]` and `fpr_sens_q[31:0]` tracking |

## Microarchitecture Block Diagram

<div class="serepa-diagram-frame">
  <img src="/serepa-site/images/SEREPA_MIC_ARCH.png" alt="SEREPA Microarchitecture Block Diagram" />
  <div class="serepa-diagram-caption">
    SEREPA Microarchitecture: TCB placement across CVA6 pipeline, GPR/FPR/Cacheline trackers, Key Manager/RoT, and ASCON-128a controller.
  </div>
</div>
