<!--
  Project: SEREPA
  File: tools/cache-fsm-simulator.md
  Component / Stage: Interactive Tools
  Description: Interactive Dual-FSM D-Cache, ASCON, and WB_EVICT simulator page.
  Author: Mohammad Ismael
-->

# Dual-FSM Cache & `WB_EVICT` Simulator

Simulate **8-way D-Cache** hits, cold misses (`dec_fsm_q`), tampered authentication tags (`mcause = 26`), unauthorized normal accesses (`mcause = 25`), and dirty sensitive victim evictions (`enc_fsm_q` / `WB_EVICT`).

<CacheFsmSim />
