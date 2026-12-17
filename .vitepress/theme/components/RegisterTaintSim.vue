<!--
  Project: SEREPA
  File: .vitepress/theme/components/RegisterTaintSim.vue
  Component / Stage: Web Component
  Description: Comprehensive 3-stage register taint & trap simulator with 20 scenarios, right-side annotated instruction sidebar, and custom execution.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { SEREPA_57_SCENARIOS } from '../data/serepa57Scenarios'

type OpType =
  | 'lencb' | 'lench' | 'lencw' | 'lencd' | 'lencbu' | 'lenchu' | 'lencwu'
  | 'sencb' | 'sench' | 'sencw' | 'sencd'
  | 'lb' | 'lh' | 'lw' | 'ld' | 'lbu' | 'lhu' | 'lwu' | 'flw' | 'fld'
  | 'sb' | 'sh' | 'sw' | 'sd' | 'fsw' | 'fsd'
  | 'la' | 'li' | 'lui' | 'auipc'
  | 'add' | 'addi' | 'xor_self' | 'sub_self' | 'jal' | 'csrrw'
  | 'fmv_w_x' | 'fadd_s' | 'fmv_x_w'
  | 'norm_ld_sens' | 'lenc_auth_fail'
  | 'beq' | 'ecall' | 'sret' | 'mret'

interface SimInstr {
  asm: string
  comment: string
  op: OpType
  rd?: number
  rs1?: number
  rs2?: number
  imm?: string
  isFpRd?: boolean
  isFpRs1?: boolean
  isFpRs2?: boolean
}

interface Scenario {
  id: string
  title: string
  category: string
  summary?: string
  initMem?: Record<string, number>
  ctLines?: Record<string, boolean>
  steps: SimInstr[]
}

const ABI = [
  'zero', 'ra', 'sp', 'gp', 'tp', 't0', 't1', 't2',
  's0', 's1', 'a0', 'a1', 'a2', 'a3', 'a4', 'a5',
  'a6', 'a7', 's2', 's3', 's4', 's5', 's6', 's7',
  's8', 's9', 's10', 's11', 't3', 't4', 't5', 't6'
]

