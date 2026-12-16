<!--
  Project: SEREPA
  File: .vitepress/theme/components/RotSessionKeySim.vue
  Component / Stage: Web Component
  Description: Bit-exact RoT & Session Key Derivation (serepa_rot -> serepa_key_manager -> serepa_key_storage -> ascon_core) hardware visualizer.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

const DEFAULT_ROT = '5345524550415f524f545f4b45593031'
const KDF_IV = 0x80400c0600000000n
const KDF_DOMAIN_HI = 0x5345524550415f4bn
const KDF_DOMAIN_LO = 0x44465f5631000000n
const MASK64 = 0xffffffffffffffffn
const RC12 = [0xf0n, 0xe1n, 0xd2n, 0xc3n, 0xb4n, 0xa5n, 0x96n, 0x87n, 0x78n, 0x69n, 0x5an, 0x4bn]

const rotr64 = (x: bigint, n: number): bigint => ((x >> BigInt(n)) | (x << BigInt(64 - n))) & MASK64

function asconRound(x0: bigint, x1: bigint, x2: bigint, x3: bigint, x4: bigint, rc: bigint) {
  let a0 = x0, a1 = x1, a2 = x2 ^ rc, a3 = x3, a4 = x4
  a0 ^= a4; a4 ^= a3; a2 ^= a1
  const t0 = a0, t1 = a1, t2 = a2, t3 = a3, t4 = a4
  a0 = t0 ^ ((~t1 & MASK64) & t2)
  a1 = t1 ^ ((~t2 & MASK64) & t3)
  a2 = t2 ^ ((~t3 & MASK64) & t4)
  a3 = t3 ^ ((~t4 & MASK64) & t0)
  a4 = t4 ^ ((~t0 & MASK64) & t1)
  a1 ^= a0; a0 ^= a4; a3 ^= a2; a2 = (~a2) & MASK64
  a0 ^= rotr64(a0, 19) ^ rotr64(a0, 28)
  a1 ^= rotr64(a1, 61) ^ rotr64(a1, 39)
  a2 ^= rotr64(a2, 1)  ^ rotr64(a2, 6)
  a3 ^= rotr64(a3, 10) ^ rotr64(a3, 17)
  a4 ^= rotr64(a4, 7)  ^ rotr64(a4, 41)
  return [a0, a1, a2, a3, a4] as const
}

const fmt64 = (v: bigint) => '0x' + (v & MASK64).toString(16).padStart(16, '0')

const rotHexInput = ref(DEFAULT_ROT)
const cleanRotHex = computed(() => rotHexInput.value.replace(/[^0-9a-fA-F]/g, '').toLowerCase().padEnd(32, '0').slice(0, 32))
const rotValid = computed(() => rotHexInput.value.replace(/[^0-9a-fA-F]/g, '').length === 32)

type KdfState = 'KDF_RESET' | 'KDF_INIT' | 'KDF_PERM' | 'KDF_DONE_LOCK'
const stateQ = ref<KdfState>('KDF_RESET')
const roundCnt = ref(0)
const cycle = ref(0)
const xState = ref<[bigint, bigint, bigint, bigint, bigint]>([0n, 0n, 0n, 0n, 0n])
const keyWe = ref(false)
const keyLocked = ref(false)
const keyReady = ref(false)
const storedSessionKey = ref('00000000000000000000000000000000')
const autoTimer = ref<number | null>(null)
const statusMsg = ref('Reset released. Click "Step Cycle" or "Auto-Play Boot" to watch serepa_key_manager derive the Session Key.')

const activeWire = computed(() => {
  if (stateQ.value === 'KDF_RESET') return 'rot'
  if (stateQ.value === 'KDF_INIT') return 'km_init'
  if (stateQ.value === 'KDF_PERM') return keyWe.value ? 'storage_write' : 'km_perm'
  return 'ascon_ready'
})

