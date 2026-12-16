<!--
  Project: SEREPA
  File: architecture/key-management.md
  Component / Stage: Documentation
  Description: Documents RoT, Key Manager, Key Storage, and 128-bit PRNG nonce generator.
  Author: Mohammad Ismael
-->

# Root of Trust & Key Management

Per `SEREPA_HOST_2026` Sec. IV-A, SEREPA isolates key provisioning inside three dedicated hardware modules with **zero software, CSR, AXI, or JTAG readback paths**:

```text
  [SoC / Silicon RoT] ──rot_root_key_i──▶ serepa_rot ──▶ serepa_key_manager_fsm (12-round ASCON KDF)
                                                                      │ (key_we_o, key_locked_q=1)
                                                                      ▼
                                                           serepa_key_storage (enc_key_q, dec_key_q)
                                                                      │
                                                                      ▼
                                                                u_ascon_core
```

## Module Responsibilities

1. **`serepa_rot` (`core/serepa_rot.sv`):**
   - Pure hardware Root-of-Trust boundary receiving `input logic [127:0] rot_root_key_i` at the `serepa_core` top-level port (driven by the SoC OTP/eFuse/RoT in silicon, or by `ariane_testharness.sv` in simulation).
   - Contains **no hardcoded key** inside `core/`.

2. **`serepa_key_manager_fsm` (`core/serepa_key_manager.sv`):**
   - Automatically executes on reset release (`!rst_ni -> rst_ni`): `KDF_RESET` → `KDF_INIT` → `KDF_PERM` (`12` rounds of `ascon_round`) → `KDF_DONE_LOCK`.
   - Derives the 128-bit session key, pulses `key_we_o`, asserts `key_ready_o = 1`, and locks (`key_locked_q = 1`) so the KDF cannot be re-triggered at runtime.

3. **`serepa_key_storage` (`core/serepa_key_storage.sv`):**
   - Volatile flip-flop bank (`enc_key_q[127:0]`, `dec_key_q[127:0]`) cleared on `!rst_ni`, writable only once when `key_we_i && !key_locked_i`, and wired exclusively to `u_ascon_core`.

## 128-Bit Nonce Generator (`core/prng/prng.sv`)
- Initialized on `!rst_n` with the 128-bit hardware seed `128'hdb2814d85b3e51605763379dae9f3128` and increments `counter_q <= counter_q + 128'd1` on every clock cycle.
- Naturally wraps around across the full $2^{128}$ counter space on overflow, guaranteeing strict nonce uniqueness across all dirty sensitive cache-line evictions under the same session key.