const SCENARIOS: Scenario[] = [
  {
    id: '01_direct_leak',
    title: '01. Key-Schedule Load, Arithmetic Mix & Direct Store Leak (22 steps)',
    category: 'GPR Traps',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set s0 to .ciphertext_space base.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set sp to standard .data stack.' },
      { asm: 'addi t0, zero, 11', op: 'addi', rd: 5, rs1: 0, comment: 'Non-sensitive loop constant t0.' },
      { asm: 'addi t1, zero, 22', op: 'addi', rd: 6, rs1: 0, comment: 'Non-sensitive loop constant t1.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean (0).' },
      { asm: 'sw t2, 0(sp)', op: 'sw', rs1: 2, rs2: 7, comment: 'Storing clean t2 to stack succeeds.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load encrypted secret word 0 into a0 -> gpr_sens_q[10]=1.' },
      { asm: 'lencd a1, 8(s0)', op: 'lencd', rd: 11, rs1: 8, comment: 'Load encrypted secret word 1 into a1 -> gpr_sens_q[11]=1.' },
      { asm: 'addi a2, a0, 4', op: 'addi', rd: 12, rs1: 10, comment: 'a2 inherits taint from a0.' },
      { asm: 'add a3, a1, a2', op: 'add', rd: 13, rs1: 11, rs2: 12, comment: 'a3 inherits taint from a1 | a2.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted even though t0 is clean.' },
      { asm: 'sencd a4, 16(s0)', op: 'sencd', rs1: 8, rs2: 14, comment: 'Encrypted store sencd of tainted a4 is permitted.' },
      { asm: 'addi a5, a4, 8', op: 'addi', rd: 15, rs1: 14, comment: 'a5 inherits taint.' },
      { asm: 'add s1, a5, t1', op: 'add', rd: 9, rs1: 15, rs2: 6, comment: 's1 inherits taint.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Self-canceling XOR clears a0 only.' },
      { asm: 'sw a0, 4(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'Clean a0 store succeeds.' },
      { asm: 'sub a1, a1, a1', op: 'sub_self', rd: 11, rs1: 11, rs2: 11, comment: 'Self-canceling SUB clears a1 only.' },
      { asm: 'sw a1, 8(sp)', op: 'sw', rs1: 2, rs2: 11, comment: 'Clean a1 store succeeds.' },
      { asm: 'lui a2, 0x10', op: 'lui', rd: 12, comment: 'LUI clears a2.' },
      { asm: 'lw a3, 0(sp)', op: 'lw', rd: 13, rs1: 2, comment: 'Standard load clears a3.' },
      { asm: 'add t3, s1, zero', op: 'add', rd: 28, rs1: 9, rs2: 0, comment: 't3 inherits remaining taint from s1.' },
      { asm: 'sw t3, 12(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'TRAP! Standard store of tainted t3 triggers mcause=24 + full scrub.' }
    ]
  },
  {
    id: '02_fpu_pipeline_leak',
    title: '02. Mixed GPR + FPU Pipeline Taint & FSW Trap (22 steps)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Initialize encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Initialize stack pointer sp.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'Load clean FP constant into f0.' },
      { asm: 'fld f4, 8(sp)', op: 'fld', rd: 4, rs1: 2, isFpRd: true, comment: 'Load clean FP constant into f4.' },
      { asm: 'fadd.s f5, f0, f4', op: 'fadd_s', rd: 5, rs1: 0, rs2: 4, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f5 is clean (0 | 0).' },
      { asm: 'fsw f5, 16(sp)', op: 'fsw', rs1: 2, rs2: 5, isFpRs2: true, comment: 'Storing clean f5 succeeds.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load encrypted secret into a0 -> gpr_sens_q[10]=1.' },
      { asm: 'lencwu a1, 16(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load encrypted secret into a1 -> gpr_sens_q[11]=1.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'Move secret from GPR a0 to FPR f1 -> fpr_sens_q[1]=1.' },
      { asm: 'fmv.w.x f2, a1', op: 'fmv_w_x', rd: 2, rs1: 11, isFpRd: true, comment: 'Move secret from GPR a1 to FPR f2 -> fpr_sens_q[2]=1.' },
      { asm: 'fadd.s f3, f1, f0', op: 'fadd_s', rd: 3, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f3 inherits taint from f1.' },
      { asm: 'fadd.s f6, f3, f2', op: 'fadd_s', rd: 6, rs1: 3, rs2: 2, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f6 inherits taint from f3 | f2.' },
      { asm: 'fmv.x.w t0, f6', op: 'fmv_x_w', rd: 5, rs1: 6, isFpRs1: true, comment: 'Taint moves back from FPR f6 to GPR t0.' },
      { asm: 'addi t1, t0, 1', op: 'addi', rd: 6, rs1: 5, comment: 't1 inherits taint from t0.' },
      { asm: 'sencw t1, 24(s0)', op: 'sencw', rs1: 8, rs2: 6, comment: 'sencw allowed for tainted t1.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Clear GPR a0.' },
      { asm: 'fld f1, 0(sp)', op: 'fld', rd: 1, rs1: 2, isFpRd: true, comment: 'Overwrite f1 with clean FLD -> fpr_sens_q[1]=0.' },
      { asm: 'fsw f1, 20(sp)', op: 'fsw', rs1: 2, rs2: 1, isFpRs2: true, comment: 'Clean f1 store succeeds.' },
      { asm: 'fadd.s f7, f6, f4', op: 'fadd_s', rd: 7, rs1: 6, rs2: 4, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f7 inherits taint from still-tainted f6.' },
      { asm: 'fsw f7, 24(sp)', op: 'fsw', rs1: 2, rs2: 7, isFpRs2: true, comment: 'TRAP! FSW of tainted f7 triggers mcause=24 and scrubs all GPRs+FPRs.' }
    ]
  },
  {
    id: '03_full_sanitize_workflow',
    title: '03. Full Secure Compute, SENC* Persist & Multi-Method Sanitize (24 steps)',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Encrypted arena base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Standard stack sp.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret A into a0.' },
      { asm: 'lencd a1, 8(s0)', op: 'lencd', rd: 11, rs1: 8, comment: 'Load secret B into a1.' },
      { asm: 'lencwu a2, 16(s0)', op: 'lencwu', rd: 12, rs1: 8, comment: 'Load secret C into a2.' },
      { asm: 'add t0, a0, a1', op: 'add', rd: 5, rs1: 10, rs2: 11, comment: 't0 = A + B (sensitive).' },
      { asm: 'add t1, t0, a2', op: 'add', rd: 6, rs1: 5, rs2: 12, comment: 't1 = A + B + C (sensitive).' },
      { asm: 'addi t2, t1, 7', op: 'addi', rd: 7, rs1: 6, comment: 't2 tainted.' },
      { asm: 'fmv.w.x f1, t2', op: 'fmv_w_x', rd: 1, rs1: 7, isFpRd: true, comment: 'Copy t2 into FPR f1 (tainted).' },
      { asm: 'fadd.s f2, f1, f1', op: 'fadd_s', rd: 2, rs1: 1, rs2: 1, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted.' },
      { asm: 'fmv.x.w s1, f2', op: 'fmv_x_w', rd: 9, rs1: 2, isFpRs1: true, comment: 'Move f2 back to s1 (tainted).' },
      { asm: 'sencd s1, 32(s0)', op: 'sencd', rs1: 8, rs2: 9, comment: 'Persist sensitive result s1 via sencd.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0 via XOR.' },
      { asm: 'sub a1, a1, a1', op: 'sub_self', rd: 11, rs1: 11, rs2: 11, comment: 'Sanitize a1 via SUB.' },
      { asm: 'lw a2, 0(sp)', op: 'lw', rd: 12, rs1: 2, comment: 'Sanitize a2 via LW.' },
      { asm: 'lui t0, 0x0', op: 'lui', rd: 5, comment: 'Sanitize t0 via LUI.' },
      { asm: 'jal t1, next_pc', op: 'jal', rd: 6, comment: 'Sanitize t1 via JAL.' },
      { asm: 'csrrw t2, mscratch, x0', op: 'csrrw', rd: 7, rs1: 0, comment: 'Sanitize t2 via CSRRW.' },
      { asm: 'fld f1, 0(sp)', op: 'fld', rd: 1, rs1: 2, isFpRd: true, comment: 'Sanitize f1 via FLD.' },
      { asm: 'fld f2, 8(sp)', op: 'fld', rd: 2, rs1: 2, isFpRd: true, comment: 'Sanitize f2 via FLD.' },
      { asm: 'xor s1, s1, s1', op: 'xor_self', rd: 9, rs1: 9, rs2: 9, comment: 'Sanitize s1 via XOR.' },
      { asm: 'sw a0, 0(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'All stores now succeed cleanly.' },
      { asm: 'fsw f1, 4(sp)', op: 'fsw', rs1: 2, rs2: 1, isFpRs2: true, comment: 'FP store succeeds cleanly.' },
      { asm: 'sd s1, 8(sp)', op: 'sd', rs1: 2, rs2: 9, comment: 'Final stack store succeeds with 0 leaks.' }
    ]
  },
  {
    id: '04_priv_trap_scrub',
    title: '04. Privilege Boundary Scrubbing Across ECALL, SRET & MRET (22 steps)',
    category: 'Privilege Scrub',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Stack base sp.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Taint a0.' },
      { asm: 'lencd a1, 8(s0)', op: 'lencd', rd: 11, rs1: 8, comment: 'Taint a1.' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'Taint a2.' },
      { asm: 'fmv.w.x f3, a2', op: 'fmv_w_x', rd: 3, rs1: 12, isFpRd: true, comment: 'Taint FPR f3.' },
      { asm: 'ecall', op: 'ecall', comment: 'Trap entry! Issue AND-gates reads; Commit scrubs a0, a1, a2, f3.' },
      { asm: 'sd a0, 0(sp)', op: 'sd', rs1: 2, rs2: 10, comment: 'Trap handler context save succeeds (a0 was scrubbed to 0).' },
      { asm: 'fsd f3, 8(sp)', op: 'fsd', rs1: 2, rs2: 3, isFpRs2: true, comment: 'Trap handler FP save succeeds (f3 was scrubbed to 0).' },
      { asm: 'lencd t0, 16(s0)', op: 'lencd', rd: 5, rs1: 8, comment: 'Handler loads new encrypted secret into t0.' },
      { asm: 'addi t1, t0, 3', op: 'addi', rd: 6, rs1: 5, comment: 't1 tainted.' },
      { asm: 'sencd t1, 24(s0)', op: 'sencd', rs1: 8, rs2: 6, comment: 'Handler writes back encrypted result.' },
      { asm: 'sret', op: 'sret', comment: 'SRET to S/U-mode triggers full GPR/FPR scrub!' },
      { asm: 'sw t0, 16(sp)', op: 'sw', rs1: 2, rs2: 5, comment: 'Lower-privilege read of t0 sees 0 (no leak).' },
      { asm: 'lencd s1, 32(s0)', op: 'lencd', rd: 9, rs1: 8, comment: 'Load secret into s1.' },
      { asm: 'fmv.w.x f8, s1', op: 'fmv_w_x', rd: 8, rs1: 9, isFpRd: true, comment: 'Taint f8.' },
      { asm: 'add s2, s1, zero', op: 'add', rd: 18, rs1: 9, rs2: 0, comment: 'Taint s2.' },
      { asm: 'mret', op: 'mret', comment: 'MRET boundary scrubs s1, s2, f8.' },
      { asm: 'sd s1, 24(sp)', op: 'sd', rs1: 2, rs2: 9, comment: 'Safe: s1 scrubbed to 0.' },
      { asm: 'fsd f8, 32(sp)', op: 'fsd', rs1: 2, rs2: 8, isFpRs2: true, comment: 'Safe: f8 scrubbed to 0.' },
      { asm: 'sd s2, 40(sp)', op: 'sd', rs1: 2, rs2: 18, comment: 'Safe: s2 scrubbed to 0.' },
      { asm: 'sw zero, 48(sp)', op: 'sw', rs1: 2, rs2: 0, comment: 'Scenario complete with 0 leaks.' }
    ]
  }
,
  {
    id: '05_xor_sanitize',
    title: '05. XOR Sanitization Across 20-Step Loop',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'xor a5, ...', op: 'xor_self', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via XOR.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sw t3, 0(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '06_sub_sanitize',
    title: '06. SUB Sanitization Across 20-Step Loop',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'sub a5, ...', op: 'sub_self', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via SUB.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sd t3, 0(sp)', op: 'sd', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '07_lw_sanitize',
    title: '07. Standard Load Overwrite Across 20 Steps',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'lw a5, ...', op: 'lw', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via LW.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sw t3, 0(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '08_lui_sanitize',
    title: '08. LUI Constant Overwrite Across 20 Steps',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'lui a5, ...', op: 'lui', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via LUI.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sd t3, 0(sp)', op: 'sd', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '09_jal_sanitize',
    title: '09. JAL Call/Return Overwrite Across 20 Steps',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'jal a5, ...', op: 'jal', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via JAL.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sd t3, 0(sp)', op: 'sd', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '10_csr_sanitize',
    title: '10. CSR Read Overwrite Across 20 Steps',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'csrrw a5, ...', op: 'csrrw', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via CSRRW.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sw t3, 0(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '11_x0_sink',
    title: '11. x0 Hardwired Zero Sink Stress (20 steps)',
    category: 'Sanitization',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'xor a5, ...', op: 'xor_self', rd: 15, rs1: 15, rs2: 15, comment: 'Sanitize a5 via XOR.' },
      { asm: 'add t3, a5, t2', op: 'add', rd: 28, rs1: 15, rs2: 7, comment: 't3 computed from sanitized a5 + clean t2 -> clean.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Sanitize a0.' },
      { asm: 'sw t3, 0(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'Standard store of clean t3 succeeds.' }
    ]
  },
  {
    id: '12_fpu_fsd_trap',
    title: '12. FPU Doubleword FSD Leak Trap (20 steps)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'fmv.x.w t3, f2', op: 'fmv_x_w', rd: 28, rs1: 2, isFpRs1: true, comment: 'Move tainted f2 into t3.' },
      { asm: 'addi t4, t3, 1', op: 'addi', rd: 29, rs1: 28, comment: 't4 inherits taint.' },
      { asm: 'fmv.w.x f4, t4', op: 'fmv_w_x', rd: 4, rs1: 29, isFpRd: true, comment: 'f4 tainted.' },
      { asm: 'fsd f4, 0(sp)', op: 'fsd', rs1: 2, rs2: 4, isFpRs2: true, comment: 'TRAP! FSD of tainted f4 -> mcause=24 + scrub.' }
    ]
  },
  {
    id: '13_fpu_roundtrip_trap',
    title: '13. FPU-to-GPR Roundtrip Leak Trap (20 steps)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'fmv.x.w t3, f2', op: 'fmv_x_w', rd: 28, rs1: 2, isFpRs1: true, comment: 'Move tainted f2 into t3.' },
      { asm: 'addi t4, t3, 1', op: 'addi', rd: 29, rs1: 28, comment: 't4 inherits taint.' },
      { asm: 'fmv.w.x f4, t4', op: 'fmv_w_x', rd: 4, rs1: 29, isFpRd: true, comment: 'f4 tainted.' },
      { asm: 'sw t4, 0(sp)', op: 'sw', rs1: 2, rs2: 29, comment: 'TRAP! SW of tainted t4 -> mcause=24 + scrub.' }
    ]
  },
  {
    id: '14_fpu_fld_sanitize',
    title: '14. FLD Sanitization After FP Compute (20 steps)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'fld f2, 8(sp)', op: 'fld', rd: 2, rs1: 2, isFpRd: true, comment: 'FLD clears f2 sensitivity.' },
      { asm: 'fadd.s f3, f2, f0', op: 'fadd_s', rd: 3, rs1: 2, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f3 is clean.' },
      { asm: 'fld f1, 16(sp)', op: 'fld', rd: 1, rs1: 2, isFpRd: true, comment: 'FLD clears f1.' },
      { asm: 'fsw f3, 24(sp)', op: 'fsw', rs1: 2, rs2: 3, isFpRs2: true, comment: 'FSW of clean f3 succeeds.' }
    ]
  },
  {
    id: '15_sencw_persist',
    title: '15. SENCW Encrypted Store Chain (20 steps)',
    category: 'Secure Stores',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'add t3, a4, a5', op: 'add', rd: 28, rs1: 14, rs2: 15, comment: 't3 tainted.' },
      { asm: 'sencw t3, 32(s0)', op: 'sencw', rs1: 8, rs2: 28, comment: 'Encrypted store allowed.' },
      { asm: 'sencd a2, 40(s0)', op: 'sencd', rs1: 8, rs2: 12, comment: 'Encrypted store allowed.' },
      { asm: 'mret', op: 'mret', comment: 'Scrub all sensitive registers at MRET.' }
    ]
  },
  {
    id: '16_sencd_persist',
    title: '16. SENCD Encrypted Doubleword Chain (20 steps)',
    category: 'Secure Stores',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'add t3, a4, a5', op: 'add', rd: 28, rs1: 14, rs2: 15, comment: 't3 tainted.' },
      { asm: 'sencd t3, 32(s0)', op: 'sencd', rs1: 8, rs2: 28, comment: 'Encrypted store allowed.' },
      { asm: 'sencd a2, 40(s0)', op: 'sencd', rs1: 8, rs2: 12, comment: 'Encrypted store allowed.' },
      { asm: 'mret', op: 'mret', comment: 'Scrub all sensitive registers at MRET.' }
    ]
  },
  {
    id: '17_multi_reg_leak',
    title: '17. Multi-Register Fan-Out & Late Trap (20 steps)',
    category: 'GPR Traps',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'addi t5, zero, 77', op: 'addi', rd: 30, rs1: 0, comment: 'Clean value t5=77.' },
      { asm: 'add t6, t5, t0', op: 'add', rd: 31, rs1: 30, rs2: 5, comment: 't6 clean.' },
      { asm: 'add t3, a5, t6', op: 'add', rd: 28, rs1: 15, rs2: 31, comment: 't3 tainted via a5.' },
      { asm: 'sd t3, 0(sp)', op: 'sd', rs1: 2, rs2: 28, comment: 'TRAP! SD of tainted t3 -> mcause=24 + scrub.' }
    ]
  },
  {
    id: '18_mret_isolation',
    title: '18. MRET Context Switch Isolation (20 steps)',
    category: 'Privilege Scrub',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'add t3, a5, zero', op: 'add', rd: 28, rs1: 15, rs2: 0, comment: 't3 tainted.' },
      { asm: 'mret', op: 'mret', comment: 'MRET privilege scrub zeroes all tainted GPRs & FPRs.' },
      { asm: 'sd t3, 0(sp)', op: 'sd', rs1: 2, rs2: 28, comment: 'Post-scrub store sees 0 (no leak).' },
      { asm: 'fsw f2, 8(sp)', op: 'fsw', rs1: 2, rs2: 2, isFpRs2: true, comment: 'Post-scrub FP store sees 0.' }
    ]
  },
  {
    id: '19_sret_isolation',
    title: '19. SRET Context Switch Isolation (20 steps)',
    category: 'Privilege Scrub',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'add t3, a5, zero', op: 'add', rd: 28, rs1: 15, rs2: 0, comment: 't3 tainted.' },
      { asm: 'sret', op: 'sret', comment: 'SRET privilege scrub zeroes all tainted GPRs & FPRs.' },
      { asm: 'sw t3, 0(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'Post-scrub store sees 0 (no leak).' },
      { asm: 'fsw f2, 8(sp)', op: 'fsw', rs1: 2, rs2: 2, isFpRs2: true, comment: 'Post-scrub FP store sees 0.' }
    ]
  },
  {
    id: '20_mixed_addr_pointer',
    title: '20. Tainted Pointer Base vs Clean Data Store (20 steps)',
    category: 'Policy Nuance',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lui sp, 0x80140', op: 'lui', rd: 2, comment: 'Set stack base sp.' },
      { asm: 'addi t0, zero, 5', op: 'addi', rd: 5, rs1: 0, comment: 'Clean constant t0=5.' },
      { asm: 'addi t1, zero, 9', op: 'addi', rd: 6, rs1: 0, comment: 'Clean constant t1=9.' },
      { asm: 'add t2, t0, t1', op: 'add', rd: 7, rs1: 5, rs2: 6, comment: 't2 remains clean.' },
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Load secret into a0 (sensitive).' },
      { asm: 'lencwu a1, 8(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 (sensitive).' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'a2 tainted via a0 | a1.' },
      { asm: 'addi a3, a2, 12', op: 'addi', rd: 13, rs1: 12, comment: 'a3 tainted via a2.' },
      { asm: 'sencd a3, 16(s0)', op: 'sencd', rs1: 8, rs2: 13, comment: 'Encrypted store sencd allowed.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'FPR f1 tainted from a0.' },
      { asm: 'fld f0, 0(sp)', op: 'fld', rd: 0, rs1: 2, isFpRd: true, comment: 'f0 loaded clean.' },
      { asm: 'fadd.s f2, f1, f0', op: 'fadd_s', rd: 2, rs1: 1, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f2 tainted via f1.' },
      { asm: 'add a4, a3, t0', op: 'add', rd: 14, rs1: 13, rs2: 5, comment: 'a4 tainted via a3.' },
      { asm: 'add a5, a4, t1', op: 'add', rd: 15, rs1: 14, rs2: 6, comment: 'a5 tainted via a4.' },
      { asm: 'sencw a5, 24(s0)', op: 'sencw', rs1: 8, rs2: 15, comment: 'Encrypted store sencw allowed.' },
      { asm: 'addi t5, zero, 77', op: 'addi', rd: 30, rs1: 0, comment: 'Clean value t5=77.' },
      { asm: 'add t6, t5, t0', op: 'add', rd: 31, rs1: 30, rs2: 5, comment: 't6 clean.' },
      { asm: 'sw t6, 0(a5)', op: 'sw', rs1: 15, rs2: 31, comment: 'Tainted base a5 with clean rs2=t6: store value is clean.' },
      { asm: 'xor a5, a5, a5', op: 'xor_self', rd: 15, rs1: 15, rs2: 15, comment: 'Clean up pointer a5.' }
    ]
  }  ,
  {
    id: '21_ctrl_flow_trap',
    title: '21. Optional Control-Flow Trap (SEREPAEnableCtrlFlowTrap -> mcause=27)',
    category: 'Privilege Scrub',
    summary: 'Demonstrates mcause=27 (SEREPA_SEC_CTRL_FLOW_VIOLATION) when SEREPAEnableCtrlFlowTrap=1 is enabled in cva6_config_pkg.',
    steps: [
      { asm: 'lui s0, 0x80080', op: 'lui', rd: 8, comment: 'Set encrypted base s0.' },
      { asm: 'lencwu a1, 0(s0)', op: 'lencwu', rd: 11, rs1: 8, comment: 'Load secret into a1 -> gpr_sens_q[11]=1.' },
      { asm: 'beq a1, zero, fail', op: 'beq', rs1: 11, rs2: 0, comment: 'If SEREPAEnableCtrlFlowTrap=1 -> TRAP mcause=27! If 0 -> branch allowed.' }
    ]
  }
]

