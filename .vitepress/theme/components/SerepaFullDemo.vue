<!--
  Project: SEREPA
  File: .vitepress/theme/components/SerepaFullDemo.vue
  Component / Stage: Web Component
  Description: Hardware-accurate two-phase SEREPA demo with exact step-by-step highlighting for RoT boot, ASCON decrypt -> D$ -> GPR, GPR -> D$ -> ASCON encrypt -> DRAM, and traps.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'

type TrapMode = 'clean' | 'mcause24' | 'mcause25' | 'mcause26' | 'mcause27'

interface DemoStep {
  phase: string
  asm: string
  desc: string
  cycCost: number
  asconBusy: '' | 'dec' | 'enc' | 'fail'
  asconLabel: string
  activeModules: string[]
  activeWires: string[]
  trap?: string
  apply: () => void
}

const ABI = [
  'zero','ra','sp','gp','tp','t0','t1','t2','s0','s1','a0','a1','a2','a3','a4','a5',
  'a6','a7','s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','t3','t4','t5','t6'
]

// ---------------- PHASE 1: HARDWARE BOOT & ROT ----------------
const bootState = ref<'RESET' | 'KDF_INIT' | 'KDF_PERM' | 'READY'>('RESET')
const bootRound = ref(0)
const bootCycle = ref(0)
const sessionKey = ref('00000000000000000000000000000000')
const bootTimer = ref<number | null>(null)
const isBooted = computed(() => bootState.value === 'READY')

function stopBootTimer() {
  if (bootTimer.value !== null) { clearInterval(bootTimer.value); bootTimer.value = null }
}
function resetBoot() {
  stopBootTimer()
  bootState.value = 'RESET'; bootRound.value = 0; bootCycle.value = 0
  sessionKey.value = '00000000000000000000000000000000'
  resetScenario()
}
function stepBoot() {
  if (bootState.value === 'READY') { stopBootTimer(); return }
  bootCycle.value++
  if (bootState.value === 'RESET') { bootState.value = 'KDF_INIT'; return }
  if (bootState.value === 'KDF_INIT') { bootState.value = 'KDF_PERM'; bootRound.value = 0; return }
  if (bootState.value === 'KDF_PERM') {
    if (bootRound.value >= 11) {
      bootState.value = 'READY'
      sessionKey.value = '623441e325aad17e60153f911db79090'
      stopBootTimer()
      bannerText.value = 'SEREPA Ready! Session Key 0x623441e325aad17e60153f911db79090 locked in serepa_key_storage.'
    } else {
      bootRound.value++
    }
  }
}
function autoBoot() {
  if (bootTimer.value !== null) { stopBootTimer(); return }
  if (bootState.value === 'READY') resetBoot()
  bootTimer.value = window.setInterval(() => {
    if (bootState.value === 'READY') { stopBootTimer(); return }
    stepBoot()
  }, 180)
}
function quickBoot() {
  stopBootTimer()
  bootState.value = 'READY'; bootRound.value = 11; bootCycle.value = 14
  sessionKey.value = '623441e325aad17e60153f911db79090'
  bannerText.value = 'SEREPA Ready! Click "Step Next" or "Auto-Play Scenario".'
}

// ---------------- PHASE 2: PIPELINE & SCENARIO ----------------
const trapMode = ref<TrapMode>('clean')
const stepIdx = ref(0)
const autoTimer = ref<number | null>(null)
const sidebarEl = ref<HTMLElement | null>(null)

const scenCycle = ref(0)
const lastCycDelta = ref(0)
const asconBusy = ref<'' | 'dec' | 'enc' | 'fail'>('')
const asconLabel = ref('ASCON-128a Idle (0 cyc)')
const asconIn = ref('—')
const asconOut = ref('—')

const prngNonce = ref(0xdb2814d85b3e51605763379dae9f3128n)
const activeTrap = ref('')
const bannerText = ref('Boot SEREPA above first (or click "Quick Boot") to arm the Session Key, then run any scenario.')

const gprSens = ref<boolean[]>(Array(32).fill(false))
const fprSens = ref<boolean[]>(Array(32).fill(false))
const gprVals = ref<bigint[]>(Array(32).fill(0n))
const fprVals = ref<bigint[]>(Array(32).fill(0n))
const chgGpr = ref<boolean[]>(Array(32).fill(false))
const chgFpr = ref<boolean[]>(Array(32).fill(false))

interface WaySlot { way: number; valid: boolean; addr: string; dirty: boolean; sensitive: boolean; justChanged?: boolean }
const makeWays = (): WaySlot[] => Array.from({ length: 8 }, (_, way) => ({
  way, valid: false, addr: 'Empty', dirty: false, sensitive: false, justChanged: false
}))
const ways = ref<WaySlot[]>(makeWays())

const fmt64 = (v: bigint) => '0x' + (v & 0xffffffffffffffffn).toString(16).padStart(16, '0')
const fmtNonce = computed(() => '0x' + (prngNonce.value & ((1n << 128n) - 1n)).toString(16).padStart(32, '0'))