function stopAuto() {
  if (autoTimer.value !== null) {
    clearInterval(autoTimer.value)
    autoTimer.value = null
  }
}
onUnmounted(stopAuto)

function resetBoot() {
  stopAuto()
  stateQ.value = 'KDF_RESET'
  roundCnt.value = 0
  cycle.value = 0
  xState.value = [0n, 0n, 0n, 0n, 0n]
  keyWe.value = false
  keyLocked.value = false
  keyReady.value = false
  storedSessionKey.value = '00000000000000000000000000000000'
  statusMsg.value = 'Reset (!rst_ni): serepa_rot drives rot_key_i into serepa_key_manager; serepa_key_storage cleared.'
}

function setDefaultRot() {
  rotHexInput.value = DEFAULT_ROT
  resetBoot()
}

function setRandomRot() {
  const arr = new Uint8Array(16)
  crypto.getRandomValues(arr)
  rotHexInput.value = Array.from(arr, b => b.toString(16).padStart(2, '0')).join('')
  resetBoot()
}

function stepCycle() {
  const rotVal = BigInt('0x' + cleanRotHex.value)
  const rotHi = (rotVal >> 64n) & MASK64
  const rotLo = rotVal & MASK64

  if (stateQ.value === 'KDF_DONE_LOCK') {
    stopAuto()
    statusMsg.value = `KDF_DONE_LOCK: Key Manager locked (key_locked_o=1). Session key ${storedSessionKey.value} feeds ascon_core.`
    return
  }

  cycle.value += 1
  if (stateQ.value === 'KDF_RESET') {
    stateQ.value = 'KDF_INIT'
    keyWe.value = false
    statusMsg.value = 'Cycle 1 (KDF_RESET -> KDF_INIT): Sampling rot_key_i from serepa_rot.'
    return
  }

  if (stateQ.value === 'KDF_INIT') {
    xState.value = [KDF_IV, rotHi, rotLo, KDF_DOMAIN_HI, KDF_DOMAIN_LO]
    roundCnt.value = 0
    stateQ.value = 'KDF_PERM'
    keyWe.value = false
    statusMsg.value = 'Cycle 2 (KDF_INIT -> KDF_PERM): Loaded x0=KDF_IV, {x1,x2}=rot_key_i, {x3,x4}=KDF_DOMAIN ("SEREPA_KDF_V1").'
    return
  }

  if (stateQ.value === 'KDF_PERM') {
    const r = roundCnt.value
    const [nx0, nx1, nx2, nx3, nx4] = asconRound(xState.value[0], xState.value[1], xState.value[2], xState.value[3], xState.value[4], RC12[r])
    xState.value = [nx0, nx1, nx2, nx3, nx4]
    if (r === 11) {
      const kdfRaw = (nx3.toString(16).padStart(16, '0') + nx4.toString(16).padStart(16, '0'))
      storedSessionKey.value = kdfRaw
      keyWe.value = true
      keyLocked.value = true
      keyReady.value = true
      stateQ.value = 'KDF_DONE_LOCK'
      stopAuto()
      statusMsg.value = `Cycle ${cycle.value} (Round 11/11 -> KDF_DONE_LOCK): key_we_o=1 latches {r_x3_out, r_x4_out} = 0x${kdfRaw} into serepa_key_storage!`
    } else {
      roundCnt.value = r + 1
      keyWe.value = false
      statusMsg.value = `Cycle ${cycle.value} (KDF_PERM Round ${r}/11, rc=0x${RC12[r].toString(16)}): Permuting 320-bit ASCON state.`
    }
  }
}

function toggleAuto() {
  if (autoTimer.value !== null) {
    stopAuto()
    return
  }
  if (stateQ.value === 'KDF_DONE_LOCK') resetBoot()
  autoTimer.value = window.setInterval(() => {
    if (stateQ.value === 'KDF_DONE_LOCK') {
      stopAuto()
      return
    }
    stepCycle()
  }, 450)
}

