<!--
  Project: SEREPA
  File: .vitepress/theme/components/RegisterTaintSim.vue
  Component / Stage: Web Component
  Description: Comprehensive 3-stage register taint & trap simulator with 20 scenarios, right-side annotated instruction sidebar, and custom execution.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

type OpType =
  | 'lencd' | 'lencwu' | 'add' | 'addi' | 'xor_self' | 'sub_self'
  | 'lw' | 'lui' | 'jal' | 'csrrw'
  | 'fmv_w_x' | 'fadd_s' | 'fmv_x_w' | 'fld'
  | 'sw' | 'sd' | 'fsw' | 'fsd' | 'sencw' | 'sencd'
  | 'ecall' | 'sret' | 'mret'

interface SimInstr {
  asm: string
  comment: string
  op: OpType
  rd?: number
  rs1?: number
  rs2?: number
  isFpRd?: boolean
  isFpRs1?: boolean
  isFpRs2?: boolean
}

interface Scenario {
  id: string
  title: string
  category: string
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
    title: '01. Direct Sensitive Store Leak (mcause = 24)',
    category: 'GPR Traps',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Decrypts 64B line, marks a0 (x10) sensitive in gpr_sens_q[10].' },
      { asm: 'sw a0, 0(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'Standard store reads tainted a0 -> commit suppresses store, raises mcause=24, and scrubs regs.' }
    ]
  },
  {
    id: '02_transitive_leak',
    title: '02. Transitive ALU Taint Leak (mcause = 24)',
    category: 'GPR Traps',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive (1).' },
      { asm: 'addi t0, zero, 42', op: 'addi', rd: 5, rs1: 0, comment: 't0 is non-sensitive (0).' },
      { asm: 'add a1, a0, t0', op: 'add', rd: 11, rs1: 10, rs2: 5, comment: 'a1 inherits taint from a0 (rs1_sens | rs2_sens = 1).' },
      { asm: 'sd a1, 8(sp)', op: 'sd', rs1: 2, rs2: 11, comment: 'Standard store of tainted a1 triggers mcause=24 + full scrub.' }
    ]
  },
  {
    id: '03_long_alu_chain',
    title: '03. Multi-Hop ALU Chain & Safe SENC* Writeback',
    category: 'Taint Propagation',
    steps: [
      { asm: 'lencwu t1, 0(s0)', op: 'lencwu', rd: 6, rs1: 8, comment: 'Loads unsigned 32-bit encrypted word into t1 (sensitive).' },
      { asm: 'addi t2, t1, 16', op: 'addi', rd: 7, rs1: 6, comment: 't2 becomes sensitive via t1.' },
      { asm: 'add s1, t2, zero', op: 'add', rd: 9, rs1: 7, rs2: 0, comment: 's1 becomes sensitive via t2.' },
      { asm: 'sencd s1, 0(s0)', op: 'sencd', rs1: 8, rs2: 9, comment: 'sencd is permitted for sensitive GPRs; D$ line marked Sensitive=1, Dirty=1.' }
    ]
  },
  {
    id: '04_x0_immutability',
    title: '04. x0 Hardwired Zero Immutability',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd zero, 0(s0)', op: 'lencd', rd: 0, rs1: 8, comment: 'ASCON auth runs, but x0 is hardwired 0 -> gpr_sens_q remains 0.' },
      { asm: 'add a0, zero, zero', op: 'add', rd: 10, rs1: 0, rs2: 0, comment: 'a0 remains clean (0).' },
      { asm: 'sw zero, 0(sp)', op: 'sw', rs1: 2, rs2: 0, comment: 'Standard store of x0 succeeds without mcause=24.' }
    ]
  },
  {
    id: '05_xor_self_clear',
    title: '05. Self-Canceling XOR Sanitization',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Hardware detects self-canceling xor rd, r1, r1 -> clears gpr_sens_q[10]=0.' },
      { asm: 'sw a0, 0(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'Allowed: a0 holds constant 0 and is non-sensitive.' }
    ]
  },
  {
    id: '06_sub_self_clear',
    title: '06. Self-Canceling SUB Sanitization',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd t0, 0(s0)', op: 'lencd', rd: 5, rs1: 8, comment: 'Marks t0 sensitive.' },
      { asm: 'sub t0, t0, t0', op: 'sub_self', rd: 5, rs1: 5, rs2: 5, comment: 'Self-canceling sub rd, r1, r1 clears gpr_sens_q[5]=0.' },
      { asm: 'sd t0, 0(sp)', op: 'sd', rs1: 2, rs2: 5, comment: 'Allowed: t0 is clean.' }
    ]
  },
  {
    id: '07_lw_overwrite',
    title: '07. Standard Load Overwrite Sanitization',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'lw a0, 0(sp)', op: 'lw', rd: 10, rs1: 2, comment: 'Standard load from non-sensitive memory overwrites a0 and clears gpr_sens_q[10]=0.' },
      { asm: 'sw a0, 4(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'Store succeeds cleanly.' }
    ]
  },
  {
    id: '08_lui_clear',
    title: '08. LUI Constant Overwrite Sanitization',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd a2, 0(s0)', op: 'lencd', rd: 12, rs1: 8, comment: 'Marks a2 sensitive.' },
      { asm: 'lui a2, 0x12345', op: 'lui', rd: 12, comment: 'LUI writes a pure immediate and clears gpr_sens_q[12]=0.' },
      { asm: 'sw a2, 0(sp)', op: 'sw', rs1: 2, rs2: 12, comment: 'Store succeeds cleanly.' }
    ]
  },
  {
    id: '09_jal_clear',
    title: '09. JAL Return-Address Overwrite Sanitization',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd ra, 0(s0)', op: 'lencd', rd: 1, rs1: 8, comment: 'Marks ra (x1) sensitive.' },
      { asm: 'jal ra, helper_fn', op: 'jal', rd: 1, comment: 'JAL writes PC+4 into ra and clears gpr_sens_q[1]=0.' },
      { asm: 'sd ra, 0(sp)', op: 'sd', rs1: 2, rs2: 1, comment: 'Saving ra on stack succeeds without trap.' }
    ]
  },
  {
    id: '10_csr_clear',
    title: '10. CSR Read Overwrite Sanitization',
    category: 'Sanitization',
    steps: [
      { asm: 'lencd t3, 0(s0)', op: 'lencd', rd: 28, rs1: 8, comment: 'Marks t3 sensitive.' },
      { asm: 'csrrw t3, mscratch, zero', op: 'csrrw', rd: 28, rs1: 0, comment: 'CSR read into t3 clears gpr_sens_q[28]=0.' },
      { asm: 'sw t3, 0(sp)', op: 'sw', rs1: 2, rs2: 28, comment: 'Store of CSR value succeeds.' }
    ]
  },
  {
    id: '11_fpu_bypass',
    title: '11. FPU Bypass Attempt (FMV.W.X + FSW -> mcause=24)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'Taint crosses from GPR a0 into FPR f1 (fpr_sens_q[1]=1).' },
      { asm: 'fsw f1, 0(sp)', op: 'fsw', rs1: 2, rs2: 1, isFpRs2: true, comment: 'Standard FP store blocked by fpr_sens_q[1] -> mcause=24 + scrub!' }
    ]
  },
  {
    id: '12_fpu_roundtrip',
    title: '12. FPU Arithmetic + Roundtrip (FMV.X.W + SW -> mcause=24)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'fmv.w.x f2, a0', op: 'fmv_w_x', rd: 2, rs1: 10, isFpRd: true, comment: 'Marks f2 sensitive.' },
      { asm: 'fadd.s f3, f2, f0', op: 'fadd_s', rd: 3, rs1: 2, rs2: 0, isFpRd: true, isFpRs1: true, isFpRs2: true, comment: 'f3 inherits sensitivity from f2.' },
      { asm: 'fmv.x.w a1, f3', op: 'fmv_x_w', rd: 11, rs1: 3, isFpRs1: true, comment: 'Taint returns from FPR f3 into GPR a1.' },
      { asm: 'sw a1, 0(sp)', op: 'sw', rs1: 2, rs2: 11, comment: 'Blocked! mcause=24 traps and scrubs both GPRs & FPRs.' }
    ]
  },
  {
    id: '13_fpu_fsd_leak',
    title: '13. Doubleword FSD Leak Detection (mcause = 24)',
    category: 'FPU Protection',
    steps: [
      { asm: 'lencd a4, 0(s0)', op: 'lencd', rd: 14, rs1: 8, comment: 'Marks a4 sensitive.' },
      { asm: 'fmv.w.x f10, a4', op: 'fmv_w_x', rd: 10, rs1: 14, isFpRd: true, comment: 'Marks f10 sensitive.' },
      { asm: 'fsd f10, 16(sp)', op: 'fsd', rs1: 2, rs2: 10, isFpRs2: true, comment: '64-bit FP store blocked -> mcause=24 + full scrub.' }
    ]
  },
  {
    id: '14_fpu_fld_clear',
    title: '14. FLD Overwrite Clears FPR Sensitivity',
    category: 'FPU Protection',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'fmv.w.x f4, a0', op: 'fmv_w_x', rd: 4, rs1: 10, isFpRd: true, comment: 'Marks f4 sensitive.' },
      { asm: 'fld f4, 0(sp)', op: 'fld', rd: 4, rs1: 2, isFpRd: true, comment: 'Standard FP load clears fpr_sens_q[4]=0.' },
      { asm: 'fsd f4, 8(sp)', op: 'fsd', rs1: 2, rs2: 4, isFpRs2: true, comment: 'FSD succeeds cleanly.' }
    ]
  },
  {
    id: '15_senc_allowed',
    title: '15. SENC* Encrypted Store of Sensitive GPR',
    category: 'Secure Stores',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'addi a1, a0, 1', op: 'addi', rd: 11, rs1: 10, comment: 'Marks a1 sensitive.' },
      { asm: 'sencw a1, 0(s1)', op: 'sencw', rs1: 9, rs2: 11, comment: 'SENCW permits storing sensitive a1 into encrypted D$ space.' },
      { asm: 'sencd a0, 8(s1)', op: 'sencd', rs1: 9, rs2: 10, comment: 'SENCD permits storing sensitive a0; no trap.' }
    ]
  },
  {
    id: '16_multi_reg_taint',
    title: '16. Multi-Register Secret Accumulation & Selective Clear',
    category: 'Taint Propagation',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'lencd a1, 8(s0)', op: 'lencd', rd: 11, rs1: 8, comment: 'Marks a1 sensitive.' },
      { asm: 'add a2, a0, a1', op: 'add', rd: 12, rs1: 10, rs2: 11, comment: 'Marks a2 sensitive.' },
      { asm: 'xor a0, a0, a0', op: 'xor_self', rd: 10, rs1: 10, rs2: 10, comment: 'Clears a0 only; a1 and a2 remain sensitive.' },
      { asm: 'sw a0, 0(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'Storing cleared a0 succeeds.' },
      { asm: 'sw a2, 4(sp)', op: 'sw', rs1: 2, rs2: 12, comment: 'Storing still-tainted a2 triggers mcause=24!' }
    ]
  },
  {
    id: '17_mret_scrub',
    title: '17. MRET Privilege-Boundary Register Scrubbing',
    category: 'Privilege Scrub',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true, comment: 'Marks f1 sensitive.' },
      { asm: 'mret', op: 'mret', comment: 'Issue AND-gates reads; Commit clears gpr_sens_q/fpr_sens_q and ariane_regfile_ff zeroes a0 & f1.' },
      { asm: 'sw a0, 0(sp)', op: 'sw', rs1: 2, rs2: 10, comment: 'Untrusted lower-privilege code only sees 0 (no leak, no trap).' }
    ]
  },
  {
    id: '18_sret_scrub',
    title: '18. SRET Supervisor-Return Register Scrubbing',
    category: 'Privilege Scrub',
    steps: [
      { asm: 'lencd s2, 0(s0)', op: 'lencd', rd: 18, rs1: 8, comment: 'Marks s2 sensitive.' },
      { asm: 'add s3, s2, zero', op: 'add', rd: 19, rs1: 18, rs2: 0, comment: 'Marks s3 sensitive.' },
      { asm: 'sret', op: 'sret', comment: 'Privilege-boundary scrub zeroes s2 & s3 and clears taint bits.' }
    ]
  },
  {
    id: '19_ecall_handler_safe',
    title: '19. ECALL Trap Scrubbing Prevents Context-Save Loop',
    category: 'Privilege Scrub',
    steps: [
      { asm: 'lencd t0, 0(s0)', op: 'lencd', rd: 5, rs1: 8, comment: 'Marks t0 sensitive.' },
      { asm: 'ecall', op: 'ecall', comment: 'Trap entry triggers serepa_clear_all -> scrubs t0 before jumping to mtvec.' },
      { asm: 'sd t0, 0(sp)', op: 'sd', rs1: 2, rs2: 5, comment: 'Trap handler context-save to stack succeeds safely (t0 was scrubbed to 0).' }
    ]
  },
  {
    id: '20_base_addr_taint_note',
    title: '20. Tainted Address Pointer vs. Clean Value Store',
    category: 'Policy Nuance',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8, comment: 'Marks a0 sensitive.' },
      { asm: 'addi t4, zero, 7', op: 'addi', rd: 29, rs1: 0, comment: 't4 is non-sensitive constant 7.' },
      { asm: 'sw t4, 0(a0)', op: 'sw', rs1: 10, rs2: 29, comment: 'mcause=24 checks rs2 (value stored): t4 is clean, so store value is non-sensitive.' }
    ]
  }
]