function clearChg() {
  chgGpr.value = Array(32).fill(false)
  chgFpr.value = Array(32).fill(false)
  ways.value.forEach(w => (w.justChanged = false))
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
    phase: '1. Address Setup',
    asm: 'la s0, 0x80080000  |  la sp, 0x80140000',
    desc: 'Standard address setup in ID -> EX -> Commit -> GPRs. Registers s0 and sp are clean (0).',
    cycCost: 2, asconBusy: '', asconLabel: 'ASCON-128a Armed & Idle (0 cyc)',
    activeModules: ['if_id', 'ex', 'commit', 'gpr'],
    activeWires: ['w_if_ex', 'w_ex_com', 'w_com_gpr'],
    apply: () => {
      clearChg()
      gprVals.value[8] = 0x80080000n; chgGpr.value[8] = true
      gprVals.value[2] = 0x80140000n; chgGpr.value[2] = true
      asconIn.value = '—'; asconOut.value = '—'
    }
  },
  {
    phase: '2A. LENC* Miss & ASCON Decrypt',
    asm: 'lencd a0, 0(s0)  # Off-Chip DRAM -> ASCON DEC -> D-Cache (102 cyc)',
    desc: 'D-Cache misses on 0x80080000. Off-Chip DRAM sends CT+{Nonce,Tag} to ASCON DEC (102 cyc), which decrypts/authenticates and fills D-Cache Way 0 (S=1). GPR a0 is NOT touched yet!',
    cycCost: 102, asconBusy: 'dec', asconLabel: 'DECRYPTING + AUTH TAG CHECK (102 cyc)',
    activeModules: ['dram', 'ascon', 'dcache'],
    activeWires: ['w_dram_ascon', 'w_ascon_dc'],
    apply: () => {
      clearChg()
      ways.value[0] = { way: 0, valid: true, addr: '0x80080000', dirty: false, sensitive: true, justChanged: true }
      asconIn.value = 'CT: 0x9f4a81c2... + Tag OK'
      asconOut.value = 'PT: 0xdeadbeafdeadbee0 -> D$ Way 0'
    }
  },
  {
    phase: '2B. Decrypt Commit -> GPR a0',
    asm: 'lencd a0, 0(s0)  # D-Cache -> EX/LSU -> Commit -> GPR a0 (SENS=1)',
    desc: 'Authentication succeeded! Plaintext 0xdeadbeafdeadbee0 flows from D-Cache -> EX/LSU -> Commit -> GPR a0, setting gpr_sens_q[10]=1.',
    cycCost: 1, asconBusy: '', asconLabel: 'Decryption Complete -> GPR a0 Tainted',
    activeModules: ['dcache', 'ex', 'commit', 'gpr'],
    activeWires: ['w_dc_ex', 'w_ex_com', 'w_com_gpr'],
    apply: () => {
      clearChg()
      gprVals.value[10] = 0xdeadbeafdeadbee0n; gprSens.value[10] = true; chgGpr.value[10] = true
    }
  },
  {
    phase: '3. GPR/FPU Taint',
    asm: 'addi a1, a0, 0x10  |  fmv.w.x f1, a0  |  fadd.s f2, f1, f1',
    desc: 'Commit propagates taint across GPR (a1) and FPU (f1, f2) in 3 cycles with zero crypto overhead.',
    cycCost: 3, asconBusy: '', asconLabel: 'ASCON-128a Armed & Idle (0 cyc)',
    activeModules: ['if_id', 'ex', 'commit', 'gpr'],
    activeWires: ['w_if_ex', 'w_ex_com', 'w_com_gpr'],
    apply: () => {
      clearChg()
      gprVals.value[11] = 0xdeadbeafdeadbef0n; gprSens.value[11] = true; chgGpr.value[11] = true
      fprVals.value[1] = 0xdeadbeafdeadbee0n; fprSens.value[1] = true; chgFpr.value[1] = true
      fprVals.value[2] = 0xdeadbeafdeadbee0n; fprSens.value[2] = true; chgFpr.value[2] = true
    }
  },
  {
    phase: '4. SENC* Store (GPR -> D-Cache)',
    asm: 'sencd a1, 0x40(s0)  # GPR a1 -> EX/LSU -> D-Cache Way 1 (D=1, S=1)',
    desc: 'Encrypted store sencd reads tainted a1 out of GPRs -> EX/LSU -> D-Cache Way 1 (0x80080040), marking it Dirty=1, Sensitive=1 (stays plaintext on-chip until eviction).',
    cycCost: 4, asconBusy: '', asconLabel: 'D$ Dirty=1, Sensitive=1 (Encrypted on Evict)',
    activeModules: ['gpr', 'if_id', 'ex', 'dcache'],
    activeWires: ['w_gpr_ex', 'w_if_ex', 'w_ex_dc'],
    apply: () => {
      clearChg()
      ways.value[1] = { way: 1, valid: true, addr: '0x80080040', dirty: true, sensitive: true, justChanged: true }
    }
  },
  {
    phase: '5. WB_EVICT (D$ -> ASCON ENC -> DRAM)',
    asm: 'Evict Way 1 -> D-Cache -> ASCON ENC (+Nonce) -> Off-Chip DRAM (104 cyc)',
    desc: 'Ways 2..7 fill and evict dirty sensitive Way 1. Victim plaintext flows D-Cache -> ASCON ENC (with fresh PRNG Nonce) -> Off-Chip DRAM (CT + {Nonce, Tag})!',
    cycCost: 104, asconBusy: 'enc', asconLabel: 'ENCRYPTING WB_EVICT + PRNG NONCE (104 cyc)',
    activeModules: ['dcache', 'ascon', 'dram'],
    activeWires: ['w_dc_ascon', 'w_ascon_dram'],
    apply: () => {
      clearChg()
      for (let w = 2; w < 8; w++) {
        ways.value[w] = { way: w, valid: true, addr: `0x800800${(w * 0x40).toString(16)}`, dirty: false, sensitive: true, justChanged: true }
      }
      ways.value[1] = { way: 1, valid: true, addr: '0x80080200', dirty: false, sensitive: true, justChanged: true }
      asconIn.value = 'PT: Way 1 (0x80080040) + Nonce'
      asconOut.value = 'CT + Tag -> Off-Chip DRAM'
    }
  }
]

