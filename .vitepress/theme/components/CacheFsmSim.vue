<!--
  Project: SEREPA
  File: .vitepress/theme/components/CacheFsmSim.vue
  Component / Stage: Web Component
  Description: Scenario-driven & manual 8-way D-Cache, Dual-FSM (dec_fsm_q/enc_fsm_q), PRNG nonce, and WB_EVICT simulator.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

interface CacheSlot {
  way: number
  valid: boolean
  addr: string
  sensitive: boolean
  dirty: boolean
  tampered: boolean
}

type CacheAction = 'lenc_miss' | 'lenc_hit' | 'lenc_tamper' | 'senc_write' | 'norm_load' | 'norm_evict' | 'overlap_miss_evict'

interface CacheStep {
  label: string
  action: CacheAction
  addr: string
  comment: string
}

interface CacheScenario {
  id: string
  title: string
  summary: string
  steps: CacheStep[]
}

const CACHE_SCENARIOS: CacheScenario[] = [
  {
    id: 'lenc_fill_hit',
    title: '01. LENC* Cold Miss (102 cyc) -> D$ Fill -> Zero-Crypto Hit',
    summary: 'Shows how a cold LENC* miss runs dec_fsm_q (ASCON-128a decrypt + tag verify) and subsequent hits cost 0 crypto cycles.',
    steps: [
      { label: 'lencd a0, 0(0x80080080)', action: 'lenc_miss', addr: '0x80080080', comment: 'Cold miss on 0x80080080 -> dec_fsm_q fetches CT + {nonce, tag} (102 cyc) and fills Way 3 (Sensitive=1).' },
      { label: 'lencwu a1, 4(0x80080080)', action: 'lenc_hit', addr: '0x80080080', comment: 'Hit on Way 3 -> plaintext served directly from D$ with 0 ASCON cycles!' },
      { label: 'lencd a2, 0(0x80080000)', action: 'lenc_hit', addr: '0x80080000', comment: 'Hit on pre-loaded Way 0 -> 0 crypto cycles.' }
    ]
  },
  {
    id: 'senc_wb_evict',
    title: '02. SENC* Dirty Line & WB_EVICT (104 cyc + Fresh PRNG Nonce)',
    summary: 'Writes sensitive data via SENC* (Dirty=1, Sensitive=1), fills the 8-way set, and triggers enc_fsm_q WB_EVICT encryption.',
    steps: [
      { label: 'sencd a0, 0(0x800800c0)', action: 'senc_write', addr: '0x800800c0', comment: 'Cold SENC* allocates Way 3 with Dirty=1, Sensitive=1.' },
      { label: 'lencd a1, 0(0x80080100)', action: 'lenc_miss', addr: '0x80080100', comment: 'Fills Way 4 (Sensitive=1).' },
      { label: 'lencd a2, 0(0x80080140)', action: 'lenc_miss', addr: '0x80080140', comment: 'Fills Way 5 (Sensitive=1).' },
      { label: 'lencd a3, 0(0x80080180)', action: 'lenc_miss', addr: '0x80080180', comment: 'Fills Way 6 (Sensitive=1).' },
      { label: 'lencd a4, 0(0x800801c0)', action: 'lenc_miss', addr: '0x800801c0', comment: 'Fills Way 7 — all 8 ways now occupied!' },
      { label: 'lencd a5, 0(0x80080200)', action: 'overlap_miss_evict', addr: '0x80080200', comment: 'Set full! Victim Way 1 (0x80080040, Dirty=1, Sensitive=1) triggers enc_fsm_q WB_EVICT (104 cyc + PRNG Nonce) while dec_fsm_q decrypts 0x80080200!' }
    ]
  },
  {
    id: 'auth_fail_trap',
    title: '03. Tampered Ciphertext/Tag -> mcause = 26 (ASCON Auth Failure)',
    summary: 'Demonstrates dec_fsm_q rejecting a tampered ciphertext/tag block without filling the D$ or writing rd.',
    steps: [
      { label: 'lencd a0, 0(0x80080000)', action: 'lenc_hit', addr: '0x80080000', comment: 'Valid hit on Way 0.' },
      { label: 'lencd a1, 0(0x80080300) [TAMPERED]', action: 'lenc_tamper', addr: '0x80080300', comment: 'TRAP mcause=26! ASCON tag mismatch in dec_fsm_q -> line discarded, D$ unchanged!' }
    ]
  },
  {
    id: 'norm_access_trap',
    title: '04. Normal Load on Sensitive Line (mcause=25) & Normal Eviction',
    summary: 'Shows secure_cachelines blocking normal lw/sw on sensitive lines (mcause=25), while normal misses still safely encrypt evicted dirty sensitive victims.',
    steps: [
      { label: 'lw t0, 0(0x80080000)', action: 'norm_load', addr: '0x80080000', comment: 'TRAP mcause=25! Normal load hits Sensitive Way 0 -> blocked by secure_cachelines.' },
      { label: 'ld t1, 0(0x80140080)', action: 'norm_evict', addr: '0x80140080', comment: 'Normal load to .data fills Way 3 cleanly (Sensitive=0).' }
    ]
  }
]

