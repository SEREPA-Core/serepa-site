<!--
  Project: SEREPA
  File: .vitepress/theme/components/SerepaFullDemo.vue
  Component / Stage: Web Component
  Description: End-to-end interactive SEREPA processor demo with animated SoC wires, RoT boot, LENC/SENC, WB_EVICT, trap injection (mcause 24/25/26), and live GPR/FPU/CL trackers.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

type TrapMode = 'clean' | 'mcause24' | 'mcause25' | 'mcause26'

interface DemoStep {
  phase: string
  asm: string
  desc: string
  activeModules: string[]
  activeWires: string[]
  decFsm: string
  encFsm: string
  trap?: string
  apply: () => void
}

const ABI = [
  'zero','ra','sp','gp','tp','t0','t1','t2','s0','s1','a0','a1','a2','a3','a4','a5',
  'a6','a7','s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','t3','t4','t5','t6'
]

const trapMode = ref<TrapMode>('clean')
const stepIdx = ref(0)
const autoTimer = ref<number | null>(null)
const speedMs = ref(1350)
const sidebarEl = ref<HTMLElement | null>(null)

const sessionKey = ref('00000000000000000000000000000000')
const keyLocked = ref(false)
const prngNonce = ref(0xdb2814d85b3e51605763379dae9f3128n)
const cycle = ref(0)
const decFsm = ref('DEC_IDLE')
const encFsm = ref('ENC_IDLE')
const activeTrap = ref('')
const bannerText = ref('Power-On Reset: Click "Step Next" or "Auto-Play Full Demo" to boot SEREPA from RoT to WB_EVICT & Traps.')

const gprSens = ref<boolean[]>(Array(32).fill(false))
const fprSens = ref<boolean[]>(Array(32).fill(false))
const gprVals = ref<bigint[]>(Array(32).fill(0n))
const fprVals = ref<bigint[]>(Array(32).fill(0n))
const chgGpr = ref<boolean[]>(Array(32).fill(false))
const chgFpr = ref<boolean[]>(Array(32).fill(false))

interface WaySlot { way: number; valid: boolean; addr: string; dirty: boolean; sensitive: boolean }
const makeWays = (): WaySlot[] => Array.from({ length: 8 }, (_, way) => ({
  way, valid: false, addr: '—', dirty: false, sensitive: false
}))
const ways = ref<WaySlot[]>(makeWays())

const clTrackerLogs = ref<string[]>(['[Cycle 0] secure_cachelines reset: all 8 ways invalid.'])
const gprTrackerLogs = ref<string[]>(['[Cycle 0] secure_gprs reset: gpr_sens_q = 0x00000000.'])
const fpuTrackerLogs = ref<string[]>(['[Cycle 0] secure_gprs reset: fpr_sens_q = 0x00000000.'])

const fmt64 = (v: bigint) => '0x' + (v & 0xffffffffffffffffn).toString(16).padStart(16, '0')
const fmtNonce = computed(() => '0x' + (prngNonce.value & ((1n << 128n) - 1n)).toString(16).padStart(32, '0'))

function clearChg() {
  chgGpr.value = Array(32).fill(false)
  chgFpr.value = Array(32).fill(false)
}

function scrubAllRegs() {
  for (let i = 1; i < 32; i++) {
    if (gprSens.value[i]) { gprVals.value[i] = 0n; chgGpr.value[i] = true }
    gprSens.value[i] = false
  }
  for (let i = 0; i < 32; i++) {
    if (fprSens.value[i]) { fprVals.value[i] = 0n; chgFpr.value[i] = true }
    fprSens.value[i] = false
  }
}