const branchStep = computed<DemoStep>(() => {
  if (trapMode.value === 'mcause24') {
    return {
      phase: '6. TRAP mcause=24',
      asm: 'sw a1, 0(sp)  # Standard Store of Sensitive GPR a1',
      desc: 'TRAP mcause=24 (SEREPA_SEC_STORE_GPR_VIOLATION)! Commit suppresses store, triggers Issue AND-gate, and scrubs all sensitive GPRs & FPRs to 0x0!',
      cycCost: 1, asconBusy: 'fail', asconLabel: 'TRAP mcause=24 — Store Blocked & Regfile Scrubbed!',
      activeModules: ['gpr', 'ex', 'commit'], activeWires: ['w_gpr_ex', 'w_ex_com', 'w_com_gpr'], trap: 'mcause = 24',
      apply: () => { clearChg(); scrubAllRegs(); activeTrap.value = 'mcause = 24 (SEREPA_SEC_STORE_GPR_VIOLATION)' }
    }
  }
  if (trapMode.value === 'mcause25') {
    return {
      phase: '6. TRAP mcause=25',
      asm: 'lw t0, 0(s0)  # Normal Load on Sensitive Way 0',
      desc: 'TRAP mcause=25 (SEREPA_SEC_CACHE_ACCESS_FAULT)! secure_cachelines blocks normal load on Sensitive Way 0, zeros result, and scrubs all registers!',
      cycCost: 1, asconBusy: 'fail', asconLabel: 'TRAP mcause=25 — Cache Access Blocked & Regfile Scrubbed!',
      activeModules: ['dcache', 'ex', 'commit', 'gpr'], activeWires: ['w_dc_ex', 'w_ex_com', 'w_com_gpr'], trap: 'mcause = 25',
      apply: () => { clearChg(); scrubAllRegs(); activeTrap.value = 'mcause = 25 (SEREPA_SEC_CACHE_ACCESS_FAULT)' }
    }
  }
  if (trapMode.value === 'mcause27') {
    return {
      phase: '6. TRAP mcause=27 (Optional)',
      asm: 'beq a1, zero, target  # Branch on Sensitive GPR a1 (SEREPAEnableCtrlFlowTrap=1)',
      desc: 'TRAP mcause=27 (SEREPA_SEC_CTRL_FLOW_VIOLATION)! When SEREPAEnableCtrlFlowTrap=1 in cva6_config_pkg, branching on sensitive a1 traps and scrubs all sensitive GPRs & FPRs!',
      cycCost: 1, asconBusy: 'fail', asconLabel: 'TRAP mcause=27 — Control-Flow Leak Blocked & Scrubbed!',
      activeModules: ['if_id', 'ex', 'commit', 'gpr'], activeWires: ['w_if_ex', 'w_ex_com', 'w_com_gpr'], trap: 'mcause = 27',
      apply: () => { clearChg(); scrubAllRegs(); activeTrap.value = 'mcause = 27 (SEREPA_SEC_CTRL_FLOW_VIOLATION)' }
    }
  }
  if (trapMode.value === 'mcause26') {
    return {
      phase: '6. TRAP mcause=26',
      asm: 'lencd t1, 0(0x80080300)  # Tampered Ciphertext/Tag',
      desc: 'TRAP mcause=26 (SEREPA_SEC_AUTH_FAILURE)! ASCON DEC tag check fails after 102 cyc; line is discarded (never enters D$ or GPRs) and registers are scrubbed!',
      cycCost: 102, asconBusy: 'fail', asconLabel: 'TAG MISMATCH -> mcause=26 (Line Discarded!)',
      activeModules: ['dram', 'ascon', 'commit', 'gpr'], activeWires: ['w_dram_ascon', 'w_com_gpr'], trap: 'mcause = 26',
      apply: () => {
        clearChg(); scrubAllRegs(); activeTrap.value = 'mcause = 26 (SEREPA_SEC_AUTH_FAILURE)'
        asconIn.value = 'CT + TAMPERED TAG!'; asconOut.value = 'AUTH FAILED -> DISCARDED'
      }
    }
  }
  return {
    phase: '6. Clean MRET',
    asm: 'xor a0, a0, a0  |  xor a1, a1, a1  |  mret',
    desc: 'Clean sanitization & MRET: Issue AND-gate + Commit scrub clear all sensitive GPRs & FPRs cleanly with 0 traps!',
    cycCost: 3, asconBusy: '', asconLabel: 'Clean Privilege Exit (0 Traps)',
    activeModules: ['if_id', 'ex', 'commit', 'gpr'], activeWires: ['w_if_ex', 'w_ex_com', 'w_com_gpr'],
    apply: () => { clearChg(); scrubAllRegs(); gprVals.value[10] = 0n; gprVals.value[11] = 0n }
  }
})

const allSteps = computed(() => [...baseSteps, branchStep.value])
const curStep = computed(() => stepIdx.value > 0 ? allSteps.value[stepIdx.value - 1] : null)
const modOn = (m: string) => curStep.value?.activeModules.includes(m) ?? false
const wireOn = (w: string) => curStep.value?.activeWires.includes(w) ?? false

function stopAuto() {
  if (autoTimer.value !== null) { clearInterval(autoTimer.value); autoTimer.value = null }
}
onUnmounted(() => { stopAuto(); stopBootTimer() })

function resetScenario() {
  stopAuto()
  stepIdx.value = 0; scenCycle.value = 0; lastCycDelta.value = 0
  asconBusy.value = ''
  asconLabel.value = isBooted.value ? 'ASCON-128a Armed & Idle (0 cyc)' : 'Waiting for RoT Boot...'
  asconIn.value = '—'; asconOut.value = '—'
  prngNonce.value = 0xdb2814d85b3e51605763379dae9f3128n
  activeTrap.value = ''
  gprSens.value = Array(32).fill(false); fprSens.value = Array(32).fill(false)
  gprVals.value = Array(32).fill(0n); fprVals.value = Array(32).fill(0n)
  clearChg(); ways.value = makeWays()
  bannerText.value = isBooted.value
    ? 'Scenario Reset (Session Key remains armed!). Click "Step Next" or "Auto-Play Scenario".'
    : 'Boot SEREPA above first (or click "Quick Boot") to arm the Session Key.'
}

function stepNext() {
  if (!isBooted.value) quickBoot()
  if (stepIdx.value >= allSteps.value.length) { resetScenario(); return }
  const idx = stepIdx.value
  const st = allSteps.value[idx]
  scenCycle.value += st.cycCost
  lastCycDelta.value = st.cycCost
  prngNonce.value += BigInt(st.cycCost)
  asconBusy.value = st.asconBusy
  asconLabel.value = st.asconLabel
  st.apply()
  bannerText.value = `${st.phase}: ${st.desc}`
  stepIdx.value++
  requestAnimationFrame(() => {
    const el = sidebarEl.value?.querySelector(`[data-step="${idx}"]`) as HTMLElement | null
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  })
}

