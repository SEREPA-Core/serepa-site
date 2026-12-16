<!--
  Project: SEREPA
  File: .vitepress/theme/components/SerepaInstructionCodec.vue
  Component / Stage: Web Component
  Description: Interactive RV64 LENC*/SENC* encoder and decoder matching core/decoder.sv.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

interface InstrDef {
  mnemonic: string
  type: 'I' | 'S'
  opcode: number
  funct3: number
  widthBits: number
  signed: boolean
  desc: string
}

const ABI_NAMES = [
  'zero', 'ra', 'sp', 'gp', 'tp', 't0', 't1', 't2',
  's0', 's1', 'a0', 'a1', 'a2', 'a3', 'a4', 'a5',
  'a6', 'a7', 's2', 's3', 's4', 's5', 's6', 's7',
  's8', 's9', 's10', 's11', 't3', 't4', 't5', 't6'
]

const SEREPA_INSTRS: InstrDef[] = [
  { mnemonic: 'lencb',  type: 'I', opcode: 0x0b, funct3: 0, widthBits: 8,  signed: true,  desc: 'Signed 8-bit encrypted load' },
  { mnemonic: 'lench',  type: 'I', opcode: 0x0b, funct3: 1, widthBits: 16, signed: true,  desc: 'Signed 16-bit encrypted load' },
  { mnemonic: 'lencw',  type: 'I', opcode: 0x0b, funct3: 2, widthBits: 32, signed: true,  desc: 'Signed 32-bit encrypted load' },
  { mnemonic: 'lencd',  type: 'I', opcode: 0x0b, funct3: 3, widthBits: 64, signed: false, desc: '64-bit doubleword encrypted load (RV64)' },
  { mnemonic: 'lencbu', type: 'I', opcode: 0x0b, funct3: 4, widthBits: 8,  signed: false, desc: 'Unsigned 8-bit encrypted load' },
  { mnemonic: 'lenchu', type: 'I', opcode: 0x0b, funct3: 5, widthBits: 16, signed: false, desc: 'Unsigned 16-bit encrypted load' },
  { mnemonic: 'lencwu', type: 'I', opcode: 0x0b, funct3: 6, widthBits: 32, signed: false, desc: 'Unsigned 32-bit encrypted load (RV64)' },
  { mnemonic: 'sencb',  type: 'S', opcode: 0x5b, funct3: 0, widthBits: 8,  signed: false, desc: '8-bit encrypted store' },
  { mnemonic: 'sench',  type: 'S', opcode: 0x5b, funct3: 1, widthBits: 16, signed: false, desc: '16-bit encrypted store' },
  { mnemonic: 'sencw',  type: 'S', opcode: 0x5b, funct3: 2, widthBits: 32, signed: false, desc: '32-bit encrypted store' },
  { mnemonic: 'sencd',  type: 'S', opcode: 0x5b, funct3: 3, widthBits: 64, signed: false, desc: '64-bit doubleword encrypted store (RV64)' }
]

const activeTab = ref<'encode' | 'decode'>('encode')

// Encoder state
const encMnemonic = ref('lencd')
const encDataReg = ref(10) // a0
const encBaseReg = ref(10) // a0
const encOffset = ref(0)

// Decoder state
const decInput = ref('0x0005350b')
const copiedKey = ref('')

function toBin(val: number, bits: number): string {
  return ((val >>> 0) & ((1 << bits) - 1)).toString(2).padStart(bits, '0')
}

function signExtend12(val12: number): number {
  const v = val12 & 0xfff
  return (v & 0x800) ? v - 0x1000 : v
}

function regLabel(idx: number): string {
  return `x${idx} (${ABI_NAMES[idx]})`
}

const encDef = computed(() => {
  return SEREPA_INSTRS.find((d) => d.mnemonic === encMnemonic.value) ?? SEREPA_INSTRS[3]
})

const encValidation = computed(() => {
  const off = Number(encOffset.value)
  if (!Number.isInteger(off) || off < -2048 || off > 2047) {
    return { ok: false, error: 'Offset must be an integer between -2048 and +2047 (signed 12-bit immediate).' }
  }
  return { ok: true, off }
})