const baseSteps: DemoStep[] = [
  {
    phase: '1. Hardware Boot & RoT',
    asm: 'RESET_RELEASE -> serepa_rot drives rot_root_key_i',
    desc: 'Hardware-only RoT provides 128-bit secret key directly to serepa_key_manager (zero SW/CSR/AXI visibility).',
    activeModules: ['rot', 'km'],
    activeWires: ['w_rot_km'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_IDLE',
    apply: () => {
      cycle.value = 1; prngNonce.value += 1n
      gprTrackerLogs.value.unshift('[Cycle 1] Boot: RoT key sampled by serepa_key_manager.')
    }
  },
  {
    phase: '1. Hardware Boot & RoT',
    asm: 'KDF_PERM (12 rounds ASCON-p12) -> Lock serepa_key_storage',
    desc: 'Key Manager runs 12-round ASCON-p12 KDF on RoT + "SEREPA_KDF_V1", latches 0x623441e325aad17e60153f911db79090 into serepa_key_storage, and locks.',
    activeModules: ['km', 'ks', 'ascon'],
    activeWires: ['w_km_ks', 'w_ks_ascon'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_IDLE',
    apply: () => {
      cycle.value = 14; prngNonce.value += 13n
      sessionKey.value = '623441e325aad17e60153f911db79090'
      keyLocked.value = true
      clTrackerLogs.value.unshift('[Cycle 14] ASCON-128a armed with Session Key 0x623441e3... (key_locked_o=1).')
    }
  },
  {
    phase: '2. Setup & LENC* Miss',
    asm: 'la s0, ct1  # s0 = 0x80080000 (.ciphertext_space)',
    desc: 'Load base address of encrypted buffer ct1 into s0 (clean register).',
    activeModules: ['pipe', 'gpr'],
    activeWires: ['w_pipe_gpr'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_IDLE',
    apply: () => {
      cycle.value += 2; prngNonce.value += 2n
      clearChg()
      gprVals.value[8] = 0x80080000n; chgGpr.value[8] = true
      gprVals.value[2] = 0x80140000n; chgGpr.value[2] = true
      gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] la s0=0x80080000, sp=0x80140000 (clean).`)
    }
  },
  {
    phase: '2. Setup & LENC* Miss',
    asm: 'lencd a0, 0(s0)  # Cold Miss -> ASCON Decrypt & Fill',
    desc: 'Cold miss on 0x80080000: dec_fsm_q fetches CT + {nonce, tag} from DRAM, ASCON-128a authenticates & decrypts (102 cyc), fills Way 0 (Sensitive=1), and sets gpr_sens_q[a0]=1.',
    activeModules: ['pipe', 'dcache', 'sec_cl', 'dsec', 'ascon', 'dram', 'gpr'],
    activeWires: ['w_dram_dsec', 'w_dsec_ascon', 'w_dsec_dcache', 'w_dcache_pipe', 'w_pipe_gpr'],
    decFsm: 'DEC_GATHER_META -> DEC_PROCESS -> FILL_CACHE_LINE (102 cyc)',
    encFsm: 'ENC_IDLE',
    apply: () => {
      cycle.value += 102; prngNonce.value += 102n
      clearChg()
      ways.value[0] = { way: 0, valid: true, addr: '0x80080000', dirty: false, sensitive: true }
      gprVals.value[10] = 0xdeadbeafdeadbee0n; gprSens.value[10] = true; chgGpr.value[10] = true
      clTrackerLogs.value.unshift(`[Cycle ${cycle.value}] FILL Set=0 Way=0 Addr=0x80080000 Sensitive=1 (ASCON Tag OK)`)
      gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] lencd a0=0xdeadbeafdeadbee0 -> gpr_sens_q[10]=1 (SENS)`)
    }
  },
  {
    phase: '3. GPR & FPU Taint Flow',
    asm: 'addi a1, a0, 0x10  |  fmv.w.x f1, a0  |  fadd.s f2, f1, f1',
    desc: 'Taint propagates non-speculatively at Commit: a1 inherits GPR taint, fmv.w.x moves taint to FPR f1, and fadd.s taints f2.',
    activeModules: ['pipe', 'gpr', 'fpr'],
    activeWires: ['w_pipe_gpr', 'w_pipe_fpr'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_IDLE',
    apply: () => {
      cycle.value += 3; prngNonce.value += 3n
      clearChg()
      gprVals.value[11] = 0xdeadbeafdeadbef0n; gprSens.value[11] = true; chgGpr.value[11] = true
      fprVals.value[1] = 0xdeadbeafdeadbee0n; fprSens.value[1] = true; chgFpr.value[1] = true
      fprVals.value[2] = 0xdeadbeafdeadbee0n; fprSens.value[2] = true; chgFpr.value[2] = true
      gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] addi a1=0xdeadbeafdeadbef0 -> gpr_sens_q[11]=1 (SENS)`)
      fpuTrackerLogs.value.unshift(`[Cycle ${cycle.value}] fmv.w.x/fadd.s -> fpr_sens_q[1]=1, fpr_sens_q[2]=1 (SENS)`)
    }
  },
  {
    phase: '4. SENC* & Dirty Fill',
    asm: 'sencd a1, 0x40(s0)  # Write Encrypted Sensitive Line (Way 1)',
    desc: 'Encrypted store sencd of tainted a1 is allowed! Way 1 (0x80080040) is marked Dirty=1, Sensitive=1 (stays plaintext inside D$ until eviction).',
    activeModules: ['pipe', 'dcache', 'sec_cl'],
    activeWires: ['w_dcache_pipe'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_IDLE (Way 1 Dirty=1, Sensitive=1)',
    apply: () => {
      cycle.value += 4; prngNonce.value += 4n
      clearChg()
      ways.value[1] = { way: 1, valid: true, addr: '0x80080040', dirty: true, sensitive: true }
      clTrackerLogs.value.unshift(`[Cycle ${cycle.value}] SENC_HIT/FILL Set=0 Way=1 Addr=0x80080040 Dirty=1 Sensitive=1`)
    }
  },
  {
    phase: '4. SENC* & Dirty Eviction',
    asm: 'Fill Ways 2..7 & Evict Way 1 -> WB_EVICT (104 cyc + PRNG Nonce)',
    desc: 'Set 0 fills up and selects dirty sensitive Way 1 (0x80080040) as victim. PRNG provides fresh 128-bit nonce, ASCON-128a encrypts + generates tag, and enc_fsm_q writes CT+{nonce,tag} to DRAM!',
    activeModules: ['dcache', 'sec_cl', 'dsec', 'prng', 'ascon', 'dram'],
    activeWires: ['w_prng_ascon', 'w_dcache_dsec', 'w_dsec_ascon', 'w_dsec_dram'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_CACHE_LINE -> STORE_CT -> STORE_META (WB_EVICT 104 cyc)',
    apply: () => {
      cycle.value += 104; prngNonce.value += 104n
      clearChg()
      for (let w = 2; w < 8; w++) {
        ways.value[w] = { way: w, valid: true, addr: `0x800800${(w * 0x40).toString(16)}`, dirty: false, sensitive: true }
      }
      const evNonce = fmtNonce.value
      ways.value[1] = { way: 1, valid: true, addr: '0x80080200', dirty: false, sensitive: true }
      clTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [EVICTED] Set=0 | Way=1 | Address=0x80080040 | Dirty=1 | Sensitive=1 | Nonce=${evNonce.slice(0, 14)}...`)
    }
  }
]