const makeInitialWays = (): CacheSlot[] => [
  { way: 0, valid: true, addr: '0x80080000', sensitive: true, dirty: false, tampered: false },
  { way: 1, valid: true, addr: '0x80080040', sensitive: true, dirty: true, tampered: false },
  { way: 2, valid: true, addr: '0x80140000', sensitive: false, dirty: true, tampered: false },
  { way: 3, valid: false, addr: '—', sensitive: false, dirty: false, tampered: false },
  { way: 4, valid: false, addr: '—', sensitive: false, dirty: false, tampered: false },
  { way: 5, valid: false, addr: '—', sensitive: false, dirty: false, tampered: false },
  { way: 6, valid: false, addr: '—', sensitive: false, dirty: false, tampered: false },
  { way: 7, valid: false, addr: '—', sensitive: false, dirty: false, tampered: false }
]

const ways = ref<CacheSlot[]>(makeInitialWays())
const selectedId = ref(CACHE_SCENARIOS[0].id)
const stepIdx = ref(0)
const autoTimer = ref<number | null>(null)
const sidebarEl = ref<HTMLElement | null>(null)
const targetAddr = ref('0x80080080')
const targetTampered = ref(false)
const decState = ref('DEC_IDLE')
const encState = ref('ENC_IDLE')
const prngNonce = ref('db2814d85b3e51605763379dae9f3128')
const evictions = ref(0)
const cycle = ref(100)
const logs = ref<string[]>(['[Cycle 100] Initialized 8-way D-Cache Set 0 (secure_cachelines).'])

const activeScenario = computed(() => CACHE_SCENARIOS.find(s => s.id === selectedId.value) ?? CACHE_SCENARIOS[0])

function bumpNonce(cycDelta: number) {
  const cur = BigInt('0x' + prngNonce.value) + BigInt(cycDelta)
  prngNonce.value = (cur & ((1n << 128n) - 1n)).toString(16).padStart(32, '0')
}

function addLog(msg: string) {
  logs.value = [`[Cycle ${cycle.value}] ${msg}`, ...logs.value.slice(0, 11)]
}

function inCtWindow(addr: string): boolean {
  const v = parseInt(addr, 16)
  return !Number.isNaN(v) && v >= 0x80080000 && v < 0x80100000
}

function findSlot(addr: string): CacheSlot | undefined {
  return ways.value.find((w) => w.valid && w.addr.toLowerCase() === addr.toLowerCase())
}

function allocOrEvict(newAddr: string, isSens: boolean, isDirty: boolean) {
  const empty = ways.value.find((w) => !w.valid)
  if (empty) {
    empty.valid = true
    empty.addr = newAddr
    empty.sensitive = isSens
    empty.dirty = isDirty
    empty.tampered = false
    return
  }
  const victim = ways.value[1]
  if (victim.dirty && victim.sensitive) {
    evictions.value++
    encState.value = 'ENC_IDLE → CACHE_LINE_REQ → ENC_CACHE_LINE → STORE_CT → STORE_META → ENC_DONE (104 cyc)'
    addLog(`[EVICTED] Set=0 | Way=${victim.way} | Address=${victim.addr} | Dirty=YES | Sensitive=YES | Nonce=0x${prngNonce.value.slice(0, 12)}...`)
  } else {
    encState.value = 'ENC_IDLE (Normal Write-Back)'
    addLog(`[EVICTED] Set=0 | Way=${victim.way} | Address=${victim.addr} | Dirty=${victim.dirty ? 'YES' : 'NO'} | Sensitive=NO`)
  }
  victim.addr = newAddr
  victim.sensitive = isSens
  victim.dirty = isDirty
  victim.tampered = false
}