const encResult = computed(() => {
  if (!encValidation.value.ok) return null
  const def = encDef.value
  const imm12 = encValidation.value.off! & 0xfff
  const rs1 = encBaseReg.value & 0x1f
  const reg2 = encDataReg.value & 0x1f

  let word = 0
  if (def.type === 'I') {
    word = ((imm12 << 20) | (rs1 << 15) | (def.funct3 << 12) | (reg2 << 7) | def.opcode) >>> 0
  } else {
    const imm11_5 = (imm12 >> 5) & 0x7f
    const imm4_0 = imm12 & 0x1f
    word = ((imm11_5 << 25) | (reg2 << 20) | (rs1 << 15) | (def.funct3 << 12) | (imm4_0 << 7) | def.opcode) >>> 0
  }

  const hex = '0x' + word.toString(16).padStart(8, '0')
  const bin32 = word.toString(2).padStart(32, '0')
  const groupedBin = `${bin32.slice(0, 7)} ${bin32.slice(7, 12)} ${bin32.slice(12, 17)} ${bin32.slice(17, 20)} ${bin32.slice(20, 25)} ${bin32.slice(25, 32)}`
  const asm = `${def.mnemonic} ${ABI_NAMES[reg2]}, ${encValidation.value.off}(${ABI_NAMES[rs1]})`
  const wordSnippet = `.word ${hex}  # ${asm}`

  const fields =
    def.type === 'I'
      ? [
          { range: '[31:20]', name: 'imm[11:0]', val: toBin(imm12, 12), sub: `${encValidation.value.off}` },
          { range: '[19:15]', name: 'rs1', val: toBin(rs1, 5), sub: regLabel(rs1) },
          { range: '[14:12]', name: 'funct3', val: toBin(def.funct3, 3), sub: `3'b${toBin(def.funct3, 3)}` },
          { range: '[11:7]', name: 'rd', val: toBin(reg2, 5), sub: regLabel(reg2) },
          { range: '[6:0]', name: 'opcode', val: toBin(def.opcode, 7), sub: '0x0b (SLoad)' }
        ]
      : [
          { range: '[31:25]', name: 'imm[11:5]', val: toBin((imm12 >> 5) & 0x7f, 7), sub: `upper 7b` },
          { range: '[24:20]', name: 'rs2', val: toBin(reg2, 5), sub: regLabel(reg2) },
          { range: '[19:15]', name: 'rs1', val: toBin(rs1, 5), sub: regLabel(rs1) },
          { range: '[14:12]', name: 'funct3', val: toBin(def.funct3, 3), sub: `3'b${toBin(def.funct3, 3)}` },
          { range: '[11:7]', name: 'imm[4:0]', val: toBin(imm12 & 0x1f, 5), sub: `off=${encValidation.value.off}` },
          { range: '[6:0]', name: 'opcode', val: toBin(def.opcode, 7), sub: '0x5b (SStore)' }
        ]

  return { hex, groupedBin, asm, wordSnippet, fields }
})

