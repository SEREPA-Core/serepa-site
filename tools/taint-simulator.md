---
aside: false
---

<!--
  Project: SEREPA
  File: tools/taint-simulator.md
  Component / Stage: Interactive Tools
  Description: Interactive 3-stage register taint and mcause=24 / scrubbing simulator page.
  Author: Mohammad Ismael
-->

# 3-Stage Register Taint & Trap Simulator

Step through SEREPA's **Decode (`serepa_smu`) → Issue (`issue_read_operands` AND read-gate) → Commit (`secure_gprs` + `mcause = 24`)** register protection pipeline across `x0`–`x31` and `f0`–`f31`, including **20 curated 20–24 step scenarios** and **all 57 SEREPA verification suite tests**.

<RegisterTaintSim />