interface CacheMiniSlot { way: number; valid: boolean; addr: string; sensitive: boolean; dirty: boolean }
const makeMiniCache = (): CacheMiniSlot[] =>
  Array.from({ length: 8 }, (_, way) => ({
    way, valid: false, addr: '—', sensitive: false, dirty: false
  }))
const cacheWays = ref<CacheMiniSlot[]>(makeMiniCache())
const decFsm = ref('DEC_IDLE')
const encFsm = ref('ENC_IDLE')
const sidebarEl = ref<HTMLElement | null>(null)
const MASK64 = 0xffffffffffffffffn
const gprSens = ref<boolean[]>(Array(32).fill(false))
const fprSens = ref<boolean[]>(Array(32).fill(false))
const gprVals = ref<bigint[]>(Array(32).fill(0n))
const fprVals = ref<bigint[]>(Array(32).fill(0n))
const changedGprs = ref<boolean[]>(Array(32).fill(false))
const changedFprs = ref<boolean[]>(Array(32).fill(false))
const memWords = ref<Record<string, number>>({})
const ctAuthMap = ref<Record<string, boolean>>({})

function parseImm(asm: string, explicitImm?: string): bigint {
  if (explicitImm !== undefined && explicitImm !== '') {
    try { return BigInt(explicitImm) } catch {}
  }
  const clean = asm.split('#')[0].trim()
  const mOff = clean.match(/(-?(?:0x[0-9a-fA-F]+|\d+))\s*\(/)
  if (mOff) return BigInt(mOff[1])
  const parts = clean.split(/[\s,]+/).filter(Boolean)
  const last = parts[parts.length - 1]
  if (last && /^-?(0x[0-9a-fA-F]+|\d+)$/.test(last)) return BigInt(last)
  return 0n
}

function readMemBytes(addr: bigint, bytes: 1 | 2 | 4 | 8, signed: boolean, isLenc: boolean, rdHint: number, immHint: bigint): bigint {
  const w0Addr = addr & ~3n
  const w0Key = '0x' + w0Addr.toString(16)
  const w1Key = '0x' + (w0Addr + 4n).toString(16)
  const hasReal = memWords.value[w0Key] !== undefined
  let val = 0n
  if (hasReal) {
    const w0 = BigInt(memWords.value[w0Key] >>> 0)
    const w1 = BigInt((memWords.value[w1Key] ?? 0) >>> 0)
    const shift = (addr & 3n) * 8n
    const combined = ((w1 << 32n) | w0) >> shift
    const mask = (1n << BigInt(bytes * 8)) - 1n
    val = combined & mask
  } else {
    const fallback = isLenc
      ? (0x53455245dead0000n | ((immHint & 0xffffn) + 0x100n + BigInt(rdHint)))
      : (0x0000000012340000n + (immHint & 0xffffn))
    const mask = (1n << BigInt(bytes * 8)) - 1n
    val = fallback & mask
  }
  if (signed && bytes < 8) {
    val = BigInt.asIntN(bytes * 8, val) & MASK64
  }
  return val & MASK64
}

function writeMemBytes(addr: bigint, bytes: 1 | 2 | 4 | 8, val: bigint) {
  const w0Addr = addr & ~3n
  const w0Key = '0x' + w0Addr.toString(16)
  if (bytes === 8 && (addr & 3n) === 0n) {
    memWords.value[w0Key] = Number(val & 0xffffffffn) >>> 0
    memWords.value['0x' + (w0Addr + 4n).toString(16)] = Number((val >> 32n) & 0xffffffffn) >>> 0
    return
  }
  const shift = (addr & 3n) * 8n
  const mask = (1n << BigInt(bytes * 8)) - 1n
  const cur0 = BigInt((memWords.value[w0Key] ?? 0) >>> 0)
  const updated0 = (cur0 & ~(mask << shift)) | ((val & mask) << shift)
  memWords.value[w0Key] = Number(updated0 & 0xffffffffn) >>> 0
}
const fmtHex = (v: bigint) => '0x' + (v & MASK64).toString(16).padStart(16, '0')
const searchQuery = ref<string>('')
const selectedId = ref<string>(SCENARIOS[0].id)
const stepIdx = ref<number>(0)
const trappedStep = ref<number | null>(null)
const lastEvent = ref<string>('Ready. Click "Step Next" or "Auto-Play" to run the scenario.')
const lastTrap = ref<string>('')
const execLog = ref<string[]>([])
const autoTimer = ref<number | null>(null)

const smuInfo = ref({
  srcSens: false,
  rdSets: false,
  rdClears: false,
  readGateActive: false
})

const customOp = ref<OpType>('lencd')
const customRd = ref(10)
const customRs1 = ref(8)
const customRs2 = ref(10)
const enableCtrlFlowTrap = ref(false)

const ALL_SCENARIOS = [...SCENARIOS, ...(SEREPA_57_SCENARIOS as Scenario[])]

const matchesQuery = (sc: Scenario) => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return true
  return sc.title.toLowerCase().includes(q) || sc.category.toLowerCase().includes(q) || sc.id.toLowerCase().includes(q)
}

