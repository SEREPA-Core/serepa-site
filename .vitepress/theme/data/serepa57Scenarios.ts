// Project: SEREPA
// File: .vitepress/theme/data/serepa57Scenarios.ts
// Component / Stage: Interactive Tools Data
// Description: 57 real SEREPA assembly test scenarios extracted from verif/tests/serepa_tests/.
// Author: Mohammad Ismael

export const SEREPA_57_SCENARIOS = [
  {
    "id": "suite_01_baseline_load_store",
    "title": "[01/57] baseline_load_store (24 steps)",
    "category": "Suite: direct_inst_compare",
    "steps": [
      {
        "asm": "la   x10, mem_std",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "la   x11, mem_sec",
        "op": "lui",
        "rd": 11,
        "comment": "Constant/address load clears a1 taint."
      },
      {
        "asm": "li   x1, 0x1122334455667788",
        "op": "lui",
        "rd": 1,
        "comment": "Constant/address load clears ra taint."
      },
      {
        "asm": "sd   x1, 0(x10)",
        "op": "sd",
        "rs1": 10,
        "rs2": 1,
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd   x1, 0(x11)",
        "op": "sd",
        "rs1": 11,
        "rs2": 1,
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li   x5, 0xFFFFFFFFFFFFFF80",
        "op": "lui",
        "rd": 5,
        "comment": "-128 in byte"
      },
      {
        "asm": "sb   x5, 0(x10)",
        "op": "sw",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sb  x5, 0(x11)",
        "op": "sw",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lb   x6, 0(x10)",
        "op": "lw",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "lb  x7, 0(x10)",
        "op": "lw",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li   x5, 0x00000000000000FF",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sb   x5, 1(x10)",
        "op": "sw",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sb  x5, 1(x11)",
        "op": "sw",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lbu  x6, 1(x10)",
        "op": "lw",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "lbu x7, 1(x10)",
        "op": "lw",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li   x5, 0xFFFF8001FFFFFFFF",
        "op": "lui",
        "rd": 5,
        "comment": "contains 0x8001 pattern"
      },
      {
        "asm": "sh   x5, 2(x10)",
        "op": "sw",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sh  x5, 2(x11)",
        "op": "sw",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lh   x6, 2(x10)",
        "op": "lw",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "lh  x7, 2(x10)",
        "op": "lw",
        "rd": 7,
        "rs1": 10,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li   x5, 0x000000000000FFFF",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sh   x5, 4(x10)",
        "op": "sw",
        "rs1": 10,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sh  x5, 4(x11)",
        "op": "sw",
        "rs1": 11,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lhu  x6, 4(x10)",
        "op": "lw",
        "rd": 6,
        "rs1": 10,
        "comment": "Standard load clears t1 taint."
      }
    ]
  },
  {
    "id": "suite_02_lenc_senc_instructions",
    "title": "[02/57] lenc_senc_instructions (24 steps)",
    "category": "Suite: direct_inst_compare",
    "steps": [
      {
        "asm": "la   x10, mem_std",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "la   x11, mem_sec",
        "op": "lui",
        "rd": 11,
        "comment": "Constant/address load clears a1 taint."
      },
      {
        "asm": "li   x1, 0x1122334455667788",
        "op": "lui",
        "rd": 1,
        "comment": "Constant/address load clears ra taint."
      },
      {
        "asm": "sencd   x1, 0(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 1,
        "comment": "Encrypted store from ra."
      },
      {
        "asm": "sencd   x1, 0(x11)",
        "op": "sencd",
        "rs1": 11,
        "rs2": 1,
        "comment": "Encrypted store from ra."
      },
      {
        "asm": "li   x5, 0xFFFFFFFFFFFFFF80",
        "op": "lui",
        "rd": 5,
        "comment": "-128 in byte"
      },
      {
        "asm": "sencb   x5, 0(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "sencb  x5, 0(x11)",
        "op": "sencd",
        "rs1": 11,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencb   x6, 0(x10)",
        "op": "lencd",
        "rd": 6,
        "rs1": 10,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencb  x7, 0(x10)",
        "op": "lencd",
        "rd": 7,
        "rs1": 10,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li   x5, 0x00000000000000FF",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencb   x5, 1(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "sencb  x5, 1(x11)",
        "op": "sencd",
        "rs1": 11,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencbu  x6, 1(x10)",
        "op": "lencd",
        "rd": 6,
        "rs1": 10,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencbu x7, 1(x10)",
        "op": "lencd",
        "rd": 7,
        "rs1": 10,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li   x5, 0xFFFF8001FFFFFFFF",
        "op": "lui",
        "rd": 5,
        "comment": "contains 0x8001 pattern"
      },
      {
        "asm": "sench   x5, 2(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "sench  x5, 2(x11)",
        "op": "sencd",
        "rs1": 11,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lench   x6, 2(x10)",
        "op": "lencd",
        "rd": 6,
        "rs1": 10,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lench  x7, 2(x10)",
        "op": "lencd",
        "rd": 7,
        "rs1": 10,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li   x5, 0x000000000000FFFF",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sench   x5, 4(x10)",
        "op": "sencd",
        "rs1": 10,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "sench  x5, 4(x11)",
        "op": "sencd",
        "rs1": 11,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lenchu  x6, 4(x10)",
        "op": "lencd",
        "rd": 6,
        "rs1": 10,
        "comment": "Encrypted load -> marks t1 sensitive."
      }
    ]
  },
  {
    "id": "suite_03_base_alu_shift_stress",
    "title": "[03/57] base_alu_shift_stress (24 steps)",
    "category": "Suite: group_a_baseline",
    "steps": [
      {
        "asm": "li   t0, 0x7fffffffffffffff",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "li   t0, 0x000000007fffffff",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "li   t0, -1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 1",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 0xf0f0f0f0f0f0f0f0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      }
    ]
  },
  {
    "id": "suite_04_base_branch_loop_control",
    "title": "[04/57] base_branch_loop_control (23 steps)",
    "category": "Suite: group_a_baseline",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li   t0, -5",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 5",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li   s0, 0",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li   s1, 4",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li   s2, 1",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "mv   a0, s0",
        "op": "addi",
        "rd": 10,
        "rs1": 8,
        "comment": "Propagates rs1 taint to a0."
      },
      {
        "asm": "jal  ra, add_ten",
        "op": "jal",
        "rd": 1,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li   t0, 50",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "ld   ra, 8(sp)",
        "op": "lw",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load clears ra taint."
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
        "asm": "jalr zero, 0(ra)",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_05_base_cache_hit_miss_stride",
    "title": "[05/57] base_cache_hit_miss_stride (18 steps)",
    "category": "Suite: group_a_baseline",
    "steps": [
      {
        "asm": "la   s0, stride_arr",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li   t0, 0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 16",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
        "comment": "Standard store of t3 (traps mcause=24 if sensitive)."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lw",
        "rd": 29,
        "rs1": 7,
        "comment": "Standard load clears t4 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_06_base_mul_div_edge",
    "title": "[06/57] base_mul_div_edge (24 steps)",
    "category": "Suite: group_a_baseline",
    "steps": [
      {
        "asm": "li   t0, -7",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 9",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t3, -1",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t0, -29",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 5",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "div  t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t3, -5",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t3, -4",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t0, 29",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 5",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li   t3, 5",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t3, 4",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t0, 123",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, 0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "div  t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li   t3, -1",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t0, 0x8000000000000000",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t1, -1",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "div  t2, t0, t1",
        "op": "add",
        "rd": 7,
        "rs1": 5,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      }
    ]
  },
  {
    "id": "suite_07_base_std_load_sign_zero",
    "title": "[07/57] base_std_load_sign_zero (24 steps)",
    "category": "Suite: group_a_baseline",
    "steps": [
      {
        "asm": "la   s0, test_dw",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lb   t0, 0(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, -128",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lbu  t0, 0(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x80",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lb   t0, 1(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x7f",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lb   t0, 2(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, -1",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lbu  t0, 2(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0xff",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lh   t0, 2(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x01ff",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lh   t0, 4(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x0081",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lh   t0, 6(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x55fe",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lw   t0, 0(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x01ff7f80",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lw   t0, 4(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x55fe0081",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lwu  t0, 4(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "li   t1, 0x0000000055fe0081",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "ld   t0, 0(s0)",
        "op": "lw",
        "rd": 5,
        "rs1": 8,
        "comment": "Standard load clears t0 taint."
      }
    ]
  },
  {
    "id": "suite_08_base_std_store_byte_lanes",
    "title": "[08/57] base_std_store_byte_lanes (19 steps)",
    "category": "Suite: group_a_baseline",
    "steps": [
      {
        "asm": "la   s0, store_buf",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li   t0, 0x1122334455667788",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sd   t0, 0(s0)",
        "op": "sd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li   t1, 0xaa",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sb   t1, 3(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 6,
        "comment": "Standard store of t1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "ld   t2, 0(s0)",
        "op": "lw",
        "rd": 7,
        "rs1": 8,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li   t3, 0x11223344aa667788",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t1, 0xbbcc",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sh   t1, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 6,
        "comment": "Standard store of t1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "ld   t2, 0(s0)",
        "op": "lw",
        "rd": 7,
        "rs1": 8,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li   t3, 0x1122bbccaa667788",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li   t1, 0xdeadbeef",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sw   t1, 0(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 6,
        "comment": "Standard store of t1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "ld   t2, 0(s0)",
        "op": "lw",
        "rd": 7,
        "rs1": 8,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li   t3, 0x1122bbccdeadbeef",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_09_rot_key_derivation",
    "title": "[09/57] rot_key_derivation (18 steps)",
    "category": "Suite: group_a_baseline",
    "steps": [
      {
        "asm": "la     t0, trap_handler",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t3, 0xcafef00d",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sencw  t3, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 28,
        "comment": "Encrypted store from t3."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "li     a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li     a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
    "title": "[10/57] lenc_auth_fail_recovery (24 steps)",
    "category": "Suite: group_b_lenc",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "la     s0, ct3",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 1",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t3, 26",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "la     s0, ct4",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t3, 1",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
    "id": "suite_11_lenc_byte_unsigned_signed",
    "title": "[11/57] lenc_byte_unsigned_signed (21 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencb  t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, -32",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xe0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencb  t0, 1(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, -66",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 1(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xbe",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 2(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xad",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 3(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xde",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 60(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xaf",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 63(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xde",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_12_lenc_cache_hit_after_miss",
    "title": "[12/57] lenc_cache_hit_after_miss (15 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencbu t0, 4(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xa1",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lenchu t0, 8(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xbea2",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencw  t0, 12(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffdeadbea3",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd  t0, 56(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbeafdeadbeae",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_13_lenc_doubleword_64bit",
    "title": "[13/57] lenc_doubleword_64bit (21 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencd t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea1deadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 8(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea3deadbea2",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 16(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea5deadbea4",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 24(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea7deadbea6",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 32(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbea9deadbea8",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 40(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbeabdeadbeaa",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 48(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbeaddeadbeac",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencd t0, 56(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li    t1, 0xdeadbeafdeadbeae",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_14_lenc_half_unsigned_signed",
    "title": "[14/57] lenc_half_unsigned_signed (17 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lench  t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffffffbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lenchu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0x000000000000bee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lench  t0, 2(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffffffdead",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lenchu t0, 2(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0x000000000000dead",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lenchu t0, 4(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xbea1",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lenchu t0, 62(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdead",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_15_lenc_multi_block_reverse_stride",
    "title": "[15/57] lenc_multi_block_reverse_stride (13 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la   s0, ct5",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li   t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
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
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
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
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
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
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_16_lenc_word_unsigned_signed",
    "title": "[16/57] lenc_word_unsigned_signed (13 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencw  t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0x00000000deadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "lencw  t0, 60(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xffffffffdeadbeaf",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lencwu t2, 60(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0x00000000deadbeaf",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_17_lenc_x0_destination_sink",
    "title": "[17/57] lenc_x0_destination_sink (8 steps)",
    "category": "Suite: group_b_lenc",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu x0, 0(s0)",
        "op": "lencd",
        "rd": 0,
        "rs1": 8,
        "comment": "Encrypted load -> marks zero sensitive."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_18_gpr_branch_compare_on_decrypted",
    "title": "[18/57] gpr_branch_compare_on_decrypted (11 steps)",
    "category": "Suite: group_c_gpr",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "0xdeadbee0"
      },
      {
        "asm": "lencwu t1, 4(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "0xdeadbea1"
      },
      {
        "asm": "lencw  t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "negative 64-bit"
      },
      {
        "asm": "li     t3, 0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_19_gpr_callee_caller_abi_flow",
    "title": "[19/57] gpr_callee_caller_abi_flow (24 steps)",
    "category": "Suite: group_c_gpr",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "la     t0, ct1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu a0, 0(t0)",
        "op": "lencd",
        "rd": 10,
        "rs1": 5,
        "comment": "Encrypted load -> marks a0 sensitive."
      },
      {
        "asm": "lencwu a1, 4(t0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 5,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "jal    ra, mix_secrets",
        "op": "jal",
        "rd": 1,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li     t1, 0x46",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "lw",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load clears ra taint."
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
        "op": "lw",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load clears ra taint."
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
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li s1, 0",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li s2, 0",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "li s3, 0",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li s0, 0",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li s1, 0",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li s2, 0",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "li s3, 0",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      }
    ]
  },
  {
    "id": "suite_20_gpr_chain_alu_propagation",
    "title": "[20/57] gpr_chain_alu_propagation (12 steps)",
    "category": "Suite: group_c_gpr",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_21_gpr_full_regfile_sweep",
    "title": "[21/57] gpr_full_regfile_sweep (24 steps)",
    "category": "Suite: group_c_gpr",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd   s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard store of s0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu x5, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "x5 = 0xdeadbee0"
      },
      {
        "asm": "li     x6, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
      }
    ]
  },
  {
    "id": "suite_22_gpr_mispredict_flush_recovery",
    "title": "[22/57] gpr_mispredict_flush_recovery (11 steps)",
    "category": "Suite: group_c_gpr",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "0xdeadbee0"
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 42",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t2, 999",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_23_gpr_overwrite_sanitization",
    "title": "[23/57] gpr_overwrite_sanitization (14 steps)",
    "category": "Suite: group_c_gpr",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 8,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "li     t0, 0xdeadbee0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     s1, std_val",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "lw     a1, 0(s1)",
        "op": "lw",
        "rd": 11,
        "rs1": 9,
        "comment": "Standard load clears a1 taint."
      },
      {
        "asm": "li     t0, 0x12345678",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lui    a1, 0x12345",
        "op": "lui",
        "rd": 11,
        "comment": "Constant/address load clears a1 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_24_lenc_back_to_back_stall_stress",
    "title": "[24/57] lenc_back_to_back_stall_stress (18 steps)",
    "category": "Suite: group_d_senc",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, ct2",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "la     s2, ct4",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "la     s3, ct5",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "lencwu t1, 0(s1)",
        "op": "lencd",
        "rd": 6,
        "rs1": 9,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencwu t2, 0(s2)",
        "op": "lencd",
        "rd": 7,
        "rs1": 18,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "lencwu t3, 0(s3)",
        "op": "lencd",
        "rd": 28,
        "rs1": 19,
        "comment": "Encrypted load -> marks t3 sensitive."
      },
      {
        "asm": "lencwu t4, 4(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "lencwu t5, 4(s1)",
        "op": "lencd",
        "rd": 30,
        "rs1": 9,
        "comment": "Encrypted load -> marks t5 sensitive."
      },
      {
        "asm": "lencwu t6, 4(s2)",
        "op": "lencd",
        "rd": 31,
        "rs1": 18,
        "comment": "Encrypted load -> marks t6 sensitive."
      },
      {
        "asm": "lencwu a1, 4(s3)",
        "op": "lencd",
        "rd": 11,
        "rs1": 19,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "li     a2, 0xdeadbee0",
        "op": "lui",
        "rd": 12,
        "comment": "Constant/address load clears a2 taint."
      },
      {
        "asm": "li     a3, 0xdeadbea1",
        "op": "lui",
        "rd": 13,
        "comment": "Constant/address load clears a3 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_25_lenc_std_lw_back_to_back",
    "title": "[25/57] lenc_std_lw_back_to_back (10 steps)",
    "category": "Suite: group_d_senc",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, std_word",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 8,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t3, 0x55aa55aa",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_26_senc_all_widths_execution",
    "title": "[26/57] senc_all_widths_execution (17 steps)",
    "category": "Suite: group_d_senc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li   t0, 0x1122334455667788",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencd t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "li   t1, 0xaabbccdd",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sencw t1, 8(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 6,
        "comment": "Encrypted store from t1."
      },
      {
        "asm": "li   t2, 0xeeff",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "sench t2, 12(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 7,
        "comment": "Encrypted store from t2."
      },
      {
        "asm": "li   t3, 0x5a",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sencb t3, 14(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 28,
        "comment": "Encrypted store from t3."
      },
      {
        "asm": "lencd  t4, 0(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "lencwu t4, 8(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "lenchu t4, 12(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "lencbu t4, 14(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_27_senc_cold_miss_auth_fail",
    "title": "[27/57] senc_cold_miss_auth_fail (24 steps)",
    "category": "Suite: group_d_senc",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard store of s0 (traps mcause=24 if sensitive)."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "li     s8, 0",
        "op": "lui",
        "rd": 24,
        "comment": "Constant/address load clears s8 taint."
      },
      {
        "asm": "la     s0, ct2",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t1, 0x12345678",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sencw  t1, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 6,
        "comment": "Encrypted store from t1."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, fault_senc_1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t1, 4(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 6,
        "comment": "Encrypted store from t1."
      },
      {
        "asm": "li     t0, 2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, fault_senc_2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     s1, ct1",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "lencwu t2, 0(s1)",
        "op": "lencd",
        "rd": 7,
        "rs1": 9,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t0, 2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      }
    ]
  },
  {
    "id": "suite_28_senc_cold_write_miss",
    "title": "[28/57] senc_cold_write_miss (24 steps)",
    "category": "Suite: group_d_senc",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0xbeefcafe",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 8(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 8(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "lencwu t2, 4(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbea1",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "lencwu t2, 60(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbeaf",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "la     s1, evict_buf",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t4, 0xfc0",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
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
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "li     t5, 16",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li     t6, 0",
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
      },
      {
        "asm": "li     a1, 0x11110000",
        "op": "lui",
        "rd": 11,
        "comment": "Constant/address load clears a1 taint."
      },
      {
        "asm": "sw     a1, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard store of a1 (traps mcause=24 if sensitive)."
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
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      }
    ]
  },
  {
    "id": "suite_29_senc_lenc_interleaved_blocks",
    "title": "[29/57] senc_lenc_interleaved_blocks (13 steps)",
    "category": "Suite: group_d_senc",
    "steps": [
      {
        "asm": "la   s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la   s1, ct2",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Load from ct1"
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0xcafebabe",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "sencw  t2, 0(s1)",
        "op": "sencd",
        "rs1": 9,
        "rs2": 7,
        "comment": "Store to ct2"
      },
      {
        "asm": "lencwu t3, 4(s0)",
        "op": "lencd",
        "rd": 28,
        "rs1": 8,
        "comment": "Load from ct1 again"
      },
      {
        "asm": "li     t4, 0xdeadbea1",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "lencwu t5, 0(s1)",
        "op": "lencd",
        "rd": 30,
        "rs1": 9,
        "comment": "Verify ct2 store"
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_30_senc_lenc_miss_contention",
    "title": "[30/57] senc_lenc_miss_contention (24 steps)",
    "category": "Suite: group_d_senc",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, ct2",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t0, 0xcafebabe",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 8(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 0(s1)",
        "op": "lencd",
        "rd": 6,
        "rs1": 9,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencwu t2, 8(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencd",
        "rd": 28,
        "rs1": 8,
        "comment": "Encrypted load -> marks t3 sensitive."
      },
      {
        "asm": "li     t4, 0xdeadbee0",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "la     s2, evict_buf",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "li     t5, 0xfc0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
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
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li     t6, 12",
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
      },
      {
        "asm": "li     a1, 0",
        "op": "lui",
        "rd": 11,
        "comment": "Constant/address load clears a1 taint."
      },
      {
        "asm": "li     a2, 0x22220000",
        "op": "lui",
        "rd": 12,
        "comment": "Constant/address load clears a2 taint."
      },
      {
        "asm": "sw     a2, 0(s2)",
        "op": "sw",
        "rs1": 18,
        "rs2": 12,
        "comment": "Standard store of a2 (traps mcause=24 if sensitive)."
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
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencd",
        "rd": 28,
        "rs1": 8,
        "comment": "Encrypted load -> marks t3 sensitive."
      },
      {
        "asm": "lencwu t5, 0(s1)",
        "op": "lencd",
        "rd": 30,
        "rs1": 9,
        "comment": "Encrypted load -> marks t5 sensitive."
      },
      {
        "asm": "li     a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      }
    ]
  },
  {
    "id": "suite_31_exc_ascon_auth_fail",
    "title": "[31/57] exc_ascon_auth_fail (24 steps)",
    "category": "Suite: group_e_cache_exceptions",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard store of s0 (traps mcause=24 if sensitive)."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "trap count"
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "last mcause"
      },
      {
        "asm": "la     s0, ct2",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, fault_auth_1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencd",
        "rd": 28,
        "rs1": 8,
        "comment": "Encrypted load -> marks t3 sensitive."
      },
      {
        "asm": "li     t0, 2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, fault_auth_2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     s1, ct1",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "lencwu t4, 0(s1)",
        "op": "lencd",
        "rd": 29,
        "rs1": 9,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li     t0, 2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      }
    ]
  },
  {
    "id": "suite_32_exc_cache_load_fault",
    "title": "[32/57] exc_cache_load_fault (24 steps)",
    "category": "Suite: group_e_cache_exceptions",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard store of s0 (traps mcause=24 if sensitive)."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "trap count"
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "last mcause"
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t4, 0xdeadc0de",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "lw     t4, 0(s0)",
        "op": "lw",
        "rd": 29,
        "rs1": 8,
        "comment": "Standard load clears t4 taint."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, fault_lw_pc",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "lw",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load clears s0 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "lw",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load clears ra taint."
      },
      {
        "asm": "addi   sp, sp, 16",
        "op": "addi",
        "rd": 2,
        "rs1": 2,
        "comment": "Propagates rs1 taint to sp."
      }
    ]
  },
  {
    "id": "suite_33_exc_cache_store_fault",
    "title": "[33/57] exc_cache_store_fault (24 steps)",
    "category": "Suite: group_e_cache_exceptions",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard store of s0 (traps mcause=24 if sensitive)."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "trap count"
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "last mcause"
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t4, 0x12345678",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "sw     t4, 0(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 29,
        "comment": "Standard store of t4 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, fault_sw_pc",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu t5, 0(s0)",
        "op": "lencd",
        "rd": 30,
        "rs1": 8,
        "comment": "Encrypted load -> marks t5 sensitive."
      },
      {
        "asm": "li     t3, 0xdeadbee0",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "ld     s0, 0(sp)",
        "op": "lw",
        "rd": 8,
        "rs1": 2,
        "comment": "Standard load clears s0 taint."
      },
      {
        "asm": "ld     ra, 8(sp)",
        "op": "lw",
        "rd": 1,
        "rs1": 2,
        "comment": "Standard load clears ra taint."
      }
    ]
  },
  {
    "id": "suite_34_exc_out_of_ct_bounds",
    "title": "[34/57] exc_out_of_ct_bounds (24 steps)",
    "category": "Suite: group_e_cache_exceptions",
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
        "comment": "Standard store of ra (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sd     s0, 0(sp)",
        "op": "sd",
        "rs1": 2,
        "rs2": 8,
        "comment": "Standard store of s0 (traps mcause=24 if sensitive)."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "li     s8, 0",
        "op": "lui",
        "rd": 24,
        "comment": "Constant/address load clears s8 taint."
      },
      {
        "asm": "la     s0, ro_oob_line",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, oob_lenc_low",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     s1, data_oob_line",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "lencwu t1, 0(s1)",
        "op": "lencd",
        "rd": 6,
        "rs1": 9,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t0, 2",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, oob_lenc_high",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t2, 0xbadc0de0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "sencw  t2, 0(s1)",
        "op": "sencd",
        "rs1": 9,
        "rs2": 7,
        "comment": "Encrypted store from t2."
      },
      {
        "asm": "li     t0, 3",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, oob_senc_high",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      }
    ]
  },
  {
    "id": "suite_35_fpu_taint_store_violation",
    "title": "[35/57] fpu_taint_store_violation (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "steps": [
      {
        "asm": "li     t0, 0x2000",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "la     s2, norm_buf",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "li     s10, 0",
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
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
        "comment": "Standard FP store (traps mcause=24 if f1 sensitive)."
      },
      {
        "asm": "li     t0, 24",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "ld     t2, 0(s2)",
        "op": "lw",
        "rd": 7,
        "rs1": 18,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li     t0, 0x1122334455667788",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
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
        "comment": "Standard store of t3 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t0, 24",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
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
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "fld    f1, 0(s3)",
        "op": "fld",
        "rd": 1,
        "rs1": 19,
        "isFpRd": true,
        "comment": "Standard FP load clears f1 taint."
      },
      {
        "asm": "li     s10, 0",
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      }
    ]
  },
  {
    "id": "suite_36_gpr_ex_direct_store_leak",
    "title": "[36/57] gpr_ex_direct_store_leak (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 8,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "ld     s2, 0(s1)",
        "op": "lw",
        "rd": 18,
        "rs1": 9,
        "comment": "Standard load clears s2 taint."
      },
      {
        "asm": "sb     a1, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard store of a1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 8,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "sh     a1, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard store of a1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 8,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "sw     a1, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard store of a1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lencwu a1, 0(s0)",
        "op": "lencd",
        "rd": 11,
        "rs1": 8,
        "comment": "Encrypted load -> marks a1 sensitive."
      },
      {
        "asm": "sd     a1, 0(s1)",
        "op": "sd",
        "rs1": 9,
        "rs2": 11,
        "comment": "Standard store of a1 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t0, 4",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 24",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "ld     s3, 0(s1)",
        "op": "lw",
        "rd": 19,
        "rs1": 9,
        "comment": "Standard load clears s3 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      }
    ]
  },
  {
    "id": "suite_37_gpr_ex_mispredict_rollback",
    "title": "[37/57] gpr_ex_mispredict_rollback (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     a2, 0x333",
        "op": "lui",
        "rd": 12,
        "comment": "Constant/address load clears a2 taint."
      },
      {
        "asm": "li     t2, 1",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t3, 2",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "lencwu a2, 0(s0)",
        "op": "lencd",
        "rd": 12,
        "rs1": 8,
        "comment": "Encrypted load -> marks a2 sensitive."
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
        "comment": "Standard store of a2 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t4, 0(s1)",
        "op": "lw",
        "rd": 29,
        "rs1": 9,
        "comment": "Standard load clears t4 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
    "id": "suite_38_gpr_ex_overwrite_sanitization",
    "title": "[38/57] gpr_ex_overwrite_sanitization (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "la     s2, normal_val",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "lw     t0, 0(s2)",
        "op": "lw",
        "rd": 5,
        "rs1": 18,
        "comment": "Standard load clears t0 taint."
      },
      {
        "asm": "sw     t0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t0, 0x5a5",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sw     t0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 5,
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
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
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load clears t1 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "csrw   mtvec, s11",
        "op": "csrrw",
        "rd": 0,
        "rs1": 0,
        "comment": "CSR op updates/clears zero."
      }
    ]
  },
  {
    "id": "suite_39_gpr_ex_transitive_taint_leak",
    "title": "[39/57] gpr_ex_transitive_taint_leak (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0x100",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "ld     s2, 0(s1)",
        "op": "lw",
        "rd": 18,
        "rs1": 9,
        "comment": "Standard load clears s2 taint."
      },
      {
        "asm": "sw     t4, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 29,
        "comment": "Standard store of t4 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t5, 1",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li     t5, 24",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "ld     s3, 0(s1)",
        "op": "lw",
        "rd": 19,
        "rs1": 9,
        "comment": "Standard load clears s3 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "csrr   s9, mcause",
        "op": "csrrw",
        "rd": 25,
        "rs1": 0,
        "comment": "CSR op updates/clears s9."
      }
    ]
  },
  {
    "id": "suite_40_gpr_ex_x0_immutability",
    "title": "[40/57] gpr_ex_x0_immutability (22 steps)",
    "category": "Suite: group_f_gpr_exceptions",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu x0, 0(s0)",
        "op": "lencd",
        "rd": 0,
        "rs1": 8,
        "comment": "Encrypted load -> marks zero sensitive."
      },
      {
        "asm": "la     s1, scratch_mem",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "sw     x0, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 0,
        "comment": "Standard store of zero (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t1, 0(s1)",
        "op": "lw",
        "rd": 6,
        "rs1": 9,
        "comment": "Standard load clears t1 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
    "title": "[41/57] gpr_trap_scrub_sanitization (24 steps)",
    "category": "Suite: group_f_gpr_exceptions",
    "steps": [
      {
        "asm": "li     t0, 0x2000",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     t0, trap_handler",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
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
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     s10, 0",
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s11, 0",
        "op": "lui",
        "rd": 27,
        "comment": "Constant/address load clears s11 taint."
      },
      {
        "asm": "ecall",
        "op": "ecall",
        "comment": "ECALL triggers privilege-boundary scrub."
      },
      {
        "asm": "li     t3, 11",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t3, 1",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "ld     t4, 0(sp)",
        "op": "lw",
        "rd": 29,
        "rs1": 2,
        "comment": "Standard load clears t4 taint."
      },
      {
        "asm": "ld     t4, 8(sp)",
        "op": "lw",
        "rd": 29,
        "rs1": 2,
        "comment": "Standard load clears t4 taint."
      },
      {
        "asm": "li     a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li     a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "comment": "Standard store of t0 (traps mcause=24 if sensitive)."
      }
    ]
  },
  {
    "id": "suite_42_evict_by_norm_store",
    "title": "[42/57] evict_by_norm_store (24 steps)",
    "category": "Suite: group_hazards",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct_b0",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "op": "lencd",
        "rd": 5,
        "rs1": 9,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t3, 0x11223344",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sw     t3, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 28,
        "comment": "Standard store of t3 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "sw     t3, 4(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 28,
        "comment": "Standard store of t3 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t4, 2",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "li     t4, 25",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 4",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t3, 0xB0000010",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sencw  t3, 0(s2)",
        "op": "sencd",
        "rs1": 18,
        "rs2": 28,
        "comment": "Encrypted store from t3."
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
      }
    ]
  },
  {
    "id": "suite_43_evict_by_senc_store",
    "title": "[43/57] evict_by_senc_store (24 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct_pool_a",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t3, 0xA0000001",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sencw  t3, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 28,
        "comment": "Encrypted store from t3."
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
        "comment": "Encrypted store from t4."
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
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t0, 0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 12",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t3, 0x55000001",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sw     t3, 0(s1)",
        "op": "sw",
        "rs1": 9,
        "rs2": 28,
        "comment": "Standard store of t3 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t4, 0(s1)",
        "op": "lw",
        "rd": 29,
        "rs1": 9,
        "comment": "Standard load clears t4 taint."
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
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t3, 0xA0000001",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      }
    ]
  },
  {
    "id": "suite_44_evict_heavy_dirty_storm",
    "title": "[44/57] evict_heavy_dirty_storm (24 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct_pool_d",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     s1, 0",
        "op": "lui",
        "rd": 9,
        "comment": "set index 0..3"
      },
      {
        "asm": "li     t3, 0xD0000001",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 4",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sencw  t3, 0(s2)",
        "op": "sencd",
        "rs1": 18,
        "rs2": 28,
        "comment": "Encrypted store from t3."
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
        "comment": "Encrypted store from t5."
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
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
      },
      {
        "asm": "la     s3, evict_pool_d",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "li     s1, 0",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t3, 0x77000001",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 10",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sw     t3, 0(s4)",
        "op": "sw",
        "rs1": 20,
        "rs2": 28,
        "comment": "Standard store of t3 (traps mcause=24 if sensitive)."
      }
    ]
  },
  {
    "id": "suite_45_evict_triggered_by_lenc_miss",
    "title": "[45/57] evict_triggered_by_lenc_miss (24 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct_c0",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0x1000",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t3, 0xCAFE0000",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sencw  t3, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 28,
        "comment": "Encrypted store from t3."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 4",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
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
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 8",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t3, 0xCAFE0000",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "lencwu t4, 0(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      }
    ]
  },
  {
    "id": "suite_46_flush_dirty_sensitive_encrypt",
    "title": "[46/57] flush_dirty_sensitive_encrypt (18 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     t0, trap_handler",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t1, 0xbeefcafe",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sencw  t1, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 6,
        "comment": "Encrypted store from t1."
      },
      {
        "asm": "lencwu t2, 0(s0)",
        "op": "lencd",
        "rd": 7,
        "rs1": 8,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "lencwu t3, 4(s0)",
        "op": "lencd",
        "rd": 28,
        "rs1": 8,
        "comment": "Encrypted load -> marks t3 sensitive."
      },
      {
        "asm": "li     t4, 0x12345678",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "li     a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li     a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal    exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
    "title": "[47/57] hazard_evict_norm_store_dirty (24 steps)",
    "category": "Suite: group_hazards",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0x2468ace0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "sw     t2, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 7,
        "comment": "Standard store of t2 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     s1, evict_set0_norm",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t1, 0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 10",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "comment": "Standard store of t4 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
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
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "lencwu t6, 4(s0)",
        "op": "lencd",
        "rd": 31,
        "rs1": 8,
        "comment": "Encrypted load -> marks t6 sensitive."
      }
    ]
  },
  {
    "id": "suite_48_hazard_evict_senc_dirty",
    "title": "[48/57] hazard_evict_senc_dirty (19 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0xbeefcafe",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Write sensitive data to ct1 (makes Set 0 line dirty)"
      },
      {
        "asm": "la     s1, evict_set0_base",
        "op": "lui",
        "rd": 9,
        "comment": "Aligned to 0x1000 boundary (Set 0)"
      },
      {
        "asm": "li     t1, 0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 10",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "comment": "Standard store of t4 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "lw     t5, 0(t3)",
        "op": "lw",
        "rd": 30,
        "rs1": 28,
        "comment": "Standard load clears t5 taint."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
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
        "op": "lencd",
        "rd": 31,
        "rs1": 8,
        "comment": "Encrypted load -> marks t6 sensitive."
      },
      {
        "asm": "li     t5, 0xbeefcafe",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_49_hazard_evict_true_plru_norm",
    "title": "[49/57] hazard_evict_true_plru_norm (24 steps)",
    "category": "Suite: group_hazards",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t1, 0xdeadbee0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0x2468ace0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "sw     t2, 4(s0)",
        "op": "sw",
        "rs1": 8,
        "rs2": 7,
        "comment": "Standard store of t2 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t0, 1",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t0, 25",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "la     s1, evict_plru_norm",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t1, 0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 16",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "comment": "Standard store of t4 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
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
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "lencwu t6, 4(s0)",
        "op": "lencd",
        "rd": 31,
        "rs1": 8,
        "comment": "Encrypted load -> marks t6 sensitive."
      }
    ]
  },
  {
    "id": "suite_50_hazard_evict_true_plru_senc",
    "title": "[50/57] hazard_evict_true_plru_senc (18 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "li     t0, 0xbeefcafe",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "la     s1, evict_plru_senc",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t1, 0",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 16",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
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
        "comment": "Standard store of t4 (traps mcause=24 if sensitive)."
      },
      {
        "asm": "li     t6, 0x1000",
        "op": "lui",
        "rd": 31,
        "comment": "Constant/address load clears t6 taint."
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
        "op": "lencd",
        "rd": 31,
        "rs1": 8,
        "comment": "Encrypted load -> marks t6 sensitive."
      },
      {
        "asm": "li     t5, 0xbeefcafe",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_51_hazard_mem_waw_war_sameline",
    "title": "[51/57] hazard_mem_waw_war_sameline (19 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, ct2",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     t0, 0xaaaa0001",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li     t1, 0xbbbb0002",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "li     t2, 0xcccc0003",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "sencw  t1, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 6,
        "comment": "Encrypted store from t1."
      },
      {
        "asm": "sencw  t2, 4(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 7,
        "comment": "Encrypted store from t2."
      },
      {
        "asm": "lencwu t3, 0(s0)",
        "op": "lencd",
        "rd": 28,
        "rs1": 8,
        "comment": "Encrypted load -> marks t3 sensitive."
      },
      {
        "asm": "lencwu t4, 4(s0)",
        "op": "lencd",
        "rd": 29,
        "rs1": 8,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "lencwu t0, 0(s1)",
        "op": "lencd",
        "rd": 5,
        "rs1": 9,
        "comment": "Must read pre-store 0xdeadbee0"
      },
      {
        "asm": "li     t1, 0xabcdef01",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "sencw  t1, 0(s1)",
        "op": "sencd",
        "rs1": 9,
        "rs2": 6,
        "comment": "Encrypted store from t1."
      },
      {
        "asm": "li     t2, 0xdeadbee0",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "lencwu t3, 0(s1)",
        "op": "lencd",
        "rd": 28,
        "rs1": 9,
        "comment": "Subsequent read must see 0xabcdef01"
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_52_hazard_raw_lenc_consumers",
    "title": "[52/57] hazard_raw_lenc_consumers (24 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, ct2",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "la     s2, ct6",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "li     s3, 0xdeadbee0",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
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
        "op": "lencd",
        "rd": 5,
        "rs1": 9,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "la     s4, ct4",
        "op": "lui",
        "rd": 20,
        "comment": "Constant/address load clears s4 taint."
      },
      {
        "asm": "lencwu t0, 0(s4)",
        "op": "lencd",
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
        "op": "lencd",
        "rd": 7,
        "rs1": 6,
        "comment": "Cold miss on ct5 via derived address"
      },
      {
        "asm": "lencwu t0, 4(s4)",
        "op": "lencd",
        "rd": 5,
        "rs1": 20,
        "comment": "0xdeadbea1"
      },
      {
        "asm": "sencw  t0, 8(s4)",
        "op": "sencd",
        "rs1": 20,
        "rs2": 5,
        "comment": "0-cycle RAW on rs2 for sencw"
      },
      {
        "asm": "lencwu t1, 8(s4)",
        "op": "lencd",
        "rd": 6,
        "rs1": 20,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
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
        "op": "sencd",
        "rs1": 18,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencwu t2, 0(s2)",
        "op": "lencd",
        "rd": 7,
        "rs1": 18,
        "comment": "Encrypted load -> marks t2 sensitive."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_53_hazard_sb_mem_raw",
    "title": "[53/57] hazard_sb_mem_raw (24 steps)",
    "category": "Suite: group_hazards",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li     s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "lencwu t6, 0(s0)",
        "op": "lencd",
        "rd": 31,
        "rs1": 8,
        "comment": "Encrypted load -> marks t6 sensitive."
      },
      {
        "asm": "li     t0, 0x11112222",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t0, 0x33334444",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 0(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencwu t1, 0(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t0, 0x0102030405060708",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencd  t0, 8(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "lencd  t1, 8(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t0, 0x55667788",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 16(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      },
      {
        "asm": "li     t1, 0xdeadc0de",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "lw     t1, 16(s0)",
        "op": "lw",
        "rd": 6,
        "rs1": 8,
        "comment": "Standard load clears t1 taint."
      },
      {
        "asm": "li     t2, 1",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t2, 25",
        "op": "lui",
        "rd": 7,
        "comment": "Constant/address load clears t2 taint."
      },
      {
        "asm": "li     t0, 0xaabbccdd",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "sencw  t0, 24(s0)",
        "op": "sencd",
        "rs1": 8,
        "rs2": 5,
        "comment": "Encrypted store from t0."
      }
    ]
  },
  {
    "id": "suite_54_hazard_sticky_multiport",
    "title": "[54/57] hazard_sticky_multiport (18 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, uncached_norm_line",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "la     s2, ct2",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "la     s3, ct4",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "lencwu t0, 0(s0)",
        "op": "lencd",
        "rd": 5,
        "rs1": 8,
        "comment": "Encrypted load -> marks t0 sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "lencwu t1, 4(s0)",
        "op": "lencd",
        "rd": 6,
        "rs1": 8,
        "comment": "Encrypted load -> marks t1 sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbea1",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "lw     t2, 0(s1)",
        "op": "lw",
        "rd": 7,
        "rs1": 9,
        "comment": "Standard load clears t2 taint."
      },
      {
        "asm": "li     t5, 0x13572468",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li     t3, 0x99887766",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "sencw  t3, 0(s2)",
        "op": "sencd",
        "rs1": 18,
        "rs2": 28,
        "comment": "Encrypted store from t3."
      },
      {
        "asm": "lencwu t4, 0(s3)",
        "op": "lencd",
        "rd": 29,
        "rs1": 19,
        "comment": "Encrypted load -> marks t4 sensitive."
      },
      {
        "asm": "li     t5, 0xdeadbee0",
        "op": "lui",
        "rd": 30,
        "comment": "Constant/address load clears t5 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_55_hazard_war_lenc_overwrite",
    "title": "[55/57] hazard_war_lenc_overwrite (17 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, std_word",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "li     x10, 42",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "li     t1, 6",
        "op": "lui",
        "rd": 6,
        "comment": "Constant/address load clears t1 taint."
      },
      {
        "asm": "div    t2, x10, t1",
        "op": "add",
        "rd": 7,
        "rs1": 10,
        "rs2": 6,
        "comment": "Propagates rs1|rs2 taint to t2."
      },
      {
        "asm": "lencwu x10, 0(s0)",
        "op": "lencd",
        "rd": 10,
        "rs1": 8,
        "comment": "Cold miss overwriting x10"
      },
      {
        "asm": "li     t3, 7",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t4, 0xdeadbee0",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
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
        "op": "lencd",
        "rd": 10,
        "rs1": 8,
        "comment": "Hit on ct1+4 (0xdeadbea1)"
      },
      {
        "asm": "li     t3, 0x12345678",
        "op": "lui",
        "rd": 28,
        "comment": "Constant/address load clears t3 taint."
      },
      {
        "asm": "li     t4, 0xdeadbea1",
        "op": "lui",
        "rd": 29,
        "comment": "Constant/address load clears t4 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_56_hazard_waw_lenc_racing",
    "title": "[56/57] hazard_waw_lenc_racing (18 steps)",
    "category": "Suite: group_hazards",
    "steps": [
      {
        "asm": "la     s0, ct1",
        "op": "lui",
        "rd": 8,
        "comment": "Constant/address load clears s0 taint."
      },
      {
        "asm": "la     s1, ct2",
        "op": "lui",
        "rd": 9,
        "comment": "Constant/address load clears s1 taint."
      },
      {
        "asm": "la     s2, std_word",
        "op": "lui",
        "rd": 18,
        "comment": "Constant/address load clears s2 taint."
      },
      {
        "asm": "la     s3, ct4",
        "op": "lui",
        "rd": 19,
        "comment": "Constant/address load clears s3 taint."
      },
      {
        "asm": "lw     t5, 0(s2)",
        "op": "lw",
        "rd": 30,
        "rs1": 18,
        "comment": "Standard load clears t5 taint."
      },
      {
        "asm": "lencwu x10, 0(s0)",
        "op": "lencd",
        "rd": 10,
        "rs1": 8,
        "comment": "Encrypted load -> marks a0 sensitive."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu x10, 0(s1)",
        "op": "lencd",
        "rd": 10,
        "rs1": 9,
        "comment": "Encrypted load -> marks a0 sensitive."
      },
      {
        "asm": "lw     x10, 0(s2)",
        "op": "lw",
        "rd": 10,
        "rs1": 18,
        "comment": "Standard load clears a0 taint."
      },
      {
        "asm": "li     t0, 0x55aa55aa",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "lencwu x10, 0(s3)",
        "op": "lencd",
        "rd": 10,
        "rs1": 19,
        "comment": "Encrypted load -> marks a0 sensitive."
      },
      {
        "asm": "lencwu x10, 0(s0)",
        "op": "lencd",
        "rd": 10,
        "rs1": 8,
        "comment": "Encrypted load -> marks a0 sensitive."
      },
      {
        "asm": "li     t0, 0xdeadbee0",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li a0, 0",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      },
      {
        "asm": "li a0, 1",
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
      }
    ]
  },
  {
    "id": "suite_57_lencwu_meta_loop",
    "title": "[57/57] lencwu_meta_loop (24 steps)",
    "category": "Suite: lenc",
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 26,
        "comment": "Constant/address load clears s10 taint."
      },
      {
        "asm": "li   s9, 0",
        "op": "lui",
        "rd": 25,
        "comment": "Constant/address load clears s9 taint."
      },
      {
        "asm": "la   x22, ct1",
        "op": "lui",
        "rd": 22,
        "comment": "Constant/address load clears s6 taint."
      },
      {
        "asm": "li   x5, 5",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li a1, 0xdeadbee0",
        "op": "lui",
        "rd": 11,
        "comment": "Constant/address load clears a1 taint."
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
        "op": "lencd",
        "rd": 10,
        "rs1": 22,
        "comment": "Encrypted load -> marks a0 sensitive."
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
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
      },
      {
        "asm": "li   t0, 26",
        "op": "lui",
        "rd": 5,
        "comment": "Constant/address load clears t0 taint."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal  exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
        "op": "lui",
        "rd": 10,
        "comment": "Constant/address load clears a0 taint."
      },
      {
        "asm": "jal  exit",
        "op": "jal",
        "rd": 0,
        "comment": "Jump/link updates rd."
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
      }
    ]
  }
]
