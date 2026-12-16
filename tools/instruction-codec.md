<!--
  Project: SEREPA
  File: tools/instruction-codec.md
  Component / Stage: Interactive Tools
  Description: Interactive RV64 LENC*/SENC* Instruction Encoder and Decoder tool page.
  Author: Mohammad Ismael
-->

# `LENC*` / `SENC*` Instruction Encoder & Decoder

Encode SEREPA assembly (`lencb`–`lencwu`, `sencb`–`sencd`) into 32-bit RISC-V machine words, or decode raw 32-bit hex/binary instructions with exact `core/decoder.sv` RV64 illegal-instruction parity (`mcause = 2`) and hardware microarchitectural semantics.

<SerepaInstructionCodec />