const curatedGroups = computed(() => {
  const map: Record<string, Scenario[]> = {}
  for (const sc of SCENARIOS) {
    if (!matchesQuery(sc)) continue
    if (!map[sc.category]) map[sc.category] = []
    map[sc.category].push(sc)
  }
  return map
})

const suiteGroups = computed(() => {
  const map: Record<string, Scenario[]> = {}
  for (const sc of (SEREPA_57_SCENARIOS as Scenario[])) {
    if (!matchesQuery(sc)) continue
    if (!map[sc.category]) map[sc.category] = []
    map[sc.category].push(sc)
  }
  return map
})

const filteredCount = computed(() => ALL_SCENARIOS.filter(matchesQuery).length)
const activeScenario = computed(() => ALL_SCENARIOS.find((s) => s.id === selectedId.value) ?? ALL_SCENARIOS[0])

function stopAuto() {
  if (autoTimer.value !== null) {
    clearInterval(autoTimer.value)
    autoTimer.value = null
  }
}

onUnmounted(stopAuto)

function resetSim() {
  stopAuto()
  cacheWays.value = makeMiniCache()
  decFsm.value = 'DEC_IDLE'
  encFsm.value = 'ENC_IDLE'
  gprSens.value = Array(32).fill(false)
  fprSens.value = Array(32).fill(false)
  gprVals.value = Array(32).fill(0n)
  fprVals.value = Array(32).fill(0n)
  changedGprs.value = Array(32).fill(false)
  changedFprs.value = Array(32).fill(false)
  memWords.value = { ...(activeScenario.value.initMem ?? {}) }
  ctAuthMap.value = { ...(activeScenario.value.ctLines ?? {}) }
  stepIdx.value = 0
  trappedStep.value = null
  lastTrap.value = ''
  lastEvent.value = `Loaded "${activeScenario.value.title}". Click "Step Next" to begin.`
  execLog.value = []
  smuInfo.value = { srcSens: false, rdSets: false, rdClears: false, readGateActive: false }
}

function selectScenario() {
  resetSim()
}

function pushLog(msg: string) {
  execLog.value = [msg, ...execLog.value.slice(0, 11)]
}

function scrubValues(nextGprVals: bigint[], nextFprVals: bigint[], gSens: boolean[], fSens: boolean[]) {
  for (let i = 1; i < 32; i++) {
    if (gSens[i]) nextGprVals[i] = 0n
  }
  for (let i = 0; i < 32; i++) {
    if (fSens[i]) nextFprVals[i] = 0n
  }
}

