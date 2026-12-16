<!--
  Project: SEREPA
  File: .vitepress/theme/components/CacheFsmSim.vue
  Component / Stage: Web Component
  Description: Interactive 8-way D-Cache, Dual-FSM (dec_fsm_q/enc_fsm_q), and WB_EVICT simulator.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { ref } from 'vue'

interface CacheSlot {
  way: number
  valid: boolean
  addr: string
  sensitive: boolean
  dirty: boolean
  tampered: boolean
}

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
const targetAddr = ref('0x80080080')
const targetTampered = ref(false)
const decState = ref('DEC_IDLE')
const encState = ref('ENC_IDLE')
const evictions = ref(0)
const cycle = ref(100)
const logs = ref<string[]>(['[Cycle 100] Initialized 8-way D-Cache Set 0 (secure_cachelines).'])

function addLog(msg: string) {
  logs.value = [`[Cycle ${cycle.value}] ${msg}`, ...logs.value.slice(0, 9)]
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
    addLog(`[EVICTED] Set=0 | Way=${victim.way} | Address=${victim.addr} | Dirty=YES | Sensitive=YES (ASCON-128a + Fresh PRNG Nonce)`)
  } else {
    encState.value = 'ENC_IDLE (Normal Write-Back)'
    addLog(`[EVICTED] Set=0 | Way=${victim.way} | Address=${victim.addr} | Dirty=${victim.dirty ? 'YES' : 'NO'} | Sensitive=NO`)
  }
  victim.addr = newAddr
  victim.sensitive = isSens
  victim.dirty = isDirty
  victim.tampered = false
}

function runLenc() {
  cycle.value += 1
  const hit = findSlot(targetAddr.value)
  if (hit) {
    decState.value = 'DEC_IDLE (D$ Hit — 0 Crypto Cycles)'
    encState.value = 'ENC_IDLE'
    addLog(`LENC* HIT on Way ${hit.way} (${hit.addr}) → Plaintext returned to rd; gpr_sens_q[rd]=1.`)
    return
  }
  if (!inCtWindow(targetAddr.value)) {
    cycle.value += 2
    decState.value = 'DEC_IDLE → OUT_OF_CT_BOUNDS → mcause=26'
    addLog(`TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE): ${targetAddr.value} outside .ciphertext_space [0x80080000..0x80100000).`)
    return
  }
  if (targetTampered.value) {
    cycle.value += 102
    decState.value = 'DEC_GATHER_META → DEC_GATHER → DEC_PROCESS (TAG MISMATCH) → mcause=26'
    addLog(`TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE): ASCON tag mismatch on ${targetAddr.value}; line discarded, rd NOT written.`)
    return
  }
  cycle.value += 102
  decState.value = 'DEC_GATHER_META → DEC_REQ_DATA → DEC_GATHER → DEC_PROCESS → DEC_FILL_CACHE_LINE (102 cyc)'
  allocOrEvict(targetAddr.value, true, false)
  addLog(`ALLOC_FILL (LENC* Miss): ${targetAddr.value} decrypted & authenticated; marked Sensitive=YES, Dirty=NO.`)
}

function runSenc() {
  cycle.value += 1
  const hit = findSlot(targetAddr.value)
  if (hit) {
    hit.sensitive = true
    hit.dirty = true
    decState.value = 'DEC_IDLE (D$ Write Hit — 0 Crypto Cycles)'
    addLog(`SENC* HIT on Way ${hit.way} (${hit.addr}) → Updated in plaintext; marked Sensitive=YES, Dirty=YES.`)
    return
  }
  if (!inCtWindow(targetAddr.value) || targetTampered.value) {
    cycle.value += 102
    decState.value = 'DEC_PROCESS (AUTH FAIL / BOUNDS) → mcause=26'
    addLog(`TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE): Cold SENC* miss failed auth/bounds for ${targetAddr.value}.`)
    return
  }
  cycle.value += 102
  decState.value = 'DEC_GATHER_META → DEC_GATHER → DEC_PROCESS → DEC_FILL_CACHE_LINE (102 cyc)'
  allocOrEvict(targetAddr.value, true, true)
  addLog(`ALLOC_FILL (Cold SENC* Miss): ${targetAddr.value} authenticated, store merged; marked Sensitive=YES, Dirty=YES.`)
}

function runNormLoad() {
  cycle.value += 1
  const hit = findSlot(targetAddr.value)
  if (hit && hit.sensitive) {
    decState.value = 'DEC_IDLE (Blocked by secure_cachelines)'
    addLog(`TRAP mcause=25 (SEREPA_SEC_CACHE_ACCESS_FAULT): Normal load blocked from reading Sensitive Way ${hit.way} (${hit.addr}).`)
    return
  }
  if (hit) {
    decState.value = 'DEC_IDLE (Normal D$ Hit)'
    addLog(`Normal Load HIT on non-sensitive Way ${hit.way} (${hit.addr}).`)
    return
  }
  cycle.value += 26
  decState.value = 'DEC_IDLE (Normal 26-cyc Miss)'
  allocOrEvict(targetAddr.value, false, false)
  addLog(`Normal Load Miss filled ${targetAddr.value} (Sensitive=NO).`)
}

function runNormStore() {
  cycle.value += 1
  const hit = findSlot(targetAddr.value)
  if (hit && hit.sensitive) {
    addLog(`TRAP mcause=25 (SEREPA_SEC_CACHE_ACCESS_FAULT): Normal store blocked from corrupting Sensitive Way ${hit.way} (${hit.addr}).`)
    return
  }
  if (hit) {
    hit.dirty = true
    addLog(`Normal Store HIT on non-sensitive Way ${hit.way} (${hit.addr}) → Dirty=YES.`)
    return
  }
  cycle.value += 26
  allocOrEvict(targetAddr.value, false, true)
  addLog(`Normal Store Miss allocated ${targetAddr.value} (Sensitive=NO, Dirty=YES).`)
}