const decParsed = computed(() => {
  const raw = decInput.value.trim().replace(/[\s_]/g, '')
  let word: number | null = null

  if (/^0b[01]{32}$/i.test(raw)) {
    word = parseInt(raw.slice(2), 2) >>> 0
  } else if (/^[01]{32}$/.test(raw)) {
    word = parseInt(raw, 2) >>> 0
  } else {
    const hex = raw.replace(/^0x/i, '')
    if (/^[0-9a-f]{1,8}$/i.test(hex)) {
      word = parseInt(hex, 16) >>> 0
    }
  }

  if (word === null) {
    return { ok: false, error: 'Enter a valid 32-bit hex value (e.g. 0x0005350b) or 32-bit binary string.' }
  }

  const opcode = word & 0x7f
  const rd = (word >>> 7) & 0x1f
  const funct3 = (word >>> 12) & 0x7
  const rs1 = (word >>> 15) & 0x1f
  const rs2 = (word >>> 20) & 0x1f
  const immI = signExtend12((word >>> 20) & 0xfff)
  const immS = signExtend12((((word >>> 25) & 0x7f) << 5) | ((word >>> 7) & 0x1f))
  const hex = '0x' + word.toString(16).padStart(8, '0')
  const bin32 = word.toString(2).padStart(32, '0')

  const isSLoad = opcode === 0x0b
  const isSStore = opcode === 0x5b

  if (!isSLoad && !isSStore) {
    return {
      ok: true,
      status: 'non-serepa' as const,
      hex,
      bin32,
      opcode,
      funct3,
      message: `Opcode 0x${opcode.toString(16).padStart(2, '0')} (7'b${toBin(opcode, 7)}) is not a SEREPA custom instruction (0x0b = LENC*, 0x5b = SENC*).`
    }
  }

  const def = SEREPA_INSTRS.find((d) => d.opcode === opcode && d.funct3 === funct3)
  if (!def) {
    return {
      ok: true,
      status: 'illegal' as const,
      hex,
      bin32,
      opcode,
      funct3,
      isSLoad,
      message: isSLoad
        ? `Illegal Instruction (mcause = 2): Opcode 0x0b (OpcodeSLoad) with funct3 = 3'b${toBin(funct3, 3)} is explicitly flagged illegal in core/decoder.sv.`
        : `Illegal Instruction (mcause = 2): Opcode 0x5b (OpcodeSStore) with funct3 = 3'b${toBin(funct3, 3)} is explicitly flagged illegal in core/decoder.sv.`
    }
  }

  const offset = def.type === 'I' ? immI : immS
  const dataReg = def.type === 'I' ? rd : rs2
  const asm = `${def.mnemonic} ${ABI_NAMES[dataReg]}, ${offset}(${ABI_NAMES[rs1]})`

  const fields =
    def.type === 'I'
      ? [
          { range: '[31:20]', name: 'imm[11:0]', val: toBin((word >>> 20) & 0xfff, 12), sub: `${offset}` },
          { range: '[19:15]', name: 'rs1', val: toBin(rs1, 5), sub: regLabel(rs1) },
          { range: '[14:12]', name: 'funct3', val: toBin(funct3, 3), sub: def.mnemonic },
          { range: '[11:7]', name: 'rd', val: toBin(rd, 5), sub: regLabel(rd) },
          { range: '[6:0]', name: 'opcode', val: toBin(opcode, 7), sub: '0x0b (SLoad)' }
        ]
      : [
          { range: '[31:25]', name: 'imm[11:5]', val: toBin((word >>> 25) & 0x7f, 7), sub: 'upper 7b' },
          { range: '[24:20]', name: 'rs2', val: toBin(rs2, 5), sub: regLabel(rs2) },
          { range: '[19:15]', name: 'rs1', val: toBin(rs1, 5), sub: regLabel(rs1) },
          { range: '[14:12]', name: 'funct3', val: toBin(funct3, 3), sub: def.mnemonic },
          { range: '[11:7]', name: 'imm[4:0]', val: toBin(rd, 5), sub: `off=${offset}` },
          { range: '[6:0]', name: 'opcode', val: toBin(opcode, 7), sub: '0x5b (SStore)' }
        ]

  const semantics: string[] = []
  if (def.type === 'I') {
    semantics.push(`Reads ${def.widthBits}-bit ${def.signed ? 'signed' : 'unsigned'} plaintext from D-Cache on hit (0 crypto cycles).`)
    semantics.push('On D-Cache miss: fetches 64B ciphertext + 32B metadata, runs ASCON-128a decrypt + tag check, and marks cache line Sensitive=1.')
    if (rd === 0) {
      semantics.push('rd = x0 (zero): x0 stays hardwired 0 and gpr_sens_q remains clear, while ASCON authentication still executes (mcause = 26 still traps on tag mismatch).')
    } else {
      semantics.push(`Commit marks ${regLabel(rd)} sensitive (gpr_sens_q[${rd}] = 1).`)
    }
    semantics.push('Traps: mcause = 26 (ASCON auth failure / out-of-CT-bounds).')
  } else {
    semantics.push(`Writes ${def.widthBits}-bit value from ${regLabel(rs2)} into D-Cache, marking cache line Sensitive=1 and Dirty=1.`)
    semantics.push('On cold write miss: fetches target 64B ciphertext + 32B metadata, verifies ASCON-128a tag, merges store word, and marks Dirty=1, Sensitive=1.')
    semantics.push('Traps: mcause = 26 if cold write-miss ASCON authentication fails or address is outside .ciphertext_space.')
  }

  return {
    ok: true,
    status: 'valid' as const,
    hex,
    bin32,
    def,
    asm,
    fields,
    semantics
  }
})