function runAction(action: CacheAction, addr: string) {
  targetAddr.value = addr
  if (action === 'lenc_tamper') {
    targetTampered.value = true
    runLenc()
    targetTampered.value = false
    return
  }
  if (action === 'lenc_miss' || action === 'lenc_hit' || action === 'overlap_miss_evict') {
    targetTampered.value = false
    runLenc()
    return
  }
  if (action === 'senc_write') {
    targetTampered.value = false
    runSenc()
    return
  }
  if (action === 'norm_load' || action === 'norm_evict') {
    runNormalLoad()
  }
}

function runLenc() {
  cycle.value += 1; bumpNonce(1)
  const hit = findSlot(targetAddr.value)
  if (hit) {
    decState.value = 'DEC_IDLE (D$ Hit — 0 Crypto Cycles)'
    encState.value = 'ENC_IDLE'
    addLog(`LENC* HIT on Way ${hit.way} (${hit.addr}) → Plaintext returned to rd; gpr_sens_q[rd]=1.`)
    return
  }
  if (!inCtWindow(targetAddr.value)) {
    cycle.value += 2; bumpNonce(2)
    decState.value = 'DEC_IDLE → OUT_OF_CT_BOUNDS → mcause=26'
    addLog(`TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE): ${targetAddr.value} outside .ciphertext_space [0x80080000..0x80100000).`)
    return
  }
  if (targetTampered.value) {
    cycle.value += 102; bumpNonce(102)
    decState.value = 'DEC_GATHER_META → DEC_GATHER → DEC_PROCESS (TAG MISMATCH) → mcause=26'
    addLog(`TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE): ASCON tag mismatch on ${targetAddr.value}; line discarded, rd NOT written.`)
    return
  }
  cycle.value += 102; bumpNonce(102)
  decState.value = 'DEC_GATHER_META → DEC_REQ_DATA → DEC_GATHER → DEC_PROCESS → DEC_FILL_CACHE_LINE (102 cyc)'
  allocOrEvict(targetAddr.value, true, false)
  addLog(`LENC* MISS on ${targetAddr.value} → dec_fsm_q decrypted & authenticated (102 cyc); line marked Sensitive=1.`)
}

function runSenc() {
  cycle.value += 1; bumpNonce(1)
  const hit = findSlot(targetAddr.value)
  if (hit) {
    hit.sensitive = true
    hit.dirty = true
    decState.value = 'DEC_IDLE'
    encState.value = 'ENC_IDLE (D$ Dirty=1, Sensitive=1 — Encrypted on Eviction)'
    addLog(`SENC* HIT on Way ${hit.way} (${hit.addr}) → Updated plaintext in D$; Dirty=1, Sensitive=1.`)
    return
  }
  if (!inCtWindow(targetAddr.value)) {
    cycle.value += 2; bumpNonce(2)
    decState.value = 'DEC_IDLE → OUT_OF_CT_BOUNDS → mcause=26'
    addLog(`TRAP mcause=26: ${targetAddr.value} outside .ciphertext_space.`)
    return
  }
  cycle.value += 102; bumpNonce(102)
  decState.value = 'DEC_GATHER_META → DEC_PROCESS → FILL_FOR_SENC (102 cyc)'
  encState.value = 'ENC_IDLE (Dirty=1, Sensitive=1)'
  allocOrEvict(targetAddr.value, true, true)
  addLog(`SENC* MISS on ${targetAddr.value} → Line authenticated/filled, updated, Dirty=1, Sensitive=1.`)
}

function runNormalLoad() {
  cycle.value += 1; bumpNonce(1)
  const hit = findSlot(targetAddr.value)
  if (hit && hit.sensitive) {
    decState.value = 'DEC_IDLE (Blocked by secure_cachelines)'
    addLog(`TRAP mcause=25 (SEREPA_SEC_CACHE_ACCESS_FAULT): Normal load hit Sensitive Way ${hit.way} (${hit.addr}). Blocked!`)
    return
  }
  if (!hit) {
    cycle.value += 26; bumpNonce(26)
    allocOrEvict(targetAddr.value, false, false)
    decState.value = 'DEC_IDLE (Normal Refill — 26 cyc, 0 ASCON)'
    addLog(`Normal load miss on ${targetAddr.value} → Refilled in 26 cyc (Sensitive=0).`)
  } else {
    decState.value = 'DEC_IDLE (Normal D$ Hit)'
    addLog(`Normal load hit on Way ${hit.way} (${hit.addr}).`)
  }
}

