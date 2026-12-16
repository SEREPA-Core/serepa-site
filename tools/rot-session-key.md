<!--
  Project: SEREPA
  File: tools/rot-session-key.md
  Component / Stage: Interactive Tools Page
  Description: Interactive RoT & Session Key Derivation Simulator (serepa_rot -> serepa_key_manager -> serepa_key_storage).
  Author: Mohammad Ismael
-->

# RoT & Session Key Derivation Simulator

Explore SEREPA's hardware startup key-derivation pipeline (**`serepa_rot` → `serepa_key_manager` → `serepa_key_storage` → `ascon_core`**) cycle-by-cycle. Every derivation uses the exact 12-round ASCON-p12 KDF (`KDF_IV = 0x80400c0600000000`, `KDF_DOMAIN = "SEREPA_KDF_V1"`) implemented in `core/serepa_key_manager.sv`.

<RotSessionKeySim />
EOF