function sendToDecoder() {
  if (!encResult.value) return
  decInput.value = encResult.value.hex
  activeTab.value = 'decode'
}

function setPreset(hexVal: string) {
  decInput.value = hexVal
}

async function copyVal(key: string, text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = ''
    }, 1800)
  } catch {
    // ignore clipboard restrictions
  }
}
</script>

<template>
  <div class="codec-card">
    <div class="codec-tabs">
      <button
        type="button"
        class="codec-tab"
        :class="{ active: activeTab === 'encode' }"
        @click="activeTab = 'encode'"
      >
        Encoder (Assembly → Machine Code)
      </button>
      <button
        type="button"
        class="codec-tab"
        :class="{ active: activeTab === 'decode' }"
        @click="activeTab = 'decode'"
      >
        Decoder (32-bit Hex/Bin → Assembly)
      </button>
    </div>

    <template v-if="activeTab === 'encode'">
      <div class="codec-grid">
        <div class="codec-field">
          <label for="codec-mnem">Instruction</label>
          <select id="codec-mnem" v-model="encMnemonic">
            <optgroup label="Encrypted Loads (LENC*, opcode=0x0b)">
              <option v-for="d in SEREPA_INSTRS.filter(x => x.type === 'I')" :key="d.mnemonic" :value="d.mnemonic">
                {{ d.mnemonic }} — {{ d.desc }}
              </option>
            </optgroup>
            <optgroup label="Encrypted Stores (SENC*, opcode=0x5b)">
              <option v-for="d in SEREPA_INSTRS.filter(x => x.type === 'S')" :key="d.mnemonic" :value="d.mnemonic">
                {{ d.mnemonic }} — {{ d.desc }}
              </option>
            </optgroup>
          </select>
        </div>

        <div class="codec-field">
          <label for="codec-rd">{{ encDef.type === 'I' ? 'Destination (rd)' : 'Source Data (rs2)' }}</label>
          <select id="codec-rd" v-model.number="encDataReg">
            <option v-for="(abi, idx) in ABI_NAMES" :key="idx" :value="idx">
              x{{ idx }} ({{ abi }})
            </option>
          </select>
        </div>

        <div class="codec-field">
          <label for="codec-rs1">Base Address (rs1)</label>
          <select id="codec-rs1" v-model.number="encBaseReg">
            <option v-for="(abi, idx) in ABI_NAMES" :key="idx" :value="idx">
              x{{ idx }} ({{ abi }})
            </option>
          </select>
        </div>

        <div class="codec-field">
          <label for="codec-off">Byte Offset (-2048 .. 2047)</label>
          <input id="codec-off" v-model.number="encOffset" type="number" min="-2048" max="2047" />
        </div>
      </div>

      <div v-if="!encValidation.ok" class="codec-error">
        {{ encValidation.error }}
      </div>

      <div v-else-if="encResult" class="codec-outputs">
        <div class="codec-out-row">
          <div>
            <span class="codec-out-label">Assembly:</span>
            <code class="codec-code">{{ encResult.asm }}</code>
          </div>
          <div class="codec-actions">
            <button type="button" class="codec-btn" @click="sendToDecoder">Send to Decoder Tab</button>
            <button type="button" class="codec-btn" @click="copyVal('hex', encResult.hex)">
              {{ copiedKey === 'hex' ? 'Copied' : `Copy ${encResult.hex}` }}
            </button>
            <button type="button" class="codec-btn" @click="copyVal('word', encResult.wordSnippet)">
              {{ copiedKey === 'word' ? 'Copied' : 'Copy .word' }}
            </button>
          </div>
        </div>

        <div class="codec-bits">
          <div v-for="(f, idx) in encResult.fields" :key="idx" class="codec-bit-cell">
            <div class="bit-range">{{ f.range }}</div>
            <div class="bit-name">{{ f.name }}</div>
            <div class="bit-val">{{ f.val }}</div>
            <div class="bit-sub">{{ f.sub }}</div>
          </div>
        </div>

        <pre class="codec-pre">.word {{ encResult.hex }}  # {{ encResult.asm }}&#10;Binary: {{ encResult.groupedBin }}</pre>
      </div>
    </template>

    <template v-else>
      <div class="codec-toolbar">
        <button type="button" class="codec-btn" @click="setPreset('0x0005350b')">lencd a0, 0(a0)</button>
        <button type="button" class="codec-btn" @click="setPreset('0x00b1385b')">sencd a1, 16(sp)</button>
        <button type="button" class="codec-btn" @click="setPreset('0xff84628b')">lencwu t0, -8(s0)</button>
        <button type="button" class="codec-btn" @click="setPreset('0x0005750b')">Illegal funct3=111 (mcause=2)</button>
      </div>

      <div class="codec-field">
        <label for="codec-dec-in">32-bit Instruction Word (Hex or Binary)</label>
        <input id="codec-dec-in" v-model="decInput" type="text" spellcheck="false" />
      </div>

      <div v-if="!decParsed.ok" class="codec-error">
        {{ decParsed.error }}
      </div>

      <div v-else-if="decParsed.status === 'illegal'" class="codec-error">
        {{ decParsed.message }}
      </div>

      <div v-else-if="decParsed.status === 'non-serepa'" class="codec-warn">
        {{ decParsed.message }}
      </div>

      <div v-else class="codec-outputs">
        <div class="codec-out-row">
          <div>
            <span class="codec-out-label">Decoded Assembly:</span>
            <code class="codec-code">{{ decParsed.asm }}</code>
          </div>
          <span class="codec-badge">{{ decParsed.def.desc }}</span>
        </div>

        <div class="codec-bits">
          <div v-for="(f, idx) in decParsed.fields" :key="idx" class="codec-bit-cell">
            <div class="bit-range">{{ f.range }}</div>
            <div class="bit-name">{{ f.name }}</div>
            <div class="bit-val">{{ f.val }}</div>
            <div class="bit-sub">{{ f.sub }}</div>
          </div>
        </div>

        <ul class="codec-semantics">
          <li v-for="(s, idx) in decParsed.semantics" :key="idx">{{ s }}</li>
        </ul>
      </div>
    </template>
    <div class="codec-fmt-section">
      <div class="codec-fmt-title">SEREPA Custom Instruction Formats (Click any row to load)</div>
      <div class="codec-fmt-ruler">
        <span style="flex:7">31····25</span>
        <span style="flex:5">24··20</span>
        <span style="flex:5">19··15</span>
        <span style="flex:3">14·12</span>
        <span style="flex:5">11···7</span>
        <span style="flex:7">6····0</span>
        <span class="fmt-type-col">Instr</span>
      </div>
      <div
        v-for="d in SEREPA_INSTRS"
        :key="'fmt-' + d.mnemonic"
        class="codec-fmt-row"
        :class="{ active: activeTab === 'encode' && encMnemonic === d.mnemonic }"
        @click="encMnemonic = d.mnemonic; activeTab = 'encode'"
      >
        <template v-if="d.type === 'I'">
          <span class="fmt-box imm" style="flex:12">imm[11:0]</span>
          <span class="fmt-box rs1" style="flex:5">rs1</span>
          <span class="fmt-box f3" style="flex:3">{{ toBin(d.funct3, 3) }}</span>
          <span class="fmt-box rd" style="flex:5">rd</span>
          <span class="fmt-box op" style="flex:7">0001011</span>
          <span class="fmt-type-col"><strong>{{ d.mnemonic }}</strong> (I)</span>
        </template>
        <template v-else>
          <span class="fmt-box imm" style="flex:7">imm[11:5]</span>
          <span class="fmt-box rs2" style="flex:5">rs2</span>
          <span class="fmt-box rs1" style="flex:5">rs1</span>
          <span class="fmt-box f3" style="flex:3">{{ toBin(d.funct3, 3) }}</span>
          <span class="fmt-box imm" style="flex:5">imm[4:0]</span>
          <span class="fmt-box op-s" style="flex:7">1011011</span>
          <span class="fmt-type-col"><strong>{{ d.mnemonic }}</strong> (S)</span>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.codec-card {
  margin: 1.25rem 0;
  padding: 1.25rem;
  border-radius: 14px;
  background: #101318;
  border: 1px solid rgba(239, 35, 42, 0.35);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}

