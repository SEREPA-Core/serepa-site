---
aside: false
pageClass: wide-tool-page
---
<!--
  Project: SEREPA
  File: tools/full-demo.md
  Component / Stage: Interactive Tools Page
  Description: End-to-end live SEREPA processor demonstration with RoT boot, LENC/SENC, WB_EVICT, trap injection, and hardware trackers.
  Author: Mohammad Ismael
-->

# Full SEREPA Live Demo

Walk through the complete **SEREPA** processor lifecycle in one full-width interactive pipeline view: **Power-On RoT Boot → 12-Round ASCON Key Derivation → `LENC*` Cold Miss & Cache Fill → GPR/FPR Taint Propagation → `SENC*` & `WB_EVICT` → Choose Your Trap (`mcause = 24 / 25 / 26`) or Clean `MRET` Sanitization**.

<SerepaFullDemo />