const gprSens = ref<boolean[]>(Array(32).fill(false))
const fprSens = ref<boolean[]>(Array(32).fill(false))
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

const activeScenario = computed(() => SCENARIOS.find((s) => s.id === selectedId.value) ?? SCENARIOS[0])

function stopAuto() {
  if (autoTimer.value !== null) {
    clearInterval(autoTimer.value)
    autoTimer.value = null
  }
}

onUnmounted(stopAuto)

function resetSim() {
  stopAuto()
  gprSens.value = Array(32).fill(false)
  fprSens.value = Array(32).fill(false)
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

function executeInstr(ins: SimInstr, currentStepNum?: number) {
  const nextGpr = [...gprSens.value]
  const nextFpr = [...fprSens.value]
  lastTrap.value = ''

  const r1s = ins.rs1 !== undefined ? (ins.isFpRs1 ? nextFpr[ins.rs1] : (ins.rs1 !== 0 && nextGpr[ins.rs1])) : false
  const r2s = ins.rs2 !== undefined ? (ins.isFpRs2 ? nextFpr[ins.rs2] : (ins.rs2 !== 0 && nextGpr[ins.rs2])) : false
  const srcSens = r1s || r2s

  if (ins.op === 'mret' || ins.op === 'sret' || ins.op === 'ecall') {
    const kind = ins.op === 'ecall' ? 'Trap entry (ecall)' : `${ins.op.toUpperCase()} return`
    smuInfo.value = { srcSens: false, rdSets: false, rdClears: false, readGateActive: true }
    gprSens.value = Array(32).fill(false)
    fprSens.value = Array(32).fill(false)
    lastEvent.value = `${kind}: Issue AND-gate active; Commit cleared gpr_sens_q/fpr_sens_q and scrubbed sensitive physical registers.`
    pushLog(`[SCRUB] ${ins.asm} -> all GPR/FPR taint cleared & regfile zeroed`)
    return
  }

  if (ins.op === 'sw' || ins.op === 'sd' || ins.op === 'fsw' || ins.op === 'fsd') {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: r2s }
    if (r2s) {
      lastTrap.value = 'mcause = 24 (SEREPA_SEC_STORE_GPR_VIOLATION)'
      if (currentStepNum !== undefined) trappedStep.value = currentStepNum
      gprSens.value = Array(32).fill(false)
      fprSens.value = Array(32).fill(false)
      lastEvent.value = `TRAP! ${ins.asm} blocked at commit (rs2 is sensitive). Raised mcause=24 and scrubbed all sensitive registers.`
      pushLog(`[TRAP mcause=24] ${ins.asm} -> store suppressed, registers scrubbed`)
      stopAuto()
      return
    }
    lastEvent.value = `Committed ${ins.asm}: rs2 is non-sensitive; store permitted.`
    pushLog(`[COMMIT] ${ins.asm} -> store allowed`)
    return
  }

  if (ins.op === 'sencw' || ins.op === 'sencd') {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: encrypted store permitted; D$ line marked Sensitive=1, Dirty=1.`
    pushLog(`[COMMIT] ${ins.asm} -> encrypted store allowed`)
    return
  }

  let sets = false
  let clears = false
  if (ins.op === 'lencd' || ins.op === 'lencwu') {
    sets = true
  } else if (ins.op === 'add' || ins.op === 'addi' || ins.op === 'fmv_w_x' || ins.op === 'fadd_s' || ins.op === 'fmv_x_w') {
    sets = srcSens
    clears = !srcSens
  } else if (ins.op === 'xor_self' || ins.op === 'sub_self' || ins.op === 'lw' || ins.op === 'lui' || ins.op === 'jal' || ins.op === 'csrrw' || ins.op === 'fld') {
    clears = true
  }

  const rd = ins.rd ?? 0
  if (ins.isFpRd) {
    nextFpr[rd] = sets
    smuInfo.value = { srcSens, rdSets: sets, rdClears: clears, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: f${rd} sensitivity = ${sets ? '1 (SENSITIVE)' : '0 (CLEAN)'}.`
    pushLog(`[COMMIT] ${ins.asm} -> f${rd}=${sets ? 'SENS' : '0'}`)
  } else if (rd !== 0) {
    nextGpr[rd] = sets
    smuInfo.value = { srcSens, rdSets: sets, rdClears: clears, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: x${rd} (${ABI[rd]}) sensitivity = ${sets ? '1 (SENSITIVE)' : '0 (CLEAN)'}.`
    pushLog(`[COMMIT] ${ins.asm} -> x${rd}(${ABI[rd]})=${sets ? 'SENS' : '0'}`)
  } else {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: x0 is hardwired 0 and remains clean.`
    pushLog(`[COMMIT] ${ins.asm} -> x0=0 (hardwired)`)
  }

  gprSens.value = nextGpr
  fprSens.value = nextFpr
}

function stepPreset() {
  if (stepIdx.value >= activeScenario.value.steps.length) {
    resetSim()
    return
  }
  const idx = stepIdx.value
  executeInstr(activeScenario.value.steps[idx], idx)
  stepIdx.value++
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
  const map: Record<OpType, SimInstr> = {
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
    ecall:    { asm: 'ecall', comment: '', op },
    sret:     { asm: 'sret', comment: '', op },
    mret:     { asm: 'mret', comment: '', op }
  }
  executeInstr(map[op])
}
</script>

<template>
  <div class="sim-layout">
    <div class="sim-main">
      <div class="sim-top-bar">
        <div class="sim-select-wrap">
          <label for="scen-select">Scenario (20 Built-in Cases):</label>
          <select id="scen-select" v-model="selectedId" @change="selectScenario">
            <option v-for="s in SCENARIOS" :key="s.id" :value="s.id">
              [{{ s.category }}] {{ s.title }}
            </option>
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
          <option value="ecall">ecall (trap scrub)</option>
          <option value="sret">sret (scrub)</option>
          <option value="mret">mret (scrub)</option>
        </select>
        <label>rd/frd: <input v-model.number="customRd" type="number" min="0" max="31" /></label>
        <label>rs1/frs1: <input v-model.number="customRs1" type="number" min="0" max="31" /></label>
        <label>rs2/frs2: <input v-model.number="customRs2" type="number" min="0" max="31" /></label>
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
          :class="{ sens: gprSens[r - 1], zero: r - 1 === 0 }"
        >
          <span>x{{ r - 1 }} ({{ ABI[r - 1] }})</span>
          <strong>{{ r - 1 === 0 ? '0' : (gprSens[r - 1] ? 'SENS' : '0') }}</strong>
        </div>
      </div>

      <div class="reg-section-title">Floating-Point FPRs (fpr_sens_q[31:0])</div>
      <div class="reg-grid">
        <div
          v-for="r in 32"
          :key="'f' + (r - 1)"
          class="reg-cell"
          :class="{ sens: fprSens[r - 1] }"
        >
          <span>f{{ r - 1 }}</span>
          <strong>{{ fprSens[r - 1] ? 'SENS' : '0' }}</strong>
        </div>
      </div>

      <div v-if="execLog.length > 0" class="sim-log">
        <div v-for="(l, i) in execLog" :key="i">{{ l }}</div>
      </div>
    </div>

    <aside class="sim-sidebar">
      <div class="sidebar-hdr">Scenario Trace &amp; Comments</div>
      <div
        v-for="(st, idx) in activeScenario.steps"
        :key="idx"
        class="side-step"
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
</template>

<style scoped>
.sim-layout {
  display: grid;
  grid-template-columns: 1fr 330px;
  gap: 1rem;
  margin: 1.25rem 0;
  align-items: start;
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
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 0.3rem;
}
.reg-cell {
  display: flex;
  justify-content: space-between;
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
</style>