function forceEvictWay1() {
  const w = ways.value[1]
  if (!w.valid) {
    addLog('Way 1 is already empty.')
    return
  }
  cycle.value += w.sensitive && w.dirty ? 104 : 26
  if (w.sensitive && w.dirty) {
    evictions.value++
    encState.value = 'ENC_IDLE → CACHE_LINE_REQ → ENC_CACHE_LINE → STORE_CT → STORE_META → ENC_DONE (104 cyc)'
    addLog(`[EVICTED] Set=0 | Way=1 | Address=${w.addr} | Dirty=YES | Sensitive=YES (Encrypted w/ Fresh PRNG Nonce)`)
  } else {
    encState.value = 'ENC_IDLE (Clean/Non-Sensitive Evict)'
    addLog(`[EVICTED] Set=0 | Way=1 | Address=${w.addr} | Dirty=${w.dirty ? 'YES' : 'NO'} | Sensitive=${w.sensitive ? 'YES' : 'NO'}`)
  }
  w.valid = false
  w.addr = '—'
  w.sensitive = false
  w.dirty = false
}

function resetCache() {
  ways.value = makeInitialWays()
  decState.value = 'DEC_IDLE'
  encState.value = 'ENC_IDLE'
  evictions.value = 0
  cycle.value = 100
  targetTampered.value = false
  logs.value = ['[Cycle 100] Reset 8-way D-Cache Set 0.']
}
</script>

<template>
  <div class="csim-card">
    <div class="csim-controls">
      <label>
        Target Cacheline Addr:
        <select v-model="targetAddr">
          <option value="0x80080000">0x80080000 (In .ciphertext_space — Way 0)</option>
          <option value="0x80080040">0x80080040 (In .ciphertext_space — Way 1 Dirty)</option>
          <option value="0x80080080">0x80080080 (In .ciphertext_space — Cold)</option>
          <option value="0x80140000">0x80140000 (Standard .data — Non-Sensitive)</option>
        </select>
      </label>
      <label class="chk">
        <input v-model="targetTampered" type="checkbox" />
        Simulate Tampered Tag in DRAM (`mcause=26`)
      </label>
    </div>

    <div class="csim-btns">
      <button type="button" class="csim-btn primary" @click="runLenc">Execute LENC*</button>
      <button type="button" class="csim-btn primary" @click="runSenc">Execute SENC*</button>
      <button type="button" class="csim-btn" @click="runNormLoad">Normal Load (LW)</button>
      <button type="button" class="csim-btn" @click="runNormStore">Normal Store (SW)</button>
      <button type="button" class="csim-btn" @click="forceEvictWay1">Evict Way 1 (WB_EVICT)</button>
      <button type="button" class="csim-btn" @click="resetCache">Reset</button>
    </div>

    <div class="csim-fsms">
      <div class="fsm-box">
        <div class="fsm-title">dec_fsm_q (Miss Refill)</div>
        <code>{{ decState }}</code>
      </div>
      <div class="fsm-box">
        <div class="fsm-title">enc_fsm_q (Victim Write-Back) · Evictions={{ evictions }}</div>
        <code>{{ encState }}</code>
      </div>
    </div>

    <table class="csim-table">
      <thead>
        <tr>
          <th>Way</th>
          <th>Valid</th>
          <th>Address</th>
          <th>Dirty</th>
          <th>Sensitive</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="w in ways" :key="w.way" :class="{ sensrow: w.valid && w.sensitive }">
          <td>{{ w.way }}</td>
          <td>{{ w.valid ? 'YES' : 'NO' }}</td>
          <td><code>{{ w.addr }}</code></td>
          <td>{{ w.dirty ? 'YES' : 'NO' }}</td>
          <td><strong>{{ w.sensitive ? 'YES' : 'NO' }}</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="csim-log">
      <div v-for="(line, i) in logs" :key="i">{{ line }}</div>
    </div>
  </div>
</template>

<style scoped>
.csim-card {
  margin: 1.25rem 0;
  padding: 1.25rem;
  border-radius: 14px;
  background: #101318;
  border: 1px solid rgba(239, 35, 42, 0.35);
}
.csim-controls, .csim-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 0.85rem;
  align-items: center;
}
.csim-controls select {
  margin-left: 0.4rem;
  padding: 0.4rem 0.65rem;
  border-radius: 6px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f8fafc;
}
.chk { font-size: 0.84rem; color: #fca5a5; display: flex; align-items: center; gap: 0.35rem; }
.csim-btn {
  padding: 0.4rem 0.82rem;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(239, 35, 42, 0.45);
  background: rgba(239, 35, 42, 0.14);
  color: #f8fafc;
}
.csim-btn.primary { background: #ef232a; border-color: #ef232a; color: #fff; }
.csim-fsms {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}
.fsm-box {
  padding: 0.65rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.fsm-title { font-size: 0.78rem; font-weight: 700; color: #fca5a5; margin-bottom: 0.25rem; }
.csim-table { width: 100%; margin-bottom: 0.85rem; }
.sensrow td { background: rgba(239, 35, 42, 0.12); color: #ffffff; }
.csim-log {
  padding: 0.7rem 0.85rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  color: #cbd5e1;
  line-height: 1.5;
}
</style>