.codec-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 0.75rem;
}

.codec-tab {
  padding: 0.5rem 1.1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0b0d10;
  color: #cbd5e1;
}

.codec-tab.active {
  background: #ef232a;
  border-color: #ef232a;
  color: #ffffff;
}

.codec-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.85rem;
  margin-bottom: 0.9rem;
}

.codec-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.codec-field {
  margin-bottom: 0.85rem;
}

.codec-field label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 0.35rem;
}

.codec-field input,
.codec-field select {
  width: 100%;
  padding: 0.55rem 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #0b0d10;
  color: #f8fafc;
  font-family: var(--vp-font-family-mono);
  font-size: 0.86rem;
}

.codec-btn {
  padding: 0.38rem 0.78rem;
  border-radius: 7px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(239, 35, 42, 0.45);
  background: rgba(239, 35, 42, 0.14);
  color: #f8fafc;
}

.codec-btn:hover {
  background: rgba(239, 35, 42, 0.28);
}

.codec-out-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.85rem;
}

.codec-out-label {
  font-size: 0.85rem;
  color: #94a3b8;
  margin-right: 0.5rem;
}

.codec-code {
  font-size: 1rem;
  font-weight: 700;
  color: #fca5a5;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  background: #0b0d10;
}

.codec-badge {
  font-size: 0.8rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: rgba(239, 35, 42, 0.16);
  border: 1px solid rgba(239, 35, 42, 0.4);
  color: #fecaca;
}

