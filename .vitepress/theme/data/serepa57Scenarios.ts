// Project: SEREPA
// File: .vitepress/theme/data/serepa57Scenarios.ts
// Component / Stage: Interactive Tools Data
// Description: 57 real SEREPA assembly test scenarios with real ASCON-decrypted memory and symbol addresses.
// Author: Mohammad Ismael

export const SEREPA_57_SCENARIOS = [
  {
    "id": "suite_01_baseline_load_store",
    "title": "[01/57] baseline_load_store (32 steps)",
    "category": "Suite: direct_inst_compare",
    "summary": "Verifies standard RV64 load/store instructions without taint or encryption.",
    "initMem": {},
    "ctLines": {},
    "steps": [
      {
        "asm": "la   x10, mem_std",
        "op": "la",
        "rd": 10,
        "imm": "0x80140000",
        "comment": "Load address of 'mem_std' (0x80140000) into a0."
      },
      {
        "asm": "la   x11, mem_sec",
        "op": "la",
        "rd": 11,
        "imm": "0x80140040",
        "comment": "Load address of 'mem_sec' (0x80140040) into a1."
      },
      {
        "asm": "li   x1, 0x1122334455667788",
        "op": "li",
        "rd": 1,
        "imm": "0x1122334455667788",
        "comment": "LI loads constant into ra and clears taint."
      },
      {
        "asm": "sd   x1, 0(x10)",
        "op": "sd",
        "rs1": 10,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd   x1, 0(x11)",
        "op": "sd",
        "rs1": 11,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "li   x5, 0xFFFFFFFFFFFFFF80",
        "op": "li",
        "rd": 5,
        "imm": "0xFFFFFFFFFFFFFF80",
        "comment": "-128 in byte"
      },
      {
        "asm": "sb   x5, 0(x10)",
        "op": "sb",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard sb of t0."
      },
      {
        "asm": "sb  x5, 0(x11)",
        "op": "sb",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard sb of t0."
      },
      {
        "asm": "lb   x6, 0(x10)",
        "op": "lb",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load lb clears t1 taint."
      },
      {
        "asm": "lb  x7, 0(x10)",
        "op": "lb",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load lb clears t2 taint."
      },
      {
        "asm": "li   x5, 0x00000000000000FF",
        "op": "li",
        "rd": 5,
        "imm": "0x00000000000000FF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sb   x5, 1(x10)",
        "op": "sb",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard sb of t0."
      },
      {
        "asm": "sb  x5, 1(x11)",
        "op": "sb",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard sb of t0."
      },
      {
        "asm": "lbu  x6, 1(x10)",
        "op": "lbu",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load lbu clears t1 taint."
      },
      {
        "asm": "lbu x7, 1(x10)",
        "op": "lbu",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load lbu clears t2 taint."
      },
      {
        "asm": "li   x5, 0xFFFF8001FFFFFFFF",
        "op": "li",
        "rd": 5,
        "imm": "0xFFFF8001FFFFFFFF",
        "comment": "contains 0x8001 pattern"
      },
      {
        "asm": "sh   x5, 2(x10)",
        "op": "sh",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard sh of t0."
      },
      {
        "asm": "sh  x5, 2(x11)",
        "op": "sh",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard sh of t0."
      },
      {
        "asm": "lh   x6, 2(x10)",
        "op": "lh",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load lh clears t1 taint."
      },
      {
        "asm": "lh  x7, 2(x10)",
        "op": "lh",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load lh clears t2 taint."
      },
      {
        "asm": "li   x5, 0x000000000000FFFF",
        "op": "li",
        "rd": 5,
        "imm": "0x000000000000FFFF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sh   x5, 4(x10)",
        "op": "sh",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard sh of t0."
      },
      {
        "asm": "sh  x5, 4(x11)",
        "op": "sh",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard sh of t0."
      },
      {
        "asm": "lhu  x6, 4(x10)",
        "op": "lhu",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load lhu clears t1 taint."
      },
      {
        "asm": "lhu x7, 4(x10)",
        "op": "lhu",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load lhu clears t2 taint."
      },
      {
        "asm": "li   x5, 0xDEADBEEF",
        "op": "li",
        "rd": 5,
        "imm": "0xDEADBEEF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sw   x5, 8(x10)",
        "op": "sw",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard sw of t0."
      },
      {
        "asm": "sw  x5, 8(x11)",
        "op": "sw",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard sw of t0."
      },
      {
        "asm": "lw   x6, 8(x10)",
        "op": "lw",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "lw  x7, 8(x10)",
        "op": "lw",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load lw clears t2 taint."
      },
      {
        "asm": "li   x5, 0x0123456789ABCDEF",
        "op": "li",
        "rd": 5,
        "imm": "0x0123456789ABCDEF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sd   x5, 16(x10)",
        "op": "sd",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard sd of t0."
      }
    ]
  },
  {
    "id": "suite_02_lenc_senc_instructions",
    "title": "[02/57] lenc_senc_instructions (32 steps)",
    "category": "Suite: direct_inst_compare",
    "summary": "Compares LENC* and SENC* execution on encrypted .ciphertext_space blocks.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true
    },
    "steps": [
      {
        "asm": "la   x10, mem_std",
        "op": "la",
        "rd": 10,
        "imm": "0x80080000",
        "comment": "Load address of 'mem_std' (0x80080000) into a0."
      },
      {
        "asm": "la   x11, mem_sec",
        "op": "la",
        "rd": 11,
        "imm": "0x80080040",
        "comment": "Load address of 'mem_sec' (0x80080040) into a1."
      },
      {
        "asm": "li   x1, 0x1122334455667788",
        "op": "li",
        "rd": 1,
        "imm": "0x1122334455667788",
        "comment": "LI loads constant into ra and clears taint."
      },
      {
        "asm": "sencd   x1, 0(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 1,
        "comment": "SENCD -> encrypted store from ra."
      },
      {
        "asm": "sencd   x1, 0(x11)",
        "op": "sencd",
        "rs1": 11,
        "rs2": 1,
        "comment": "SENCD -> encrypted store from ra."
      },
      {
        "asm": "li   x5, 0xFFFFFFFFFFFFFF80",
        "op": "li",
        "rd": 5,
        "imm": "0xFFFFFFFFFFFFFF80",
        "comment": "-128 in byte"
      },
      {
        "asm": "sencb   x5, 0(x10)",
        "op": "sencb",
        "rs1": 10,
        "rs2": 5,
        "comment": "SENCB -> encrypted store from t0."
      },
      {
        "asm": "sencb  x5, 0(x11)",
        "op": "sencb",
        "rs1": 11,
        "rs2": 5,
        "comment": "SENCB -> encrypted store from t0."
      },
      {
        "asm": "lencb   x6, 0(x10)",
        "op": "lencb",
        "rd": 6,
        "rs1": 10,
        "comment": "LENCB -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencb  x7, 0(x10)",
        "op": "lencb",
        "rd": 7,
        "rs1": 10,
        "comment": "LENCB -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li   x5, 0x00000000000000FF",
        "op": "li",
        "rd": 5,
        "imm": "0x00000000000000FF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencb   x5, 1(x10)",
        "op": "sencb",
        "rs1": 10,
        "rs2": 5,
        "comment": "SENCB -> encrypted store from t0."
      },
      {
        "asm": "sencb  x5, 1(x11)",
        "op": "sencb",
        "rs1": 11,
        "rs2": 5,
        "comment": "SENCB -> encrypted store from t0."
      },
      {
        "asm": "lencbu  x6, 1(x10)",
        "op": "lencbu",
        "rd": 6,
        "rs1": 10,
        "comment": "LENCBU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencbu x7, 1(x10)",
        "op": "lencbu",
        "rd": 7,
        "rs1": 10,
        "comment": "LENCBU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li   x5, 0xFFFF8001FFFFFFFF",
        "op": "li",
        "rd": 5,
        "imm": "0xFFFF8001FFFFFFFF",
        "comment": "contains 0x8001 pattern"
      },
      {
        "asm": "sench   x5, 2(x10)",
        "op": "sench",
        "rs1": 10,
        "rs2": 5,
        "comment": "SENCH -> encrypted store from t0."
      },
      {
        "asm": "sench  x5, 2(x11)",
        "op": "sench",
        "rs1": 11,
        "rs2": 5,
        "comment": "SENCH -> encrypted store from t0."
      },
      {
        "asm": "lench   x6, 2(x10)",
        "op": "lench",
        "rd": 6,
        "rs1": 10,
        "comment": "LENCH -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lench  x7, 2(x10)",
        "op": "lench",
        "rd": 7,
        "rs1": 10,
        "comment": "LENCH -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li   x5, 0x000000000000FFFF",
        "op": "li",
        "rd": 5,
        "imm": "0x000000000000FFFF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sench   x5, 4(x10)",
        "op": "sench",
        "rs1": 10,
        "rs2": 5,
        "comment": "SENCH -> encrypted store from t0."
      },
      {
        "asm": "sench  x5, 4(x11)",
        "op": "sench",
        "rs1": 11,
        "rs2": 5,
        "comment": "SENCH -> encrypted store from t0."
      },
      {
        "asm": "lenchu  x6, 4(x10)",
        "op": "lenchu",
        "rd": 6,
        "rs1": 10,
        "comment": "LENCHU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lenchu x7, 4(x10)",
        "op": "lenchu",
        "rd": 7,
        "rs1": 10,
        "comment": "LENCHU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li   x5, 0xDEADBEEF",
        "op": "li",
        "rd": 5,
        "imm": "0xDEADBEEF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw   x5, 8(x10)",
        "op": "sencw",
        "rs1": 10,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "sencw  x5, 8(x11)",
        "op": "sencw",
        "rs1": 11,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "lencw  x6, 8(x10)",
        "op": "lencw",
        "rd": 6,
        "rs1": 10,
        "comment": "LENCW -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencw  x7, 8(x10)",
        "op": "lencw",
        "rd": 7,
        "rs1": 10,
        "comment": "LENCW -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li   x5, 0x0123456789ABCDEF",
        "op": "li",
        "rd": 5,
        "imm": "0x0123456789ABCDEF",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencd   x5, 16(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 5,
        "comment": "SENCD -> encrypted store from t0."
      }
    ]
  },
  {
    "id": "suite_03_base_alu_shift_stress",
    "title": "[03/57] base_alu_shift_stress (32 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Verifies RV64 ALU/shift arithmetic remains untainted on clean operands.",
    "initMem": {},
    "ctLines": {},
    "steps": [
      {
        "asm": "li   t0, 0x7fffffffffffffff",
        "op": "li",
        "rd": 5,
        "imm": "0x7fffffffffffffff",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "addi t1, t0, 1",
        "op": "addi",
        "rd": 6,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "li   t2, 0x8000000000000000",
        "op": "li",
        "rd": 7,
        "imm": "0x8000000000000000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sub  t3, t1, t0",
        "op": "add",
        "rd": 28,
        "rs1": 6,
        "rs2": 5,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "li   t4, 1",
        "op": "li",
        "rd": 29,
        "imm": "1",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "li   t0, 0x000000007fffffff",
        "op": "li",
        "rd": 5,
        "imm": "0x000000007fffffff",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "addiw t1, t0, 1",
        "op": "addi",
        "rd": 6,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "li   t2, 0xffffffff80000000",
        "op": "li",
        "rd": 7,
        "imm": "0xffffffff80000000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "subw t3, t1, t0",
        "op": "add",
        "rd": 28,
        "rs1": 6,
        "rs2": 5,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "li   t4, 1",
        "op": "li",
        "rd": 29,
        "imm": "1",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "li   t0, -1",
        "op": "li",
        "rd": 5,
        "imm": "-1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 1",
        "op": "li",
        "rd": 6,
        "imm": "1",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "slt  t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t3, 1",
        "op": "li",
        "rd": 28,
        "imm": "1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sltu t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t0, 0x0f0f0f0f0f0f0f0f",
        "op": "li",
        "rd": 5,
        "imm": "0x0f0f0f0f0f0f0f0f",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 0xf0f0f0f0f0f0f0f0",
        "op": "li",
        "rd": 6,
        "imm": "0xf0f0f0f0f0f0f0f0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "or   t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t3, -1",
        "op": "li",
        "rd": 28,
        "imm": "-1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "and  t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "xor  t2, t0, t3",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 28,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t0, 0x8000000000000001",
        "op": "li",
        "rd": 5,
        "imm": "0x8000000000000001",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "srai t1, t0, 4",
        "op": "addi",
        "rd": 6,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "li   t2, 0xf800000000000000",
        "op": "li",
        "rd": 7,
        "imm": "0xf800000000000000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "srli t1, t0, 4",
        "op": "addi",
        "rd": 6,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "li   t2, 0x0800000000000000",
        "op": "li",
        "rd": 7,
        "imm": "0x0800000000000000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li   t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "slli t1, t0, 63",
        "op": "addi",
        "rd": 6,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "li   t2, 0x8000000000000000",
        "op": "li",
        "rd": 7,
        "imm": "0x8000000000000000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li   t0, 0x0000000080000000",
        "op": "li",
        "rd": 5,
        "imm": "0x0000000080000000",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t2, 0xffffffffc0000000",
        "op": "li",
        "rd": 7,
        "imm": "0xffffffffc0000000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li   t2, 0x0000000040000000",
        "op": "li",
        "rd": 7,
        "imm": "0x0000000040000000",
        "comment": "LI loads constant into t2 and clears taint."
      }
    ]
  },
  {
    "id": "suite_04_base_branch_loop_control",
    "title": "[04/57] base_branch_loop_control (19 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Verifies branch and loop control flow on baseline non-sensitive data.",
    "initMem": {},
    "ctLines": {},
    "steps": [
      {
        "asm": "addi sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd   ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "li   t0, -5",
        "op": "li",
        "rd": 5,
        "imm": "-5",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 5",
        "op": "li",
        "rd": 6,
        "imm": "5",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li   s0, 0",
        "op": "li",
        "rd": 8,
        "imm": "0",
        "comment": "LI loads constant into s0 and clears taint."
      },
      {
        "asm": "li   s1, 4",
        "op": "li",
        "rd": 9,
        "imm": "4",
        "comment": "LI loads constant into s1 and clears taint."
      },
      {
        "asm": "li   s2, 1",
        "op": "li",
        "rd": 18,
        "imm": "1",
        "comment": "LI loads constant into s2 and clears taint."
      },
      {
        "asm": "add  s0, s0, s2",
        "op": "add",
        "rd": 8,
        "rs1": 8,
        "rs2": 18,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi s2, s2, 1",
        "op": "addi",
        "rd": 18,
        "rs1": 18,
        "comment": "Propagates rs1 taint to s2."
      },
      {
        "asm": "li   t0, 5",
        "op": "li",
        "rd": 5,
        "imm": "5",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "addi s1, s1, -1",
        "op": "addi",
        "rd": 9,
        "rs1": 9,
        "comment": "Propagates rs1 taint to s1."
      },
      {
        "asm": "li   t0, 40",
        "op": "li",
        "rd": 5,
        "imm": "40",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "mv   a0, s0",
        "op": "addi",
        "rd": 10,
        "rs1": 8,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "li   t0, 50",
        "op": "li",
        "rd": 5,
        "imm": "50",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "ld   ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "addi a0, a0, 10",
        "op": "addi",
        "rd": 10,
        "rs1": 10,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_05_base_cache_hit_miss_stride",
    "title": "[05/57] base_cache_hit_miss_stride (16 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Exercises baseline D-Cache hit/miss stride behavior without sensitivity.",
    "initMem": {},
    "ctLines": {},
    "steps": [
      {
        "asm": "la   s0, stride_arr",
        "op": "la",
        "rd": 8,
        "imm": "0x80140000",
        "comment": "Load address of 'stride_arr' (0x80140000) into s0."
      },
      {
        "asm": "li   t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 16",
        "op": "li",
        "rd": 6,
        "imm": "16",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "mv   t2, s0",
        "op": "addi",
        "rd": 7,
        "rs1": 8,
        "comment": "Propagates rs1 taint to t2."
      },
      {
        "asm": "addi t3, t0, 0x100",
        "op": "addi",
        "rd": 28,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "sd   t3, 0(t2)",
        "op": "sd",
        "rs1": 7,
        "rs2": 28,
        "comment": "Standard sd of t3."
      },
      {
        "asm": "addi t2, t2, 64",
        "op": "addi",
        "rd": 7,
        "rs1": 7,
        "comment": "Propagates rs1 taint to t2."
      },
      {
        "asm": "addi t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "li   t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "mv   t2, s0",
        "op": "addi",
        "rd": 7,
        "rs1": 8,
        "comment": "Propagates rs1 taint to t2."
      },
      {
        "asm": "ld   t4, 0(t2)",
        "op": "ld",
        "rd": 29,
        "rs1": 7,
        "comment": "Standard load ld clears t4 taint."
      },
      {
        "asm": "addi t3, t0, 0x100",
        "op": "addi",
        "rd": 28,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi t2, t2, 64",
        "op": "addi",
        "rd": 7,
        "rs1": 7,
        "comment": "Propagates rs1 taint to t2."
      },
      {
        "asm": "addi t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_06_base_mul_div_edge",
    "title": "[06/57] base_mul_div_edge (20 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Tests M-extension MUL/DIV edge cases on clean GPRs.",
    "initMem": {},
    "ctLines": {},
    "steps": [
      {
        "asm": "li   t0, -7",
        "op": "li",
        "rd": 5,
        "imm": "-7",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 9",
        "op": "li",
        "rd": 6,
        "imm": "9",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "mul  t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t3, -63",
        "op": "li",
        "rd": 28,
        "imm": "-63",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t3, -1",
        "op": "li",
        "rd": 28,
        "imm": "-1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t0, -29",
        "op": "li",
        "rd": 5,
        "imm": "-29",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 5",
        "op": "li",
        "rd": 6,
        "imm": "5",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li   t3, -5",
        "op": "li",
        "rd": 28,
        "imm": "-5",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t3, -4",
        "op": "li",
        "rd": 28,
        "imm": "-4",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t0, 29",
        "op": "li",
        "rd": 5,
        "imm": "29",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 5",
        "op": "li",
        "rd": 6,
        "imm": "5",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li   t3, 5",
        "op": "li",
        "rd": 28,
        "imm": "5",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t3, 4",
        "op": "li",
        "rd": 28,
        "imm": "4",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t0, 123",
        "op": "li",
        "rd": 5,
        "imm": "123",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, 0",
        "op": "li",
        "rd": 6,
        "imm": "0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li   t3, -1",
        "op": "li",
        "rd": 28,
        "imm": "-1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t0, 0x8000000000000000",
        "op": "li",
        "rd": 5,
        "imm": "0x8000000000000000",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t1, -1",
        "op": "li",
        "rd": 6,
        "imm": "-1",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_07_base_std_load_sign_zero",
    "title": "[07/57] base_std_load_sign_zero (27 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Verifies LB/LH/LW/LD/LBU/LHU/LWU sign and zero extension on .data.",
    "initMem": {
      "0x80140000": 33521536,
      "0x80140004": 1442709633
    },
    "ctLines": {},
    "steps": [
      {
        "asm": "la   s0, test_dw",
        "op": "la",
        "rd": 8,
        "imm": "0x80140000",
        "comment": "Load address of 'test_dw' (0x80140000) into s0."
      },
      {
        "asm": "lb   t0, 0(s0)",
        "op": "lb",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lb clears t0 taint."
      },
      {
        "asm": "li   t1, -128",
        "op": "li",
        "rd": 6,
        "imm": "-128",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lbu  t0, 0(s0)",
        "op": "lbu",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lbu clears t0 taint."
      },
      {
        "asm": "li   t1, 0x80",
        "op": "li",
        "rd": 6,
        "imm": "0x80",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lb   t0, 1(s0)",
        "op": "lb",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lb clears t0 taint."
      },
      {
        "asm": "li   t1, 0x7f",
        "op": "li",
        "rd": 6,
        "imm": "0x7f",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lb   t0, 2(s0)",
        "op": "lb",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lb clears t0 taint."
      },
      {
        "asm": "li   t1, -1",
        "op": "li",
        "rd": 6,
        "imm": "-1",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lbu  t0, 2(s0)",
        "op": "lbu",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lbu clears t0 taint."
      },
      {
        "asm": "li   t1, 0xff",
        "op": "li",
        "rd": 6,
        "imm": "0xff",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lh   t0, 2(s0)",
        "op": "lh",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lh clears t0 taint."
      },
      {
        "asm": "li   t1, 0x01ff",
        "op": "li",
        "rd": 6,
        "imm": "0x01ff",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lh   t0, 4(s0)",
        "op": "lh",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lh clears t0 taint."
      },
      {
        "asm": "li   t1, 0x0081",
        "op": "li",
        "rd": 6,
        "imm": "0x0081",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lh   t0, 6(s0)",
        "op": "lh",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lh clears t0 taint."
      },
      {
        "asm": "li   t1, 0x55fe",
        "op": "li",
        "rd": 6,
        "imm": "0x55fe",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lw   t0, 0(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lw clears t0 taint."
      },
      {
        "asm": "li   t1, 0x01ff7f80",
        "op": "li",
        "rd": 6,
        "imm": "0x01ff7f80",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lw   t0, 4(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lw clears t0 taint."
      },
      {
        "asm": "li   t1, 0x55fe0081",
        "op": "li",
        "rd": 6,
        "imm": "0x55fe0081",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lwu  t0, 4(s0)",
        "op": "lwu",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load lwu clears t0 taint."
      },
      {
        "asm": "li   t1, 0x0000000055fe0081",
        "op": "li",
        "rd": 6,
        "imm": "0x0000000055fe0081",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "ld   t0, 0(s0)",
        "op": "ld",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load ld clears t0 taint."
      },
      {
        "asm": "li   t1, 0x55fe008101ff7f80",
        "op": "li",
        "rd": 6,
        "imm": "0x55fe008101ff7f80",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_08_base_std_store_byte_lanes",
    "title": "[08/57] base_std_store_byte_lanes (17 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Verifies SB/SH/SW/SD byte-lane writes in standard memory.",
    "initMem": {
      "0x80140000": 0,
      "0x80140004": 0
    },
    "ctLines": {},
    "steps": [
      {
        "asm": "la   s0, store_buf",
        "op": "la",
        "rd": 8,
        "imm": "0x80140000",
        "comment": "Load address of 'store_buf' (0x80140000) into s0."
      },
      {
        "asm": "li   t0, 0x1122334455667788",
        "op": "li",
        "rd": 5,
        "imm": "0x1122334455667788",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sd   t0, 0(s0)",
        "op": "sd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Standard sd of t0."
      },
      {
        "asm": "li   t1, 0xaa",
        "op": "li",
        "rd": 6,
        "imm": "0xaa",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sb   t1, 3(s0)",
        "op": "sb",
        "rs1": 8,
        "rs2": 6,
        "comment": "Standard sb of t1."
      },
      {
        "asm": "ld   t2, 0(s0)",
        "op": "ld",
        "rd": 7,
        "rs1": 8,
        "comment": "Standard load ld clears t2 taint."
      },
      {
        "asm": "li   t3, 0x11223344aa667788",
        "op": "li",
        "rd": 28,
        "imm": "0x11223344aa667788",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t1, 0xbbcc",
        "op": "li",
        "rd": 6,
        "imm": "0xbbcc",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sh   t1, 4(s0)",
        "op": "sh",
        "rs1": 8,
        "rs2": 6,
        "comment": "Standard sh of t1."
      },
      {
        "asm": "ld   t2, 0(s0)",
        "op": "ld",
        "rd": 7,
        "rs1": 8,
        "comment": "Standard load ld clears t2 taint."
      },
      {
        "asm": "li   t3, 0x1122bbccaa667788",
        "op": "li",
        "rd": 28,
        "imm": "0x1122bbccaa667788",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li   t1, 0xdeadbeef",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbeef",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sw   t1, 0(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 6,
        "comment": "Standard sw of t1."
      },
      {
        "asm": "ld   t2, 0(s0)",
        "op": "ld",
        "rd": 7,
        "rs1": 8,
        "comment": "Standard load ld clears t2 taint."
      },
      {
        "asm": "li   t3, 0x1122bbccdeadbeef",
        "op": "li",
        "rd": 28,
        "imm": "0x1122bbccdeadbeef",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_09_rot_key_derivation",
    "title": "[09/57] rot_key_derivation (16 steps)",
    "category": "Suite: group_a_baseline",
    "summary": "Verifies RoT -> Key Manager startup KDF unlocks ASCON decrypt of .ciphertext_space.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "li",
        "rd": 7,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t3, 0xcafef00d",
        "op": "li",
        "rd": 28,
        "imm": "0xcafef00d",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sencw  t3, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 28,
        "comment": "SENCW -> encrypted store from t3."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s10, mcause",
        "op": "csrrw",
        "rd": 26,
        "rs1": 0,
        "comment": "CSR op updates/clears s10."
      },
      {
        "asm": "csrr   t0, mepc",
        "op": "csrrw",
        "rd": 5,
        "rs1": 0,
        "comment": "CSR op updates/clears t0."
      },
      {
        "asm": "addi   t0, t0, 4",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "csrw   mepc, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_10_lenc_auth_fail_recovery",
    "title": "[10/57] lenc_auth_fail_recovery (25 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Tampers tag/CT and verifies mcause=26 trap fires, rd is NOT written, and core recovers.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "la     s0, ct3",
        "op": "la",
        "rd": 8,
        "imm": "0x80080080",
        "comment": "Load address of 'ct3' (0x80080080) into s0."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 1",
        "op": "li",
        "rd": 28,
        "imm": "1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t3, 26",
        "op": "li",
        "rd": 28,
        "imm": "26",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "la     s0, ct4",
        "op": "la",
        "rd": 8,
        "imm": "0x800800c0",
        "comment": "Load address of 'ct4' (0x800800c0) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t3, 1",
        "op": "li",
        "rd": 28,
        "imm": "1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   s8, s8, 4",
        "op": "addi",
        "rd": 24,
        "rs1": 24,
        "comment": "Propagates rs1 taint to s8."
      },
      {
        "asm": "csrw   mepc, s8",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_11_lenc_byte_unsigned_signed",
    "title": "[11/57] lenc_byte_unsigned_signed (19 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Verifies LENCB (sign-extended) vs LENCBU (zero-extended) across real decrypted bytes.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencb  t0, 0(s0)",
        "op": "lencb",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCB -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, -32",
        "op": "li",
        "rd": 6,
        "imm": "-32",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 0(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xe0",
        "op": "li",
        "rd": 6,
        "imm": "0xe0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencb  t0, 1(s0)",
        "op": "lencb",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCB -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, -66",
        "op": "li",
        "rd": 6,
        "imm": "-66",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 1(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xbe",
        "op": "li",
        "rd": 6,
        "imm": "0xbe",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 2(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xad",
        "op": "li",
        "rd": 6,
        "imm": "0xad",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 3(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xde",
        "op": "li",
        "rd": 6,
        "imm": "0xde",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 60(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xaf",
        "op": "li",
        "rd": 6,
        "imm": "0xaf",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 63(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xde",
        "op": "li",
        "rd": 6,
        "imm": "0xde",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_12_lenc_cache_hit_after_miss",
    "title": "[12/57] lenc_cache_hit_after_miss (13 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Verifies LENC* miss decrypts once (102 cyc) and subsequent LENC* hits at 0 crypto cycles.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencbu t0, 4(s0)",
        "op": "lencbu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xa1",
        "op": "li",
        "rd": 6,
        "imm": "0xa1",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lenchu t0, 8(s0)",
        "op": "lenchu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCHU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xbea2",
        "op": "li",
        "rd": 6,
        "imm": "0xbea2",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencw  t0, 12(s0)",
        "op": "lencw",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCW -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffdeadbea3",
        "op": "li",
        "rd": 6,
        "imm": "0xffffffffdeadbea3",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd  t0, 56(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbeafdeadbeae",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbeafdeadbeae",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_13_lenc_doubleword_64bit",
    "title": "[13/57] lenc_doubleword_64bit (19 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Verifies 64-bit LENCD decrypted load and register taint propagation.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencd t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea1deadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbea1deadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 8(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea3deadbea2",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbea3deadbea2",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 16(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea5deadbea4",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbea5deadbea4",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 24(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea7deadbea6",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbea7deadbea6",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 32(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea9deadbea8",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbea9deadbea8",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 40(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbeabdeadbeaa",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbeabdeadbeaa",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 48(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbeaddeadbeac",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbeaddeadbeac",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencd t0, 56(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbeafdeadbeae",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbeafdeadbeae",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_14_lenc_half_unsigned_signed",
    "title": "[14/57] lenc_half_unsigned_signed (15 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Verifies LENCH (sign-extended) vs LENCHU (zero-extended) on real decrypted halfwords.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lench  t0, 0(s0)",
        "op": "lench",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCH -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffffffbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xffffffffffffbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lenchu t0, 0(s0)",
        "op": "lenchu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCHU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0x000000000000bee0",
        "op": "li",
        "rd": 6,
        "imm": "0x000000000000bee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lench  t0, 2(s0)",
        "op": "lench",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCH -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffffffdead",
        "op": "li",
        "rd": 6,
        "imm": "0xffffffffffffdead",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lenchu t0, 2(s0)",
        "op": "lenchu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCHU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0x000000000000dead",
        "op": "li",
        "rd": 6,
        "imm": "0x000000000000dead",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lenchu t0, 4(s0)",
        "op": "lenchu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCHU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xbea1",
        "op": "li",
        "rd": 6,
        "imm": "0xbea1",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lenchu t0, 62(s0)",
        "op": "lenchu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCHU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdead",
        "op": "li",
        "rd": 6,
        "imm": "0xdead",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_15_lenc_multi_block_reverse_stride",
    "title": "[15/57] lenc_multi_block_reverse_stride (11 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Exercises LENC* across multiple 64B cache blocks in reverse address order.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct5",
        "op": "la",
        "rd": 8,
        "imm": "0x80080100",
        "comment": "Load address of 'ct5' (0x80080100) into s0."
      },
      {
        "asm": "li   t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "addi   s0, s0, -64",
        "op": "addi",
        "rd": 8,
        "rs1": 8,
        "comment": "ct4"
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "addi   s0, s0, -128",
        "op": "addi",
        "rd": 8,
        "rs1": 8,
        "comment": "ct2"
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "addi   s0, s0, -64",
        "op": "addi",
        "rd": 8,
        "rs1": 8,
        "comment": "ct1"
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_16_lenc_word_unsigned_signed",
    "title": "[16/57] lenc_word_unsigned_signed (11 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Verifies LENCW (0xffffffffdeadbee0) vs LENCWU (0x00000000deadbee0) on real ct1.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencw  t0, 0(s0)",
        "op": "lencw",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCW -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xffffffffdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0x00000000deadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0x00000000deadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencw  t0, 60(s0)",
        "op": "lencw",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCW -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffdeadbeaf",
        "op": "li",
        "rd": 6,
        "imm": "0xffffffffdeadbeaf",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencwu t2, 60(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0x00000000deadbeaf",
        "op": "li",
        "rd": 28,
        "imm": "0x00000000deadbeaf",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_17_lenc_x0_destination_sink",
    "title": "[17/57] lenc_x0_destination_sink (6 steps)",
    "category": "Suite: group_b_lenc",
    "summary": "Verifies lencd x0 still authenticates (traps on bad tag) while x0 stays 0 and untainted.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu x0, 0(s0)",
        "op": "lencwu",
        "rd": 0,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into zero and marks sensitive."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_18_gpr_branch_compare_on_decrypted",
    "title": "[18/57] gpr_branch_compare_on_decrypted (9 steps)",
    "category": "Suite: group_c_gpr",
    "summary": "Verifies branches comparing decrypted sensitive GPRs execute without false traps.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "0xdeadbee0"
      },
      {
        "asm": "lencwu t1, 4(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "0xdeadbea1"
      },
      {
        "asm": "lencw  t2, 0(s0)",
        "op": "lencw",
        "rd": 7,
        "rs1": 8,
        "comment": "negative 64-bit"
      },
      {
        "asm": "li     t3, 0",
        "op": "li",
        "rd": 28,
        "imm": "0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "slt    t4, t2, t3",
        "op": "add",
        "rd": 29,
        "rs1": 7,
        "rs2": 28,
        "comment": "Propagates rs1|rs2 taint to t4."
      },
      {
        "asm": "li     t5, 1",
        "op": "li",
        "rd": 30,
        "imm": "1",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_19_gpr_callee_caller_abi_flow",
    "title": "[19/57] gpr_callee_caller_abi_flow (22 steps)",
    "category": "Suite: group_c_gpr",
    "summary": "Traces taint propagation across function call/return ABI registers.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "addi sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd   ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "la     t0, ct1",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into t0."
      },
      {
        "asm": "lencwu a0, 0(t0)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 5,
        "comment": "LENCWU -> decrypts/loads into a0 and marks sensitive."
      },
      {
        "asm": "lencwu a1, 4(t0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 5,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "li     t1, 0x46",
        "op": "li",
        "rd": 6,
        "imm": "0x46",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "xor    s0, a0, a1",
        "op": "add",
        "rd": 8,
        "rs1": 10,
        "rs2": 11,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi   a0, s0, 5",
        "op": "addi",
        "rd": 10,
        "rs1": 8,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "li s0, 0",
        "op": "li",
        "rd": 8,
        "imm": "0",
        "comment": "LI loads constant into s0 and clears taint."
      },
      {
        "asm": "li s1, 0",
        "op": "li",
        "rd": 9,
        "imm": "0",
        "comment": "LI loads constant into s1 and clears taint."
      },
      {
        "asm": "li s2, 0",
        "op": "li",
        "rd": 18,
        "imm": "0",
        "comment": "LI loads constant into s2 and clears taint."
      },
      {
        "asm": "li s3, 0",
        "op": "li",
        "rd": 19,
        "imm": "0",
        "comment": "LI loads constant into s3 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li s0, 0",
        "op": "li",
        "rd": 8,
        "imm": "0",
        "comment": "LI loads constant into s0 and clears taint."
      },
      {
        "asm": "li s1, 0",
        "op": "li",
        "rd": 9,
        "imm": "0",
        "comment": "LI loads constant into s1 and clears taint."
      },
      {
        "asm": "li s2, 0",
        "op": "li",
        "rd": 18,
        "imm": "0",
        "comment": "LI loads constant into s2 and clears taint."
      },
      {
        "asm": "li s3, 0",
        "op": "li",
        "rd": 19,
        "imm": "0",
        "comment": "LI loads constant into s3 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_20_gpr_chain_alu_propagation",
    "title": "[20/57] gpr_chain_alu_propagation (10 steps)",
    "category": "Suite: group_c_gpr",
    "summary": "Verifies multi-hop ALU/shift taint propagation through gpr_sens_q.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "t1 = 0xdeadbee0"
      },
      {
        "asm": "addi   t2, t1, 0x10",
        "op": "addi",
        "rd": 7,
        "rs1": 6,
        "comment": "t2 = 0xdeadbef0"
      },
      {
        "asm": "xor    t3, t2, t1",
        "op": "add",
        "rd": 28,
        "rs1": 7,
        "rs2": 6,
        "comment": "t3 = 0x00000010"
      },
      {
        "asm": "slli   t4, t3, 4",
        "op": "addi",
        "rd": 29,
        "rs1": 28,
        "comment": "t4 = 0x00000100"
      },
      {
        "asm": "sub    t5, t2, t4",
        "op": "add",
        "rd": 30,
        "rs1": 7,
        "rs2": 29,
        "comment": "t5 = 0xdeadbdf0"
      },
      {
        "asm": "ori    t6, t5, 0xf",
        "op": "addi",
        "rd": 31,
        "rs1": 30,
        "comment": "t6 = 0xdeadbdff"
      },
      {
        "asm": "li     t0, 0xdeadbdff",
        "op": "li",
        "rd": 5,
        "imm": "0xdeadbdff",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_21_gpr_full_regfile_sweep",
    "title": "[21/57] gpr_full_regfile_sweep (32 steps)",
    "category": "Suite: group_c_gpr",
    "summary": "Sweeps sensitivity tracking across x1..x31.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "addi sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd   ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd   s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard sd of s0."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu x5, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "x5 = 0xdeadbee0"
      },
      {
        "asm": "li     x6, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "mv     x7, x5",
        "op": "addi",
        "rd": 7,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t2."
      },
      {
        "asm": "mv     x8, x7",
        "op": "addi",
        "rd": 8,
        "rs1": 7,
        "comment": "Propagates rs1 taint to s0."
      },
      {
        "asm": "mv     x9, x8",
        "op": "addi",
        "rd": 9,
        "rs1": 8,
        "comment": "Propagates rs1 taint to s1."
      },
      {
        "asm": "mv     x10, x9",
        "op": "addi",
        "rd": 10,
        "rs1": 9,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "mv     x11, x10",
        "op": "addi",
        "rd": 11,
        "rs1": 10,
        "comment": "Propagates rs1 taint to a1."
      },
      {
        "asm": "mv     x12, x11",
        "op": "addi",
        "rd": 12,
        "rs1": 11,
        "comment": "Propagates rs1 taint to a2."
      },
      {
        "asm": "mv     x13, x12",
        "op": "addi",
        "rd": 13,
        "rs1": 12,
        "comment": "Propagates rs1 taint to a3."
      },
      {
        "asm": "mv     x14, x13",
        "op": "addi",
        "rd": 14,
        "rs1": 13,
        "comment": "Propagates rs1 taint to a4."
      },
      {
        "asm": "mv     x15, x14",
        "op": "addi",
        "rd": 15,
        "rs1": 14,
        "comment": "Propagates rs1 taint to a5."
      },
      {
        "asm": "mv     x16, x15",
        "op": "addi",
        "rd": 16,
        "rs1": 15,
        "comment": "Propagates rs1 taint to a6."
      },
      {
        "asm": "mv     x17, x16",
        "op": "addi",
        "rd": 17,
        "rs1": 16,
        "comment": "Propagates rs1 taint to a7."
      },
      {
        "asm": "mv     x18, x17",
        "op": "addi",
        "rd": 18,
        "rs1": 17,
        "comment": "Propagates rs1 taint to s2."
      },
      {
        "asm": "mv     x19, x18",
        "op": "addi",
        "rd": 19,
        "rs1": 18,
        "comment": "Propagates rs1 taint to s3."
      },
      {
        "asm": "mv     x20, x19",
        "op": "addi",
        "rd": 20,
        "rs1": 19,
        "comment": "Propagates rs1 taint to s4."
      },
      {
        "asm": "mv     x21, x20",
        "op": "addi",
        "rd": 21,
        "rs1": 20,
        "comment": "Propagates rs1 taint to s5."
      },
      {
        "asm": "mv     x22, x21",
        "op": "addi",
        "rd": 22,
        "rs1": 21,
        "comment": "Propagates rs1 taint to s6."
      },
      {
        "asm": "mv     x23, x22",
        "op": "addi",
        "rd": 23,
        "rs1": 22,
        "comment": "Propagates rs1 taint to s7."
      },
      {
        "asm": "mv     x24, x23",
        "op": "addi",
        "rd": 24,
        "rs1": 23,
        "comment": "Propagates rs1 taint to s8."
      },
      {
        "asm": "mv     x25, x24",
        "op": "addi",
        "rd": 25,
        "rs1": 24,
        "comment": "Propagates rs1 taint to s9."
      },
      {
        "asm": "mv     x26, x25",
        "op": "addi",
        "rd": 26,
        "rs1": 25,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "mv     x27, x26",
        "op": "addi",
        "rd": 27,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s11."
      },
      {
        "asm": "mv     x28, x27",
        "op": "addi",
        "rd": 28,
        "rs1": 27,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "mv     x29, x28",
        "op": "addi",
        "rd": 29,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "mv     x30, x29",
        "op": "addi",
        "rd": 30,
        "rs1": 29,
        "comment": "Propagates rs1 taint to t5."
      },
      {
        "asm": "mv     x31, x30",
        "op": "addi",
        "rd": 31,
        "rs1": 30,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "ld",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load ld clears s0 taint."
      }
    ]
  },
  {
    "id": "suite_22_gpr_mispredict_flush_recovery",
    "title": "[22/57] gpr_mispredict_flush_recovery (9 steps)",
    "category": "Suite: group_c_gpr",
    "summary": "Verifies speculatively flushed instructions never corrupt committed gpr_sens_q.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "0xdeadbee0"
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 42",
        "op": "li",
        "rd": 7,
        "imm": "42",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t2, 999",
        "op": "li",
        "rd": 7,
        "imm": "999",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "addi   t2, t2, 1",
        "op": "addi",
        "rd": 7,
        "rs1": 7,
        "comment": "Propagates rs1 taint to t2."
      },
      {
        "asm": "li     t3, 42",
        "op": "li",
        "rd": 28,
        "imm": "42",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_23_gpr_overwrite_sanitization",
    "title": "[23/57] gpr_overwrite_sanitization (12 steps)",
    "category": "Suite: group_c_gpr",
    "summary": "Verifies standard LW/LUI/XOR/SUB overwrite clears register sensitivity.",
    "initMem": {
      "0x80140000": 305419896,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "li     t0, 0xdeadbee0",
        "op": "li",
        "rd": 5,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     s1, std_val",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'std_val' (0x80140000) into s1."
      },
      {
        "asm": "lw     a1, 0(s1)",
        "op": "lw",
        "rd": 11,
        "rs1": 9,
        "comment": "Standard load lw clears a1 taint."
      },
      {
        "asm": "li     t0, 0x12345678",
        "op": "li",
        "rd": 5,
        "imm": "0x12345678",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "lui    a1, 0x12345",
        "op": "lui",
        "rd": 11,
        "imm": "0x12345",
        "comment": "LUI loads constant into a1 and clears taint."
      },
      {
        "asm": "addi   a1, a1, 0x123",
        "op": "addi",
        "rd": 11,
        "rs1": 11,
        "comment": "Propagates rs1 taint to a1."
      },
      {
        "asm": "li     t0, 0x12345123",
        "op": "li",
        "rd": 5,
        "imm": "0x12345123",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "xor    a1, a1, a1",
        "op": "xor_self",
        "rd": 11,
        "rs1": 11,
        "rs2": 11,
        "comment": "Self-canceling xor clears a1 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_24_lenc_back_to_back_stall_stress",
    "title": "[24/57] lenc_back_to_back_stall_stress (16 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Stresses back-to-back LENC* misses and LSU stall handshakes.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, ct2",
        "op": "la",
        "rd": 9,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s1."
      },
      {
        "asm": "la     s2, ct4",
        "op": "la",
        "rd": 18,
        "imm": "0x800800c0",
        "comment": "Load address of 'ct4' (0x800800c0) into s2."
      },
      {
        "asm": "la     s3, ct5",
        "op": "la",
        "rd": 19,
        "imm": "0x80080100",
        "comment": "Load address of 'ct5' (0x80080100) into s3."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "lencwu t1, 0(s1)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencwu t2, 0(s2)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 18,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "lencwu t3, 0(s3)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 19,
        "comment": "LENCWU -> decrypts/loads into t3 and marks sensitive."
      },
      {
        "asm": "lencwu t4, 4(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "lencwu t5, 4(s1)",
        "op": "lencwu",
        "rd": 30,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t5 and marks sensitive."
      },
      {
        "asm": "lencwu t6, 4(s2)",
        "op": "lencwu",
        "rd": 31,
        "rs1": 18,
        "comment": "LENCWU -> decrypts/loads into t6 and marks sensitive."
      },
      {
        "asm": "lencwu a1, 4(s3)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 19,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "li     a2, 0xdeadbee0",
        "op": "li",
        "rd": 12,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into a2 and clears taint."
      },
      {
        "asm": "li     a3, 0xdeadbea1",
        "op": "li",
        "rd": 13,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into a3 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_25_lenc_std_lw_back_to_back",
    "title": "[25/57] lenc_std_lw_back_to_back (8 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Verifies LENC* followed by normal LW does not leak sticky decrypt flags.",
    "initMem": {
      "0x80140000": 1437226410,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, std_word",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'std_word' (0x80140000) into s1."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "li",
        "rd": 7,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t3, 0x55aa55aa",
        "op": "li",
        "rd": 28,
        "imm": "0x55aa55aa",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_26_senc_all_widths_execution",
    "title": "[26/57] senc_all_widths_execution (15 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Verifies SENCB/SENCH/SENCW/SENCD stores across all byte/half/word/dword widths.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "li   t0, 0x1122334455667788",
        "op": "li",
        "rd": 5,
        "imm": "0x1122334455667788",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencd t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCD -> encrypted store from t0."
      },
      {
        "asm": "li   t1, 0xaabbccdd",
        "op": "li",
        "rd": 6,
        "imm": "0xaabbccdd",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sencw t1, 8(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 6,
        "comment": "SENCW -> encrypted store from t1."
      },
      {
        "asm": "li   t2, 0xeeff",
        "op": "li",
        "rd": 7,
        "imm": "0xeeff",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sench t2, 12(s0)",
        "op": "sench",
        "rs1": 8,
        "rs2": 7,
        "comment": "SENCH -> encrypted store from t2."
      },
      {
        "asm": "li   t3, 0x5a",
        "op": "li",
        "rd": 28,
        "imm": "0x5a",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sencb t3, 14(s0)",
        "op": "sencb",
        "rs1": 8,
        "rs2": 28,
        "comment": "SENCB -> encrypted store from t3."
      },
      {
        "asm": "lencd  t4, 0(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "lencwu t4, 8(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "lenchu t4, 12(s0)",
        "op": "lenchu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCHU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "lencbu t4, 14(s0)",
        "op": "lencbu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCBU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_27_senc_cold_miss_auth_fail",
    "title": "[27/57] senc_cold_miss_auth_fail (32 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Verifies cold SENC* write miss with tampered tag traps mcause=26.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": false
    },
    "steps": [
      {
        "asm": "addi   sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd     ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard sd of s0."
      },
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "li     s8, 0",
        "op": "li",
        "rd": 24,
        "imm": "0",
        "comment": "LI loads constant into s8 and clears taint."
      },
      {
        "asm": "la     s0, ct2",
        "op": "la",
        "rd": 8,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s0."
      },
      {
        "asm": "li     t1, 0x12345678",
        "op": "li",
        "rd": 6,
        "imm": "0x12345678",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sencw  t1, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 6,
        "comment": "SENCW -> encrypted store from t1."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, fault_senc_1",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'fault_senc_1' (0x80080000) into t0."
      },
      {
        "asm": "sencw  t1, 4(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 6,
        "comment": "SENCW -> encrypted store from t1."
      },
      {
        "asm": "li     t0, 2",
        "op": "li",
        "rd": 5,
        "imm": "2",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, fault_senc_2",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'fault_senc_2' (0x80080000) into t0."
      },
      {
        "asm": "la     s1, ct1",
        "op": "la",
        "rd": 9,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s1."
      },
      {
        "asm": "lencwu t2, 0(s1)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t0, 2",
        "op": "li",
        "rd": 5,
        "imm": "2",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "ld",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load ld clears s0 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      }
    ]
  },
  {
    "id": "suite_28_senc_cold_write_miss",
    "title": "[28/57] senc_cold_write_miss (29 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Verifies cold SENC* write miss fetches, authenticates, merges, and marks Dirty+Sensitive.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0xbeefcafe",
        "op": "li",
        "rd": 5,
        "imm": "0xbeefcafe",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 8(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 8(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencwu t2, 4(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbea1",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencwu t2, 60(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbeaf",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbeaf",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "la     s1, evict_buf",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_buf' (0x80140000) into s1."
      },
      {
        "asm": "li     t4, 0xfc0",
        "op": "li",
        "rd": 29,
        "imm": "0xfc0",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "and    t4, s0, t4",
        "op": "add",
        "rd": 29,
        "rs1": 8,
        "rs2": 29,
        "comment": "Propagates rs1|rs2 taint to t4."
      },
      {
        "asm": "add    s1, s1, t4",
        "op": "add",
        "rd": 9,
        "rs1": 9,
        "rs2": 29,
        "comment": "Propagates rs1|rs2 taint to s1."
      },
      {
        "asm": "li     t4, 0x1000",
        "op": "li",
        "rd": 29,
        "imm": "0x1000",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "li     t5, 16",
        "op": "li",
        "rd": 30,
        "imm": "16",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li     t6, 0",
        "op": "li",
        "rd": 31,
        "imm": "0",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "li     a1, 0x11110000",
        "op": "li",
        "rd": 11,
        "imm": "0x11110000",
        "comment": "LI loads constant into a1 and clears taint."
      },
      {
        "asm": "sw     a1, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard sw of a1."
      },
      {
        "asm": "add    s1, s1, t4",
        "op": "add",
        "rd": 9,
        "rs1": 9,
        "rs2": 29,
        "comment": "Propagates rs1|rs2 taint to s1."
      },
      {
        "asm": "addi   a1, a1, 1",
        "op": "addi",
        "rd": 11,
        "rs1": 11,
        "comment": "Propagates rs1 taint to a1."
      },
      {
        "asm": "addi   t6, t6, 1",
        "op": "addi",
        "rd": 31,
        "rs1": 31,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "lencwu t1, 8(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencwu t2, 60(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbeaf",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbeaf",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_29_senc_lenc_interleaved_blocks",
    "title": "[29/57] senc_lenc_interleaved_blocks (11 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Interleaves SENC* and LENC* across multiple .ciphertext_space blocks.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la   s1, ct2",
        "op": "la",
        "rd": 9,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s1."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "Load from ct1"
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0xcafebabe",
        "op": "li",
        "rd": 7,
        "imm": "0xcafebabe",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sencw  t2, 0(s1)",
        "op": "sencw",
        "rs1": 9,
        "rs2": 7,
        "comment": "Store to ct2"
      },
      {
        "asm": "lencwu t3, 4(s0)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 8,
        "comment": "Load from ct1 again"
      },
      {
        "asm": "li     t4, 0xdeadbea1",
        "op": "li",
        "rd": 29,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "lencwu t5, 0(s1)",
        "op": "lencwu",
        "rd": 30,
        "rs1": 9,
        "comment": "Verify ct2 store"
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_30_senc_lenc_miss_contention",
    "title": "[30/57] senc_lenc_miss_contention (25 steps)",
    "category": "Suite: group_d_senc",
    "summary": "Stresses concurrent SENC* and LENC* miss contention.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, ct2",
        "op": "la",
        "rd": 9,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s1."
      },
      {
        "asm": "li     t0, 0xcafebabe",
        "op": "li",
        "rd": 5,
        "imm": "0xcafebabe",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 8(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 0(s1)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencwu t2, 8(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t3 and marks sensitive."
      },
      {
        "asm": "li     t4, 0xdeadbee0",
        "op": "li",
        "rd": 29,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "la     s2, evict_buf",
        "op": "la",
        "rd": 18,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_buf' (0x80140000) into s2."
      },
      {
        "asm": "li     t5, 0xfc0",
        "op": "li",
        "rd": 30,
        "imm": "0xfc0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "and    t5, s0, t5",
        "op": "add",
        "rd": 30,
        "rs1": 8,
        "rs2": 30,
        "comment": "Propagates rs1|rs2 taint to t5."
      },
      {
        "asm": "add    s2, s2, t5",
        "op": "add",
        "rd": 18,
        "rs1": 18,
        "rs2": 30,
        "comment": "Propagates rs1|rs2 taint to s2."
      },
      {
        "asm": "li     t5, 0x1000",
        "op": "li",
        "rd": 30,
        "imm": "0x1000",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li     t6, 12",
        "op": "li",
        "rd": 31,
        "imm": "12",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "li     a1, 0",
        "op": "li",
        "rd": 11,
        "imm": "0",
        "comment": "LI loads constant into a1 and clears taint."
      },
      {
        "asm": "li     a2, 0x22220000",
        "op": "li",
        "rd": 12,
        "imm": "0x22220000",
        "comment": "LI loads constant into a2 and clears taint."
      },
      {
        "asm": "sw     a2, 0(s2)",
        "op": "sw",
        "rs1": 18,
        "rs2": 12,
        "comment": "Standard sw of a2."
      },
      {
        "asm": "add    s2, s2, t5",
        "op": "add",
        "rd": 18,
        "rs1": 18,
        "rs2": 30,
        "comment": "Propagates rs1|rs2 taint to s2."
      },
      {
        "asm": "addi   a2, a2, 1",
        "op": "addi",
        "rd": 12,
        "rs1": 12,
        "comment": "Propagates rs1 taint to a2."
      },
      {
        "asm": "addi   a1, a1, 1",
        "op": "addi",
        "rd": 11,
        "rs1": 11,
        "comment": "Propagates rs1 taint to a1."
      },
      {
        "asm": "lencwu t2, 8(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t3 and marks sensitive."
      },
      {
        "asm": "lencwu t5, 0(s1)",
        "op": "lencwu",
        "rd": 30,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t5 and marks sensitive."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_31_exc_ascon_auth_fail",
    "title": "[31/57] exc_ascon_auth_fail (32 steps)",
    "category": "Suite: group_e_cache_exceptions",
    "summary": "Verifies ASCON tag mismatch traps cleanly with mcause=26 and discards line.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": false
    },
    "steps": [
      {
        "asm": "addi   sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd     ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard sd of s0."
      },
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "trap count"
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "last mcause"
      },
      {
        "asm": "la     s0, ct2",
        "op": "la",
        "rd": 8,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s0."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, fault_auth_1",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'fault_auth_1' (0x80080000) into t0."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t3 and marks sensitive."
      },
      {
        "asm": "li     t0, 2",
        "op": "li",
        "rd": 5,
        "imm": "2",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, fault_auth_2",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'fault_auth_2' (0x80080000) into t0."
      },
      {
        "asm": "la     s1, ct1",
        "op": "la",
        "rd": 9,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s1."
      },
      {
        "asm": "lencwu t4, 0(s1)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li     t0, 2",
        "op": "li",
        "rd": 5,
        "imm": "2",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "ld",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load ld clears s0 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      }
    ]
  },
  {
    "id": "suite_32_exc_cache_load_fault",
    "title": "[32/57] exc_cache_load_fault (30 steps)",
    "category": "Suite: group_e_cache_exceptions",
    "summary": "Verifies normal load on Sensitive D$ line traps with mcause=25.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "addi   sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd     ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard sd of s0."
      },
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "trap count"
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "last mcause"
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t4, 0xdeadc0de",
        "op": "li",
        "rd": 29,
        "imm": "0xdeadc0de",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "lw     t4, 0(s0)",
        "op": "lw",
        "rd": 29,
        "rs1": 8,
        "comment": "Standard load lw clears t4 taint."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "li",
        "rd": 5,
        "imm": "25",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, fault_lw_pc",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'fault_lw_pc' (0x80080000) into t0."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "ld",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load ld clears s0 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_33_exc_cache_store_fault",
    "title": "[33/57] exc_cache_store_fault (31 steps)",
    "category": "Suite: group_e_cache_exceptions",
    "summary": "Verifies normal store on Sensitive D$ line traps with mcause=25.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "addi   sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd     ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard sd of s0."
      },
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "trap count"
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "last mcause"
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t4, 0x12345678",
        "op": "li",
        "rd": 29,
        "imm": "0x12345678",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "sw     t4, 0(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 29,
        "comment": "Standard sw of t4."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "li",
        "rd": 5,
        "imm": "25",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, fault_sw_pc",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'fault_sw_pc' (0x80080000) into t0."
      },
      {
        "asm": "lencwu t5, 0(s0)",
        "op": "lencwu",
        "rd": 30,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t5 and marks sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "li",
        "rd": 28,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "ld",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load ld clears s0 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "ld",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load ld clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_34_exc_out_of_ct_bounds",
    "title": "[34/57] exc_out_of_ct_bounds (32 steps)",
    "category": "Suite: group_e_cache_exceptions",
    "summary": "Verifies LENC*/SENC* outside [CRYPTO_CT_BASE, CRYPTO_CT_END) traps mcause=26.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 0,
      "0x80140008": 0,
      "0x8014000c": 0,
      "0x80140010": 0,
      "0x80140014": 0,
      "0x80140018": 0,
      "0x8014001c": 0,
      "0x80140020": 0,
      "0x80140024": 0,
      "0x80140028": 0,
      "0x8014002c": 0,
      "0x80140030": 0,
      "0x80140034": 0,
      "0x80140038": 0,
      "0x8014003c": 0,
      "0x80140040": 287454020,
      "0x80140044": 0,
      "0x80140048": 0,
      "0x8014004c": 0,
      "0x80140050": 0,
      "0x80140054": 0,
      "0x80140058": 0,
      "0x8014005c": 0,
      "0x80140060": 0,
      "0x80140064": 0,
      "0x80140068": 0,
      "0x8014006c": 0,
      "0x80140070": 0,
      "0x80140074": 0,
      "0x80140078": 0,
      "0x8014007c": 0,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "addi   sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd     ra, 8(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 1,
        "comment": "Standard sd of ra."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard sd of s0."
      },
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "li     s8, 0",
        "op": "li",
        "rd": 24,
        "imm": "0",
        "comment": "LI loads constant into s8 and clears taint."
      },
      {
        "asm": "la     s0, ro_oob_line",
        "op": "la",
        "rd": 8,
        "imm": "0x80140000",
        "comment": "Load address of 'ro_oob_line' (0x80140000) into s0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, oob_lenc_low",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'oob_lenc_low' (0x80080000) into t0."
      },
      {
        "asm": "la     s1, data_oob_line",
        "op": "la",
        "rd": 9,
        "imm": "0x80140040",
        "comment": "Load address of 'data_oob_line' (0x80140040) into s1."
      },
      {
        "asm": "lencwu t1, 0(s1)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t0, 2",
        "op": "li",
        "rd": 5,
        "imm": "2",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, oob_lenc_high",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'oob_lenc_high' (0x80080000) into t0."
      },
      {
        "asm": "li     t2, 0xbadc0de0",
        "op": "li",
        "rd": 7,
        "imm": "0xbadc0de0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sencw  t2, 0(s1)",
        "op": "sencw",
        "rs1": 9,
        "rs2": 7,
        "comment": "SENCW -> encrypted store from t2."
      },
      {
        "asm": "li     t0, 3",
        "op": "li",
        "rd": 5,
        "imm": "3",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, oob_senc_high",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'oob_senc_high' (0x80080000) into t0."
      },
      {
        "asm": "lw     t3, 0(s1)",
        "op": "lw",
        "rd": 28,
        "rs1": 9,
        "comment": "Standard load lw clears t3 taint."
      },
      {
        "asm": "li     t4, 0x11223344",
        "op": "li",
        "rd": 29,
        "imm": "0x11223344",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "la     s2, ct1",
        "op": "la",
        "rd": 18,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s2."
      },
      {
        "asm": "lencwu t5, 0(s2)",
        "op": "lencwu",
        "rd": 30,
        "rs1": 18,
        "comment": "LENCWU -> decrypts/loads into t5 and marks sensitive."
      },
      {
        "asm": "li     t6, 0xdeadbee0",
        "op": "li",
        "rd": 31,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "li     t0, 3",
        "op": "li",
        "rd": 5,
        "imm": "3",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_35_fpu_taint_store_violation",
    "title": "[35/57] fpu_taint_store_violation (32 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies FMV.W.X + FSW of tainted GPR traps mcause=24 via fpr_sens_q.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 287454020,
      "0x80140008": 0,
      "0x8014000c": 1072693248,
      "0x80080000": 3735928544,
      "0x80080004": 305419896,
      "0x80080008": 0,
      "0x8008000c": 0,
      "0x80080010": 0,
      "0x80080014": 0,
      "0x80080018": 0,
      "0x8008001c": 0,
      "0x80080020": 0,
      "0x80080024": 0,
      "0x80080028": 0,
      "0x8008002c": 0,
      "0x80080030": 0,
      "0x80080034": 0,
      "0x80080038": 0,
      "0x8008003c": 0
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "li     t0, 0x2000",
        "op": "li",
        "rd": 5,
        "imm": "0x2000",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "li",
        "rd": 7,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "la     s2, norm_buf",
        "op": "la",
        "rd": 18,
        "imm": "0x80140000",
        "comment": "Load address of 'norm_buf' (0x80140000) into s2."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "fmv.d.x f1, t1",
        "op": "fmv_w_x",
        "rd": 1,
        "rs1": 6,
        "isFpRd": true,
        "comment": "Moves GPR taint into f1."
      },
      {
        "asm": "fsd    f1, 0(s2)",
        "op": "fsd",
        "rs1": 18,
        "rs2": 1,
        "isFpRs2": true,
        "comment": "Standard FP fsd."
      },
      {
        "asm": "li     t0, 24",
        "op": "li",
        "rd": 5,
        "imm": "24",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "ld     t2, 0(s2)",
        "op": "ld",
        "rd": 7,
        "rs1": 18,
        "comment": "Standard load ld clears t2 taint."
      },
      {
        "asm": "li     t0, 0x1122334455667788",
        "op": "li",
        "rd": 5,
        "imm": "0x1122334455667788",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "fmv.d.x f1, t1",
        "op": "fmv_w_x",
        "rd": 1,
        "rs1": 6,
        "isFpRd": true,
        "comment": "Moves GPR taint into f1."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "fmv.x.d t3, f1",
        "op": "fmv_x_w",
        "rd": 28,
        "rs1": 1,
        "isFpRs1": true,
        "comment": "Moves FPR taint into t3."
      },
      {
        "asm": "sw     t3, 0(s2)",
        "op": "sw",
        "rs1": 18,
        "rs2": 28,
        "comment": "Standard sw of t3."
      },
      {
        "asm": "li     t0, 24",
        "op": "li",
        "rd": 5,
        "imm": "24",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "fmv.d.x f1, t1",
        "op": "fmv_w_x",
        "rd": 1,
        "rs1": 6,
        "isFpRd": true,
        "comment": "Moves GPR taint into f1."
      },
      {
        "asm": "la     s3, safe_fp_val",
        "op": "la",
        "rd": 19,
        "imm": "0x80140008",
        "comment": "Load address of 'safe_fp_val' (0x80140008) into s3."
      },
      {
        "asm": "fld    f1, 0(s3)",
        "op": "fld",
        "rd": 1,
        "rs1": 19,
        "isFpRd": true,
        "comment": "Standard FP load clears f1."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "fsd    f1, 0(s2)",
        "op": "fsd",
        "rs1": 18,
        "rs2": 1,
        "isFpRs2": true,
        "comment": "Standard FP fsd."
      },
      {
        "asm": "ld     t2, 0(s2)",
        "op": "ld",
        "rd": 7,
        "rs1": 18,
        "comment": "Standard load ld clears t2 taint."
      },
      {
        "asm": "ld     t4, 0(s3)",
        "op": "ld",
        "rd": 29,
        "rs1": 19,
        "comment": "Standard load ld clears t4 taint."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s10, mcause",
        "op": "csrrw",
        "rd": 26,
        "rs1": 0,
        "comment": "CSR op updates/clears s10."
      },
      {
        "asm": "csrr   t0, mepc",
        "op": "csrrw",
        "rd": 5,
        "rs1": 0,
        "comment": "CSR op updates/clears t0."
      },
      {
        "asm": "addi   t0, t0, 4",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      }
    ]
  },
  {
    "id": "suite_36_gpr_ex_direct_store_leak",
    "title": "[36/57] gpr_ex_direct_store_leak (30 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies direct SW/SD of LENC*-tainted GPR traps mcause=24.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 287454020,
      "0x80140008": 3723427584,
      "0x8014000c": 2578103244,
      "0x80140010": 305419896,
      "0x80140014": 0,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'scratch_mem' (0x80140000) into s1."
      },
      {
        "asm": "ld     s2, 0(s1)",
        "op": "ld",
        "rd": 18,
        "rs1": 9,
        "comment": "Standard load ld clears s2 taint."
      },
      {
        "asm": "sb     a1, 0(s1)",
        "op": "sb",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard sb of a1."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "sh     a1, 0(s1)",
        "op": "sh",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard sh of a1."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "sw     a1, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard sw of a1."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencwu",
        "rd": 11,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a1 and marks sensitive."
      },
      {
        "asm": "sd     a1, 0(s1)",
        "op": "sd",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard sd of a1."
      },
      {
        "asm": "li     t0, 4",
        "op": "li",
        "rd": 5,
        "imm": "4",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 24",
        "op": "li",
        "rd": 5,
        "imm": "24",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "ld     s3, 0(s1)",
        "op": "ld",
        "rd": 19,
        "rs1": 9,
        "comment": "Standard load ld clears s3 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_37_gpr_ex_mispredict_rollback",
    "title": "[37/57] gpr_ex_mispredict_rollback (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies mispredicted branch path does not trigger false mcause=24.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 287454020,
      "0x80140008": 3723427584,
      "0x8014000c": 2578103244,
      "0x80140010": 305419896,
      "0x80140014": 0,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'scratch_mem' (0x80140000) into s1."
      },
      {
        "asm": "li     a2, 0x333",
        "op": "li",
        "rd": 12,
        "imm": "0x333",
        "comment": "LI loads constant into a2 and clears taint."
      },
      {
        "asm": "li     t2, 1",
        "op": "li",
        "rd": 7,
        "imm": "1",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t3, 2",
        "op": "li",
        "rd": 28,
        "imm": "2",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencwu a2, 0(s0)",
        "op": "lencwu",
        "rd": 12,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a2 and marks sensitive."
      },
      {
        "asm": "add    a2, a2, t2",
        "op": "add",
        "rd": 12,
        "rs1": 12,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to a2."
      },
      {
        "asm": "sw     a2, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 12,
        "comment": "Standard sw of a2."
      },
      {
        "asm": "lw     t4, 0(s1)",
        "op": "lw",
        "rd": 29,
        "rs1": 9,
        "comment": "Standard load lw clears t4 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_38_gpr_ex_overwrite_sanitization",
    "title": "[38/57] gpr_ex_overwrite_sanitization (30 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies sanitized GPR can be stored cleanly without mcause=24.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 287454020,
      "0x80140008": 3723427584,
      "0x8014000c": 2578103244,
      "0x80140010": 305419896,
      "0x80140014": 0,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'scratch_mem' (0x80140000) into s1."
      },
      {
        "asm": "la     s2, normal_val",
        "op": "la",
        "rd": 18,
        "imm": "0x80140010",
        "comment": "Load address of 'normal_val' (0x80140010) into s2."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "lw     t0, 0(s2)",
        "op": "lw",
        "rd": 5,
        "rs1": 18,
        "comment": "Standard load lw clears t0 taint."
      },
      {
        "asm": "sw     t0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 5,
        "comment": "Standard sw of t0."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t0, 0x5a5",
        "op": "li",
        "rd": 5,
        "imm": "0x5a5",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sw     t0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 5,
        "comment": "Standard sw of t0."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "xor    t0, t0, t0",
        "op": "xor_self",
        "rd": 5,
        "rs1": 5,
        "rs2": 5,
        "comment": "Self-canceling xor clears t0 taint."
      },
      {
        "asm": "sw     t0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 5,
        "comment": "Standard sw of t0."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_39_gpr_ex_transitive_taint_leak",
    "title": "[39/57] gpr_ex_transitive_taint_leak (27 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies transitive ALU taint followed by SW/SD traps mcause=24.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 287454020,
      "0x80140008": 3723427584,
      "0x8014000c": 2578103244,
      "0x80140010": 305419896,
      "0x80140014": 0,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0x100",
        "op": "li",
        "rd": 6,
        "imm": "0x100",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "add    t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "xor    t3, t2, t1",
        "op": "add",
        "rd": 28,
        "rs1": 7,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "slli   t4, t3, 2",
        "op": "addi",
        "rd": 29,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'scratch_mem' (0x80140000) into s1."
      },
      {
        "asm": "ld     s2, 0(s1)",
        "op": "ld",
        "rd": 18,
        "rs1": 9,
        "comment": "Standard load ld clears s2 taint."
      },
      {
        "asm": "sw     t4, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 29,
        "comment": "Standard sw of t4."
      },
      {
        "asm": "li     t5, 1",
        "op": "li",
        "rd": 30,
        "imm": "1",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li     t5, 24",
        "op": "li",
        "rd": 30,
        "imm": "24",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "ld     s3, 0(s1)",
        "op": "ld",
        "rd": 19,
        "rs1": 9,
        "comment": "Standard load ld clears s3 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_40_gpr_ex_x0_immutability",
    "title": "[40/57] gpr_ex_x0_immutability (20 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies x0 remains untainted even after lencd x0.",
    "initMem": {
      "0x80140000": 1432778632,
      "0x80140004": 287454020,
      "0x80140008": 3723427584,
      "0x8014000c": 2578103244,
      "0x80140010": 305419896,
      "0x80140014": 0,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu x0, 0(s0)",
        "op": "lencwu",
        "rd": 0,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into zero and marks sensitive."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'scratch_mem' (0x80140000) into s1."
      },
      {
        "asm": "sw     x0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 0,
        "comment": "Standard sw of zero."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi   t6, s8, 4",
        "op": "addi",
        "rd": 31,
        "rs1": 24,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "csrw   mepc, t6",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_41_gpr_trap_scrub_sanitization",
    "title": "[41/57] gpr_trap_scrub_sanitization (28 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "summary": "Verifies trap entry and MRET/SRET scrub all sensitive GPRs to 0.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 305419896,
      "0x80080008": 0,
      "0x8008000c": 0,
      "0x80080010": 0,
      "0x80080014": 0,
      "0x80080018": 0,
      "0x8008001c": 0,
      "0x80080020": 0,
      "0x80080024": 0,
      "0x80080028": 0,
      "0x8008002c": 0,
      "0x80080030": 0,
      "0x80080034": 0,
      "0x80080038": 0,
      "0x8008003c": 0
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "li     t0, 0x2000",
        "op": "li",
        "rd": 5,
        "imm": "0x2000",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "fmv.d.x f1, t0",
        "op": "fmv_w_x",
        "rd": 1,
        "rs1": 5,
        "isFpRd": true,
        "comment": "Moves GPR taint into f1."
      },
      {
        "asm": "li     t2, 0xCAFEBABE",
        "op": "li",
        "rd": 7,
        "imm": "0xCAFEBABE",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s11, 0",
        "op": "li",
        "rd": 27,
        "imm": "0",
        "comment": "LI loads constant into s11 and clears taint."
      },
      {
        "asm": "ecall",
        "op": "ecall",
        "comment": "ECALL triggers privilege-boundary scrub."
      },
      {
        "asm": "li     t3, 11",
        "op": "li",
        "rd": 28,
        "imm": "11",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t3, 1",
        "op": "li",
        "rd": 28,
        "imm": "1",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "ld     t4, 0(sp)",
        "op": "ld",
        "rd": 29,
        "rs1": 2,
        "comment": "Standard load ld clears t4 taint."
      },
      {
        "asm": "ld     t4, 8(sp)",
        "op": "ld",
        "rd": 29,
        "rs1": 2,
        "comment": "Standard load ld clears t4 taint."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s10, mcause",
        "op": "csrrw",
        "rd": 26,
        "rs1": 0,
        "comment": "CSR op updates/clears s10."
      },
      {
        "asm": "fmv.x.d t1, f1",
        "op": "fmv_x_w",
        "rd": 6,
        "rs1": 1,
        "isFpRs1": true,
        "comment": "Moves FPR taint into t1."
      },
      {
        "asm": "li     t3, 0xCAFEBABE",
        "op": "li",
        "rd": 28,
        "imm": "0xCAFEBABE",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "addi   sp, sp, -16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      },
      {
        "asm": "sd     t0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 5,
        "comment": "Standard sd of t0."
      },
      {
        "asm": "fsd    f1, 8(sp)",
        "op": "fsd",
        "rs1": 2,
        "rs2": 1,
        "isFpRs2": true,
        "comment": "Standard FP fsd."
      },
      {
        "asm": "li     s11, 1",
        "op": "li",
        "rd": 27,
        "imm": "1",
        "comment": "LI loads constant into s11 and clears taint."
      },
      {
        "asm": "csrr   t4, mepc",
        "op": "csrrw",
        "rd": 29,
        "rs1": 0,
        "comment": "CSR op updates/clears t4."
      },
      {
        "asm": "addi   t4, t4, 4",
        "op": "addi",
        "rd": 29,
        "rs1": 29,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "csrw   mepc, t4",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_42_evict_by_norm_store",
    "title": "[42/57] evict_by_norm_store (32 steps)",
    "category": "Suite: group_hazards",
    "summary": "Verifies normal store conflict evicting dirty sensitive line encrypts via ASCON.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80081040": 3735928544,
      "0x80081044": 3735928481,
      "0x80081048": 3735928482,
      "0x8008104c": 3735928483,
      "0x80081050": 3735928484,
      "0x80081054": 3735928485,
      "0x80081058": 3735928486,
      "0x8008105c": 3735928487,
      "0x80081060": 3735928488,
      "0x80081064": 3735928489,
      "0x80081068": 3735928490,
      "0x8008106c": 3735928491,
      "0x80081070": 3735928492,
      "0x80081074": 3735928493,
      "0x80081078": 3735928494,
      "0x8008107c": 3735928495,
      "0x80082080": 3735928544,
      "0x80082084": 3735928481,
      "0x80082088": 3735928482,
      "0x8008208c": 3735928483,
      "0x80082090": 3735928484,
      "0x80082094": 3735928485,
      "0x80082098": 3735928486,
      "0x8008209c": 3735928487,
      "0x800820a0": 3735928488,
      "0x800820a4": 3735928489,
      "0x800820a8": 3735928490,
      "0x800820ac": 3735928491,
      "0x800820b0": 3735928492,
      "0x800820b4": 3735928493,
      "0x800820b8": 3735928494,
      "0x800820bc": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": false,
      "0x80080080": false,
      "0x800800c0": false,
      "0x80080100": false,
      "0x80080140": false,
      "0x80080180": false,
      "0x800801c0": false,
      "0x80080200": false,
      "0x80080240": false,
      "0x80080280": false,
      "0x800802c0": false,
      "0x80080300": false,
      "0x80080340": false,
      "0x80080380": false,
      "0x800803c0": false,
      "0x80080400": false,
      "0x80080440": false,
      "0x80080480": false,
      "0x800804c0": false,
      "0x80080500": false,
      "0x80080540": false,
      "0x80080580": false,
      "0x800805c0": false,
      "0x80080600": false,
      "0x80080640": false,
      "0x80080680": false,
      "0x800806c0": false,
      "0x80080700": false,
      "0x80080740": false,
      "0x80080780": false,
      "0x800807c0": false,
      "0x80080800": false,
      "0x80080840": false,
      "0x80080880": false,
      "0x800808c0": false,
      "0x80080900": false,
      "0x80080940": false,
      "0x80080980": false,
      "0x800809c0": false,
      "0x80080a00": false,
      "0x80080a40": false,
      "0x80080a80": false,
      "0x80080ac0": false,
      "0x80080b00": false,
      "0x80080b40": false,
      "0x80080b80": false,
      "0x80080bc0": false,
      "0x80080c00": false,
      "0x80080c40": false,
      "0x80080c80": false,
      "0x80080cc0": false,
      "0x80080d00": false,
      "0x80080d40": false,
      "0x80080d80": false,
      "0x80080dc0": false,
      "0x80080e00": false,
      "0x80080e40": false,
      "0x80080e80": false,
      "0x80080ec0": false,
      "0x80080f00": false,
      "0x80080f40": false,
      "0x80080f80": false,
      "0x80080fc0": false,
      "0x80081000": false,
      "0x80081040": true,
      "0x80081080": false,
      "0x800810c0": false,
      "0x80081100": false,
      "0x80081140": false,
      "0x80081180": false,
      "0x800811c0": false,
      "0x80081200": false,
      "0x80081240": false,
      "0x80081280": false,
      "0x800812c0": false,
      "0x80081300": false,
      "0x80081340": false,
      "0x80081380": false,
      "0x800813c0": false,
      "0x80081400": false,
      "0x80081440": false,
      "0x80081480": false,
      "0x800814c0": false,
      "0x80081500": false,
      "0x80081540": false,
      "0x80081580": false,
      "0x800815c0": false,
      "0x80081600": false,
      "0x80081640": false,
      "0x80081680": false,
      "0x800816c0": false,
      "0x80081700": false,
      "0x80081740": false,
      "0x80081780": false,
      "0x800817c0": false,
      "0x80081800": false,
      "0x80081840": false,
      "0x80081880": false,
      "0x800818c0": false,
      "0x80081900": false,
      "0x80081940": false,
      "0x80081980": false,
      "0x800819c0": false,
      "0x80081a00": false,
      "0x80081a40": false,
      "0x80081a80": false,
      "0x80081ac0": false,
      "0x80081b00": false,
      "0x80081b40": false,
      "0x80081b80": false,
      "0x80081bc0": false,
      "0x80081c00": false,
      "0x80081c40": false,
      "0x80081c80": false,
      "0x80081cc0": false,
      "0x80081d00": false,
      "0x80081d40": false,
      "0x80081d80": false,
      "0x80081dc0": false,
      "0x80081e00": false,
      "0x80081e40": false,
      "0x80081e80": false,
      "0x80081ec0": false,
      "0x80081f00": false,
      "0x80081f40": false,
      "0x80081f80": false,
      "0x80081fc0": false,
      "0x80082000": false,
      "0x80082040": false,
      "0x80082080": true,
      "0x800820c0": false,
      "0x80082100": false,
      "0x80082140": false,
      "0x80082180": false,
      "0x800821c0": false,
      "0x80082200": false,
      "0x80082240": false,
      "0x80082280": false,
      "0x800822c0": false,
      "0x80082300": false,
      "0x80082340": false,
      "0x80082380": false,
      "0x800823c0": false,
      "0x80082400": false,
      "0x80082440": false,
      "0x80082480": false,
      "0x800824c0": false,
      "0x80082500": false,
      "0x80082540": false,
      "0x80082580": false,
      "0x800825c0": false,
      "0x80082600": false,
      "0x80082640": false,
      "0x80082680": false,
      "0x800826c0": false,
      "0x80082700": false,
      "0x80082740": false,
      "0x80082780": false,
      "0x800827c0": false,
      "0x80082800": false,
      "0x80082840": false,
      "0x80082880": false,
      "0x800828c0": false,
      "0x80082900": false,
      "0x80082940": false,
      "0x80082980": false,
      "0x800829c0": false,
      "0x80082a00": false,
      "0x80082a40": false,
      "0x80082a80": false,
      "0x80082ac0": false,
      "0x80082b00": false,
      "0x80082b40": false,
      "0x80082b80": false,
      "0x80082bc0": false,
      "0x80082c00": false,
      "0x80082c40": false,
      "0x80082c80": false,
      "0x80082cc0": false,
      "0x80082d00": false,
      "0x80082d40": false,
      "0x80082d80": false,
      "0x80082dc0": false,
      "0x80082e00": false,
      "0x80082e40": false,
      "0x80082e80": false,
      "0x80082ec0": false,
      "0x80082f00": false,
      "0x80082f40": false,
      "0x80082f80": false,
      "0x80082fc0": false,
      "0x80083000": false,
      "0x80083040": false,
      "0x80083080": false
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler_b",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler_b' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct_b0",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_b0' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "li",
        "rd": 7,
        "imm": "0x1000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "add    s1, s0, t2",
        "op": "add",
        "rd": 9,
        "rs1": 8,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s1."
      },
      {
        "asm": "lencwu t0, 0(s1)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t3, 0x11223344",
        "op": "li",
        "rd": 28,
        "imm": "0x11223344",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sw     t3, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 28,
        "comment": "Standard sw of t3."
      },
      {
        "asm": "sw     t3, 4(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 28,
        "comment": "Standard sw of t3."
      },
      {
        "asm": "li     t4, 2",
        "op": "li",
        "rd": 29,
        "imm": "2",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "li     t4, 25",
        "op": "li",
        "rd": 29,
        "imm": "25",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "add    s2, s1, t2",
        "op": "add",
        "rd": 18,
        "rs1": 9,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s2."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 4",
        "op": "li",
        "rd": 6,
        "imm": "4",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t3, 0xB0000010",
        "op": "li",
        "rd": 28,
        "imm": "0xB0000010",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sencw  t3, 0(s2)",
        "op": "sencw",
        "rs1": 18,
        "rs2": 28,
        "comment": "SENCW -> encrypted store from t3."
      },
      {
        "asm": "add    s2, s2, t2",
        "op": "add",
        "rd": 18,
        "rs1": 18,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s2."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "la     s3, evict_pool_b",
        "op": "la",
        "rd": 19,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_pool_b' (0x80140000) into s3."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 12",
        "op": "li",
        "rd": 6,
        "imm": "12",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t3, 0x66000001",
        "op": "li",
        "rd": 28,
        "imm": "0x66000001",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sw     t3, 0(s3)",
        "op": "sw",
        "rs1": 19,
        "rs2": 28,
        "comment": "Standard sw of t3."
      },
      {
        "asm": "add    s3, s3, t2",
        "op": "add",
        "rd": 19,
        "rs1": 19,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s3."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      }
    ]
  },
  {
    "id": "suite_43_evict_by_senc_store",
    "title": "[43/57] evict_by_senc_store (32 steps)",
    "category": "Suite: group_hazards",
    "summary": "Verifies SENC* conflict evicting dirty sensitive line encrypts & logs WB_EVICT.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": false,
      "0x80080080": false,
      "0x800800c0": false,
      "0x80080100": false,
      "0x80080140": false,
      "0x80080180": false,
      "0x800801c0": false,
      "0x80080200": false,
      "0x80080240": false,
      "0x80080280": false,
      "0x800802c0": false,
      "0x80080300": false,
      "0x80080340": false,
      "0x80080380": false,
      "0x800803c0": false,
      "0x80080400": false,
      "0x80080440": false,
      "0x80080480": false,
      "0x800804c0": false,
      "0x80080500": false,
      "0x80080540": false,
      "0x80080580": false,
      "0x800805c0": false,
      "0x80080600": false,
      "0x80080640": false,
      "0x80080680": false,
      "0x800806c0": false,
      "0x80080700": false,
      "0x80080740": false,
      "0x80080780": false,
      "0x800807c0": false,
      "0x80080800": false,
      "0x80080840": false,
      "0x80080880": false,
      "0x800808c0": false,
      "0x80080900": false,
      "0x80080940": false,
      "0x80080980": false,
      "0x800809c0": false,
      "0x80080a00": false,
      "0x80080a40": false,
      "0x80080a80": false,
      "0x80080ac0": false,
      "0x80080b00": false,
      "0x80080b40": false,
      "0x80080b80": false,
      "0x80080bc0": false,
      "0x80080c00": false,
      "0x80080c40": false,
      "0x80080c80": false,
      "0x80080cc0": false,
      "0x80080d00": false,
      "0x80080d40": false,
      "0x80080d80": false,
      "0x80080dc0": false,
      "0x80080e00": false,
      "0x80080e40": false,
      "0x80080e80": false,
      "0x80080ec0": false,
      "0x80080f00": false,
      "0x80080f40": false,
      "0x80080f80": false,
      "0x80080fc0": false,
      "0x80081000": false
    },
    "steps": [
      {
        "asm": "la     s0, ct_pool_a",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_pool_a' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "li",
        "rd": 6,
        "imm": "8",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "li",
        "rd": 7,
        "imm": "0x1000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t3, 0xA0000001",
        "op": "li",
        "rd": 28,
        "imm": "0xA0000001",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sencw  t3, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 28,
        "comment": "SENCW -> encrypted store from t3."
      },
      {
        "asm": "addi   t4, t3, 0x100",
        "op": "addi",
        "rd": 29,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "sencd  t4, 8(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 29,
        "comment": "SENCD -> encrypted store from t4."
      },
      {
        "asm": "add    s0, s0, t2",
        "op": "add",
        "rd": 8,
        "rs1": 8,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "la     s1, evict_pool_a",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_pool_a' (0x80140000) into s1."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 12",
        "op": "li",
        "rd": 6,
        "imm": "12",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t3, 0x55000001",
        "op": "li",
        "rd": 28,
        "imm": "0x55000001",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sw     t3, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 28,
        "comment": "Standard sw of t3."
      },
      {
        "asm": "lw     t4, 0(s1)",
        "op": "lw",
        "rd": 29,
        "rs1": 9,
        "comment": "Standard load lw clears t4 taint."
      },
      {
        "asm": "add    s1, s1, t2",
        "op": "add",
        "rd": 9,
        "rs1": 9,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s1."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "la     s0, ct_pool_a",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_pool_a' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "li",
        "rd": 6,
        "imm": "8",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t3, 0xA0000001",
        "op": "li",
        "rd": 28,
        "imm": "0xA0000001",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "lencd  t5, 8(s0)",
        "op": "lencd",
        "rd": 30,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t5 and marks sensitive."
      },
      {
        "asm": "addi   t6, t3, 0x100",
        "op": "addi",
        "rd": 31,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t6."
      },
      {
        "asm": "add    s0, s0, t2",
        "op": "add",
        "rd": 8,
        "rs1": 8,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_44_evict_heavy_dirty_storm",
    "title": "[44/57] evict_heavy_dirty_storm (32 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses repeated 8-way set evictions of dirty sensitive cache lines.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "la     s0, ct_pool_d",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_pool_d' (0x80080000) into s0."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "li",
        "rd": 7,
        "imm": "0x1000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     s1, 0",
        "op": "li",
        "rd": 9,
        "imm": "0",
        "comment": "set index 0..3"
      },
      {
        "asm": "li     t3, 0xD0000001",
        "op": "li",
        "rd": 28,
        "imm": "0xD0000001",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "slli   t4, s1, 6",
        "op": "addi",
        "rd": 29,
        "rs1": 9,
        "comment": "set * 64"
      },
      {
        "asm": "add    s2, s0, t4",
        "op": "add",
        "rd": 18,
        "rs1": 8,
        "rs2": 29,
        "comment": "Propagates rs1|rs2 taint to s2."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 4",
        "op": "li",
        "rd": 6,
        "imm": "4",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sencw  t3, 0(s2)",
        "op": "sencw",
        "rs1": 18,
        "rs2": 28,
        "comment": "SENCW -> encrypted store from t3."
      },
      {
        "asm": "addi   t5, t3, 0x50",
        "op": "addi",
        "rd": 30,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t5."
      },
      {
        "asm": "sencd  t5, 8(s2)",
        "op": "sencd",
        "rs1": 18,
        "rs2": 30,
        "comment": "SENCD -> encrypted store from t5."
      },
      {
        "asm": "add    s2, s2, t2",
        "op": "add",
        "rd": 18,
        "rs1": 18,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s2."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "addi   s1, s1, 1",
        "op": "addi",
        "rd": 9,
        "rs1": 9,
        "comment": "Propagates rs1 taint to s1."
      },
      {
        "asm": "li     t6, 4",
        "op": "li",
        "rd": 31,
        "imm": "4",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "la     s3, evict_pool_d",
        "op": "la",
        "rd": 19,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_pool_d' (0x80140000) into s3."
      },
      {
        "asm": "li     s1, 0",
        "op": "li",
        "rd": 9,
        "imm": "0",
        "comment": "LI loads constant into s1 and clears taint."
      },
      {
        "asm": "li     t3, 0x77000001",
        "op": "li",
        "rd": 28,
        "imm": "0x77000001",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "slli   t4, s1, 6",
        "op": "addi",
        "rd": 29,
        "rs1": 9,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "add    s4, s3, t4",
        "op": "add",
        "rd": 20,
        "rs1": 19,
        "rs2": 29,
        "comment": "Propagates rs1|rs2 taint to s4."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 10",
        "op": "li",
        "rd": 6,
        "imm": "10",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sw     t3, 0(s4)",
        "op": "sw",
        "rs1": 20,
        "rs2": 28,
        "comment": "Standard sw of t3."
      },
      {
        "asm": "add    s4, s4, t2",
        "op": "add",
        "rd": 20,
        "rs1": 20,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s4."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "addi   s1, s1, 1",
        "op": "addi",
        "rd": 9,
        "rs1": 9,
        "comment": "Propagates rs1 taint to s1."
      },
      {
        "asm": "li     t6, 4",
        "op": "li",
        "rd": 31,
        "imm": "4",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "la     s0, ct_pool_d",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_pool_d' (0x80080000) into s0."
      },
      {
        "asm": "li     s1, 0",
        "op": "li",
        "rd": 9,
        "imm": "0",
        "comment": "LI loads constant into s1 and clears taint."
      },
      {
        "asm": "li     t3, 0xD0000001",
        "op": "li",
        "rd": 28,
        "imm": "0xD0000001",
        "comment": "LI loads constant into t3 and clears taint."
      }
    ]
  },
  {
    "id": "suite_45_evict_triggered_by_lenc_miss",
    "title": "[45/57] evict_triggered_by_lenc_miss (25 steps)",
    "category": "Suite: group_hazards",
    "summary": "Verifies concurrent LENC* miss refill + dirty sensitive victim eviction.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80081040": 3735928544,
      "0x80081044": 3735928481,
      "0x80081048": 3735928482,
      "0x8008104c": 3735928483,
      "0x80081050": 3735928484,
      "0x80081054": 3735928485,
      "0x80081058": 3735928486,
      "0x8008105c": 3735928487,
      "0x80081060": 3735928488,
      "0x80081064": 3735928489,
      "0x80081068": 3735928490,
      "0x8008106c": 3735928491,
      "0x80081070": 3735928492,
      "0x80081074": 3735928493,
      "0x80081078": 3735928494,
      "0x8008107c": 3735928495,
      "0x80082080": 3735928544,
      "0x80082084": 3735928481,
      "0x80082088": 3735928482,
      "0x8008208c": 3735928483,
      "0x80082090": 3735928484,
      "0x80082094": 3735928485,
      "0x80082098": 3735928486,
      "0x8008209c": 3735928487,
      "0x800820a0": 3735928488,
      "0x800820a4": 3735928489,
      "0x800820a8": 3735928490,
      "0x800820ac": 3735928491,
      "0x800820b0": 3735928492,
      "0x800820b4": 3735928493,
      "0x800820b8": 3735928494,
      "0x800820bc": 3735928495,
      "0x800830c0": 3735928544,
      "0x800830c4": 3735928481,
      "0x800830c8": 3735928482,
      "0x800830cc": 3735928483,
      "0x800830d0": 3735928484,
      "0x800830d4": 3735928485,
      "0x800830d8": 3735928486,
      "0x800830dc": 3735928487,
      "0x800830e0": 3735928488,
      "0x800830e4": 3735928489,
      "0x800830e8": 3735928490,
      "0x800830ec": 3735928491,
      "0x800830f0": 3735928492,
      "0x800830f4": 3735928493,
      "0x800830f8": 3735928494,
      "0x800830fc": 3735928495,
      "0x80084100": 3735928544,
      "0x80084104": 3735928481,
      "0x80084108": 3735928482,
      "0x8008410c": 3735928483,
      "0x80084110": 3735928484,
      "0x80084114": 3735928485,
      "0x80084118": 3735928486,
      "0x8008411c": 3735928487,
      "0x80084120": 3735928488,
      "0x80084124": 3735928489,
      "0x80084128": 3735928490,
      "0x8008412c": 3735928491,
      "0x80084130": 3735928492,
      "0x80084134": 3735928493,
      "0x80084138": 3735928494,
      "0x8008413c": 3735928495,
      "0x80085140": 3735928544,
      "0x80085144": 3735928481,
      "0x80085148": 3735928482,
      "0x8008514c": 3735928483,
      "0x80085150": 3735928484,
      "0x80085154": 3735928485,
      "0x80085158": 3735928486,
      "0x8008515c": 3735928487,
      "0x80085160": 3735928488,
      "0x80085164": 3735928489,
      "0x80085168": 3735928490,
      "0x8008516c": 3735928491,
      "0x80085170": 3735928492,
      "0x80085174": 3735928493,
      "0x80085178": 3735928494,
      "0x8008517c": 3735928495,
      "0x80086180": 3735928544,
      "0x80086184": 3735928481,
      "0x80086188": 3735928482,
      "0x8008618c": 3735928483,
      "0x80086190": 3735928484,
      "0x80086194": 3735928485,
      "0x80086198": 3735928486,
      "0x8008619c": 3735928487,
      "0x800861a0": 3735928488,
      "0x800861a4": 3735928489,
      "0x800861a8": 3735928490,
      "0x800861ac": 3735928491,
      "0x800861b0": 3735928492,
      "0x800861b4": 3735928493,
      "0x800861b8": 3735928494,
      "0x800861bc": 3735928495,
      "0x800871c0": 3735928544,
      "0x800871c4": 3735928481,
      "0x800871c8": 3735928482,
      "0x800871cc": 3735928483,
      "0x800871d0": 3735928484,
      "0x800871d4": 3735928485,
      "0x800871d8": 3735928486,
      "0x800871dc": 3735928487,
      "0x800871e0": 3735928488,
      "0x800871e4": 3735928489,
      "0x800871e8": 3735928490,
      "0x800871ec": 3735928491,
      "0x800871f0": 3735928492,
      "0x800871f4": 3735928493,
      "0x800871f8": 3735928494,
      "0x800871fc": 3735928495,
      "0x80088200": 3735928544,
      "0x80088204": 3735928481,
      "0x80088208": 3735928482,
      "0x8008820c": 3735928483,
      "0x80088210": 3735928484,
      "0x80088214": 3735928485,
      "0x80088218": 3735928486,
      "0x8008821c": 3735928487,
      "0x80088220": 3735928488,
      "0x80088224": 3735928489,
      "0x80088228": 3735928490,
      "0x8008822c": 3735928491,
      "0x80088230": 3735928492,
      "0x80088234": 3735928493,
      "0x80088238": 3735928494,
      "0x8008823c": 3735928495,
      "0x80089240": 3735928544,
      "0x80089244": 3735928481,
      "0x80089248": 3735928482,
      "0x8008924c": 3735928483,
      "0x80089250": 3735928484,
      "0x80089254": 3735928485,
      "0x80089258": 3735928486,
      "0x8008925c": 3735928487,
      "0x80089260": 3735928488,
      "0x80089264": 3735928489,
      "0x80089268": 3735928490,
      "0x8008926c": 3735928491,
      "0x80089270": 3735928492,
      "0x80089274": 3735928493,
      "0x80089278": 3735928494,
      "0x8008927c": 3735928495,
      "0x8008a280": 3735928544,
      "0x8008a284": 3735928481,
      "0x8008a288": 3735928482,
      "0x8008a28c": 3735928483,
      "0x8008a290": 3735928484,
      "0x8008a294": 3735928485,
      "0x8008a298": 3735928486,
      "0x8008a29c": 3735928487,
      "0x8008a2a0": 3735928488,
      "0x8008a2a4": 3735928489,
      "0x8008a2a8": 3735928490,
      "0x8008a2ac": 3735928491,
      "0x8008a2b0": 3735928492,
      "0x8008a2b4": 3735928493,
      "0x8008a2b8": 3735928494,
      "0x8008a2bc": 3735928495,
      "0x8008b2c0": 3735928544,
      "0x8008b2c4": 3735928481,
      "0x8008b2c8": 3735928482,
      "0x8008b2cc": 3735928483,
      "0x8008b2d0": 3735928484,
      "0x8008b2d4": 3735928485,
      "0x8008b2d8": 3735928486,
      "0x8008b2dc": 3735928487,
      "0x8008b2e0": 3735928488,
      "0x8008b2e4": 3735928489,
      "0x8008b2e8": 3735928490,
      "0x8008b2ec": 3735928491,
      "0x8008b2f0": 3735928492,
      "0x8008b2f4": 3735928493,
      "0x8008b2f8": 3735928494,
      "0x8008b2fc": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": false,
      "0x80080080": false,
      "0x800800c0": false,
      "0x80080100": false,
      "0x80080140": false,
      "0x80080180": false,
      "0x800801c0": false,
      "0x80080200": false,
      "0x80080240": false,
      "0x80080280": false,
      "0x800802c0": false,
      "0x80080300": false,
      "0x80080340": false,
      "0x80080380": false,
      "0x800803c0": false,
      "0x80080400": false,
      "0x80080440": false,
      "0x80080480": false,
      "0x800804c0": false,
      "0x80080500": false,
      "0x80080540": false,
      "0x80080580": false,
      "0x800805c0": false,
      "0x80080600": false,
      "0x80080640": false,
      "0x80080680": false,
      "0x800806c0": false,
      "0x80080700": false,
      "0x80080740": false,
      "0x80080780": false,
      "0x800807c0": false,
      "0x80080800": false,
      "0x80080840": false,
      "0x80080880": false,
      "0x800808c0": false,
      "0x80080900": false,
      "0x80080940": false,
      "0x80080980": false,
      "0x800809c0": false,
      "0x80080a00": false,
      "0x80080a40": false,
      "0x80080a80": false,
      "0x80080ac0": false,
      "0x80080b00": false,
      "0x80080b40": false,
      "0x80080b80": false,
      "0x80080bc0": false,
      "0x80080c00": false,
      "0x80080c40": false,
      "0x80080c80": false,
      "0x80080cc0": false,
      "0x80080d00": false,
      "0x80080d40": false,
      "0x80080d80": false,
      "0x80080dc0": false,
      "0x80080e00": false,
      "0x80080e40": false,
      "0x80080e80": false,
      "0x80080ec0": false,
      "0x80080f00": false,
      "0x80080f40": false,
      "0x80080f80": false,
      "0x80080fc0": false,
      "0x80081000": false,
      "0x80081040": true,
      "0x80081080": false,
      "0x800810c0": false,
      "0x80081100": false,
      "0x80081140": false,
      "0x80081180": false,
      "0x800811c0": false,
      "0x80081200": false,
      "0x80081240": false,
      "0x80081280": false,
      "0x800812c0": false,
      "0x80081300": false,
      "0x80081340": false,
      "0x80081380": false,
      "0x800813c0": false,
      "0x80081400": false,
      "0x80081440": false,
      "0x80081480": false,
      "0x800814c0": false,
      "0x80081500": false,
      "0x80081540": false,
      "0x80081580": false,
      "0x800815c0": false,
      "0x80081600": false,
      "0x80081640": false,
      "0x80081680": false,
      "0x800816c0": false,
      "0x80081700": false,
      "0x80081740": false,
      "0x80081780": false,
      "0x800817c0": false,
      "0x80081800": false,
      "0x80081840": false,
      "0x80081880": false,
      "0x800818c0": false,
      "0x80081900": false,
      "0x80081940": false,
      "0x80081980": false,
      "0x800819c0": false,
      "0x80081a00": false,
      "0x80081a40": false,
      "0x80081a80": false,
      "0x80081ac0": false,
      "0x80081b00": false,
      "0x80081b40": false,
      "0x80081b80": false,
      "0x80081bc0": false,
      "0x80081c00": false,
      "0x80081c40": false,
      "0x80081c80": false,
      "0x80081cc0": false,
      "0x80081d00": false,
      "0x80081d40": false,
      "0x80081d80": false,
      "0x80081dc0": false,
      "0x80081e00": false,
      "0x80081e40": false,
      "0x80081e80": false,
      "0x80081ec0": false,
      "0x80081f00": false,
      "0x80081f40": false,
      "0x80081f80": false,
      "0x80081fc0": false,
      "0x80082000": false,
      "0x80082040": false,
      "0x80082080": true,
      "0x800820c0": false,
      "0x80082100": false,
      "0x80082140": false,
      "0x80082180": false,
      "0x800821c0": false,
      "0x80082200": false,
      "0x80082240": false,
      "0x80082280": false,
      "0x800822c0": false,
      "0x80082300": false,
      "0x80082340": false,
      "0x80082380": false,
      "0x800823c0": false,
      "0x80082400": false,
      "0x80082440": false,
      "0x80082480": false,
      "0x800824c0": false,
      "0x80082500": false,
      "0x80082540": false,
      "0x80082580": false,
      "0x800825c0": false,
      "0x80082600": false,
      "0x80082640": false,
      "0x80082680": false,
      "0x800826c0": false,
      "0x80082700": false,
      "0x80082740": false,
      "0x80082780": false,
      "0x800827c0": false,
      "0x80082800": false,
      "0x80082840": false,
      "0x80082880": false,
      "0x800828c0": false,
      "0x80082900": false,
      "0x80082940": false,
      "0x80082980": false,
      "0x800829c0": false,
      "0x80082a00": false,
      "0x80082a40": false,
      "0x80082a80": false,
      "0x80082ac0": false,
      "0x80082b00": false,
      "0x80082b40": false,
      "0x80082b80": false,
      "0x80082bc0": false,
      "0x80082c00": false,
      "0x80082c40": false,
      "0x80082c80": false,
      "0x80082cc0": false,
      "0x80082d00": false,
      "0x80082d40": false,
      "0x80082d80": false,
      "0x80082dc0": false,
      "0x80082e00": false,
      "0x80082e40": false,
      "0x80082e80": false,
      "0x80082ec0": false,
      "0x80082f00": false,
      "0x80082f40": false,
      "0x80082f80": false,
      "0x80082fc0": false,
      "0x80083000": false,
      "0x80083040": false,
      "0x80083080": false,
      "0x800830c0": true,
      "0x80083100": false,
      "0x80083140": false,
      "0x80083180": false,
      "0x800831c0": false,
      "0x80083200": false,
      "0x80083240": false,
      "0x80083280": false,
      "0x800832c0": false,
      "0x80083300": false,
      "0x80083340": false,
      "0x80083380": false,
      "0x800833c0": false,
      "0x80083400": false,
      "0x80083440": false,
      "0x80083480": false,
      "0x800834c0": false,
      "0x80083500": false,
      "0x80083540": false,
      "0x80083580": false,
      "0x800835c0": false,
      "0x80083600": false,
      "0x80083640": false,
      "0x80083680": false,
      "0x800836c0": false,
      "0x80083700": false,
      "0x80083740": false,
      "0x80083780": false,
      "0x800837c0": false,
      "0x80083800": false,
      "0x80083840": false,
      "0x80083880": false,
      "0x800838c0": false,
      "0x80083900": false,
      "0x80083940": false,
      "0x80083980": false,
      "0x800839c0": false,
      "0x80083a00": false,
      "0x80083a40": false,
      "0x80083a80": false,
      "0x80083ac0": false,
      "0x80083b00": false,
      "0x80083b40": false,
      "0x80083b80": false,
      "0x80083bc0": false,
      "0x80083c00": false,
      "0x80083c40": false,
      "0x80083c80": false,
      "0x80083cc0": false,
      "0x80083d00": false,
      "0x80083d40": false,
      "0x80083d80": false,
      "0x80083dc0": false,
      "0x80083e00": false,
      "0x80083e40": false,
      "0x80083e80": false,
      "0x80083ec0": false,
      "0x80083f00": false,
      "0x80083f40": false,
      "0x80083f80": false,
      "0x80083fc0": false,
      "0x80084000": false,
      "0x80084040": false,
      "0x80084080": false,
      "0x800840c0": false,
      "0x80084100": true,
      "0x80084140": false,
      "0x80084180": false,
      "0x800841c0": false,
      "0x80084200": false,
      "0x80084240": false,
      "0x80084280": false,
      "0x800842c0": false,
      "0x80084300": false,
      "0x80084340": false,
      "0x80084380": false,
      "0x800843c0": false,
      "0x80084400": false,
      "0x80084440": false,
      "0x80084480": false,
      "0x800844c0": false,
      "0x80084500": false,
      "0x80084540": false,
      "0x80084580": false,
      "0x800845c0": false,
      "0x80084600": false,
      "0x80084640": false,
      "0x80084680": false,
      "0x800846c0": false,
      "0x80084700": false,
      "0x80084740": false,
      "0x80084780": false,
      "0x800847c0": false,
      "0x80084800": false,
      "0x80084840": false,
      "0x80084880": false,
      "0x800848c0": false,
      "0x80084900": false,
      "0x80084940": false,
      "0x80084980": false,
      "0x800849c0": false,
      "0x80084a00": false,
      "0x80084a40": false,
      "0x80084a80": false,
      "0x80084ac0": false,
      "0x80084b00": false,
      "0x80084b40": false,
      "0x80084b80": false,
      "0x80084bc0": false,
      "0x80084c00": false,
      "0x80084c40": false,
      "0x80084c80": false,
      "0x80084cc0": false,
      "0x80084d00": false,
      "0x80084d40": false,
      "0x80084d80": false,
      "0x80084dc0": false,
      "0x80084e00": false,
      "0x80084e40": false,
      "0x80084e80": false,
      "0x80084ec0": false,
      "0x80084f00": false,
      "0x80084f40": false,
      "0x80084f80": false,
      "0x80084fc0": false,
      "0x80085000": false,
      "0x80085040": false,
      "0x80085080": false,
      "0x800850c0": false,
      "0x80085100": false,
      "0x80085140": true,
      "0x80085180": false,
      "0x800851c0": false,
      "0x80085200": false,
      "0x80085240": false,
      "0x80085280": false,
      "0x800852c0": false,
      "0x80085300": false,
      "0x80085340": false,
      "0x80085380": false,
      "0x800853c0": false,
      "0x80085400": false,
      "0x80085440": false,
      "0x80085480": false,
      "0x800854c0": false,
      "0x80085500": false,
      "0x80085540": false,
      "0x80085580": false,
      "0x800855c0": false,
      "0x80085600": false,
      "0x80085640": false,
      "0x80085680": false,
      "0x800856c0": false,
      "0x80085700": false,
      "0x80085740": false,
      "0x80085780": false,
      "0x800857c0": false,
      "0x80085800": false,
      "0x80085840": false,
      "0x80085880": false,
      "0x800858c0": false,
      "0x80085900": false,
      "0x80085940": false,
      "0x80085980": false,
      "0x800859c0": false,
      "0x80085a00": false,
      "0x80085a40": false,
      "0x80085a80": false,
      "0x80085ac0": false,
      "0x80085b00": false,
      "0x80085b40": false,
      "0x80085b80": false,
      "0x80085bc0": false,
      "0x80085c00": false,
      "0x80085c40": false,
      "0x80085c80": false,
      "0x80085cc0": false,
      "0x80085d00": false,
      "0x80085d40": false,
      "0x80085d80": false,
      "0x80085dc0": false,
      "0x80085e00": false,
      "0x80085e40": false,
      "0x80085e80": false,
      "0x80085ec0": false,
      "0x80085f00": false,
      "0x80085f40": false,
      "0x80085f80": false,
      "0x80085fc0": false,
      "0x80086000": false,
      "0x80086040": false,
      "0x80086080": false,
      "0x800860c0": false,
      "0x80086100": false,
      "0x80086140": false,
      "0x80086180": true,
      "0x800861c0": false,
      "0x80086200": false,
      "0x80086240": false,
      "0x80086280": false,
      "0x800862c0": false,
      "0x80086300": false,
      "0x80086340": false,
      "0x80086380": false,
      "0x800863c0": false,
      "0x80086400": false,
      "0x80086440": false,
      "0x80086480": false,
      "0x800864c0": false,
      "0x80086500": false,
      "0x80086540": false,
      "0x80086580": false,
      "0x800865c0": false,
      "0x80086600": false,
      "0x80086640": false,
      "0x80086680": false,
      "0x800866c0": false,
      "0x80086700": false,
      "0x80086740": false,
      "0x80086780": false,
      "0x800867c0": false,
      "0x80086800": false,
      "0x80086840": false,
      "0x80086880": false,
      "0x800868c0": false,
      "0x80086900": false,
      "0x80086940": false,
      "0x80086980": false,
      "0x800869c0": false,
      "0x80086a00": false,
      "0x80086a40": false,
      "0x80086a80": false,
      "0x80086ac0": false,
      "0x80086b00": false,
      "0x80086b40": false,
      "0x80086b80": false,
      "0x80086bc0": false,
      "0x80086c00": false,
      "0x80086c40": false,
      "0x80086c80": false,
      "0x80086cc0": false,
      "0x80086d00": false,
      "0x80086d40": false,
      "0x80086d80": false,
      "0x80086dc0": false,
      "0x80086e00": false,
      "0x80086e40": false,
      "0x80086e80": false,
      "0x80086ec0": false,
      "0x80086f00": false,
      "0x80086f40": false,
      "0x80086f80": false,
      "0x80086fc0": false,
      "0x80087000": false,
      "0x80087040": false,
      "0x80087080": false,
      "0x800870c0": false,
      "0x80087100": false,
      "0x80087140": false,
      "0x80087180": false,
      "0x800871c0": true,
      "0x80087200": false,
      "0x80087240": false,
      "0x80087280": false,
      "0x800872c0": false,
      "0x80087300": false,
      "0x80087340": false,
      "0x80087380": false,
      "0x800873c0": false,
      "0x80087400": false,
      "0x80087440": false,
      "0x80087480": false,
      "0x800874c0": false,
      "0x80087500": false,
      "0x80087540": false,
      "0x80087580": false,
      "0x800875c0": false,
      "0x80087600": false,
      "0x80087640": false,
      "0x80087680": false,
      "0x800876c0": false,
      "0x80087700": false,
      "0x80087740": false,
      "0x80087780": false,
      "0x800877c0": false,
      "0x80087800": false,
      "0x80087840": false,
      "0x80087880": false,
      "0x800878c0": false,
      "0x80087900": false,
      "0x80087940": false,
      "0x80087980": false,
      "0x800879c0": false,
      "0x80087a00": false,
      "0x80087a40": false,
      "0x80087a80": false,
      "0x80087ac0": false,
      "0x80087b00": false,
      "0x80087b40": false,
      "0x80087b80": false,
      "0x80087bc0": false,
      "0x80087c00": false,
      "0x80087c40": false,
      "0x80087c80": false,
      "0x80087cc0": false,
      "0x80087d00": false,
      "0x80087d40": false,
      "0x80087d80": false,
      "0x80087dc0": false,
      "0x80087e00": false,
      "0x80087e40": false,
      "0x80087e80": false,
      "0x80087ec0": false,
      "0x80087f00": false,
      "0x80087f40": false,
      "0x80087f80": false,
      "0x80087fc0": false,
      "0x80088000": false,
      "0x80088040": false,
      "0x80088080": false,
      "0x800880c0": false,
      "0x80088100": false,
      "0x80088140": false,
      "0x80088180": false,
      "0x800881c0": false,
      "0x80088200": true,
      "0x80088240": false,
      "0x80088280": false,
      "0x800882c0": false,
      "0x80088300": false,
      "0x80088340": false,
      "0x80088380": false,
      "0x800883c0": false,
      "0x80088400": false,
      "0x80088440": false,
      "0x80088480": false,
      "0x800884c0": false,
      "0x80088500": false,
      "0x80088540": false,
      "0x80088580": false,
      "0x800885c0": false,
      "0x80088600": false,
      "0x80088640": false,
      "0x80088680": false,
      "0x800886c0": false,
      "0x80088700": false,
      "0x80088740": false,
      "0x80088780": false,
      "0x800887c0": false,
      "0x80088800": false,
      "0x80088840": false,
      "0x80088880": false,
      "0x800888c0": false,
      "0x80088900": false,
      "0x80088940": false,
      "0x80088980": false,
      "0x800889c0": false,
      "0x80088a00": false,
      "0x80088a40": false,
      "0x80088a80": false,
      "0x80088ac0": false,
      "0x80088b00": false,
      "0x80088b40": false,
      "0x80088b80": false,
      "0x80088bc0": false,
      "0x80088c00": false,
      "0x80088c40": false,
      "0x80088c80": false,
      "0x80088cc0": false,
      "0x80088d00": false,
      "0x80088d40": false,
      "0x80088d80": false,
      "0x80088dc0": false,
      "0x80088e00": false,
      "0x80088e40": false,
      "0x80088e80": false,
      "0x80088ec0": false,
      "0x80088f00": false,
      "0x80088f40": false,
      "0x80088f80": false,
      "0x80088fc0": false,
      "0x80089000": false,
      "0x80089040": false,
      "0x80089080": false,
      "0x800890c0": false,
      "0x80089100": false,
      "0x80089140": false,
      "0x80089180": false,
      "0x800891c0": false,
      "0x80089200": false,
      "0x80089240": true,
      "0x80089280": false,
      "0x800892c0": false,
      "0x80089300": false,
      "0x80089340": false,
      "0x80089380": false,
      "0x800893c0": false,
      "0x80089400": false,
      "0x80089440": false,
      "0x80089480": false,
      "0x800894c0": false,
      "0x80089500": false,
      "0x80089540": false,
      "0x80089580": false,
      "0x800895c0": false,
      "0x80089600": false,
      "0x80089640": false,
      "0x80089680": false,
      "0x800896c0": false,
      "0x80089700": false,
      "0x80089740": false,
      "0x80089780": false,
      "0x800897c0": false,
      "0x80089800": false,
      "0x80089840": false,
      "0x80089880": false,
      "0x800898c0": false,
      "0x80089900": false,
      "0x80089940": false,
      "0x80089980": false,
      "0x800899c0": false,
      "0x80089a00": false,
      "0x80089a40": false,
      "0x80089a80": false,
      "0x80089ac0": false,
      "0x80089b00": false,
      "0x80089b40": false,
      "0x80089b80": false,
      "0x80089bc0": false,
      "0x80089c00": false,
      "0x80089c40": false,
      "0x80089c80": false,
      "0x80089cc0": false,
      "0x80089d00": false,
      "0x80089d40": false,
      "0x80089d80": false,
      "0x80089dc0": false,
      "0x80089e00": false,
      "0x80089e40": false,
      "0x80089e80": false,
      "0x80089ec0": false,
      "0x80089f00": false,
      "0x80089f40": false,
      "0x80089f80": false,
      "0x80089fc0": false,
      "0x8008a000": false,
      "0x8008a040": false,
      "0x8008a080": false,
      "0x8008a0c0": false,
      "0x8008a100": false,
      "0x8008a140": false,
      "0x8008a180": false,
      "0x8008a1c0": false,
      "0x8008a200": false,
      "0x8008a240": false,
      "0x8008a280": true,
      "0x8008a2c0": false,
      "0x8008a300": false,
      "0x8008a340": false,
      "0x8008a380": false,
      "0x8008a3c0": false,
      "0x8008a400": false,
      "0x8008a440": false,
      "0x8008a480": false,
      "0x8008a4c0": false,
      "0x8008a500": false,
      "0x8008a540": false,
      "0x8008a580": false,
      "0x8008a5c0": false,
      "0x8008a600": false,
      "0x8008a640": false,
      "0x8008a680": false,
      "0x8008a6c0": false,
      "0x8008a700": false,
      "0x8008a740": false,
      "0x8008a780": false,
      "0x8008a7c0": false,
      "0x8008a800": false,
      "0x8008a840": false,
      "0x8008a880": false,
      "0x8008a8c0": false,
      "0x8008a900": false,
      "0x8008a940": false,
      "0x8008a980": false,
      "0x8008a9c0": false,
      "0x8008aa00": false,
      "0x8008aa40": false,
      "0x8008aa80": false,
      "0x8008aac0": false,
      "0x8008ab00": false,
      "0x8008ab40": false,
      "0x8008ab80": false,
      "0x8008abc0": false,
      "0x8008ac00": false,
      "0x8008ac40": false,
      "0x8008ac80": false,
      "0x8008acc0": false,
      "0x8008ad00": false,
      "0x8008ad40": false,
      "0x8008ad80": false,
      "0x8008adc0": false,
      "0x8008ae00": false,
      "0x8008ae40": false,
      "0x8008ae80": false,
      "0x8008aec0": false,
      "0x8008af00": false,
      "0x8008af40": false,
      "0x8008af80": false,
      "0x8008afc0": false,
      "0x8008b000": false,
      "0x8008b040": false,
      "0x8008b080": false,
      "0x8008b0c0": false,
      "0x8008b100": false,
      "0x8008b140": false,
      "0x8008b180": false,
      "0x8008b1c0": false,
      "0x8008b200": false,
      "0x8008b240": false,
      "0x8008b280": false,
      "0x8008b2c0": true,
      "0x8008b300": false,
      "0x8008b340": false,
      "0x8008b380": false,
      "0x8008b3c0": false,
      "0x8008b400": false,
      "0x8008b440": false,
      "0x8008b480": false,
      "0x8008b4c0": false,
      "0x8008b500": false,
      "0x8008b540": false,
      "0x8008b580": false,
      "0x8008b5c0": false,
      "0x8008b600": false,
      "0x8008b640": false,
      "0x8008b680": false,
      "0x8008b6c0": false,
      "0x8008b700": false,
      "0x8008b740": false,
      "0x8008b780": false,
      "0x8008b7c0": false,
      "0x8008b800": false,
      "0x8008b840": false,
      "0x8008b880": false,
      "0x8008b8c0": false,
      "0x8008b900": false,
      "0x8008b940": false,
      "0x8008b980": false,
      "0x8008b9c0": false,
      "0x8008ba00": false,
      "0x8008ba40": false,
      "0x8008ba80": false,
      "0x8008bac0": false,
      "0x8008bb00": false,
      "0x8008bb40": false,
      "0x8008bb80": false,
      "0x8008bbc0": false,
      "0x8008bc00": false,
      "0x8008bc40": false,
      "0x8008bc80": false,
      "0x8008bcc0": false,
      "0x8008bd00": false,
      "0x8008bd40": false,
      "0x8008bd80": false,
      "0x8008bdc0": false,
      "0x8008be00": false,
      "0x8008be40": false,
      "0x8008be80": false,
      "0x8008bec0": false,
      "0x8008bf00": false,
      "0x8008bf40": false,
      "0x8008bf80": false,
      "0x8008bfc0": false,
      "0x8008c000": false,
      "0x8008c040": false,
      "0x8008c080": false,
      "0x8008c0c0": false,
      "0x8008c100": false,
      "0x8008c140": false,
      "0x8008c180": false,
      "0x8008c1c0": false,
      "0x8008c200": false,
      "0x8008c240": false,
      "0x8008c280": false,
      "0x8008c2c0": false
    },
    "steps": [
      {
        "asm": "la     s0, ct_c0",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_c0' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "li",
        "rd": 6,
        "imm": "8",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "li",
        "rd": 7,
        "imm": "0x1000",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t3, 0xCAFE0000",
        "op": "li",
        "rd": 28,
        "imm": "0xCAFE0000",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sencw  t3, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 28,
        "comment": "SENCW -> encrypted store from t3."
      },
      {
        "asm": "add    s0, s0, t2",
        "op": "add",
        "rd": 8,
        "rs1": 8,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 4",
        "op": "li",
        "rd": 6,
        "imm": "4",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "add    s0, s0, t2",
        "op": "add",
        "rd": 8,
        "rs1": 8,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "la     s0, ct_c0",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct_c0' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0",
        "op": "li",
        "rd": 5,
        "imm": "0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "li",
        "rd": 6,
        "imm": "8",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t3, 0xCAFE0000",
        "op": "li",
        "rd": 28,
        "imm": "0xCAFE0000",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "add    s0, s0, t2",
        "op": "add",
        "rd": 8,
        "rs1": 8,
        "rs2": 7,
        "comment": "Propagates rs1|rs2 taint to s0."
      },
      {
        "asm": "addi   t3, t3, 1",
        "op": "addi",
        "rd": 28,
        "rs1": 28,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t0, t0, 1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_46_flush_dirty_sensitive_encrypt",
    "title": "[46/57] flush_dirty_sensitive_encrypt (16 steps)",
    "category": "Suite: group_hazards",
    "summary": "Verifies FENCE.I flush preserves dirty sensitive state until encrypted write-back.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 305419896,
      "0x80080008": 0,
      "0x8008000c": 0,
      "0x80080010": 0,
      "0x80080014": 0,
      "0x80080018": 0,
      "0x8008001c": 0,
      "0x80080020": 0,
      "0x80080024": 0,
      "0x80080028": 0,
      "0x8008002c": 0,
      "0x80080030": 0,
      "0x80080034": 0,
      "0x80080038": 0,
      "0x8008003c": 0
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "li     t1, 0xbeefcafe",
        "op": "li",
        "rd": 6,
        "imm": "0xbeefcafe",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sencw  t1, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 6,
        "comment": "SENCW -> encrypted store from t1."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "lencwu t3, 4(s0)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t3 and marks sensitive."
      },
      {
        "asm": "li     t4, 0x12345678",
        "op": "li",
        "rd": 29,
        "imm": "0x12345678",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s10, mcause",
        "op": "csrrw",
        "rd": 26,
        "rs1": 0,
        "comment": "CSR op updates/clears s10."
      },
      {
        "asm": "csrr   t0, mepc",
        "op": "csrrw",
        "rd": 5,
        "rs1": 0,
        "comment": "CSR op updates/clears t0."
      },
      {
        "asm": "addi   t0, t0, 4",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "csrw   mepc, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  },
  {
    "id": "suite_47_hazard_evict_norm_store_dirty",
    "title": "[47/57] hazard_evict_norm_store_dirty (32 steps)",
    "category": "Suite: group_hazards",
    "summary": "Verifies normal store dirtying sensitive line still encrypts on eviction.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0x2468ace0",
        "op": "li",
        "rd": 7,
        "imm": "0x2468ace0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sw     t2, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 7,
        "comment": "Standard sw of t2."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "li",
        "rd": 5,
        "imm": "25",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     s1, evict_set0_norm",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_set0_norm' (0x80140000) into s1."
      },
      {
        "asm": "li     t1, 0",
        "op": "li",
        "rd": 6,
        "imm": "0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 10",
        "op": "li",
        "rd": 7,
        "imm": "10",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "mv     t3, s1",
        "op": "addi",
        "rd": 28,
        "rs1": 9,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t4, t1, 0x600",
        "op": "addi",
        "rd": 29,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "sw     t4, 0(t3)",
        "op": "sw",
        "rs1": 28,
        "rs2": 29,
        "comment": "Standard sw of t4."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "li",
        "rd": 31,
        "imm": "0x1000",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "add    t3, t3, t6",
        "op": "add",
        "rd": 28,
        "rs1": 28,
        "rs2": 31,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "addi   t1, t1, 1",
        "op": "addi",
        "rd": 6,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "lencwu t6, 4(s0)",
        "op": "lencwu",
        "rd": 31,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t6 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbea1",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      }
    ]
  },
  {
    "id": "suite_48_hazard_evict_senc_dirty",
    "title": "[48/57] hazard_evict_senc_dirty (17 steps)",
    "category": "Suite: group_hazards",
    "summary": "Verifies SENC*-dirtied line encrypts on eviction and re-reads cleanly.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0xbeefcafe",
        "op": "li",
        "rd": 5,
        "imm": "0xbeefcafe",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "Write sensitive data to ct1 (makes Set 0 line dirty)"
      },
      {
        "asm": "la     s1, evict_set0_base",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Aligned to 0x1000 boundary (Set 0)"
      },
      {
        "asm": "li     t1, 0",
        "op": "li",
        "rd": 6,
        "imm": "0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 10",
        "op": "li",
        "rd": 7,
        "imm": "10",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "mv     t3, s1",
        "op": "addi",
        "rd": 28,
        "rs1": 9,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t4, t1, 0x500",
        "op": "addi",
        "rd": 29,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "sw     t4, 0(t3)",
        "op": "sw",
        "rs1": 28,
        "rs2": 29,
        "comment": "Standard sw of t4."
      },
      {
        "asm": "lw     t5, 0(t3)",
        "op": "lw",
        "rd": 30,
        "rs1": 28,
        "comment": "Standard load lw clears t5 taint."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "li",
        "rd": 31,
        "imm": "0x1000",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "add    t3, t3, t6",
        "op": "add",
        "rd": 28,
        "rs1": 28,
        "rs2": 31,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "addi   t1, t1, 1",
        "op": "addi",
        "rd": 6,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "lencwu t6, 0(s0)",
        "op": "lencwu",
        "rd": 31,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t6 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xbeefcafe",
        "op": "li",
        "rd": 30,
        "imm": "0xbeefcafe",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_49_hazard_evict_true_plru_norm",
    "title": "[49/57] hazard_evict_true_plru_norm (32 steps)",
    "category": "Suite: group_hazards",
    "summary": "Exercises PLRU victim eviction with normal store.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0x2468ace0",
        "op": "li",
        "rd": 7,
        "imm": "0x2468ace0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sw     t2, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 7,
        "comment": "Standard sw of t2."
      },
      {
        "asm": "li     t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "li",
        "rd": 5,
        "imm": "25",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "la     s1, evict_plru_norm",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_plru_norm' (0x80140000) into s1."
      },
      {
        "asm": "li     t1, 0",
        "op": "li",
        "rd": 6,
        "imm": "0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 16",
        "op": "li",
        "rd": 7,
        "imm": "16",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "mv     t3, s1",
        "op": "addi",
        "rd": 28,
        "rs1": 9,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t4, t1, 0x600",
        "op": "addi",
        "rd": 29,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "sw     t4, 0(t3)",
        "op": "sw",
        "rs1": 28,
        "rs2": 29,
        "comment": "Standard sw of t4."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "li",
        "rd": 31,
        "imm": "0x1000",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "add    t3, t3, t6",
        "op": "add",
        "rd": 28,
        "rs1": 28,
        "rs2": 31,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "addi   t1, t1, 1",
        "op": "addi",
        "rd": 6,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "lencwu t6, 4(s0)",
        "op": "lencwu",
        "rd": 31,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t6 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbea1",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr   s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi   s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      }
    ]
  },
  {
    "id": "suite_50_hazard_evict_true_plru_senc",
    "title": "[50/57] hazard_evict_true_plru_senc (16 steps)",
    "category": "Suite: group_hazards",
    "summary": "Exercises PLRU victim eviction with SENC* store.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495
    },
    "ctLines": {
      "0x80080000": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "li     t0, 0xbeefcafe",
        "op": "li",
        "rd": 5,
        "imm": "0xbeefcafe",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "la     s1, evict_plru_senc",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'evict_plru_senc' (0x80140000) into s1."
      },
      {
        "asm": "li     t1, 0",
        "op": "li",
        "rd": 6,
        "imm": "0",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 16",
        "op": "li",
        "rd": 7,
        "imm": "16",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "mv     t3, s1",
        "op": "addi",
        "rd": 28,
        "rs1": 9,
        "comment": "Propagates rs1 taint to t3."
      },
      {
        "asm": "addi   t4, t1, 0x700",
        "op": "addi",
        "rd": 29,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "sw     t4, 0(t3)",
        "op": "sw",
        "rs1": 28,
        "rs2": 29,
        "comment": "Standard sw of t4."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "li",
        "rd": 31,
        "imm": "0x1000",
        "comment": "LI loads constant into t6 and clears taint."
      },
      {
        "asm": "add    t3, t3, t6",
        "op": "add",
        "rd": 28,
        "rs1": 28,
        "rs2": 31,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "addi   t1, t1, 1",
        "op": "addi",
        "rd": 6,
        "rs1": 6,
        "comment": "Propagates rs1 taint to t1."
      },
      {
        "asm": "lencwu t6, 0(s0)",
        "op": "lencwu",
        "rd": 31,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t6 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xbeefcafe",
        "op": "li",
        "rd": 30,
        "imm": "0xbeefcafe",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_51_hazard_mem_waw_war_sameline",
    "title": "[51/57] hazard_mem_waw_war_sameline (17 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses WAW/WAR hazards on the same sensitive cache line.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, ct2",
        "op": "la",
        "rd": 9,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s1."
      },
      {
        "asm": "li     t0, 0xaaaa0001",
        "op": "li",
        "rd": 5,
        "imm": "0xaaaa0001",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li     t1, 0xbbbb0002",
        "op": "li",
        "rd": 6,
        "imm": "0xbbbb0002",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "li     t2, 0xcccc0003",
        "op": "li",
        "rd": 7,
        "imm": "0xcccc0003",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "sencw  t1, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 6,
        "comment": "SENCW -> encrypted store from t1."
      },
      {
        "asm": "sencw  t2, 4(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 7,
        "comment": "SENCW -> encrypted store from t2."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t3 and marks sensitive."
      },
      {
        "asm": "lencwu t4, 4(s0)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "lencwu t0, 0(s1)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 9,
        "comment": "Must read pre-store 0xdeadbee0"
      },
      {
        "asm": "li     t1, 0xabcdef01",
        "op": "li",
        "rd": 6,
        "imm": "0xabcdef01",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "sencw  t1, 0(s1)",
        "op": "sencw",
        "rs1": 9,
        "rs2": 6,
        "comment": "SENCW -> encrypted store from t1."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "li",
        "rd": 7,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "lencwu t3, 0(s1)",
        "op": "lencwu",
        "rd": 28,
        "rs1": 9,
        "comment": "Subsequent read must see 0xabcdef01"
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_52_hazard_raw_lenc_consumers",
    "title": "[52/57] hazard_raw_lenc_consumers (24 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses back-to-back RAW consumers of LENC*-loaded registers.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495,
      "0x80080140": 3735928544,
      "0x80080144": 3735928481,
      "0x80080148": 3735928482,
      "0x8008014c": 3735928483,
      "0x80080150": 3735928484,
      "0x80080154": 3735928485,
      "0x80080158": 3735928486,
      "0x8008015c": 3735928487,
      "0x80080160": 3735928488,
      "0x80080164": 3735928489,
      "0x80080168": 3735928490,
      "0x8008016c": 3735928491,
      "0x80080170": 3735928492,
      "0x80080174": 3735928493,
      "0x80080178": 3735928494,
      "0x8008017c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true,
      "0x80080140": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, ct2",
        "op": "la",
        "rd": 9,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s1."
      },
      {
        "asm": "la     s2, ct6",
        "op": "la",
        "rd": 18,
        "imm": "0x80080140",
        "comment": "Load address of 'ct6' (0x80080140) into s2."
      },
      {
        "asm": "li     s3, 0xdeadbee0",
        "op": "li",
        "rd": 19,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into s3 and clears taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "add    t1, t0, t0",
        "op": "add",
        "rd": 6,
        "rs1": 5,
        "rs2": 5,
        "comment": "0-cycle RAW on rs1 & rs2"
      },
      {
        "asm": "xor    t2, t0, s3",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 19,
        "comment": "0-cycle RAW on rs1"
      },
      {
        "asm": "sub    t3, t0, s3",
        "op": "add",
        "rd": 28,
        "rs1": 5,
        "rs2": 19,
        "comment": "Propagates rs1|rs2 taint to t3."
      },
      {
        "asm": "slli   t4, s3, 1",
        "op": "addi",
        "rd": 29,
        "rs1": 19,
        "comment": "Propagates rs1 taint to t4."
      },
      {
        "asm": "lencwu t0, 0(s1)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "la     s4, ct4",
        "op": "la",
        "rd": 20,
        "imm": "0x800800c0",
        "comment": "Load address of 'ct4' (0x800800c0) into s4."
      },
      {
        "asm": "lencwu t0, 0(s4)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 20,
        "comment": "t0 = 0xdeadbee0; (t0 & 0x40) == 0x40"
      },
      {
        "asm": "andi   t1, t0, 0x40",
        "op": "addi",
        "rd": 6,
        "rs1": 5,
        "comment": "0x40"
      },
      {
        "asm": "add    t1, s4, t1",
        "op": "add",
        "rd": 6,
        "rs1": 20,
        "rs2": 6,
        "comment": "ct4 + 64 = ct5"
      },
      {
        "asm": "lencwu t2, 0(t1)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 6,
        "comment": "Cold miss on ct5 via derived address"
      },
      {
        "asm": "lencwu t0, 4(s4)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 20,
        "comment": "0xdeadbea1"
      },
      {
        "asm": "sencw  t0, 8(s4)",
        "op": "sencw",
        "rs1": 20,
        "rs2": 5,
        "comment": "0-cycle RAW on rs2 for sencw"
      },
      {
        "asm": "lencwu t1, 8(s4)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 20,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "Hit in ct1"
      },
      {
        "asm": "add    t1, t0, t0",
        "op": "add",
        "rd": 6,
        "rs1": 5,
        "rs2": 5,
        "comment": "Propagates rs1|rs2 taint to t1."
      },
      {
        "asm": "sencw  t0, 0(s2)",
        "op": "sencw",
        "rs1": 18,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "lencwu t2, 0(s2)",
        "op": "lencwu",
        "rd": 7,
        "rs1": 18,
        "comment": "LENCWU -> decrypts/loads into t2 and marks sensitive."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_53_hazard_sb_mem_raw",
    "title": "[53/57] hazard_sb_mem_raw (32 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses store-buffer forwarding for SENC* -> LENC* RAW.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "csrr   s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw   mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "lencwu t6, 0(s0)",
        "op": "lencwu",
        "rd": 31,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t6 and marks sensitive."
      },
      {
        "asm": "li     t0, 0x11112222",
        "op": "li",
        "rd": 5,
        "imm": "0x11112222",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t0, 0x33334444",
        "op": "li",
        "rd": 5,
        "imm": "0x33334444",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t0, 0x0102030405060708",
        "op": "li",
        "rd": 5,
        "imm": "0x0102030405060708",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencd  t0, 8(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCD -> encrypted store from t0."
      },
      {
        "asm": "lencd  t1, 8(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCD -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t0, 0x55667788",
        "op": "li",
        "rd": 5,
        "imm": "0x55667788",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 16(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "li     t1, 0xdeadc0de",
        "op": "li",
        "rd": 6,
        "imm": "0xdeadc0de",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lw     t1, 16(s0)",
        "op": "lw",
        "rd": 6,
        "rs1": 8,
        "comment": "Standard load lw clears t1 taint."
      },
      {
        "asm": "li     t2, 1",
        "op": "li",
        "rd": 7,
        "imm": "1",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t2, 25",
        "op": "li",
        "rd": 7,
        "imm": "25",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "li     t0, 0xaabbccdd",
        "op": "li",
        "rd": 5,
        "imm": "0xaabbccdd",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "sencw  t0, 24(s0)",
        "op": "sencw",
        "rs1": 8,
        "rs2": 5,
        "comment": "SENCW -> encrypted store from t0."
      },
      {
        "asm": "li     t2, 0xee",
        "op": "li",
        "rd": 7,
        "imm": "0xee",
        "comment": "LI loads constant into t2 and clears taint."
      },
      {
        "asm": "sencb  t2, 25(s0)",
        "op": "sencb",
        "rs1": 8,
        "rs2": 7,
        "comment": "SENCB -> encrypted store from t2."
      },
      {
        "asm": "li     t3, 0x1234",
        "op": "li",
        "rd": 28,
        "imm": "0x1234",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sench  t3, 26(s0)",
        "op": "sench",
        "rs1": 8,
        "rs2": 28,
        "comment": "SENCH -> encrypted store from t3."
      },
      {
        "asm": "lencwu t1, 24(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "Expected: 0x1234ee dd"
      },
      {
        "asm": "li     t4, 0x1234eedd",
        "op": "li",
        "rd": 29,
        "imm": "0x1234eedd",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li     a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_54_hazard_sticky_multiport",
    "title": "[54/57] hazard_sticky_multiport (16 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses multi-port LSU hazards between LENC* and normal loads.",
    "initMem": {
      "0x80140000": 324478056,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, uncached_norm_line",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'uncached_norm_line' (0x80140000) into s1."
      },
      {
        "asm": "la     s2, ct2",
        "op": "la",
        "rd": 18,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s2."
      },
      {
        "asm": "la     s3, ct4",
        "op": "la",
        "rd": 19,
        "imm": "0x800800c0",
        "comment": "Load address of 'ct4' (0x800800c0) into s3."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencwu",
        "rd": 5,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t0 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "lencwu t1, 4(s0)",
        "op": "lencwu",
        "rd": 6,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into t1 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbea1",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "lw     t2, 0(s1)",
        "op": "lw",
        "rd": 7,
        "rs1": 9,
        "comment": "Standard load lw clears t2 taint."
      },
      {
        "asm": "li     t5, 0x13572468",
        "op": "li",
        "rd": 30,
        "imm": "0x13572468",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li     t3, 0x99887766",
        "op": "li",
        "rd": 28,
        "imm": "0x99887766",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "sencw  t3, 0(s2)",
        "op": "sencw",
        "rs1": 18,
        "rs2": 28,
        "comment": "SENCW -> encrypted store from t3."
      },
      {
        "asm": "lencwu t4, 0(s3)",
        "op": "lencwu",
        "rd": 29,
        "rs1": 19,
        "comment": "LENCWU -> decrypts/loads into t4 and marks sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "li",
        "rd": 30,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t5 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_55_hazard_war_lenc_overwrite",
    "title": "[55/57] hazard_war_lenc_overwrite (14 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses WAR hazard when LENC* overwrites a register.",
    "initMem": {
      "0x80140000": 305419896,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, std_word",
        "op": "la",
        "rd": 9,
        "imm": "0x80140000",
        "comment": "Load address of 'std_word' (0x80140000) into s1."
      },
      {
        "asm": "li     x10, 42",
        "op": "li",
        "rd": 10,
        "imm": "42",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li     t1, 6",
        "op": "li",
        "rd": 6,
        "imm": "6",
        "comment": "LI loads constant into t1 and clears taint."
      },
      {
        "asm": "lencwu x10, 0(s0)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 8,
        "comment": "Cold miss overwriting x10"
      },
      {
        "asm": "li     t3, 7",
        "op": "li",
        "rd": 28,
        "imm": "7",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t4, 0xdeadbee0",
        "op": "li",
        "rd": 29,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "mv     x10, s1",
        "op": "addi",
        "rd": 10,
        "rs1": 9,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "lw     t5, 0(x10)",
        "op": "lw",
        "rd": 30,
        "rs1": 10,
        "comment": "Cold miss on std_word"
      },
      {
        "asm": "lencwu x10, 4(s0)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 8,
        "comment": "Hit on ct1+4 (0xdeadbea1)"
      },
      {
        "asm": "li     t3, 0x12345678",
        "op": "li",
        "rd": 28,
        "imm": "0x12345678",
        "comment": "LI loads constant into t3 and clears taint."
      },
      {
        "asm": "li     t4, 0xdeadbea1",
        "op": "li",
        "rd": 29,
        "imm": "0xdeadbea1",
        "comment": "LI loads constant into t4 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_56_hazard_waw_lenc_racing",
    "title": "[56/57] hazard_waw_lenc_racing (16 steps)",
    "category": "Suite: group_hazards",
    "summary": "Stresses WAW hazard on racing LENC* instructions.",
    "initMem": {
      "0x80140000": 1437226410,
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "la",
        "rd": 8,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s0."
      },
      {
        "asm": "la     s1, ct2",
        "op": "la",
        "rd": 9,
        "imm": "0x80080040",
        "comment": "Load address of 'ct2' (0x80080040) into s1."
      },
      {
        "asm": "la     s2, std_word",
        "op": "la",
        "rd": 18,
        "imm": "0x80140000",
        "comment": "Load address of 'std_word' (0x80140000) into s2."
      },
      {
        "asm": "la     s3, ct4",
        "op": "la",
        "rd": 19,
        "imm": "0x800800c0",
        "comment": "Load address of 'ct4' (0x800800c0) into s3."
      },
      {
        "asm": "lw     t5, 0(s2)",
        "op": "lw",
        "rd": 30,
        "rs1": 18,
        "comment": "Standard load lw clears t5 taint."
      },
      {
        "asm": "lencwu x10, 0(s0)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a0 and marks sensitive."
      },
      {
        "asm": "addi   x10, x0, 0x123",
        "op": "addi",
        "rd": 10,
        "rs1": 0,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "li     t0, 0x123",
        "op": "li",
        "rd": 5,
        "imm": "0x123",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "lencwu x10, 0(s1)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 9,
        "comment": "LENCWU -> decrypts/loads into a0 and marks sensitive."
      },
      {
        "asm": "lw     x10, 0(s2)",
        "op": "lw",
        "rd": 10,
        "rs1": 18,
        "comment": "Standard load lw clears a0 taint."
      },
      {
        "asm": "li     t0, 0x55aa55aa",
        "op": "li",
        "rd": 5,
        "imm": "0x55aa55aa",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "lencwu x10, 0(s3)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 19,
        "comment": "LENCWU -> decrypts/loads into a0 and marks sensitive."
      },
      {
        "asm": "lencwu x10, 0(s0)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 8,
        "comment": "LENCWU -> decrypts/loads into a0 and marks sensitive."
      },
      {
        "asm": "li     t0, 0xdeadbee0",
        "op": "li",
        "rd": 5,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li a0, 0",
        "op": "li",
        "rd": 10,
        "imm": "0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "li a0, 1",
        "op": "li",
        "rd": 10,
        "imm": "1",
        "comment": "LI loads constant into a0 and clears taint."
      }
    ]
  },
  {
    "id": "suite_57_lencwu_meta_loop",
    "title": "[57/57] lencwu_meta_loop (25 steps)",
    "category": "Suite: lenc",
    "summary": "Executes lencwu a0, 0(x22) across 5 contiguous ct1..ct5 blocks in a loop.",
    "initMem": {
      "0x80080000": 3735928544,
      "0x80080004": 3735928481,
      "0x80080008": 3735928482,
      "0x8008000c": 3735928483,
      "0x80080010": 3735928484,
      "0x80080014": 3735928485,
      "0x80080018": 3735928486,
      "0x8008001c": 3735928487,
      "0x80080020": 3735928488,
      "0x80080024": 3735928489,
      "0x80080028": 3735928490,
      "0x8008002c": 3735928491,
      "0x80080030": 3735928492,
      "0x80080034": 3735928493,
      "0x80080038": 3735928494,
      "0x8008003c": 3735928495,
      "0x80080040": 3735928544,
      "0x80080044": 3735928481,
      "0x80080048": 3735928482,
      "0x8008004c": 3735928483,
      "0x80080050": 3735928484,
      "0x80080054": 3735928485,
      "0x80080058": 3735928486,
      "0x8008005c": 3735928487,
      "0x80080060": 3735928488,
      "0x80080064": 3735928489,
      "0x80080068": 3735928490,
      "0x8008006c": 3735928491,
      "0x80080070": 3735928492,
      "0x80080074": 3735928493,
      "0x80080078": 3735928494,
      "0x8008007c": 3735928495,
      "0x800800c0": 3735928544,
      "0x800800c4": 3735928481,
      "0x800800c8": 3735928482,
      "0x800800cc": 3735928483,
      "0x800800d0": 3735928484,
      "0x800800d4": 3735928485,
      "0x800800d8": 3735928486,
      "0x800800dc": 3735928487,
      "0x800800e0": 3735928488,
      "0x800800e4": 3735928489,
      "0x800800e8": 3735928490,
      "0x800800ec": 3735928491,
      "0x800800f0": 3735928492,
      "0x800800f4": 3735928493,
      "0x800800f8": 3735928494,
      "0x800800fc": 3735928495,
      "0x80080100": 3735928544,
      "0x80080104": 3735928481,
      "0x80080108": 3735928482,
      "0x8008010c": 3735928483,
      "0x80080110": 3735928484,
      "0x80080114": 3735928485,
      "0x80080118": 3735928486,
      "0x8008011c": 3735928487,
      "0x80080120": 3735928488,
      "0x80080124": 3735928489,
      "0x80080128": 3735928490,
      "0x8008012c": 3735928491,
      "0x80080130": 3735928492,
      "0x80080134": 3735928493,
      "0x80080138": 3735928494,
      "0x8008013c": 3735928495
    },
    "ctLines": {
      "0x80080000": true,
      "0x80080040": true,
      "0x80080080": false,
      "0x800800c0": true,
      "0x80080100": true
    },
    "steps": [
      {
        "asm": "csrr s11, mtvec",
        "op": "csrrw",
        "rd": 27,
        "rs1": 0,
        "comment": "CSR op updates/clears s11."
      },
      {
        "asm": "la   t0, trap_handler",
        "op": "la",
        "rd": 5,
        "imm": "0x80080000",
        "comment": "Load address of 'trap_handler' (0x80080000) into t0."
      },
      {
        "asm": "csrw mtvec, t0",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li   s10, 0",
        "op": "li",
        "rd": 26,
        "imm": "0",
        "comment": "LI loads constant into s10 and clears taint."
      },
      {
        "asm": "li   s9, 0",
        "op": "li",
        "rd": 25,
        "imm": "0",
        "comment": "LI loads constant into s9 and clears taint."
      },
      {
        "asm": "la   x22, ct1",
        "op": "la",
        "rd": 22,
        "imm": "0x80080000",
        "comment": "Load address of 'ct1' (0x80080000) into s6."
      },
      {
        "asm": "li   x5, 5",
        "op": "li",
        "rd": 5,
        "imm": "5",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li a1, 0xdeadbee0",
        "op": "li",
        "rd": 11,
        "imm": "0xdeadbee0",
        "comment": "LI loads constant into a1 and clears taint."
      },
      {
        "asm": "mv      s7, s10",
        "op": "addi",
        "rd": 23,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s7."
      },
      {
        "asm": "lencwu  a0, 0(x22)",
        "op": "lencwu",
        "rd": 10,
        "rs1": 22,
        "comment": "LENCWU -> decrypts/loads into a0 and marks sensitive."
      },
      {
        "asm": "xor  a2, a0, a1",
        "op": "add",
        "rd": 12,
        "rs1": 10,
        "rs2": 11,
        "comment": "Propagates rs1|rs2 taint to a2."
      },
      {
        "asm": "addi x22, x22, 64",
        "op": "addi",
        "rd": 22,
        "rs1": 22,
        "comment": "Propagates rs1 taint to s6."
      },
      {
        "asm": "addi x5, x5, -1",
        "op": "addi",
        "rd": 5,
        "rs1": 5,
        "comment": "Propagates rs1 taint to t0."
      },
      {
        "asm": "li   t0, 1",
        "op": "li",
        "rd": 5,
        "imm": "1",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "li   t0, 26",
        "op": "li",
        "rd": 5,
        "imm": "26",
        "comment": "LI loads constant into t0 and clears taint."
      },
      {
        "asm": "csrw mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li   a0, 0x0",
        "op": "li",
        "rd": 10,
        "imm": "0x0",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrw mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "li   a0, 0x1",
        "op": "li",
        "rd": 10,
        "imm": "0x1",
        "comment": "LI loads constant into a0 and clears taint."
      },
      {
        "asm": "csrr s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      },
      {
        "asm": "csrr s8, mepc",
        "op": "csrrw",
        "rd": 24,
        "rs1": 0,
        "comment": "CSR op updates/clears s8."
      },
      {
        "asm": "addi s10, s10, 1",
        "op": "addi",
        "rd": 26,
        "rs1": 26,
        "comment": "Propagates rs1 taint to s10."
      },
      {
        "asm": "addi s8, s8, 4",
        "op": "addi",
        "rd": 24,
        "rs1": 24,
        "comment": "Propagates rs1 taint to s8."
      },
      {
        "asm": "csrw mepc, s8",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      },
      {
        "asm": "mret",
        "op": "mret",
        "comment": "MRET triggers privilege-boundary scrub."
      }
    ]
  }
]