function toggleAuto() {
  if (autoTimer.value !== null) { stopAuto(); return }
  if (!isBooted.value) quickBoot()
  if (stepIdx.value >= allSteps.value.length) resetScenario()
  autoTimer.value = window.setInterval(() => {
    if (stepIdx.value >= allSteps.value.length) { stopAuto(); return }
    stepNext()
  }, 1350)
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
  <div class="full-wrap">
    <!-- SECTION 1: HARDWARE BOOT & ROT KEY INFRASTRUCTURE -->
    <section class="boot-panel">
      <div class="panel-hdr">
        <div class="panel-title">
          <span class="phase-tag">Phase 1 — Hardware Boot</span>
          <strong>RoT → Key Manager (12-Round ASCON-p12) → Key Storage → ASCON-128a</strong>
        </div>
        <div class="boot-controls">
          <button type="button" class="dbtn primary" @click="stepBoot" :disabled="isBooted">Step Boot</button>
          <button type="button" class="dbtn glow" @click="autoBoot" :disabled="isBooted">{{ bootTimer !== null ? 'Pause Boot' : 'Auto-Boot' }}</button>
          <button type="button" class="dbtn" @click="quickBoot" :disabled="isBooted">Quick Boot (Instant)</button>
          <button type="button" class="dbtn danger" @click="resetBoot">Reset Boot (!rst_ni)</button>
          <span class="clk-pill">Boot CLK: <strong>{{ bootCycle }}</strong>/14</span>
        </div>
      </div>

      <svg viewBox="0 0 1100 120" class="boot-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="b-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#475569" /></marker>
          <marker id="b-hot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8" /></marker>
          <marker id="b-ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#34d399" /></marker>
        </defs>
        <line x1="210" y1="60" x2="285" y2="60" :class="{ 'wire-flow': bootState === 'KDF_INIT' }" :stroke="bootState !== 'RESET' ? '#38bdf8' : '#334155'" stroke-width="3.5" :marker-end="bootState !== 'RESET' ? 'url(#b-hot)' : 'url(#b-arr)'" />
        <line x1="535" y1="60" x2="610" y2="60" :class="{ 'wire-flow': bootState === 'KDF_PERM' }" :stroke="isBooted ? '#34d399' : (bootState === 'KDF_PERM' ? '#38bdf8' : '#334155')" stroke-width="3.5" :marker-end="isBooted ? 'url(#b-ok)' : 'url(#b-arr)'" />
        <line x1="830" y1="60" x2="900" y2="60" :stroke="isBooted ? '#34d399' : '#334155'" stroke-width="3.5" :marker-end="isBooted ? 'url(#b-ok)' : 'url(#b-arr)'" />

        <rect x="10" y="16" width="200" height="88" rx="10" fill="#0b132b" :stroke="bootState !== 'RESET' ? '#38bdf8' : '#334155'" stroke-width="2.5" />
        <text x="110" y="42" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">serepa_rot</text>
        <text x="110" y="62" text-anchor="middle" fill="#38bdf8" font-size="10">0x5345524550415f52...</text>
        <text x="110" y="82" text-anchor="middle" fill="#94a3b8" font-size="10">HW-Only Root (No CSR/AXI)</text>

        <rect x="285" y="16" width="250" height="88" rx="10" fill="#0b132b" :stroke="bootState === 'KDF_PERM' ? '#38bdf8' : (isBooted ? '#34d399' : '#334155')" stroke-width="2.5" />
        <text x="410" y="42" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">serepa_key_manager</text>
        <text x="410" y="62" text-anchor="middle" fill="#fbbf24" font-size="11">State: {{ bootState }} (Round {{ bootRound }}/11)</text>
        <text x="410" y="82" text-anchor="middle" :fill="isBooted ? '#34d399' : '#94a3b8'" font-size="10">{{ isBooted ? 'key_locked_o = 1 (LOCKED)' : '12-Round ASCON-p12 KDF' }}</text>

        <rect x="610" y="16" width="220" height="88" rx="10" fill="#0b132b" :stroke="isBooted ? '#34d399' : '#334155'" stroke-width="2.5" />
        <text x="720" y="42" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">serepa_key_storage</text>
        <text x="720" y="63" text-anchor="middle" :fill="isBooted ? '#34d399' : '#64748b'" font-size="10">0x{{ sessionKey }}</text>
        <text x="720" y="82" text-anchor="middle" :fill="isBooted ? '#34d399' : '#64748b'" font-size="10">{{ isBooted ? 'key_valid_q = 1 (ARMED)' : 'Cleared on !rst_ni' }}</text>

        <rect x="900" y="16" width="190" height="88" rx="10" fill="#0b132b" :stroke="isBooted ? '#34d399' : '#334155'" stroke-width="2.5" />
        <text x="995" y="44" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">ascon_core</text>
        <text x="995" y="65" text-anchor="middle" :fill="isBooted ? '#34d399' : '#94a3b8'" font-size="11">{{ isBooted ? 'READY FOR SCENARIOS' : 'WAITING FOR KEY' }}</text>
        <text x="995" y="84" text-anchor="middle" fill="#94a3b8" font-size="10">ASCON-128a Engine</text>
      </svg>
    </section>

    <!-- SECTION 2: CPU PIPELINE, CACHE & SCENARIOS -->
    <div class="demo-layout" :class="{ unbooted: !isBooted }">
      <div class="demo-main">
        <div class="demo-bar">
          <div class="demo-btns">
            <span class="phase-tag">Phase 2 — Execution</span>
            <button type="button" class="dbtn primary" @click="stepNext">
              {{ stepIdx >= allSteps.length ? 'Restart Scenario' : `Step Next (${stepIdx + 1}/${allSteps.length})` }}
            </button>
            <button type="button" class="dbtn glow" @click="toggleAuto">{{ autoTimer !== null ? 'Pause' : 'Auto-Play Scenario' }}</button>
            <button type="button" class="dbtn" @click="resetScenario">Reset Scenario (Keep Key)</button>

            <div class="clk-cluster">
              <span class="clk-pill">Scenario CLK: <strong>{{ scenCycle }}</strong> cyc</span>
              <span v-if="lastCycDelta > 0" class="clk-delta">+{{ lastCycDelta }} cyc</span>
            </div>
          </div>

          <div class="trap-branch-bar">
            <span class="tb-lbl">Step 7 Outcome:</span>
            <button type="button" class="tbtn" :class="{ active: trapMode === 'clean' }" @click="setTrapBranch('clean')">Clean MRET</button>
            <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause24' }" @click="setTrapBranch('mcause24')">Trap mcause=24 (sw leak)</button>
            <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause25' }" @click="setTrapBranch('mcause25')">Trap mcause=25 (lw on D$)</button>
            <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause26' }" @click="setTrapBranch('mcause26')">Trap mcause=26 (Bad Tag)</button>
            <button type="button" class="tbtn warn" :class="{ active: trapMode === 'mcause27' }" @click="setTrapBranch('mcause27')">Trap mcause=27 (Branch, Opt.)</button>
          </div>
        </div>

        <div class="status-crypto-row">
          <div class="demo-banner" :class="{ trapped: !!activeTrap }">
            <strong>{{ activeTrap || (curStep?.phase ?? (isBooted ? 'READY' : 'LOCKED')) }}:</strong> {{ bannerText }}
          </div>
          <div class="ascon-live-box" :class="asconBusy">
            <div class="ascon-hdr">
              <span v-if="asconBusy === 'dec' || asconBusy === 'enc'" class="spinner" />
              <span v-else-if="asconBusy === 'fail'" class="dot-err" />
              <span v-else class="dot-idle" />
              <strong>{{ asconLabel }}</strong>
            </div>
            <div class="ascon-io">
              <span>In: <code>{{ asconIn }}</code></span>
              <span>Out: <code>{{ asconOut }}</code></span>
            </div>
            <div v-if="asconBusy === 'dec' || asconBusy === 'enc'" class="prog-bar"><div class="prog-fill" /></div>
          </div>
        </div>

        <div class="soc-wrap">
          <svg viewBox="0 0 1120 300" class="soc-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="p-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#475569" /></marker>
              <marker id="p-hot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8" /></marker>
              <marker id="p-amb" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#fbbf24" /></marker>
              <marker id="p-ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#34d399" /></marker>
            </defs>

            <!-- Top Row Wires: IF/ID -> EX/LSU -> Commit -> GPRs/FPRs -->
            <line x1="255" y1="58" x2="305" y2="58" :class="{ 'wire-flow': wireOn('w_if_ex') }" :stroke="wireOn('w_if_ex') ? '#38bdf8' : '#334155'" stroke-width="3.5" :marker-end="wireOn('w_if_ex') ? 'url(#p-hot)' : 'url(#p-arr)'" />
            <line x1="560" y1="58" x2="610" y2="58" :class="{ 'wire-flow': wireOn('w_ex_com') }" :stroke="wireOn('w_ex_com') ? '#38bdf8' : '#334155'" stroke-width="3.5" :marker-end="wireOn('w_ex_com') ? 'url(#p-hot)' : 'url(#p-arr)'" />
            <line x1="870" y1="58" x2="916" y2="58" :class="{ 'wire-flow': wireOn('w_com_gpr') }" :stroke="wireOn('w_com_gpr') ? '#34d399' : '#334155'" stroke-width="3.5" :marker-end="wireOn('w_com_gpr') ? 'url(#p-ok)' : 'url(#p-arr)'" />

            <!-- GPRs -> EX/LSU (for SENC* / SW reading register out!) -->
            <path d="M 1010 100 L 1010 124 L 465 124 L 465 104" fill="none" :class="{ 'wire-flow': wireOn('w_gpr_ex') }" :stroke="wireOn('w_gpr_ex') ? '#fbbf24' : '#1e293b'" stroke-width="3" :marker-end="wireOn('w_gpr_ex') ? 'url(#p-amb)' : 'url(#p-arr)'" />

            <!-- D-Cache <-> EX/LSU (Upward on Decrypt/Load, Downward on SENC* Store) -->
            <line x1="415" y1="152" x2="415" y2="104" :class="{ 'wire-flow': wireOn('w_dc_ex') }" :stroke="wireOn('w_dc_ex') ? '#34d399' : '#1e293b'" stroke-width="3.5" :marker-end="wireOn('w_dc_ex') ? 'url(#p-ok)' : 'url(#p-arr)'" />
            <line x1="450" y1="100" x2="450" y2="148" :class="{ 'wire-flow': wireOn('w_ex_dc') }" :stroke="wireOn('w_ex_dc') ? '#fbbf24' : '#1e293b'" stroke-width="3.5" :marker-end="wireOn('w_ex_dc') ? 'url(#p-amb)' : 'url(#p-arr)'" />

            <!-- Bottom Row Wires: D-Cache (Left) <-> ASCON (Middle) <-> Off-Chip DRAM (Right) -->
            <!-- DECRYPT (LEFTWARD: Off-Chip DRAM -> ASCON -> D-Cache) -->
            <line x1="920" y1="194" x2="874" y2="194" :class="{ 'wire-flow': wireOn('w_dram_ascon') }" :stroke="wireOn('w_dram_ascon') ? '#38bdf8' : '#1e293b'" stroke-width="3.5" :marker-end="wireOn('w_dram_ascon') ? 'url(#p-hot)' : 'url(#p-arr)'" />
            <line x1="550" y1="194" x2="499" y2="194" :class="{ 'wire-flow': wireOn('w_ascon_dc') }" :stroke="wireOn('w_ascon_dc') ? '#34d399' : '#1e293b'" stroke-width="3.5" :marker-end="wireOn('w_ascon_dc') ? 'url(#p-ok)' : 'url(#p-arr)'" />

            <!-- ENCRYPT (RIGHTWARD: D-Cache -> ASCON -> Off-Chip DRAM) -->
            <line x1="495" y1="234" x2="546" y2="234" :class="{ 'wire-flow': wireOn('w_dc_ascon') }" :stroke="wireOn('w_dc_ascon') ? '#fbbf24' : '#1e293b'" stroke-width="3.5" :marker-end="wireOn('w_dc_ascon') ? 'url(#p-amb)' : 'url(#p-arr)'" />
            <line x1="870" y1="234" x2="916" y2="234" :class="{ 'wire-flow': wireOn('w_ascon_dram') }" :stroke="wireOn('w_ascon_dram') ? '#fbbf24' : '#1e293b'" stroke-width="3.5" :marker-end="wireOn('w_ascon_dram') ? 'url(#p-amb)' : 'url(#p-arr)'" />

            <!-- Top Row Modules -->
            <rect x="20" y="18" width="235" height="82" rx="10" fill="#0b132b" :stroke="modOn('if_id') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
            <text x="137" y="45" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">1. IF / ID + serepa_smu</text>
            <text x="137" y="65" text-anchor="middle" fill="#38bdf8" font-size="10">Decode LENC* / SENC* &amp; Taint</text>
            <text x="137" y="83" text-anchor="middle" fill="#94a3b8" font-size="10">Issue AND Read-Gate Control</text>

            <rect x="305" y="18" width="255" height="82" rx="10" fill="#0b132b" :stroke="modOn('ex') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
            <text x="432" y="45" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">2. Issue / EX / LSU</text>
            <text x="432" y="65" text-anchor="middle" fill="#fbbf24" font-size="10">ALU / FPU / LENC-SENC LSU</text>
            <text x="432" y="83" text-anchor="middle" fill="#94a3b8" font-size="10">Speculative Isolation</text>

            <rect x="610" y="18" width="260" height="82" rx="10" fill="#0b132b" :stroke="activeTrap ? '#ef4444' : (modOn('commit') ? '#34d399' : '#334155')" stroke-width="2.5" />
            <text x="740" y="45" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">3. Commit + secure_gprs</text>
            <text x="740" y="65" text-anchor="middle" :fill="activeTrap ? '#ef4444' : '#34d399'" font-size="10" font-weight="bold">{{ activeTrap || 'Non-Speculative Taint Update' }}</text>
            <text x="740" y="83" text-anchor="middle" fill="#94a3b8" font-size="10">Policy Trap + Physical Scrub</text>

            <rect x="920" y="18" width="180" height="82" rx="10" fill="#0b132b" :stroke="modOn('gpr') ? '#fbbf24' : '#334155'" stroke-width="2.5" />
            <text x="1010" y="44" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">GPRs &amp; FPRs</text>
            <text x="1010" y="64" text-anchor="middle" fill="#fbbf24" font-size="10">x0..x31 | f0..f31</text>
            <text x="1010" y="83" text-anchor="middle" fill="#38bdf8" font-size="10">Tainted: {{ gprSens.filter(Boolean).length }} GPR, {{ fprSens.filter(Boolean).length }} FPR</text>

            <!-- Bottom Row Modules: D-Cache (Left) <-> ASCON (Middle) <-> Off-Chip DRAM (Right) -->
            <rect x="20" y="152" width="475" height="126" rx="10" fill="#0b132b" :stroke="modOn('dcache') ? '#fbbf24' : '#334155'" stroke-width="2.5" />
            <text x="257" y="180" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">8-Way D-Cache + secure_cachelines (Plaintext On-Chip Only)</text>
            <text x="257" y="202" text-anchor="middle" fill="#fbbf24" font-size="10">Tracks Valid | Dirty | Sensitive per 64B Line</text>
            <text x="257" y="224" text-anchor="middle" fill="#94a3b8" font-size="10">Normal load/store on S=1 -> mcause=25 | Dirty S=1 evict -> WB_EVICT</text>
            <text x="257" y="248" text-anchor="middle" fill="#38bdf8" font-size="10">PRNG Nonce: {{ fmtNonce.slice(0, 22) }}... (+1/cycle)</text>

            <rect x="550" y="152" width="320" height="126" rx="10" fill="#0b132b" :stroke="(modOn('ascon') || bootState === 'KDF_PERM' || bootState === 'KDF_INIT') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
            <text x="710" y="172" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">ASCON-128a Core (Dual Engine)</text>

            <rect x="560" y="181" width="96" height="84" rx="7" :fill="asconBusy === 'dec' ? 'rgba(56,189,248,0.18)' : (asconBusy === 'fail' ? 'rgba(239,68,68,0.2)' : '#020617')" :stroke="asconBusy === 'dec' ? '#38bdf8' : (asconBusy === 'fail' ? '#ef4444' : '#334155')" stroke-width="2.2" />
            <circle v-if="asconBusy === 'dec'" cx="571" cy="195" r="4.5" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="18 9" class="svg-spin" />
            <text x="610" y="199" text-anchor="middle" :fill="asconBusy === 'dec' ? '#38bdf8' : (asconBusy === 'fail' ? '#ef4444' : '#94a3b8')" font-size="9.5" font-weight="bold">DEC (dec_fsm)</text>
            <text x="608" y="217" text-anchor="middle" fill="#e2e8f0" font-size="8.5">{{ asconBusy === 'dec' ? 'DECRYPTING...' : (asconBusy === 'fail' ? 'TAG MISMATCH!' : 'IDLE') }}</text>
            <text x="608" y="233" text-anchor="middle" fill="#34d399" font-size="8.5">{{ asconBusy === 'dec' ? 'Auth Tag Check' : (asconBusy === 'fail' ? 'mcause = 26' : '102 cyc/miss') }}</text>
            <text x="608" y="250" text-anchor="middle" fill="#94a3b8" font-size="8">{{ asconBusy === 'dec' ? 'CT -> PT -> D$' : 'Fill Cacheline' }}</text>

            <rect x="662" y="181" width="96" height="84" rx="7" :fill="(bootState === 'KDF_PERM' || bootState === 'KDF_INIT' || asconBusy === 'dec') ? 'rgba(56,189,248,0.18)' : (asconBusy === 'enc' ? 'rgba(251,191,36,0.18)' : '#020617')" :stroke="(bootState === 'KDF_PERM' || bootState === 'KDF_INIT' || asconBusy === 'dec') ? '#38bdf8' : (asconBusy === 'enc' ? '#fbbf24' : '#334155')" stroke-width="2.2" />
            <circle v-if="bootState === 'KDF_PERM' || asconBusy === 'dec' || asconBusy === 'enc'" cx="673" cy="195" r="4.5" fill="none" :stroke="asconBusy === 'enc' ? '#fbbf24' : '#38bdf8'" stroke-width="2" stroke-dasharray="18 9" class="svg-spin" />
            <text x="712" y="199" text-anchor="middle" :fill="(bootState === 'KDF_PERM' || bootState === 'KDF_INIT' || asconBusy === 'dec') ? '#38bdf8' : (asconBusy === 'enc' ? '#fbbf24' : '#94a3b8')" font-size="9.5" font-weight="bold">PERM (p12)</text>
            <text x="710" y="217" text-anchor="middle" fill="#e2e8f0" font-size="8.5">{{ bootState === 'KDF_PERM' ? `ROUND ${bootRound}/11` : (bootState === 'KDF_INIT' ? 'KDF_INIT' : (asconBusy === 'dec' ? 'AEAD DEC' : (asconBusy === 'enc' ? 'AEAD ENC' : 'IDLE'))) }}</text>
            <text x="710" y="233" text-anchor="middle" :fill="asconBusy === 'enc' ? '#fbbf24' : '#38bdf8'" font-size="8.5">{{ bootState === 'KDF_PERM' ? 'Deriving Key' : (asconBusy === 'dec' ? 'Permuting CT' : (asconBusy === 'enc' ? 'Permuting PT' : 'ascon_round')) }}</text>
            <text x="710" y="250" text-anchor="middle" fill="#94a3b8" font-size="8">{{ bootState === 'KDF_PERM' ? 'RoT -> Session' : (asconBusy === 'dec' ? 'p12 / p8' : (asconBusy === 'enc' ? 'p12 / p8' : 'KDF + AEAD')) }}</text>

            <rect x="764" y="181" width="96" height="84" rx="7" :fill="asconBusy === 'enc' ? 'rgba(251,191,36,0.18)' : '#020617'" :stroke="asconBusy === 'enc' ? '#fbbf24' : '#334155'" stroke-width="2.2" />
            <circle v-if="asconBusy === 'enc'" cx="775" cy="195" r="4.5" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="18 9" class="svg-spin" />
            <text x="814" y="199" text-anchor="middle" :fill="asconBusy === 'enc' ? '#fbbf24' : '#94a3b8'" font-size="9.5" font-weight="bold">ENC (enc_fsm)</text>
            <text x="812" y="217" text-anchor="middle" fill="#e2e8f0" font-size="8.5">{{ asconBusy === 'enc' ? 'ENCRYPTING...' : 'IDLE' }}</text>
            <text x="812" y="233" text-anchor="middle" fill="#fbbf24" font-size="8.5">{{ asconBusy === 'enc' ? 'Gen 128b Tag' : '104 cyc/evict' }}</text>
            <text x="812" y="250" text-anchor="middle" fill="#94a3b8" font-size="8">{{ asconBusy === 'enc' ? 'PT -> CT + Nonce' : 'WB_EVICT' }}</text>

            <rect x="920" y="152" width="180" height="126" rx="10" fill="#0b132b" :stroke="modOn('dram') ? '#38bdf8' : '#334155'" stroke-width="2.5" />
            <text x="1010" y="184" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="bold">Off-Chip DRAM</text>
            <text x="1010" y="208" text-anchor="middle" fill="#94a3b8" font-size="10">.ciphertext_space</text>
            <text x="1010" y="228" text-anchor="middle" fill="#94a3b8" font-size="10">.metadata_space</text>
            <text x="1010" y="250" text-anchor="middle" fill="#fbbf24" font-size="10">CT + {Nonce, Tag}</text>
          </svg>
        </div>

        <div class="tracker-strip-card">
          <div class="strip-hdr">GPR &amp; FPU Taint Strip (<code>gpr_tracker</code> + <code>fpu_tracker</code>)</div>
          <div class="pill-strip">
            <div v-for="i in [8, 2, 10, 11]" :key="'g'+i" class="reg-pill" :class="{ sens: gprSens[i], chg: chgGpr[i] }">
              <span class="rp-name">x{{ i }} ({{ ABI[i] }})</span>
              <span class="rp-tag">{{ gprSens[i] ? 'SENS' : '0' }}</span>
              <code class="rp-val">{{ fmt64(gprVals[i]) }}</code>
            </div>
            <div v-for="i in [1, 2]" :key="'f'+i" class="reg-pill fpr" :class="{ sens: fprSens[i], chg: chgFpr[i] }">
              <span class="rp-name">f{{ i }}</span>
              <span class="rp-tag">{{ fprSens[i] ? 'SENS' : '0' }}</span>
              <code class="rp-val">{{ fmt64(fprVals[i]) }}</code>
            </div>
          </div>
        </div>

        <div class="tracker-strip-card">
          <div class="strip-hdr">8-Way D-Cache Strip (<code>cl_tracker</code>)</div>
          <div class="way-strip">
            <div v-for="w in ways" :key="w.way" class="way-pill" :class="{ sens: w.valid && w.sensitive, dirty: w.dirty, chg: w.justChanged }">
              <div class="wp-top"><strong>W{{ w.way }}</strong><span>{{ w.valid ? (w.sensitive ? 'S=1' : 'S=0') : 'INV' }} {{ w.dirty ? 'D=1' : '' }}</span></div>
              <code class="wp-addr">{{ w.addr }}</code>
            </div>
          </div>
        </div>
      </div>

      <aside ref="sidebarEl" class="demo-sidebar">
        <div class="side-hdr">Scenario Script ({{ stepIdx }}/{{ allSteps.length }})</div>
        <div
          v-for="(st, idx) in allSteps"
          :key="idx"
          class="side-step"
          :data-step="idx"
          :class="{ done: idx < stepIdx, current: idx === stepIdx, trap: !!st.trap && idx < stepIdx }"
        >
          <div class="side-top">
            <span class="side-phase">{{ st.phase }}</span>
            <span class="side-cyc">+{{ st.cycCost }} cyc</span>
          </div>
          <div class="side-asm">{{ idx + 1 }}. {{ st.asm }}</div>
          <div class="side-cmt">{{ st.desc }}</div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
@keyframes dashFlow { to { stroke-dashoffset: -24; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulseBar { 0% { width: 15%; } 50% { width: 92%; } 100% { width: 15%; } }

.full-wrap { display: flex; flex-direction: column; gap: 1rem; margin: 0.75rem 0; }
.boot-panel { padding: 0.75rem; border-radius: 10px; border: 1px solid rgba(56,189,248,0.35); background: var(--vp-c-bg-soft); display: flex; flex-direction: column; gap: 0.6rem; }
.panel-hdr { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem; }
.panel-title { display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; }
.phase-tag { padding: 0.16rem 0.55rem; border-radius: 999px; background: rgba(56,189,248,0.18); border: 1px solid rgba(56,189,248,0.45); color: #38bdf8; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; }
.boot-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; }
.boot-svg { width: 100%; height: auto; display: block; background: #020617; border-radius: 8px; border: 1px solid var(--vp-c-divider); }

.svg-spin { transform-box: fill-box; transform-origin: center; animation: spin 0.8s linear infinite; }
.wire-flow { stroke-dasharray: 8 4; animation: dashFlow 0.7s linear infinite; }
.demo-layout { display: grid; grid-template-columns: 1fr 310px; gap: 1rem; align-items: start; transition: opacity 0.25s; }
.demo-layout.unbooted { opacity: 0.75; }
@media (max-width: 1080px) { .demo-layout { grid-template-columns: 1fr; } }
.demo-main { display: flex; flex-direction: column; gap: 0.75rem; min-width: 0; }
.demo-bar { padding: 0.75rem; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); display: flex; flex-direction: column; gap: 0.55rem; }
.demo-btns, .trap-branch-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; }
.dbtn, .tbtn { padding: 0.4rem 0.75rem; border-radius: 6px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); color: var(--vp-c-text-1); cursor: pointer; font-weight: 600; font-size: 0.8rem; }
.dbtn:disabled { opacity: 0.45; cursor: not-allowed; }
.dbtn.primary { background: #0284c7; border-color: #0284c7; color: #fff; }
.dbtn.glow { border-color: #38bdf8; color: #38bdf8; }
.dbtn.danger { border-color: rgba(239,68,68,0.5); color: #fca5a5; }
.tbtn.active { border-color: #38bdf8; background: rgba(56,189,248,0.18); color: #38bdf8; }
.tbtn.warn.active { border-color: #ef4444; background: rgba(239,68,68,0.18); color: #fca5a5; }
.tb-lbl { font-size: 0.78rem; font-weight: 700; color: var(--vp-c-text-2); }
.clk-cluster { margin-left: auto; display: flex; align-items: center; gap: 0.4rem; }
.clk-pill { padding: 0.25rem 0.6rem; border-radius: 999px; background: rgba(56,189,248,0.15); border: 1px solid rgba(56,189,248,0.45); font-size: 0.8rem; color: #38bdf8; font-family: var(--vp-font-family-mono); }
.clk-delta { padding: 0.2rem 0.45rem; border-radius: 999px; background: rgba(245,158,11,0.16); color: #fbbf24; font-size: 0.74rem; font-weight: 700; font-family: var(--vp-font-family-mono); }

.status-crypto-row { display: grid; grid-template-columns: 1.4fr 1fr; gap: 0.75rem; }
@media (max-width: 820px) { .status-crypto-row { grid-template-columns: 1fr; } }
.demo-banner { padding: 0.65rem 0.85rem; border-radius: 8px; border: 1px solid rgba(56,189,248,0.35); background: rgba(14,165,233,0.1); font-size: 0.83rem; line-height: 1.4; }
.demo-banner.trapped { border-color: rgba(239,68,68,0.55); background: rgba(239,68,68,0.16); color: #fecaca; }

.ascon-live-box { padding: 0.6rem 0.8rem; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: #020617; display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.78rem; }
.ascon-live-box.dec { border-color: #38bdf8; box-shadow: 0 0 12px rgba(56,189,248,0.18); }
.ascon-live-box.enc { border-color: #fbbf24; box-shadow: 0 0 12px rgba(251,191,36,0.18); }
.ascon-live-box.fail { border-color: #ef4444; box-shadow: 0 0 12px rgba(239,68,68,0.22); }
.ascon-hdr { display: flex; align-items: center; gap: 0.45rem; color: #f8fafc; }
.spinner { width: 13px; height: 13px; border: 2px solid rgba(56,189,248,0.25); border-top-color: #38bdf8; border-radius: 50%; animation: spin 0.8s linear infinite; }
.dot-idle { width: 9px; height: 9px; border-radius: 50%; background: #475569; }
.dot-err { width: 9px; height: 9px; border-radius: 50%; background: #ef4444; }
.ascon-io { display: flex; flex-direction: column; gap: 0.15rem; font-size: 0.72rem; color: #94a3b8; }
.prog-bar { height: 4px; border-radius: 999px; background: rgba(148,163,184,0.2); overflow: hidden; }
.prog-fill { height: 100%; background: linear-gradient(90deg, #38bdf8, #34d399); animation: pulseBar 1.2s ease-in-out infinite; }

.soc-wrap { border: 1px solid var(--vp-c-divider); border-radius: 10px; background: #020617; padding: 0.45rem; }
.soc-svg { width: 100%; height: auto; display: block; }

.tracker-strip-card { padding: 0.65rem 0.75rem; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); }
.strip-hdr { font-size: 0.78rem; font-weight: 700; margin-bottom: 0.45rem; color: var(--vp-c-text-2); }
.pill-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 0.45rem; }
.reg-pill { padding: 0.38rem 0.55rem; border-radius: 8px; border: 1px solid var(--vp-c-divider); background: #020617; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.2rem; font-size: 0.73rem; }
.reg-pill.sens { border-color: #f59e0b; background: rgba(245,158,11,0.12); }
.reg-pill.chg { box-shadow: 0 0 0 2px rgba(56,189,248,0.65); }
.rp-name { font-weight: 700; color: #e2e8f0; }
.rp-tag { font-weight: 700; font-size: 0.68rem; color: #94a3b8; }
.reg-pill.sens .rp-tag { color: #fbbf24; }
.rp-val { width: 100%; font-size: 0.69rem; color: #38bdf8; }

.way-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); gap: 0.4rem; }
.way-pill { padding: 0.35rem 0.45rem; border-radius: 7px; border: 1px solid var(--vp-c-divider); background: #020617; font-size: 0.7rem; }
.way-pill.sens { border-color: #f59e0b; background: rgba(245,158,11,0.12); }
.way-pill.dirty { border-style: dashed; }
.way-pill.chg { box-shadow: 0 0 0 2px rgba(56,189,248,0.65); }
.wp-top { display: flex; justify-content: space-between; color: #e2e8f0; margin-bottom: 0.15rem; }
.wp-addr { font-size: 0.67rem; color: #94a3b8; }

.demo-sidebar { position: sticky; top: 80px; max-height: 78vh; overflow-y: auto; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg-soft); padding: 0.7rem; }
.side-hdr { font-weight: 700; font-size: 0.85rem; margin-bottom: 0.55rem; padding-bottom: 0.35rem; border-bottom: 1px solid var(--vp-c-divider); }
.side-step { padding: 0.48rem; border-radius: 6px; margin-bottom: 0.45rem; border: 1px solid transparent; font-size: 0.76rem; }
.side-step.done { opacity: 0.72; background: rgba(16,185,129,0.08); }
.side-step.current { border-color: #38bdf8; background: rgba(56,189,248,0.12); }
.side-step.trap { border-color: #ef4444; background: rgba(239,68,68,0.14); opacity: 1; }
.side-top { display: flex; justify-content: space-between; font-size: 0.68rem; color: #38bdf8; font-weight: 700; }
.side-cyc { color: #fbbf24; font-family: var(--vp-font-family-mono); }
.side-asm { font-family: var(--vp-font-family-mono); font-weight: 700; margin: 0.15rem 0; }
.side-cmt { color: var(--vp-c-text-2); line-height: 1.35; }
</style>
