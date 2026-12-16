<!--
  Project: SEREPA
  File: .vitepress/theme/components/RegisterTaintSim.vue
  Component / Stage: Web Component
  Description: Interactive 3-stage register taint & mcause=24/scrubbing simulator (serepa_smu, issue_read_operands, secure_gprs).
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

interface SimInstr {
  asm: string
  op: 'lencd' | 'add' | 'xor_self' | 'lw' | 'fmv_w_x' | 'fsw' | 'sw' | 'sencd' | 'mret'
  rd?: number
  rs1?: number
  rs2?: number
  isFpRd?: boolean
  isFpRs1?: boolean
  isFpRs2?: boolean
}

const ABI = [
  'zero', 'ra', 'sp', 'gp', 'tp', 't0', 't1', 't2',
  's0', 's1', 'a0', 'a1', 'a2', 'a3', 'a4', 'a5',
  'a6', 'a7', 's2', 's3', 's4', 's5', 's6', 's7',
  's8', 's9', 's10', 's11', 't3', 't4', 't5', 't6'
]

const PRESETS: Record<string, { label: string; steps: SimInstr[] }> = {
  transitive: {
    label: 'Transitive Store Leak (mcause=24)',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8 },
      { asm: 'add a1, a0, t0', op: 'add', rd: 11, rs1: 10, rs2: 5 },
      { asm: 'sw a1, 0(sp)  # Standard store of tainted a1', op: 'sw', rs1: 2, rs2: 11 }
    ]
  },
  fpu: {
    label: 'FPU Bypass Attempt (FMV.W.X + FSW)',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8 },
      { asm: 'fmv.w.x f1, a0', op: 'fmv_w_x', rd: 1, rs1: 10, isFpRd: true },
      { asm: 'fsw f1, 0(sp)  # Blocked by fpr_sens_q!', op: 'fsw', rs1: 2, rs2: 1, isFpRs2: true }
    ]
  },
  sanitize: {
    label: 'Self-Canceling XOR + Clean Store',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8 },
      { asm: 'xor a0, a0, a0  # Self-canceling clear', op: 'xor_self', rd: 10, rs1: 10, rs2: 10 },
      { asm: 'sw a0, 0(sp)  # Safe (taint cleared)', op: 'sw', rs1: 2, rs2: 10 }
    ]
  },
  senc_mret: {
    label: 'SENC* Store + MRET Scrubbing',
    steps: [
      { asm: 'lencd a0, 0(s0)', op: 'lencd', rd: 10, rs1: 8 },
      { asm: 'sencd a0, 0(s1)  # Allowed encrypted store', op: 'sencd', rs1: 9, rs2: 10 },
      { asm: 'mret  # Privilege boundary scrub', op: 'mret' }
    ]
  }
}

const gprSens = ref<boolean[]>(Array(32).fill(false))
const fprSens = ref<boolean[]>(Array(32).fill(false))
const selectedPreset = ref<string>('transitive')
const stepIdx = ref<number>(0)
const lastEvent = ref<string>('Ready. Click "Step Next" to execute the next instruction.')
const lastTrap = ref<string>('')
const smuInfo = ref({
  srcSens: false,
  rdSets: false,
  rdClears: false,
  readGateActive: false
})

const customOp = ref<SimInstr['op']>('lencd')
const customRd = ref(10)
const customRs1 = ref(10)
const customRs2 = ref(10)

const activeProgram = computed(() => PRESETS[selectedPreset.value].steps)

function resetSim() {
  gprSens.value = Array(32).fill(false)
  fprSens.value = Array(32).fill(false)
  stepIdx.value = 0
  lastTrap.value = ''
  lastEvent.value = 'Reset: all GPR/FPR sensitivity bits cleared.'
  smuInfo.value = { srcSens: false, rdSets: false, rdClears: false, readGateActive: false }
}

function selectPreset(key: string) {
  selectedPreset.value = key
  resetSim()
}