function fillAndEvict() {
  for (let i = 0; i < 8; i++) {
    if (!ways.value[i].valid) {
      ways.value[i].valid = true
      ways.value[i].addr = `0x80080${(i * 4 + 10).toString(16).padStart(2, '0')}0`
      ways.value[i].sensitive = i % 2 === 0
      ways.value[i].dirty = i === 1
    }
  }
  targetAddr.value = '0x80080200'
  targetTampered.value = false
  runLenc()
}

function stopAuto() {
  if (autoTimer.value !== null) {
    clearInterval(autoTimer.value)
    autoTimer.value = null
  }
}
onUnmounted(stopAuto)

function resetSim() {
  stopAuto()
  ways.value = makeInitialWays()
  stepIdx.value = 0
  decState.value = 'DEC_IDLE'
  encState.value = 'ENC_IDLE'
  prngNonce.value = 'db2814d85b3e51605763379dae9f3128'
  evictions.value = 0
  cycle.value = 100
  logs.value = [`[Cycle 100] Loaded "${activeScenario.value.title}". Click "Step Next" or "Auto-Play".`]
}

function stepScenario() {
  if (stepIdx.value >= activeScenario.value.steps.length) {
    resetSim()
    return
  }
  const idx = stepIdx.value
  const st = activeScenario.value.steps[idx]
  runAction(st.action, st.addr)
  stepIdx.value++
  requestAnimationFrame(() => {
    const el = sidebarEl.value?.querySelector(`[data-step="${idx}"]`) as HTMLElement | null
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  })
}

function toggleAuto() {
  if (autoTimer.value !== null) {
    stopAuto()
    return
  }
  if (stepIdx.value >= activeScenario.value.steps.length) resetSim()
  autoTimer.value = window.setInterval(() => {
    if (stepIdx.value >= activeScenario.value.steps.length) {
      stopAuto()
      return
    }
    stepScenario()
  }, 1200)
}
</script>

<template>
  <div class="cache-layout">
    <div class="cache-main">
      <div class="scen-bar">
        <select v-model="selectedId" class="scen-sel" @change="resetSim">
          <option v-for="s in CACHE_SCENARIOS" :key="s.id" :value="s.id">{{ s.title }}</option>
        </select>
        <button type="button" class="cbtn primary" @click="stepScenario">
          {{ stepIdx >= activeScenario.steps.length ? 'Restart' : 'Step Next' }}
        </button>
        <button type="button" class="cbtn" @click="toggleAuto">{{ autoTimer !== null ? 'Pause' : 'Auto-Play' }}</button>
        <button type="button" class="cbtn" @click="resetSim">Reset</button>
      </div>

      <div class="scen-sum">{{ activeScenario.summary }}</div>

      <div class="fsm-row">
        <div class="fsm-card">
          <div class="fsm-lbl">dec_fsm_q (Refill / Auth)</div>
          <div class="fsm-val">{{ decState }}</div>
        </div>
        <div class="fsm-card">
          <div class="fsm-lbl">enc_fsm_q (WB_EVICT / PRNG)</div>
          <div class="fsm-val">{{ encState }}</div>
        </div>
        <div class="fsm-card">
          <div class="fsm-lbl">PRNG Nonce | Cycle {{ cycle }} | Evicts: {{ evictions }}</div>
          <div class="fsm-val"><code>0x{{ prngNonce }}</code></div>
        </div>
      </div>

      <table class="cache-tbl">
        <thead>
          <tr><th>Way</th><th>Valid</th><th>Address</th><th>Sensitive</th><th>Dirty</th><th>Policy Status</th></tr>
        </thead>
        <tbody>
          <tr v-for="w in ways" :key="w.way" :class="{ sensrow: w.valid && w.sensitive }">
            <td>Way {{ w.way }}</td>
            <td>{{ w.valid ? 'YES' : 'NO' }}</td>
            <td><code>{{ w.addr }}</code></td>
            <td>{{ w.sensitive ? 'SENSITIVE' : 'CLEAN' }}</td>
            <td>{{ w.dirty ? 'DIRTY' : 'CLEAN' }}</td>
            <td>{{ !w.valid ? 'Empty' : w.sensitive ? (w.dirty ? 'Encrypted on Eviction' : 'LENC*/SENC* Only') : 'Normal Access OK' }}</td>
          </tr>
        </tbody>
      </table>

      <div class="manual-bar">
        <span class="m-lbl">Manual Trigger:</span>
        <input v-model="targetAddr" type="text" class="addr-in" />
        <label class="chk"><input v-model="targetTampered" type="checkbox" /> Tamper Tag</label>
        <button type="button" class="cbtn" @click="runLenc">LENC*</button>
        <button type="button" class="cbtn" @click="runSenc">SENC*</button>
        <button type="button" class="cbtn" @click="runNormalLoad">Normal Load</button>
        <button type="button" class="cbtn" @click="fillAndEvict">Fill &amp; Evict</button>
      </div>

      <div class="log-box">
        <div v-for="(l, i) in logs" :key="i" class="log-line">{{ l }}</div>
      </div>
    </div>

    <aside ref="sidebarEl" class="cache-sidebar">
      <div class="side-hdr">Scenario Trace &amp; Comments</div>
      <div
        v-for="(st, idx) in activeScenario.steps"
        :key="idx"
        class="side-step"
        :data-step="idx"
        :class="{ done: idx < stepIdx, current: idx === stepIdx }"
      >
        <div class="side-asm">{{ idx + 1 }}. {{ st.label }}</div>
        <div class="side-cmt">{{ st.comment }}</div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.cache-layout { display: grid; grid-template-columns: 1fr 310px; gap: 1rem; margin: 1rem 0; align-items: start; }