const branchStep = computed<DemoStep>(() => {
  if (trapMode.value === 'mcause24') {
    return {
      phase: '5. Security Trap Demo (mcause=24)',
      asm: 'sw a1, 0(sp)  # TRAP! Standard Store of Sensitive GPR a1',
      desc: 'TRAP mcause=24 (SEREPA_SEC_STORE_GPR_VIOLATION)! Commit blocks memory write, raises exception, and scrubs ALL sensitive GPRs & FPRs to 0x0!',
      activeModules: ['pipe', 'gpr', 'fpr'],
      activeWires: ['w_trap'],
      decFsm: 'DEC_IDLE',
      encFsm: 'ENC_IDLE',
      trap: 'mcause = 24 (SEREPA_SEC_STORE_GPR_VIOLATION)',
      apply: () => {
        cycle.value += 1; prngNonce.value += 1n
        clearChg()
        scrubAllRegs()
        activeTrap.value = 'mcause = 24 (SEREPA_SEC_STORE_GPR_VIOLATION)'
        gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [TRAP mcause=24] sw a1, 0(sp) -> Blocked & ALL GPRs/FPRs SCRUBBED!`)
        fpuTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [SCRUB] fpr_sens_q cleared & sensitive FPRs zeroed!`)
      }
    }
  }
  if (trapMode.value === 'mcause25') {
    return {
      phase: '5. Security Trap Demo (mcause=25)',
      asm: 'lw t0, 0(s0)  # TRAP! Normal Load on Sensitive Way 0',
      desc: 'TRAP mcause=25 (SEREPA_SEC_CACHE_ACCESS_FAULT)! secure_cachelines detects normal load hitting Sensitive Way 0 (0x80080000), zeros read data, raises trap, and scrubs registers!',
      activeModules: ['pipe', 'dcache', 'sec_cl', 'gpr', 'fpr'],
      activeWires: ['w_trap'],
      decFsm: 'DEC_IDLE (Blocked by secure_cachelines)',
      encFsm: 'ENC_IDLE',
      trap: 'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)',
      apply: () => {
        cycle.value += 1; prngNonce.value += 1n
        clearChg()
        scrubAllRegs()
        activeTrap.value = 'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)'
        clTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [TRAP mcause=25] Normal lw hit Sensitive Way 0 (0x80080000) -> BLOCKED!`)
        gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [TRAP mcause=25] All sensitive GPRs/FPRs scrubbed!`)
      }
    }
  }
  if (trapMode.value === 'mcause26') {
    return {
      phase: '5. Security Trap Demo (mcause=26)',
      asm: 'lencd t1, 0(0x80080300)  # TRAP! Tampered Ciphertext/Tag',
      desc: 'TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE)! ASCON-128a tag verification fails in dec_fsm_q. Unauthenticated line is discarded (t1 NOT written), trap raised, and registers scrubbed!',
      activeModules: ['pipe', 'dsec', 'ascon', 'dram', 'gpr', 'fpr'],
      activeWires: ['w_dram_dsec', 'w_dsec_ascon', 'w_trap'],
      decFsm: 'DEC_GATHER_META -> DEC_PROCESS (TAG MISMATCH) -> mcause=26',
      encFsm: 'ENC_IDLE',
      trap: 'mcause = 26 (SEREPA_SEC_AUTH_FAILURE)',
      apply: () => {
        cycle.value += 102; prngNonce.value += 102n
        clearChg()
        scrubAllRegs()
        activeTrap.value = 'mcause = 26 (SEREPA_SEC_AUTH_FAILURE)'
        clTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [TRAP mcause=26] ASCON Tag Mismatch on 0x80080300 -> Line DISCARDED!`)
        gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [TRAP mcause=26] t1 NOT written; sensitive registers scrubbed!`)
      }
    }
  }
  return {
    phase: '5. Clean Sanitization & MRET',
    asm: 'xor a0, a0, a0  |  xor a1, a1, a1  |  mret (Full Scrub)',
    desc: 'Software self-clears sensitive registers and executes MRET: Issue AND-gate blocks speculative reads and Commit scrubs remaining sensitive FPRs cleanly with 0 traps!',
    activeModules: ['pipe', 'gpr', 'fpr'],
    activeWires: ['w_pipe_gpr', 'w_pipe_fpr'],
    decFsm: 'DEC_IDLE',
    encFsm: 'ENC_IDLE',
    apply: () => {
      cycle.value += 3; prngNonce.value += 3n
      clearChg()
      scrubAllRegs()
      gprVals.value[10] = 0n; gprVals.value[11] = 0n
      gprTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [CLEAN] xor + mret -> all GPRs/FPRs sanitized cleanly!`)
      fpuTrackerLogs.value.unshift(`[Cycle ${cycle.value}] [CLEAN] mret boundary -> fpr_sens_q = 0x00000000.`)
    }
  }
})

const allSteps = computed(() => [...baseSteps, branchStep.value])
const curActiveModules = computed(() => stepIdx.value > 0 ? allSteps.value[stepIdx.value - 1].activeModules : [])
const curActiveWires = computed(() => stepIdx.value > 0 ? allSteps.value[stepIdx.value - 1].activeWires : [])
const modOn = (m: string) => curActiveModules.value.includes(m)
const wireOn = (w: string) => curActiveWires.value.includes(w)

function stopAuto() {
  if (autoTimer.value !== null) {
    clearInterval(autoTimer.value)
    autoTimer.value = null
  }
}
onUnmounted(stopAuto)

function resetDemo() {
  stopAuto()
  stepIdx.value = 0
  sessionKey.value = '00000000000000000000000000000000'
  keyLocked.value = false
  prngNonce.value = 0xdb2814d85b3e51605763379dae9f3128n
  cycle.value = 0
  decFsm.value = 'DEC_IDLE'
  encFsm.value = 'ENC_IDLE'
  activeTrap.value = ''
  gprSens.value = Array(32).fill(false)
  fprSens.value = Array(32).fill(false)
  gprVals.value = Array(32).fill(0n)
  fprVals.value = Array(32).fill(0n)
  clearChg()
  ways.value = makeWays()
  clTrackerLogs.value = ['[Cycle 0] secure_cachelines reset: all 8 ways invalid.']
  gprTrackerLogs.value = ['[Cycle 0] secure_gprs reset: gpr_sens_q = 0x00000000.']
  fpuTrackerLogs.value = ['[Cycle 0] secure_gprs reset: fpr_sens_q = 0x00000000.']
  bannerText.value = 'Power-On Reset: Click "Step Next" or "Auto-Play Full Demo" to boot SEREPA.'
}

function stepNext() {
  if (stepIdx.value >= allSteps.value.length) {
    resetDemo()
    return
  }
  const idx = stepIdx.value
  const st = allSteps.value[idx]
  st.apply()
  decFsm.value = st.decFsm
  encFsm.value = st.encFsm
  bannerText.value = `${st.phase}: ${st.desc}`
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
  if (stepIdx.value >= allSteps.value.length) resetDemo()
  autoTimer.value = window.setInterval(() => {
    if (stepIdx.value >= allSteps.value.length) {
      stopAuto()
      return
    }
    stepNext()
  }, speedMs.value)
}

function setTrapBranch(mode: TrapMode) {
  trapMode.value = mode
  if (stepIdx.value === allSteps.value.length) {
    stepIdx.value = allSteps.value.length - 1
    activeTrap.value = ''
  }
}
</script>

<template>
  <div class="demo-layout">
    <div class="demo-main">
      <div class="demo-bar">
        <div class="demo-btns">
          <button type="button" class="dbtn primary" @click="stepNext">
            {{ stepIdx >= allSteps.length ? 'Restart Demo' : `Step Next (${stepIdx + 1}/${allSteps.length})` }}
          </button>
          <button type="button" class="dbtn" @click="toggleAuto">{{ autoTimer !== null ? 'Pause' : 'Auto-Play Full Demo' }}</button>
          <button type="button" class="dbtn" @click="resetDemo">Reset Power-On</button>
          <span class="cyc-badge">Cycle: <strong>{{ cycle }}</strong></span>
        </div>

        <div class="trap-branch-bar">
          <span class="tb-lbl">Step 8 Outcome (Choose Anytime):</span>
          <button type="button" class="tbtn" :class="{ active: trapMode === 'clean' }" @click="setTrapBranch('clean')">Clean Sanitize + MRET</button>
          <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause24' }" @click="setTrapBranch('mcause24')">Trap mcause=24 (sw leak)</button>
          <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause25' }" @click="setTrapBranch('mcause25')">Trap mcause=25 (lw on D$)</button>
          <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause26' }" @click="setTrapBranch('mcause26')">Trap mcause=26 (Bad Tag)</button>
        </div>
      </div>

      <div class="demo-banner" :class="{ trapped: !!activeTrap }">
        <strong>{{ activeTrap || 'LIVE STATUS' }}:</strong> {{ bannerText }}
      </div>

      <div class="soc-wrap">
        <svg viewBox="0 0 1040 340" class="soc-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="d-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#475569" /></marker>
            <marker id="d-hot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8" /></marker>
            <marker id="d-ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#34d399" /></marker>
          </defs>

          <line x1="130" y1="65" x2="175" y2="65" :stroke="wireOn('w_rot_km') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_rot_km') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="325" y1="65" x2="370" y2="65" :stroke="wireOn('w_km_ks') ? '#34d399' : '#334155'" stroke-width="3" :marker-end="wireOn('w_km_ks') ? 'url(#d-ok)' : 'url(#d-arr)'" />
          <line x1="510" y1="65" x2="555" y2="65" :stroke="wireOn('w_ks_ascon') ? '#34d399' : '#334155'" stroke-width="3" :marker-end="wireOn('w_ks_ascon') ? 'url(#d-ok)' : 'url(#d-arr)'" />
          <line x1="705" y1="65" x2="755" y2="65" :stroke="wireOn('w_prng_ascon') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_prng_ascon') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="630" y1="105" x2="630" y2="150" :stroke="wireOn('w_dsec_ascon') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_dsec_ascon') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="715" y1="195" x2="780" y2="195" :stroke="wireOn('w_dram_dsec') || wireOn('w_dsec_dram') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_dram_dsec') || wireOn('w_dsec_dram') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="555" y1="195" x2="495" y2="195" :stroke="wireOn('w_dsec_dcache') || wireOn('w_dcache_dsec') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_dsec_dcache') || wireOn('w_dcache_dsec') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="340" y1="195" x2="275" y2="195" :stroke="wireOn('w_dcache_pipe') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_dcache_pipe') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="145" y1="240" x2="95" y2="268" :stroke="wireOn('w_pipe_gpr') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_pipe_gpr') ? 'url(#d-hot)' : 'url(#d-arr)'" />
          <line x1="195" y1="240" x2="245" y2="268" :stroke="wireOn('w_pipe_fpr') ? '#38bdf8' : '#334155'" stroke-width="3" :marker-end="wireOn('w_pipe_fpr') ? 'url(#d-hot)' : 'url(#d-arr)'" />

          <rect x="20" y="25" width="110" height="80" rx="8" fill="#0f172a" :stroke="modOn('rot') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="75" y="55" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">serepa_rot</text>
          <text x="75" y="74" text-anchor="middle" fill="#38bdf8" font-size="10">0x53455245...</text>
          <text x="75" y="90" text-anchor="middle" fill="#94a3b8" font-size="9">HW-Only Root</text>

          <rect x="175" y="25" width="150" height="80" rx="8" fill="#0f172a" :stroke="modOn('km') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="250" y="52" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">serepa_key_manager</text>
          <text x="250" y="70" text-anchor="middle" fill="#fbbf24" font-size="10">12-Round ASCON KDF</text>
          <text x="250" y="88" text-anchor="middle" :fill="keyLocked ? '#34d399' : '#94a3b8'" font-size="10">{{ keyLocked ? 'KDF_DONE_LOCK' : 'IDLE/BOOT' }}</text>

          <rect x="370" y="25" width="140" height="80" rx="8" fill="#0f172a" :stroke="modOn('ks') || keyLocked ? '#34d399' : '#334155'" stroke-width="2.5" />
          <text x="440" y="52" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">serepa_key_storage</text>
          <text x="440" y="72" text-anchor="middle" :fill="keyLocked ? '#34d399' : '#64748b'" font-size="10">0x{{ sessionKey.slice(0, 12) }}...</text>
          <text x="440" y="88" text-anchor="middle" :fill="keyLocked ? '#34d399' : '#64748b'" font-size="9">{{ keyLocked ? 'VALID & LOCKED' : 'EMPTY' }}</text>

          <rect x="555" y="25" width="150" height="80" rx="8" fill="#0f172a" :stroke="modOn('ascon') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="630" y="55" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">ascon_core</text>
          <text x="630" y="73" text-anchor="middle" fill="#38bdf8" font-size="10">ASCON-128a AEAD</text>
          <text x="630" y="90" text-anchor="middle" fill="#94a3b8" font-size="9">Dual Enc/Dec Path</text>

          <rect x="755" y="25" width="180" height="80" rx="8" fill="#0f172a" :stroke="modOn('prng') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="845" y="52" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">prng (128-bit Counter)</text>
          <text x="845" y="72" text-anchor="middle" fill="#fbbf24" font-size="10">{{ fmtNonce.slice(0, 18) }}...</text>
          <text x="845" y="88" text-anchor="middle" fill="#94a3b8" font-size="9">Fresh Nonce Every Cycle</text>

          <rect x="20" y="150" width="255" height="90" rx="10" fill="#0f172a" :stroke="activeTrap ? '#ef4444' : (modOn('pipe') ? '#38bdf8' : '#334155')" stroke-width="2.5" />
          <text x="147" y="175" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">CPU Pipeline (Decode → Issue → Commit)</text>
          <text x="147" y="195" text-anchor="middle" fill="#38bdf8" font-size="10">serepa_smu | Issue AND-Gate | secure_gprs</text>
          <text x="147" y="216" text-anchor="middle" :fill="activeTrap ? '#ef4444' : '#34d399'" font-size="10" font-weight="bold">{{ activeTrap || 'Non-Speculative Taint Active' }}</text>

          <rect x="340" y="150" width="155" height="90" rx="10" fill="#0f172a" :stroke="modOn('dcache') || modOn('sec_cl') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="417" y="175" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">8-Way D-Cache</text>
          <text x="417" y="194" text-anchor="middle" fill="#fbbf24" font-size="10">secure_cachelines</text>
          <text x="417" y="214" text-anchor="middle" fill="#94a3b8" font-size="9">Dirty &amp; Sensitive Bits</text>

          <rect x="555" y="150" width="160" height="90" rx="10" fill="#0f172a" :stroke="modOn('dsec') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="635" y="174" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">serepa_d_sec_ctrl</text>
          <text x="635" y="193" text-anchor="middle" fill="#38bdf8" font-size="9">{{ decFsm.slice(0, 24) }}</text>
          <text x="635" y="211" text-anchor="middle" fill="#fbbf24" font-size="9">{{ encFsm.slice(0, 24) }}</text>

          <rect x="780" y="150" width="240" height="90" rx="10" fill="#0f172a" :stroke="modOn('dram') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
          <text x="900" y="175" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">Off-Chip DRAM (Untrusted)</text>
          <text x="900" y="195" text-anchor="middle" fill="#94a3b8" font-size="10">.ciphertext_space (0x80080000)</text>
          <text x="900" y="212" text-anchor="middle" fill="#94a3b8" font-size="10">.metadata_space {Nonce, Tag}</text>

          <rect x="20" y="268" width="135" height="54" rx="8" fill="#0f172a" :stroke="modOn('gpr') ? '#38bdf8' : '#334155'" stroke-width="2" />
          <text x="87" y="292" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">GPR File (x0..x31)</text>
          <text x="87" y="309" text-anchor="middle" fill="#fbbf24" font-size="10">Tainted: {{ gprSens.filter(Boolean).length }}</text>

          <rect x="180" y="268" width="135" height="54" rx="8" fill="#0f172a" :stroke="modOn('fpr') ? '#38bdf8' : '#334155'" stroke-width="2" />
          <text x="247" y="292" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">FPR File (f0..f31)</text>
          <text x="247" y="309" text-anchor="middle" fill="#fbbf24" font-size="10">Tainted: {{ fprSens.filter(Boolean).length }}</text>
        </svg>
      </div>

      <div class="trackers-3col">
        <div class="trk-card">
          <div class="trk-hdr">GPR Tracker (<code>gpr_tracker.log</code>)</div>
          <div class="mini-regs">
            <div v-for="i in [8, 10, 11, 2, 5, 6]" :key="'g'+i" class="mreg" :class="{ sens: gprSens[i], chg: chgGpr[i] }">
              <span>x{{ i }} ({{ ABI[i] }})</span>
              <strong>{{ gprSens[i] ? 'SENS' : '0' }}</strong>
              <code>{{ fmt64(gprVals[i]) }}</code>
            </div>
          </div>
          <div class="trk-log">
            <div v-for="(l, idx) in gprTrackerLogs" :key="idx">{{ l }}</div>
          </div>
        </div>

        <div class="trk-card">
          <div class="trk-hdr">FPU Tracker (<code>fpu_tracker.log</code>)</div>
          <div class="mini-regs">
            <div v-for="i in [0, 1, 2, 3, 4, 5]" :key="'f'+i" class="mreg" :class="{ sens: fprSens[i], chg: chgFpr[i] }">
              <span>f{{ i }}</span>
              <strong>{{ fprSens[i] ? 'SENS' : '0' }}</strong>
              <code>{{ fmt64(fprVals[i]) }}</code>
            </div>
          </div>
          <div class="trk-log">
            <div v-for="(l, idx) in fpuTrackerLogs" :key="idx">{{ l }}</div>
          </div>
        </div>

        <div class="trk-card">
          <div class="trk-hdr">Cacheline Tracker (<code>cl_tracker.log</code>)</div>
          <table class="mini-cl-tbl">
            <thead><tr><th>Way</th><th>Addr</th><th>D</th><th>S</th></tr></thead>
            <tbody>
              <tr v-for="w in ways" :key="w.way" :class="{ sens: w.valid && w.sensitive }">
                <td>{{ w.way }}</td>
                <td><code>{{ w.valid ? w.addr : '—' }}</code></td>
                <td>{{ w.dirty ? '1' : '0' }}</td>
                <td>{{ w.sensitive ? '1' : '0' }}</td>
              </tr>
            </tbody>
          </table>
          <div class="trk-log">
            <div v-for="(l, idx) in clTrackerLogs" :key="idx">{{ l }}</div>
          </div>
        </div>
      </div>
    </div>

    <aside ref="sidebarEl" class="demo-sidebar">
      <div class="side-hdr">Full Demo Script &amp; Narration</div>
      <div
        v-for="(st, idx) in allSteps"
        :key="idx"
        class="side-step"
        :data-step="idx"
        :class="{ done: idx < stepIdx, current: idx === stepIdx, trap: !!st.trap && idx < stepIdx }"
      >
        <div class="side-phase">{{ st.phase }}</div>
        <div class="side-asm">{{ idx + 1 }}. {{ st.asm }}</div>
        <div class="side-cmt">{{ st.desc }}</div>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.demo-layout { display: grid; grid-template-columns: 1fr 310px; gap: 1rem; margin: 1rem 0; align-items: start; }
@media (max-width: 1080px) { .demo-layout { grid-template-columns: 1fr; } }
.demo-main { display: flex; flex-direction: column; gap: 0.75rem; min-width: 0; }
.demo-bar { padding: 0.75rem; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); display: flex; flex-direction: column; gap: 0.6rem; }
.demo-btns, .trap-branch-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; }
.dbtn, .tbtn { padding: 0.4rem 0.75rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); cursor: pointer; font-weight: 600; font-size: 0.8rem; }
.dbtn.primary { background: #0284c7; border-color: #0284c7; color: #fff; }
.tbtn.active { border-color: #38bdf8; background: rgba(56,189,248,0.18); color: #38bdf8; }
.tbtn.warn.active { border-color: #ef4444; background: rgba(239,68,68,0.18); color: #fca5a5; }
.tb-lbl { font-size: 0.78rem; font-weight: 700; color: var(--vp-c-text-2); }
.cyc-badge { margin-left: auto; font-size: 0.82rem; color: var(--vp-c-text-2); }
.demo-banner { padding: 0.6rem 0.85rem; border-radius: 8px; border: 1px solid rgba(56,189,248,0.35); background: rgba(14,165,233,0.1); font-size: 0.84rem; }
.demo-banner.trapped { border-color: rgba(239,68,68,0.5); background: rgba(239,68,68,0.14); color: #fecaca; }
.soc-wrap { border: 1px solid var(--vp-c-divider); border-radius: 10px; background: #020617; padding: 0.45rem; overflow-x: auto; }
.soc-svg { width: 100%; min-width: 760px; height: auto; display: block; }
.trackers-3col { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.75rem; }
.trk-card { padding: 0.7rem; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); display: flex; flex-direction: column; gap: 0.5rem; }
.trk-hdr { font-weight: 700; font-size: 0.82rem; }
.mini-regs { display: grid; grid-template-columns: 1fr 1fr; gap: 0.35rem; }
.mreg { padding: 0.3rem 0.45rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 0.7rem; display: flex; flex-direction: column; gap: 0.1rem; }
.mreg.sens { border-color: rgba(245,158,11,0.55); background: rgba(245,158,11,0.1); }
.mreg.chg { box-shadow: 0 0 0 2px rgba(245,158,11,0.55); }
.mini-cl-tbl { width: 100%; border-collapse: collapse; font-size: 0.72rem; }
.mini-cl-tbl th, .mini-cl-tbl td { border: 1px solid var(--vp-c-divider); padding: 0.22rem 0.35rem; text-align: left; }
.mini-cl-tbl tr.sens { background: rgba(245,158,11,0.12); }
.trk-log { padding: 0.45rem; border-radius: 6px; background: #020617; font-family: var(--vp-font-family-mono); font-size: 0.68rem; color: #cbd5e1; max-height: 110px; overflow-y: auto; line-height: 1.35; }
.demo-sidebar { position: sticky; top: 80px; max-height: 78vh; overflow-y: auto; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); padding: 0.7rem; }
.side-hdr { font-weight: 700; font-size: 0.85rem; margin-bottom: 0.55rem; padding-bottom: 0.35rem; border-bottom: 1px solid var(--vp-c-divider); }
.side-step { padding: 0.48rem; border-radius: 6px; margin-bottom: 0.45rem; border: 1px solid transparent; font-size: 0.76rem; }
.side-step.done { opacity: 0.7; background: rgba(16,185,129,0.08); }
.side-step.current { border-color: #38bdf8; background: rgba(56,189,248,0.12); }
.side-step.trap { border-color: #ef4444; background: rgba(239,68,68,0.14); opacity: 1; }
.side-phase { font-size: 0.68rem; text-transform: uppercase; color: #38bdf8; font-weight: 700; }
.side-asm { font-family: var(--vp-font-family-mono); font-weight: 700; margin: 0.15rem 0; }
.side-cmt { color: var(--vp-c-text-2); line-height: 1.35; }
</style>