function executeInstr(ins: SimInstr) {
  const nextGpr = [...gprSens.value]
  const nextFpr = [...fprSens.value]
  lastTrap.value = ''

  const r1s = ins.rs1 !== undefined ? (ins.isFpRs1 ? nextFpr[ins.rs1] : (ins.rs1 !== 0 && nextGpr[ins.rs1])) : false
  const r2s = ins.rs2 !== undefined ? (ins.isFpRs2 ? nextFpr[ins.rs2] : (ins.rs2 !== 0 && nextGpr[ins.rs2])) : false
  const srcSens = r1s || r2s

  if (ins.op === 'mret') {
    smuInfo.value = { srcSens: false, rdSets: false, rdClears: false, readGateActive: true }
    gprSens.value = Array(32).fill(false)
    fprSens.value = Array(32).fill(false)
    lastEvent.value = 'MRET committed: Issue-stage AND read-gate asserted; secure_gprs + ariane_regfile_ff scrubbed all sensitive GPRs & FPRs.'
    return
  }

  if (ins.op === 'sw' || ins.op === 'fsw') {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: srcSens }
    if (r2s) {
      lastTrap.value = 'mcause = 24 (SEREPA_SEC_STORE_GPR_VIOLATION)'
      gprSens.value = Array(32).fill(false)
      fprSens.value = Array(32).fill(false)
      lastEvent.value = `TRAP! ${ins.asm} attempted to store sensitive register. Commit suppressed store, raised mcause=24, and scrubbed all sensitive registers.`
      return
    }
    lastEvent.value = `Committed ${ins.asm}: source register is non-sensitive; store allowed.`
    return
  }

  if (ins.op === 'sencd') {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: encrypted store allowed for sensitive data; target D-Cache line marked Sensitive=1, Dirty=1.`
    return
  }

  let sets = false
  let clears = false
  if (ins.op === 'lencd') {
    sets = true
  } else if (ins.op === 'add' || ins.op === 'fmv_w_x') {
    sets = srcSens
    clears = !srcSens
  } else if (ins.op === 'xor_self' || ins.op === 'lw') {
    clears = true
  }

  const rd = ins.rd ?? 0
  if (ins.isFpRd) {
    nextFpr[rd] = sets
    smuInfo.value = { srcSens, rdSets: sets, rdClears: clears, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: f${rd} sensitivity = ${sets ? '1 (SENSITIVE)' : '0 (CLEAN)'}.`
  } else if (rd !== 0) {
    nextGpr[rd] = sets
    smuInfo.value = { srcSens, rdSets: sets, rdClears: clears, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: x${rd} (${ABI[rd]}) sensitivity = ${sets ? '1 (SENSITIVE)' : '0 (CLEAN)'}.`
  } else {
    smuInfo.value = { srcSens, rdSets: false, rdClears: false, readGateActive: false }
    lastEvent.value = `Committed ${ins.asm}: x0 is hardwired 0 and remains non-sensitive.`
  }

  gprSens.value = nextGpr
  fprSens.value = nextFpr
}

function stepPreset() {
  if (stepIdx.value >= activeProgram.value.length) {
    resetSim()
    return
  }
  executeInstr(activeProgram.value[stepIdx.value])
  stepIdx.value++
}

function runCustom() {
  const op = customOp.value
  let ins: SimInstr
  if (op === 'lencd') ins = { asm: `lencd ${ABI[customRd.value]}, 0(${ABI[customRs1.value]})`, op, rd: customRd.value, rs1: customRs1.value }
  else if (op === 'add') ins = { asm: `add ${ABI[customRd.value]}, ${ABI[customRs1.value]}, ${ABI[customRs2.value]}`, op, rd: customRd.value, rs1: customRs1.value, rs2: customRs2.value }
  else if (op === 'xor_self') ins = { asm: `xor ${ABI[customRd.value]}, ${ABI[customRd.value]}, ${ABI[customRd.value]}`, op, rd: customRd.value, rs1: customRd.value, rs2: customRd.value }
  else if (op === 'lw') ins = { asm: `lw ${ABI[customRd.value]}, 0(${ABI[customRs1.value]})`, op, rd: customRd.value, rs1: customRs1.value }
  else if (op === 'fmv_w_x') ins = { asm: `fmv.w.x f${customRd.value}, ${ABI[customRs1.value]}`, op, rd: customRd.value, rs1: customRs1.value, isFpRd: true }
  else if (op === 'fsw') ins = { asm: `fsw f${customRs2.value}, 0(${ABI[customRs1.value]})`, op, rs1: customRs1.value, rs2: customRs2.value, isFpRs2: true }
  else if (op === 'sw') ins = { asm: `sw ${ABI[customRs2.value]}, 0(${ABI[customRs1.value]})`, op, rs1: customRs1.value, rs2: customRs2.value }
  else if (op === 'sencd') ins = { asm: `sencd ${ABI[customRs2.value]}, 0(${ABI[customRs1.value]})`, op, rs1: customRs1.value, rs2: customRs2.value }
  else ins = { asm: 'mret', op: 'mret' }
  executeInstr(ins)
}
</script>

<template>
  <div class="sim-card">
    <div class="sim-presets">
      <button
        v-for="(p, key) in PRESETS"
        :key="key"
        type="button"
        class="sim-btn"
        :class="{ active: selectedPreset === key }"
        @click="selectPreset(key)"
      >
        {{ p.label }}
      </button>
    </div>

    <div class="sim-prog-bar">
      <div class="sim-steps">
        <span
          v-for="(st, idx) in activeProgram"
          :key="idx"
          class="sim-step-pill"
          :class="{ done: idx < stepIdx, current: idx === stepIdx }"
        >
          {{ idx + 1 }}. {{ st.asm }}
        </span>
      </div>
      <div class="sim-controls">
        <button type="button" class="sim-btn primary" @click="stepPreset">
          {{ stepIdx >= activeProgram.length ? 'Restart Scenario' : 'Step Next' }}
        </button>
        <button type="button" class="sim-btn" @click="resetSim">Reset</button>
      </div>
    </div>

    <div class="sim-custom">
      <select v-model="customOp">
        <option value="lencd">lencd rd, 0(rs1)</option>
        <option value="add">add rd, rs1, rs2</option>
        <option value="xor_self">xor rd, rd, rd (self-clear)</option>
        <option value="lw">lw rd, 0(rs1)</option>
        <option value="fmv_w_x">fmv.w.x frd, rs1</option>
        <option value="sw">sw rs2, 0(rs1)</option>
        <option value="fsw">fsw frs2, 0(rs1)</option>
        <option value="sencd">sencd rs2, 0(rs1)</option>
        <option value="mret">mret (scrub)</option>
      </select>
      <label>rd/frd: <input v-model.number="customRd" type="number" min="0" max="31" /></label>
      <label>rs1: <input v-model.number="customRs1" type="number" min="0" max="31" /></label>
      <label>rs2/frs2: <input v-model.number="customRs2" type="number" min="0" max="31" /></label>
      <button type="button" class="sim-btn" @click="runCustom">Execute Custom</button>
    </div>

    <div class="sim-stages">
      <div class="stage-box">
        <div class="stage-title">1. Decode (`serepa_smu`)</div>
        <div>src_is_sensitive: <strong>{{ smuInfo.srcSens ? '1' : '0' }}</strong></div>
        <div>rd_sets_sensitive: <strong>{{ smuInfo.rdSets ? '1' : '0' }}</strong></div>
        <div>rd_clears_sensitive: <strong>{{ smuInfo.rdClears ? '1' : '0' }}</strong></div>
      </div>
      <div class="stage-box">
        <div class="stage-title">2. Issue (`issue_read_operands`)</div>
        <div>AND Read-Gate: <strong>{{ smuInfo.readGateActive ? 'ACTIVE (ZEROED)' : 'PASS' }}</strong></div>
        <div>`ariane_regfile_ff`: <strong>{{ lastTrap || smuInfo.readGateActive ? 'SCRUBBED' : 'NORMAL' }}</strong></div>
      </div>
      <div class="stage-box">
        <div class="stage-title">3. Commit (`secure_gprs`)</div>
        <div>Status: <strong :class="lastTrap ? 'trap-text' : 'ok-text'">{{ lastTrap || 'COMMITTED' }}</strong></div>
      </div>
    </div>

    <div class="sim-status" :class="{ trap: !!lastTrap }">
      {{ lastEvent }}
    </div>

    <div class="reg-section-title">Integer GPRs (`gpr_sens_q[31:1]`, `x0` hardwired 0)</div>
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

    <div class="reg-section-title">Floating-Point FPRs (`fpr_sens_q[31:0]`)</div>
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
  </div>
</template>

<style scoped>
.sim-card {
  margin: 1.25rem 0;
  padding: 1.25rem;
  border-radius: 14px;
  background: #101318;
  border: 1px solid rgba(239, 35, 42, 0.35);
}
.sim-presets, .sim-controls, .sim-custom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.85rem;
  align-items: center;
}
.sim-custom select, .sim-custom input {
  padding: 0.35rem 0.55rem;
  border-radius: 6px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f8fafc;
  font-size: 0.82rem;
}
.sim-custom input { width: 58px; text-align: center; }
.sim-custom label { font-size: 0.8rem; color: #cbd5e1; }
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
.sim-btn.active, .sim-btn.primary {
  background: #ef232a;
  border-color: #ef232a;
  color: #fff;
}
.sim-prog-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.65rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 0.85rem;
}
.sim-steps { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.sim-step-pill {
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  background: #141820;
  color: #94a3b8;
}
.sim-step-pill.current { border: 1px solid #ef232a; color: #ffffff; }
.sim-step-pill.done { color: #6ee7b7; }
.sim-stages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}
.stage-box {
  padding: 0.65rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.82rem;
  color: #cbd5e1;
}
.stage-title { font-weight: 700; color: #fca5a5; margin-bottom: 0.3rem; }
.trap-text { color: #fca5a5; }
.ok-text { color: #6ee7b7; }
.sim-status {
  padding: 0.65rem 0.85rem;
  border-radius: 8px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #d1fae5;
  font-size: 0.85rem;
  margin-bottom: 0.9rem;
}
.sim-status.trap {
  background: rgba(239, 35, 42, 0.18);
  border-color: #ef232a;
  color: #fecaca;
}
.reg-section-title { font-size: 0.82rem; font-weight: 700; color: #e2e8f0; margin: 0.6rem 0 0.4rem; }
.reg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
  gap: 0.35rem;
}
.reg-cell {
  display: flex;
  justify-content: space-between;
  padding: 0.32rem 0.5rem;
  border-radius: 6px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: var(--vp-font-family-mono);
  font-size: 0.74rem;
  color: #94a3b8;
}
.reg-cell.sens {
  background: rgba(239, 35, 42, 0.22);
  border-color: #ef232a;
  color: #ffffff;
}
.reg-cell.zero { opacity: 0.7; }
</style>