@media (max-width: 1024px) { .cache-layout { grid-template-columns: 1fr; } }
.cache-main { display: flex; flex-direction: column; gap: 0.75rem; min-width: 0; }
.scen-bar, .manual-bar { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; padding: 0.65rem; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); }
.scen-sel { flex: 1; min-width: 220px; padding: 0.4rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 0.84rem; }
.scen-sum { padding: 0.5rem 0.75rem; border-radius: 8px; border: 1px solid rgba(56,189,248,0.35); background: rgba(14,165,233,0.1); font-size: 0.83rem; }
.cbtn { padding: 0.38rem 0.72rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); cursor: pointer; font-weight: 600; font-size: 0.8rem; }
.cbtn.primary { background: #0284c7; border-color: #0284c7; color: #fff; }
.fsm-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.6rem; }
.fsm-card { padding: 0.65rem; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); }
.fsm-lbl { font-size: 0.74rem; font-weight: 700; color: var(--vp-c-text-2); margin-bottom: 0.25rem; }
.fsm-val { font-size: 0.8rem; word-break: break-all; }
.cache-tbl { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
.cache-tbl th, .cache-tbl td { border: 1px solid var(--vp-c-divider); padding: 0.4rem 0.55rem; text-align: left; }
.cache-tbl tr.sensrow { background: rgba(245, 158, 11, 0.1); }
.m-lbl { font-size: 0.78rem; font-weight: 700; }
.addr-in { width: 120px; padding: 0.35rem 0.5rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); font-family: var(--vp-font-family-mono); font-size: 0.8rem; }
.chk { display: flex; align-items: center; gap: 0.3rem; font-size: 0.78rem; }
.log-box { padding: 0.65rem; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: #020617; font-family: var(--vp-font-family-mono); font-size: 0.75rem; max-height: 170px; overflow-y: auto; }
.log-line { padding: 0.15rem 0; color: #cbd5e1; border-bottom: 1px dashed rgba(148,163,184,0.15); }
.cache-sidebar { position: sticky; top: 80px; max-height: 75vh; overflow-y: auto; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); padding: 0.7rem; }
.side-hdr { font-weight: 700; font-size: 0.85rem; margin-bottom: 0.6rem; padding-bottom: 0.4rem; border-bottom: 1px solid var(--vp-c-divider); }
.side-step { padding: 0.5rem; border-radius: 6px; margin-bottom: 0.45rem; border: 1px solid transparent; font-size: 0.78rem; }
.side-step.done { opacity: 0.65; background: rgba(16,185,129,0.08); }
.side-step.current { border-color: #38bdf8; background: rgba(56,189,248,0.12); }
.side-asm { font-family: var(--vp-font-family-mono); font-weight: 700; margin-bottom: 0.2rem; }
.side-cmt { color: var(--vp-c-text-2); line-height: 1.35; }
</style>
EOF