function runAll() {
  resetBoot()
  for (let i = 0; i < 15; i++) {
    if (stateQ.value === 'KDF_DONE_LOCK') break
    stepCycle()
  }
}
</script>

<template>
  <div class="rot-sim">
    <div class="rot-controls-card">
      <div class="rot-input-row">
        <label for="rot-key-in"><strong>128-bit RoT Key (<code>rot_root_key_i</code>, 32 hex chars):</strong></label>
        <input id="rot-key-in" v-model="rotHexInput" type="text" class="rot-hex-in" maxlength="36" @input="resetBoot" />
        <button type="button" class="rot-btn" @click="setDefaultRot">SEREPA Default RoT</button>
        <button type="button" class="rot-btn" @click="setRandomRot">Random 128-bit RoT</button>
      </div>
      <div v-if="!rotValid" class="rot-warn">
        Input has fewer than 32 hex chars — right-padded with zeros to 128 bits for simulation.
      </div>
      <div class="rot-btn-row">
        <button type="button" class="rot-btn primary" @click="stepCycle">Step 1 Cycle</button>
        <button type="button" class="rot-btn" @click="toggleAuto">{{ autoTimer !== null ? 'Pause' : 'Auto-Play Boot' }}</button>
        <button type="button" class="rot-btn" @click="runAll">Run Full KDF (14 Cycles)</button>
        <button type="button" class="rot-btn" @click="resetBoot">Reset (!rst_ni)</button>
        <span class="cyc-pill">Cycle: <strong>{{ cycle }}</strong> | FSM: <strong>{{ stateQ }}</strong></span>
      </div>
    </div>

    <div class="rot-status" :class="{ locked: keyReady }">
      {{ statusMsg }}
    </div>

    <div class="hw-diagram-wrap">
      <svg viewBox="0 0 980 280" class="hw-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-dim" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#475569" />
          </marker>
          <marker id="arr-hot" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#38bdf8" />
          </marker>
          <marker id="arr-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#34d399" />
          </marker>
        </defs>

        <!-- Wire 1: TB -> RoT -->
        <line x1="125" y1="95" x2="175" y2="95" :stroke="activeWire === 'rot' ? '#38bdf8' : '#475569'" stroke-width="3" :marker-end="activeWire === 'rot' ? 'url(#arr-hot)' : 'url(#arr-dim)'" />
        <text x="150" y="84" text-anchor="middle" fill="#94a3b8" font-size="10">rot_root_key_i</text>

        <!-- Wire 2: RoT -> Key Manager -->
        <line x1="305" y1="95" x2="365" y2="95" :stroke="activeWire === 'km_init' || activeWire === 'rot' ? '#38bdf8' : '#475569'" stroke-width="3" :marker-end="activeWire === 'km_init' || activeWire === 'rot' ? 'url(#arr-hot)' : 'url(#arr-dim)'" />
        <text x="335" y="84" text-anchor="middle" fill="#94a3b8" font-size="10">[127:0]</text>

        <!-- Wire 3: Key Manager -> Key Storage -->
        <line x1="575" y1="95" x2="645" y2="95" :stroke="keyReady ? '#34d399' : (activeWire === 'km_perm' ? '#38bdf8' : '#475569')" stroke-width="3" :marker-end="keyReady ? 'url(#arr-ok)' : 'url(#arr-dim)'" />
        <text x="610" y="82" text-anchor="middle" :fill="keyReady ? '#34d399' : '#94a3b8'" font-size="10">derived_key_o</text>
        <text x="610" y="112" text-anchor="middle" :fill="keyWe ? '#34d399' : '#64748b'" font-size="10">key_we_o={{ keyWe ? '1' : '0' }}</text>

        <!-- Wire 4: Key Storage -> ASCON Core -->
        <line x1="795" y1="95" x2="855" y2="95" :stroke="keyReady ? '#34d399' : '#475569'" stroke-width="3" :marker-end="keyReady ? 'url(#arr-ok)' : 'url(#arr-dim)'" />
        <text x="825" y="84" text-anchor="middle" :fill="keyReady ? '#34d399' : '#94a3b8'" font-size="10">key_i[127:0]</text>

        <!-- Block 1: serepa_tb -->
        <rect x="15" y="55" width="110" height="80" rx="8" fill="#0f172a" stroke="#475569" stroke-width="2" />
        <text x="70" y="83" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="bold">serepa_tb /</text>
        <text x="70" y="99" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="bold">OTP Fuse</text>
        <text x="70" y="118" text-anchor="middle" fill="#38bdf8" font-size="10">0x{{ cleanRotHex.slice(0, 8) }}...</text>

        <!-- Block 2: serepa_rot -->
        <rect x="175" y="50" width="130" height="90" rx="8" fill="#0f172a" :stroke="activeWire === 'rot' ? '#38bdf8' : '#334155'" stroke-width="2" />
        <text x="240" y="78" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">serepa_rot</text>
        <text x="240" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">HW-Only Root</text>
        <text x="240" y="114" text-anchor="middle" fill="#38bdf8" font-size="10">No CSR / No AXI</text>

        <!-- Block 3: serepa_key_manager -->
        <rect x="365" y="35" width="210" height="120" rx="10" fill="#0f172a" :stroke="stateQ === 'KDF_PERM' ? '#38bdf8' : (keyLocked ? '#34d399' : '#334155')" stroke-width="2.5" />
        <text x="470" y="60" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">serepa_key_manager</text>
        <text x="470" y="79" text-anchor="middle" fill="#38bdf8" font-size="11">ascon_round (12 rounds)</text>
        <text x="470" y="98" text-anchor="middle" fill="#e2e8f0" font-size="11">State: {{ stateQ }}</text>
        <text x="470" y="116" text-anchor="middle" fill="#fbbf24" font-size="11">Round: {{ roundCnt }} / 11</text>
        <text x="470" y="136" text-anchor="middle" :fill="keyLocked ? '#34d399' : '#94a3b8'" font-size="10">key_locked_o = {{ keyLocked ? '1 (LOCKED)' : '0' }}</text>

        <!-- Block 4: serepa_key_storage -->
        <rect x="645" y="42" width="150" height="106" rx="10" fill="#0f172a" :stroke="keyReady ? '#34d399' : '#334155'" stroke-width="2.5" />
        <text x="720" y="68" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">serepa_key_storage</text>
        <text x="720" y="88" text-anchor="middle" :fill="keyReady ? '#34d399' : '#94a3b8'" font-size="10">key_valid_q = {{ keyReady ? '1' : '0' }}</text>
        <text x="720" y="108" text-anchor="middle" :fill="keyReady ? '#34d399' : '#64748b'" font-size="10">{{ storedSessionKey.slice(0, 16) }}</text>
        <text x="720" y="123" text-anchor="middle" :fill="keyReady ? '#34d399' : '#64748b'" font-size="10">{{ storedSessionKey.slice(16, 32) }}</text>

        <!-- Block 5: ascon_core -->
        <rect x="855" y="48" width="110" height="94" rx="8" fill="#0f172a" :stroke="keyReady ? '#34d399' : '#334155'" stroke-width="2" />
        <text x="910" y="80" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">ascon_core</text>
        <text x="910" y="98" text-anchor="middle" fill="#94a3b8" font-size="10">D-Cache</text>
        <text x="910" y="114" text-anchor="middle" :fill="keyReady ? '#34d399' : '#64748b'" font-size="10">{{ keyReady ? 'ARMED' : 'WAIT KEY' }}</text>

        <!-- Isolation Barrier -->
        <line x1="175" y1="195" x2="795" y2="195" stroke="#ef4444" stroke-width="2" stroke-dasharray="6,4" />
        <rect x="330" y="210" width="320" height="50" rx="8" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1.5" />
        <text x="490" y="232" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="bold">SW / CSR / AXI / JTAG Isolation Boundary</text>
        <text x="490" y="249" text-anchor="middle" fill="#fecaca" font-size="10">CPU &amp; External Bus Read = BLOCKED (Zero Exposure)</text>
      </svg>
    </div>

    <div class="state-grid">
      <div class="state-box">
        <div class="st-lbl">320-bit ASCON KDF State (<code>x0..x4</code>)</div>
        <div class="st-row"><span>x0 (KDF_IV):</span> <code>{{ fmt64(xState[0]) }}</code></div>
        <div class="st-row"><span>x1 (RoT[127:64]):</span> <code>{{ fmt64(xState[1]) }}</code></div>
        <div class="st-row"><span>x2 (RoT[63:0]):</span> <code>{{ fmt64(xState[2]) }}</code></div>
        <div class="st-row"><span>x3 (Domain Hi / Out Hi):</span> <code>{{ fmt64(xState[3]) }}</code></div>
        <div class="st-row"><span>x4 (Domain Lo / Out Lo):</span> <code>{{ fmt64(xState[4]) }}</code></div>
      </div>
      <div class="state-box">
        <div class="st-lbl">Derived 128-bit Session Key (<code>serepa_key_storage</code>)</div>
        <div class="key-big" :class="{ ready: keyReady }">0x{{ storedSessionKey }}</div>
        <div class="st-note">
          Matches <code>serepa_key_manager.sv</code> (<code>kdf_raw = {r_x3_out, r_x4_out}</code>) bit-for-bit.
          Default RoT <code>5345524550415f524f545f4b45593031</code> yields <code>0x623441e325aad17e60153f911db79090</code>.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rot-sim { display: flex; flex-direction: column; gap: 0.9rem; margin: 1rem 0; }