.codec-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.codec-bits {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 0.5rem;
  margin-bottom: 0.85rem;
}

.codec-bit-cell {
  padding: 0.55rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
}

.bit-range {
  font-size: 0.72rem;
  color: #94a3b8;
}

.bit-name {
  font-size: 0.78rem;
  font-weight: 700;
  color: #fca5a5;
}

.bit-val {
  font-family: var(--vp-font-family-mono);
  font-size: 0.88rem;
  color: #ffffff;
  margin: 0.15rem 0;
}

.bit-sub {
  font-size: 0.74rem;
  color: #cbd5e1;
}

.codec-pre {
  margin: 0;
  padding: 0.7rem 0.85rem;
  border-radius: 8px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  color: #e2e8f0;
}

.codec-semantics {
  margin: 0.4rem 0 0;
  padding-left: 1.2rem;
  font-size: 0.88rem;
  color: #cbd5e1;
}

.codec-error {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: rgba(239, 35, 42, 0.16);
  border: 1px solid #ef232a;
  color: #fecaca;
  font-size: 0.9rem;
}

.codec-warn {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.55);
  color: #fde68a;
  font-size: 0.9rem;
}

.codec-fmt-section {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.codec-fmt-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: #e2e8f0;
  margin-bottom: 0.5rem;
}
.codec-fmt-ruler, .codec-fmt-row {
  display: flex;
  align-items: center;
  gap: 2px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
}
.codec-fmt-ruler {
  color: #94a3b8;
  text-align: center;
  margin-bottom: 0.25rem;
}
.codec-fmt-row {
  margin-bottom: 3px;
  cursor: pointer;
  border-radius: 4px;
}
.codec-fmt-row:hover .fmt-box {
  border-color: #ef232a;
}
.codec-fmt-row.active .fmt-box {
  background: rgba(239, 35, 42, 0.2);
  border-color: #ef232a;
}
.fmt-box {
  padding: 0.24rem 0.2rem;
  text-align: center;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f8fafc;
  white-space: nowrap;
  overflow: hidden;
}
.fmt-box.f3 { color: #fca5a5; font-weight: 700; }
.fmt-box.op { color: #6ee7b7; }
.fmt-box.op-s { color: #93c5fd; }
.fmt-type-col {
  width: 115px;
  flex-shrink: 0;
  padding-left: 0.55rem;
  color: #cbd5e1;
  font-size: 0.78rem;
}
</style>