function executeInstr(ins: SimInstr, currentStepNum?: number) {
  const nextGpr = [...gprSens.value]
  const nextFpr = [...fprSens.value]
  const nextGprVals = [...gprVals.value]
  const nextFprVals = [...fprVals.value]
  const nextChgG = Array(32).fill(false)
  const nextChgF = Array(32).fill(false)
  const markScrubChanges = () => {
    for (let i = 1; i < 32; i++) if (nextGpr[i] || nextGprVals[i] !== gprVals.value[i]) nextChgG[i] = nextGpr[i]
    for (let i = 0; i < 32; i++) if (nextFpr[i] || nextFprVals[i] !== fprVals.value[i]) nextChgF[i] = nextFpr[i]
    changedGprs.value = nextChgG; changedFprs.value = nextChgF
  }
  lastTrap.value = ''

  const r1s = ins.rs1 !== undefined ? (ins.isFpRs1 ? nextFpr[ins.rs1] : (ins.rs1 !== 0 && nextGpr[ins.rs1])) : false
  const r2s = ins.rs2 !== undefined ? (ins.isFpRs2 ? nextFpr[ins.rs2] : (ins.rs2 !== 0 && nextGpr[ins.rs2])) : false
  const srcSens = r1s || r2s

  const raiseTrap = (cause: string, fsmMsg: string | null, evMsg: string, logMsg: string) => {
    lastTrap.value = cause
    if (currentStepNum !== undefined) trappedStep.value = currentStepNum
    scrubValues(nextGprVals, nextFprVals, nextGpr, nextFpr)
    gprVals.value = nextGprVals; fprVals.value = nextFprVals
    markScrubChanges()
    gprSens.value = Array(32).fill(false)
    fprSens.value = Array(32).fill(false)
    if (fsmMsg) decFsm.value = fsmMsg
    smuInfo.value = { srcSens: false, rdSets: false, rdClears: false, readGateActive: true }
    lastEvent.value = evMsg
    pushLog(logMsg)
  }

  if (ins.op === 'norm_ld_sens') {
    raiseTrap(
      'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)',
      'DEC_IDLE (Blocked by secure_cachelines)',
      `TRAP mcause=25! ${ins.asm} attempted a standard load on a Sensitive D-Cache line. Result zeroed, trap raised, and registers scrubbed.`,
      `[TRAP mcause=25] ${ins.asm} -> blocked by secure_cachelines`
    )
    return
  }

  if (ins.op === 'lenc_auth_fail') {
    raiseTrap(
      'mcause = 26 (SEREPA_SEC_AUTH_FAILURE)',
      'DEC_GATHER_META -> DEC_PROCESS (TAG MISMATCH) -> mcause=26',
      `TRAP mcause=26! ${ins.asm} failed ASCON-128a tag check. Unauthenticated line discarded, rd NOT written, and registers scrubbed.`,
      `[TRAP mcause=26] ${ins.asm} -> ASCON tag mismatch, line discarded`
    )
    return
  }

  if (ins.op === 'beq') {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: srcSens && enableCtrlFlowTrap.value }
    if (srcSens && enableCtrlFlowTrap.value) {
      raiseTrap(
        'mcause = 27 (SEREPA_SEC_CTRL_FLOW_VIOLATION)',
        null,
        `TRAP mcause=27! ${ins.asm} read a sensitive GPR with SEREPAEnableCtrlFlowTrap=1. Registers scrubbed.`,
        `[TRAP mcause=27] ${ins.asm} -> control-flow trap raised, registers scrubbed`
      )
      return
    }
    changedGprs.value = nextChgG; changedFprs.value = nextChgF
    lastEvent.value = `Committed ${ins.asm}: ${srcSens ? 'SEREPAEnableCtrlFlowTrap=0 so branch on sensitive GPR is allowed.' : 'Operands are clean.'}`
    pushLog(`[COMMIT] ${ins.asm} -> branch permitted (CtrlFlowTrap=${enableCtrlFlowTrap.value ? 1 : 0})`)
    return
  }

  if (ins.op === 'mret' || ins.op === 'sret' || ins.op === 'ecall') {
    const kind = ins.op === 'ecall' ? 'Trap entry (ecall)' : `${ins.op.toUpperCase()} return`
    smuInfo.value = { srcSens: false, rdSets: false, rdClears: false, readGateActive: true }
    scrubValues(nextGprVals, nextFprVals, nextGpr, nextFpr)
    gprVals.value = nextGprVals; fprVals.value = nextFprVals
    markScrubChanges()
    gprSens.value = Array(32).fill(false)
    fprSens.value = Array(32).fill(false)
    lastEvent.value = `${kind}: Issue AND-gate active; Commit cleared gpr_sens_q/fpr_sens_q and scrubbed sensitive physical registers.`
    pushLog(`[SCRUB] ${ins.asm} -> all GPR/FPR taint cleared & regfile zeroed`)
    return
  }

  const v1 = ins.rs1 !== undefined ? (ins.isFpRs1 ? nextFprVals[ins.rs1] : (ins.rs1 === 0 ? 0n : nextGprVals[ins.rs1])) : 0n
  const v2 = ins.rs2 !== undefined ? (ins.isFpRs2 ? nextFprVals[ins.rs2] : (ins.rs2 === 0 ? 0n : nextGprVals[ins.rs2])) : 0n
  const immVal = parseImm(ins.asm, ins.imm)
  const effAddr = (v1 + immVal) & MASK64
  const lineAddr = effAddr & ~63n
  const lineKey = '0x' + lineAddr.toString(16)
  const isSuiteWithCt = activeScenario.value.ctLines !== undefined

  const allocCacheSlot = (sensitive: boolean, dirty: boolean) => {
    let slot = cacheWays.value.find(w => w.valid && w.addr === lineKey)
    if (!slot) {
      slot = cacheWays.value.find(w => !w.valid)
      if (!slot) {
        slot = cacheWays.value[0]
        if (slot.valid && slot.dirty && slot.sensitive) {
          encFsm.value = `ENC_PROCESS -> WB_EVICT (${slot.addr} encrypted w/ PRNG Nonce + Tag)`
        }
      }
      slot.valid = true
      slot.addr = lineKey
    }
    slot.sensitive = sensitive
    if (dirty) slot.dirty = true
    return slot
  }

  // Standard stores
  if (ins.op === 'sb' || ins.op === 'sh' || ins.op === 'sw' || ins.op === 'sd' || ins.op === 'fsw' || ins.op === 'fsd') {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: r2s }
    if (r2s) {
      raiseTrap(
        'mcause = 24 (SEREPA_SEC_STORE_GPR_VIOLATION)',
        null,
        `TRAP! ${ins.asm} blocked at commit (rs2 is sensitive). Raised mcause=24 and scrubbed all sensitive registers.`,
        `[TRAP mcause=24] ${ins.asm} -> store suppressed, registers scrubbed`
      )
      return
    }
    const existing = cacheWays.value.find(w => w.valid && w.addr === lineKey)
    if ((existing && existing.sensitive) || (isSuiteWithCt && ctAuthMap.value[lineKey] !== undefined)) {
      raiseTrap(
        'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)',
        'DEC_IDLE (Standard store blocked on Sensitive D-Cache line)',
        `TRAP mcause=25! ${ins.asm} attempted a standard store to Sensitive line ${lineKey}. Store suppressed and registers scrubbed.`,
        `[TRAP mcause=25] ${ins.asm} -> normal store to sensitive line blocked`
      )
      return
    }
    const stBytes: 1 | 2 | 4 | 8 = ins.op === 'sb' ? 1 : ins.op === 'sh' ? 2 : (ins.op === 'sd' || ins.op === 'fsd') ? 8 : 4
    writeMemBytes(effAddr, stBytes, v2)
    allocCacheSlot(false, true)
    changedGprs.value = nextChgG; changedFprs.value = nextChgF
    lastEvent.value = `Committed ${ins.asm}: rs2 is non-sensitive; store of ${fmtHex(v2)} to ${'0x' + effAddr.toString(16)} permitted.`
    pushLog(`[COMMIT] ${ins.asm} -> store allowed`)
    return
  }

  // Encrypted stores (SENC*)
  if (ins.op === 'sencb' || ins.op === 'sench' || ins.op === 'sencw' || ins.op === 'sencd') {
    if (isSuiteWithCt && (effAddr < 0x80080000n || effAddr >= 0x80100000n)) {
      raiseTrap(
        'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)',
        'DEC_IDLE (Address outside .ciphertext_space)',
        `TRAP mcause=25! ${ins.asm} targeted ${'0x' + effAddr.toString(16)} outside .ciphertext_space.`,
        `[TRAP mcause=25] ${ins.asm} -> out-of-bounds encrypted store`
      )
      return
    }
    const existing = cacheWays.value.find(w => w.valid && w.addr === lineKey)
    if (!existing && isSuiteWithCt && ctAuthMap.value[lineKey] === false) {
      raiseTrap(
        'mcause = 26 (SEREPA_SEC_AUTH_FAILURE)',
        'DEC_GATHER_META -> DEC_PROCESS (TAG MISMATCH) -> mcause=26',
        `TRAP mcause=26! ${ins.asm} cold miss on ${lineKey} failed ASCON-128a tag check. Line discarded and registers scrubbed.`,
        `[TRAP mcause=26] ${ins.asm} -> cold senc* miss auth failure`
      )
      return
    }
    const stBytes: 1 | 2 | 4 | 8 = ins.op === 'sencb' ? 1 : ins.op === 'sench' ? 2 : ins.op === 'sencw' ? 4 : 8
    writeMemBytes(effAddr, stBytes, v2)
    ctAuthMap.value[lineKey] = true
    allocCacheSlot(true, true)
    encFsm.value = 'ENC_IDLE (D$ Dirty=1, Sensitive=1 — Encrypted on Evict)'
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: false }
    changedGprs.value = nextChgG; changedFprs.value = nextChgF
    lastEvent.value = `Committed ${ins.asm}: encrypted store of ${fmtHex(v2)} to ${'0x' + effAddr.toString(16)}; D$ line ${lineKey} Sensitive=1, Dirty=1.`
    pushLog(`[COMMIT] ${ins.asm} -> encrypted store allowed`)
    return
  }

  // Standard loads hitting a sensitive line -> mcause=25
  const isStdLoad = ['lb', 'lh', 'lw', 'ld', 'lbu', 'lhu', 'lwu', 'flw', 'fld'].includes(ins.op)
  if (isStdLoad) {
    const existing = cacheWays.value.find(w => w.valid && w.addr === lineKey)
    if ((existing && existing.sensitive) || (isSuiteWithCt && ctAuthMap.value[lineKey] !== undefined)) {
      raiseTrap(
        'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)',
        'DEC_IDLE (Blocked by secure_cachelines)',
        `TRAP mcause=25! ${ins.asm} attempted a standard load on Sensitive line ${lineKey}. Result zeroed and registers scrubbed.`,
        `[TRAP mcause=25] ${ins.asm} -> blocked by secure_cachelines`
      )
      return
    }
  }

  // Encrypted loads (LENC*)
  const isLenc = ['lencb', 'lench', 'lencw', 'lencd', 'lencbu', 'lenchu', 'lencwu'].includes(ins.op)
  if (isLenc) {
    if (isSuiteWithCt && (effAddr < 0x80080000n || effAddr >= 0x80100000n)) {
      raiseTrap(
        'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)',
        'DEC_IDLE (Address outside .ciphertext_space)',
        `TRAP mcause=25! ${ins.asm} targeted ${'0x' + effAddr.toString(16)} outside .ciphertext_space.`,
        `[TRAP mcause=25] ${ins.asm} -> out-of-bounds encrypted load`
      )
      return
    }
    const existing = cacheWays.value.find(w => w.valid && w.addr === lineKey)
    if (!existing && isSuiteWithCt && ctAuthMap.value[lineKey] === false) {
      raiseTrap(
        'mcause = 26 (SEREPA_SEC_AUTH_FAILURE)',
        'DEC_GATHER_META -> DEC_PROCESS (TAG MISMATCH) -> mcause=26',
        `TRAP mcause=26! ${ins.asm} on ${lineKey} failed ASCON-128a tag check. Unauthenticated line discarded, rd NOT written, and registers scrubbed.`,
        `[TRAP mcause=26] ${ins.asm} -> ASCON tag mismatch, line discarded`
      )
      return
    }
    if (!existing) {
      decFsm.value = `DEC_GATHER_META -> DEC_PROCESS -> FILL_CACHE_LINE (${lineKey}, Sensitive=1)`
    } else {
      decFsm.value = `DEC_IDLE (D$ Hit on ${lineKey}, Sensitive=1)`
    }
    allocCacheSlot(true, false)
  }

  let sets = false
  let clears = false
  if (isLenc) {
    sets = true
  } else if (ins.op === 'add' || ins.op === 'addi' || ins.op === 'fmv_w_x' || ins.op === 'fadd_s' || ins.op === 'fmv_x_w') {
    sets = srcSens
    clears = !srcSens
  } else {
    clears = true
  }

  const rd = ins.rd ?? 0
  const mnem = ins.asm.trim().split(/\s+/)[0].toLowerCase()
  let newVal = 0n

  if (isLenc) {
    const bytes: 1 | 2 | 4 | 8 = (ins.op === 'lencb' || ins.op === 'lencbu') ? 1 : (ins.op === 'lench' || ins.op === 'lenchu') ? 2 : ins.op === 'lencd' ? 8 : 4
    const signed = ins.op === 'lencb' || ins.op === 'lench' || ins.op === 'lencw'
    newVal = readMemBytes(effAddr, bytes, signed, true, rd, immVal)
  } else if (isStdLoad) {
    const bytes: 1 | 2 | 4 | 8 = (ins.op === 'lb' || ins.op === 'lbu') ? 1 : (ins.op === 'lh' || ins.op === 'lhu') ? 2 : (ins.op === 'ld' || ins.op === 'fld') ? 8 : 4
    const signed = ins.op === 'lb' || ins.op === 'lh' || ins.op === 'lw'
    newVal = readMemBytes(effAddr, bytes, signed, false, rd, immVal)
  } else if (ins.op === 'add' || ins.op === 'fadd_s') {
    if (mnem === 'sub' || mnem === 'subw') newVal = (v1 - v2) & MASK64
    else if (mnem === 'xor') newVal = (v1 ^ v2) & MASK64
    else if (mnem === 'or') newVal = (v1 | v2) & MASK64
    else if (mnem === 'and') newVal = (v1 & v2) & MASK64
    else if (mnem === 'sll') newVal = (v1 << (v2 & 63n)) & MASK64
    else if (mnem === 'srl') newVal = (v1 & MASK64) >> (v2 & 63n)
    else if (mnem === 'mul') newVal = (v1 * v2) & MASK64
    else newVal = (v1 + v2) & MASK64
  } else if (ins.op === 'addi') {
    if (mnem === 'xori') newVal = (v1 ^ immVal) & MASK64
    else if (mnem === 'ori') newVal = (v1 | immVal) & MASK64
    else if (mnem === 'andi') newVal = (v1 & immVal) & MASK64
    else if (mnem === 'slli') newVal = (v1 << (immVal & 63n)) & MASK64
    else if (mnem === 'srli') newVal = (v1 & MASK64) >> (immVal & 63n)
    else if (mnem === 'mv') newVal = v1
    else newVal = (v1 + immVal) & MASK64
  } else if (ins.op === 'fmv_w_x' || ins.op === 'fmv_x_w') {
    newVal = v1
  } else if (ins.op === 'xor_self' || ins.op === 'sub_self') {
    newVal = 0n
  } else if (ins.op === 'lui') {
    newVal = ((immVal << 12n) & MASK64)
  } else if (ins.op === 'la' || ins.op === 'li' || ins.op === 'auipc') {
    newVal = (immVal & MASK64)
  } else if (ins.op === 'jal') {
    newVal = 0x0000000080000104n
  } else if (ins.op === 'csrrw') {
    newVal = 0x0000000000000000n
  }

  if (ins.isFpRd) {
    nextFpr[rd] = sets
    nextFprVals[rd] = newVal
    nextChgF[rd] = true
    smuInfo.value = { srcSens, rdSets: sets, rdClears: clears, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: f${rd} = ${fmtHex(newVal)}, sensitivity = ${sets ? '1 (SENSITIVE)' : '0 (CLEAN)'}.`
    pushLog(`[COMMIT] ${ins.asm} -> f${rd}=${sets ? 'SENS' : '0'}`)
  } else if (rd !== 0) {
    nextGpr[rd] = sets
    nextGprVals[rd] = newVal
    nextChgG[rd] = true
    smuInfo.value = { srcSens, rdSets: sets, rdClears: clears, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: x${rd} (${ABI[rd]}) = ${fmtHex(newVal)}, sensitivity = ${sets ? '1 (SENSITIVE)' : '0 (CLEAN)'}.`
    pushLog(`[COMMIT] ${ins.asm} -> x${rd}(${ABI[rd]})=${sets ? 'SENS' : '0'}`)
  } else {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: x0 is hardwired 0 and remains clean.`
    pushLog(`[COMMIT] ${ins.asm} -> x0=0 (hardwired)`)
  }

  gprSens.value = nextGpr
  fprSens.value = nextFpr
  gprVals.value = nextGprVals
  fprVals.value = nextFprVals
  changedGprs.value = nextChgG
  changedFprs.value = nextChgF
}
function scrollToStep(idx: number) {
  requestAnimationFrame(() => {
    const el = sidebarEl.value?.querySelector(`[data-step="${idx}"]`) as HTMLElement | null
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  })
}

function stepPreset() {
  if (stepIdx.value >= activeScenario.value.steps.length) {
    resetSim()
    return
  }
  const idx = stepIdx.value
  executeInstr(activeScenario.value.steps[idx], idx)
  stepIdx.value++
  scrollToStep(idx)
}

function toggleAutoPlay() {
  if (autoTimer.value !== null) {
    stopAuto()
    return
  }
  if (stepIdx.value >= activeScenario.value.steps.length) {
    resetSim()
  }
  autoTimer.value = window.setInterval(() => {
    if (stepIdx.value >= activeScenario.value.steps.length) {
      stopAuto()
      return
    }
    stepPreset()
  }, 1100)
}

function runCustom() {
  const op = customOp.value
  const rd = customRd.value
  const r1 = customRs1.value
  const r2 = customRs2.value
  const map: Partial<Record<OpType, SimInstr>> = {
    lencd:    { asm: `lencd ${ABI[rd]}, 0(${ABI[r1]})`, comment: '', op, rd, rs1: r1 },
    lencwu:   { asm: `lencwu ${ABI[rd]}, 0(${ABI[r1]})`, comment: '', op, rd, rs1: r1 },
    add:      { asm: `add ${ABI[rd]}, ${ABI[r1]}, ${ABI[r2]}`, comment: '', op, rd, rs1: r1, rs2: r2 },
    addi:     { asm: `addi ${ABI[rd]}, ${ABI[r1]}, 16`, comment: '', op, rd, rs1: r1 },
    xor_self: { asm: `xor ${ABI[rd]}, ${ABI[rd]}, ${ABI[rd]}`, comment: '', op, rd, rs1: rd, rs2: rd },
    sub_self: { asm: `sub ${ABI[rd]}, ${ABI[rd]}, ${ABI[rd]}`, comment: '', op, rd, rs1: rd, rs2: rd },
    lw:       { asm: `lw ${ABI[rd]}, 0(${ABI[r1]})`, comment: '', op, rd, rs1: r1 },
    lui:      { asm: `lui ${ABI[rd]}, 0x1000`, comment: '', op, rd },
    jal:      { asm: `jal ${ABI[rd]}, target`, comment: '', op, rd },
    csrrw:    { asm: `csrrw ${ABI[rd]}, mscratch, zero`, comment: '', op, rd, rs1: 0 },
    fmv_w_x:  { asm: `fmv.w.x f${rd}, ${ABI[r1]}`, comment: '', op, rd, rs1: r1, isFpRd: true },
    fadd_s:   { asm: `fadd.s f${rd}, f${r1}, f${r2}`, comment: '', op, rd, rs1: r1, rs2: r2, isFpRd: true, isFpRs1: true, isFpRs2: true },
    fmv_x_w:  { asm: `fmv.x.w ${ABI[rd]}, f${r1}`, comment: '', op, rd, rs1: r1, isFpRs1: true },
    fld:      { asm: `fld f${rd}, 0(${ABI[r1]})`, comment: '', op, rd, rs1: r1, isFpRd: true },
    sw:       { asm: `sw ${ABI[r2]}, 0(${ABI[r1]})`, comment: '', op, rs1: r1, rs2: r2 },
    sd:       { asm: `sd ${ABI[r2]}, 0(${ABI[r1]})`, comment: '', op, rs1: r1, rs2: r2 },
    fsw:      { asm: `fsw f${r2}, 0(${ABI[r1]})`, comment: '', op, rs1: r1, rs2: r2, isFpRs2: true },
    fsd:      { asm: `fsd f${r2}, 0(${ABI[r1]})`, comment: '', op, rs1: r1, rs2: r2, isFpRs2: true },
    sencw:    { asm: `sencw ${ABI[r2]}, 0(${ABI[r1]})`, comment: '', op, rs1: r1, rs2: r2 },
    sencd:    { asm: `sencd ${ABI[r2]}, 0(${ABI[r1]})`, comment: '', op, rs1: r1, rs2: r2 },
    beq:      { asm: `beq ${ABI[r1]}, ${ABI[r2]}, target`, comment: '', op, rs1: r1, rs2: r2 },
    ecall:    { asm: 'ecall', comment: '', op },
    sret:     { asm: 'sret', comment: '', op },
    mret:     { asm: 'mret', comment: '', op }
  }
  if (map[op]) executeInstr(map[op]!)
}
</script>

<template>
  <div class="sim-layout">
    <div class="sim-main">
      <div class="sim-top-bar">
        <div class="sim-select-wrap">
          <div class="scen-hdr-row">
            <label for="scen-select">Scenario ({{ filteredCount }} / {{ ALL_SCENARIOS.length }} matching):</label>
            <input
              v-model="searchQuery"
              type="text"
              class="scen-search"
              placeholder="Search test name (e.g. lenc, fpu, evict, mret)..."
            />
          </div>
          <select id="scen-select" v-model="selectedId" @change="selectScenario">
            <optgroup v-for="(list, cat) in curatedGroups" :key="'c-' + cat" :label="`Curated — ${cat} (${list.length})`">
              <option v-for="s in list" :key="s.id" :value="s.id">
                {{ s.title }}
              </option>
            </optgroup>
            <optgroup v-for="(list, grp) in suiteGroups" :key="'s-' + grp" :label="`${grp} (${list.length})`">
              <option v-for="s in list" :key="s.id" :value="s.id">
                {{ s.title }}
              </option>
            </optgroup>
          </select>
        </div>
        <div class="sim-controls">
          <button type="button" class="sim-btn primary" @click="stepPreset">
            {{ stepIdx >= activeScenario.steps.length ? 'Restart' : 'Step Next' }}
          </button>
          <button type="button" class="sim-btn" @click="toggleAutoPlay">
            {{ autoTimer !== null ? 'Pause' : 'Auto-Play' }}
          </button>
          <button type="button" class="sim-btn" @click="resetSim">Reset</button>
        </div>
      </div>

      <div class="scen-summary-banner">
        <span class="scen-badge">{{ activeScenario.category }}</span>
        <span class="scen-summary-text">{{ activeScenario.summary || activeScenario.title }}</span>
      </div>

      <div class="sim-custom">
        <span class="custom-lbl">Custom Execution:</span>
        <select v-model="customOp">
          <option value="lencd">lencd rd, 0(rs1)</option>
          <option value="lencwu">lencwu rd, 0(rs1)</option>
          <option value="add">add rd, rs1, rs2</option>
          <option value="addi">addi rd, rs1, 16</option>
          <option value="xor_self">xor rd, rd, rd (self-clear)</option>
          <option value="sub_self">sub rd, rd, rd (self-clear)</option>
          <option value="lw">lw rd, 0(rs1)</option>
          <option value="lui">lui rd, 0x1000</option>
          <option value="jal">jal rd, target</option>
          <option value="csrrw">csrrw rd, mscratch, x0</option>
          <option value="fmv_w_x">fmv.w.x frd, rs1</option>
          <option value="fadd_s">fadd.s frd, frs1, frs2</option>
          <option value="fmv_x_w">fmv.x.w rd, frs1</option>
          <option value="fld">fld frd, 0(rs1)</option>
          <option value="sw">sw rs2, 0(rs1)</option>
          <option value="sd">sd rs2, 0(rs1)</option>
          <option value="fsw">fsw frs2, 0(rs1)</option>
          <option value="fsd">fsd frs2, 0(rs1)</option>
          <option value="sencw">sencw rs2, 0(rs1)</option>
          <option value="sencd">sencd rs2, 0(rs1)</option>
          <option value="beq">beq rs1, rs2, target (CtrlFlow)</option>
          <option value="ecall">ecall (trap scrub)</option>
          <option value="sret">sret (scrub)</option>
          <option value="mret">mret (scrub)</option>
        </select>
        <label>rd/frd: <input v-model.number="customRd" type="number" min="0" max="31" /></label>
        <label>rs1/frs1: <input v-model.number="customRs1" type="number" min="0" max="31" /></label>
        <label>rs2/frs2: <input v-model.number="customRs2" type="number" min="0" max="31" /></label>
        <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.78rem;"><input v-model="enableCtrlFlowTrap" type="checkbox" /> SEREPAEnableCtrlFlowTrap (mcause=27)</label>
        <button type="button" class="sim-btn primary" @click="runCustom">Execute Custom</button>
      </div>

      <div class="sim-stages">
        <div class="stage-box">
          <div class="stage-title">1. Decode (serepa_smu)</div>
          <div>src_is_sensitive: <strong>{{ smuInfo.srcSens ? '1' : '0' }}</strong></div>
          <div>rd_sets_sensitive: <strong>{{ smuInfo.rdSets ? '1' : '0' }}</strong></div>
          <div>rd_clears_sensitive: <strong>{{ smuInfo.rdClears ? '1' : '0' }}</strong></div>
        </div>
        <div class="stage-box">
          <div class="stage-title">2. Issue (issue_read_operands)</div>
          <div>AND Read-Gate: <strong>{{ smuInfo.readGateActive ? 'ACTIVE (ZEROED)' : 'PASS' }}</strong></div>
          <div>ariane_regfile_ff: <strong>{{ lastTrap || smuInfo.readGateActive ? 'SCRUBBED' : 'NORMAL' }}</strong></div>
        </div>
        <div class="stage-box">
          <div class="stage-title">3. Commit (secure_gprs)</div>
          <div>Status: <strong :class="lastTrap ? 'trap-text' : 'ok-text'">{{ lastTrap || 'COMMITTED' }}</strong></div>
        </div>
      </div>

      <div class="sim-status" :class="{ trap: !!lastTrap }">
        {{ lastEvent }}
      </div>

      <div class="reg-section-title">Integer GPRs (gpr_sens_q[31:1], x0 hardwired 0)</div>
      <div class="reg-grid">
        <div
          v-for="r in 32"
          :key="'x' + (r - 1)"
          class="reg-cell"
          :class="{ sens: gprSens[r - 1], zero: r - 1 === 0, changed: changedGprs[r - 1] }"
        >
          <div class="reg-top">
            <span>x{{ r - 1 }} ({{ ABI[r - 1] }})</span>
            <strong>{{ r - 1 === 0 ? '0' : (gprSens[r - 1] ? 'SENS' : '0') }}</strong>
          </div>
          <div class="reg-val">{{ fmtHex(r - 1 === 0 ? 0n : gprVals[r - 1]) }}</div>
        </div>
      </div>

      <div class="reg-section-title">Floating-Point FPRs (fpr_sens_q[31:0])</div>
      <div class="reg-grid">
        <div
          v-for="r in 32"
          :key="'f' + (r - 1)"
          class="reg-cell"
          :class="{ sens: fprSens[r - 1], changed: changedFprs[r - 1] }"
        >
          <div class="reg-top">
            <span>f{{ r - 1 }}</span>
            <strong>{{ fprSens[r - 1] ? 'SENS' : '0' }}</strong>
          </div>
          <div class="reg-val">{{ fmtHex(fprVals[r - 1]) }}</div>
        </div>
      </div>

          </div>

    <aside ref="sidebarEl" class="sim-sidebar">
      <div class="sidebar-hdr">Scenario Trace &amp; Comments</div>
      <div
        v-for="(st, idx) in activeScenario.steps"
        :key="idx"
        class="side-step" :data-step="idx"
        :class="{
          done: idx < stepIdx && trappedStep !== idx,
          current: idx === stepIdx,
          trapped: trappedStep === idx
        }"
      >
        <div class="side-asm">{{ idx + 1 }}. {{ st.asm }}</div>
        <div class="side-cmt">{{ st.comment }}</div>
      </div>
    </aside>
  </div>

  <div class="cache-full-panel">
    <div class="cache-full-hdr">
      <span>Live 8-Way D-Cache Set &amp; Dual-FSM (`secure_cachelines` + `dec_fsm_q` / `enc_fsm_q`)</span>
      <div class="mini-fsm-row">
        <span><strong>dec_fsm_q:</strong> <code>{{ decFsm }}</code></span>
        <span><strong>enc_fsm_q:</strong> <code>{{ encFsm }}</code></span>
      </div>
    </div>
    <table class="cache-full-table">
      <thead>
        <tr>
          <th>Way</th>
          <th>Valid</th>
          <th>Cacheline Address</th>
          <th>Dirty</th>
          <th>Sensitive</th>
          <th>Policy / Eviction Behavior</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="w in cacheWays" :key="w.way" :class="{ sensrow: w.valid && w.sensitive }">
          <td>Way {{ w.way }}</td>
          <td>{{ w.valid ? 'YES' : 'NO' }}</td>
          <td><code>{{ w.addr }}</code></td>
          <td>{{ w.dirty ? 'YES' : 'NO' }}</td>
          <td><strong>{{ w.sensitive ? 'YES' : 'NO' }}</strong></td>
          <td>
            <span v-if="!w.valid">Empty slot</span>
            <span v-else-if="w.sensitive && w.dirty">Protected &amp; Dirty — ASCON-128a encrypt + fresh PRNG nonce on eviction (WB_EVICT)</span>
            <span v-else-if="w.sensitive">Protected (Clean) — Normal load/store traps mcause=25</span>
            <span v-else>Non-sensitive standard cache line</span>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="execLog.length > 0" class="sim-log">
      <div v-for="(l, i) in execLog" :key="i">{{ l }}</div>
    </div>
  </div>
</template>

<style scoped>
.sim-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 390px;
  gap: 1rem;
  margin: 1.25rem 0;
  align-items: start;
  width: 100%;
}
.sim-sidebar {
  max-height: 82vh;
  overflow-y: auto;
  position: sticky;
  top: 76px;
}
@media (max-width: 1100px) {
  .sim-layout { grid-template-columns: 1fr; }
}
.sim-main, .sim-sidebar {
  padding: 1.15rem;
  border-radius: 14px;
  background: #101318;
  border: 1px solid rgba(239, 35, 42, 0.35);
}
.sim-top-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
  align-items: flex-end;
}
.sim-select-wrap { flex: 1; min-width: 240px; }
.sim-select-wrap label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: #cbd5e1;
  margin-bottom: 0.3rem;
}
.sim-select-wrap select {
  width: 100%;
  padding: 0.45rem 0.65rem;
  border-radius: 7px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f8fafc;
  font-size: 0.84rem;
}
.sim-controls, .sim-custom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  align-items: center;
}
.sim-custom {
  padding: 0.65rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 0.85rem;
}
.custom-lbl { font-size: 0.8rem; font-weight: 700; color: #fca5a5; }
.sim-custom select, .sim-custom input {
  padding: 0.32rem 0.5rem;
  border-radius: 6px;
  background: #141820;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f8fafc;
  font-size: 0.8rem;
}
.sim-custom input { width: 52px; text-align: center; }
.sim-custom label { font-size: 0.78rem; color: #cbd5e1; }
.sim-btn {
  padding: 0.4rem 0.8rem;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(239, 35, 42, 0.45);
  background: rgba(239, 35, 42, 0.14);
  color: #f8fafc;
}
.sim-btn.primary { background: #ef232a; border-color: #ef232a; color: #fff; }
.sim-stages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
  gap: 0.6rem;
  margin-bottom: 0.8rem;
}
.stage-box {
  padding: 0.6rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.8rem;
  color: #cbd5e1;
}
.stage-title { font-weight: 700; color: #fca5a5; margin-bottom: 0.25rem; }
.trap-text { color: #fca5a5; }
.ok-text { color: #6ee7b7; }
.sim-status {
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #d1fae5;
  font-size: 0.83rem;
  margin-bottom: 0.8rem;
}
.sim-status.trap {
  background: rgba(239, 35, 42, 0.18);
  border-color: #ef232a;
  color: #fecaca;
}
.reg-section-title { font-size: 0.8rem; font-weight: 700; color: #e2e8f0; margin: 0.55rem 0 0.35rem; }
.reg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
  gap: 0.3rem;
}
.reg-cell {
  display: flex;
  flex-direction: column;
  gap: 0.14rem;
  padding: 0.28rem 0.45rem;
  border-radius: 6px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  color: #94a3b8;
}
.reg-cell.sens {
  background: rgba(239, 35, 42, 0.22);
  border-color: #ef232a;
  color: #ffffff;
}
.reg-cell.zero { opacity: 0.7; }
.sim-log {
  margin-top: 0.8rem;
  padding: 0.6rem 0.75rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
  color: #94a3b8;
  line-height: 1.45;
}
.sidebar-hdr {
  font-size: 0.88rem;
  font-weight: 700;
  color: #fca5a5;
  margin-bottom: 0.7rem;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.side-step {
  padding: 0.55rem 0.65rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 0.5rem;
}
.side-step.current { border-color: #ef232a; box-shadow: 0 0 12px rgba(239, 35, 42, 0.2); }
.side-step.done { border-color: rgba(16, 185, 129, 0.45); }
.side-step.trapped { border-color: #ef232a; background: rgba(239, 35, 42, 0.15); }
.side-asm {
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 0.25rem;
}
.side-cmt { font-size: 0.78rem; color: #cbd5e1; line-height: 1.38; }

.mini-cache-strip {
  padding: 0.55rem 0.7rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 0.75rem;
}
.mini-fsm-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.76rem;
  color: #cbd5e1;
  margin-bottom: 0.45rem;
}
.mini-ways-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.35rem;
}
.mini-way {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.28rem 0.5rem;
  border-radius: 6px;
  background: #141820;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.72rem;
  color: #94a3b8;
}
.mini-way.sens {
  border-color: #ef232a;
  background: rgba(239, 35, 42, 0.16);
  color: #ffffff;
}

.cache-full-panel {
  margin-top: 1rem;
  padding: 1.15rem;
  border-radius: 14px;
  background: #101318;
  border: 1px solid rgba(239, 35, 42, 0.35);
  width: 100%;
}
.cache-full-hdr {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: #fca5a5;
}
.cache-full-table {
  width: 100%;
  margin-bottom: 0.75rem;
}
.cache-full-table tr.sensrow td {
  background: rgba(239, 35, 42, 0.14);
  color: #ffffff;
}

.scen-hdr-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}
.scen-search {
  flex: 1;
  min-width: 210px;
  padding: 0.35rem 0.65rem;
  border-radius: 7px;
  background: #0b0d10;
  border: 1px solid rgba(239, 35, 42, 0.4);
  color: #f8fafc;
  font-size: 0.8rem;
}
.reg-top { display: flex; justify-content: space-between; align-items: center; }
.reg-val { font-size: 0.67rem; color: #cbd5e1; opacity: 0.9; }
.reg-cell.changed { border-color: #f59e0b !important; box-shadow: 0 0 10px rgba(245, 158, 11, 0.55); }
.scen-summary-banner {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
  padding: 0.55rem 0.85rem;
  border-radius: 8px;
  border: 1px solid rgba(56, 189, 248, 0.35);
  background: linear-gradient(90deg, rgba(14, 165, 233, 0.14), rgba(15, 23, 42, 0.45));
  font-size: 0.84rem;
}
.scen-badge {
  flex-shrink: 0;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.2);
  border: 1px solid rgba(56, 189, 248, 0.5);
  color: #38bdf8;
  font-weight: 700;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.scen-summary-text {
  color: var(--vp-c-text-1);
  line-height: 1.4;
}
</style>