.rot-controls-card { padding: 0.9rem; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); display: flex; flex-direction: column; gap: 0.7rem; }
.rot-input-row, .rot-btn-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; }
.rot-hex-in { flex: 1; min-width: 260px; font-family: var(--vp-font-family-mono); padding: 0.45rem 0.65rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); }
.rot-btn { padding: 0.42rem 0.8rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); cursor: pointer; font-weight: 600; font-size: 0.82rem; }
.rot-btn.primary { background: #0284c7; border-color: #0284c7; color: #fff; }
.rot-warn { font-size: 0.78rem; color: #fbbf24; }
.cyc-pill { margin-left: auto; font-size: 0.82rem; color: var(--vp-c-text-2); }
.rot-status { padding: 0.6rem 0.85rem; border-radius: 8px; border: 1px solid rgba(56,189,248,0.35); background: rgba(14,165,233,0.1); font-size: 0.86rem; }
.rot-status.locked { border-color: rgba(52,211,153,0.45); background: rgba(16,185,129,0.12); }
.hw-diagram-wrap { border: 1px solid var(--vp-c-divider); border-radius: 10px; background: #020617; padding: 0.5rem; overflow-x: auto; }
.hw-svg { width: 100%; min-width: 720px; height: auto; display: block; }
.state-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 0.85rem; }
.state-box { padding: 0.85rem; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); }
.st-lbl { font-weight: 700; font-size: 0.85rem; margin-bottom: 0.5rem; }
.st-row { display: flex; justify-content: space-between; font-size: 0.8rem; padding: 0.2rem 0; border-bottom: 1px dashed var(--vp-c-divider); }
.key-big { font-family: var(--vp-font-family-mono); font-size: 1.02rem; font-weight: 700; padding: 0.65rem; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: #94a3b8; word-break: break-all; margin-bottom: 0.5rem; }
.key-big.ready { border-color: #34d399; color: #34d399; background: rgba(16,185,129,0.08); }
.st-note { font-size: 0.78rem; color: var(--vp-c-text-2); line-height: 1.45; }
</style>
