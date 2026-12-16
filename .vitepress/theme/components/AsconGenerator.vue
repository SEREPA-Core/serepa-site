<!--
  Project: SEREPA
  File: .vitepress/theme/components/AsconGenerator.vue
  Component / Stage: Web Component
  Description: Interactive bit-exact ASCON-128a encryption/decryption and tag generator.
  Author: Mohammad Ismael
-->
<script setup lang="ts">
import { computed, ref } from 'vue'

const DEFAULT_KEY = '623441e325aad17e60153f911db79090'
const DEFAULT_NONCE = 'd675e55363a5f56315239d1cc4a2df02'
const DEFAULT_AD = '00000000000000000000000000000000'
const DEFAULT_PT =
  '00112233445566778899aabbccddeeff' +
  'a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5' +
  'a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5' +
  'a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5'

const activeTab = ref<'encrypt' | 'decrypt'>('encrypt')

const keyInput = ref(DEFAULT_KEY)
const nonceInput = ref(DEFAULT_NONCE)
const adSizeBytes = ref(16)
const adInput = ref(DEFAULT_AD)

const ptSizeBytes = ref(64)
const ptInput = ref(DEFAULT_PT)

const ctSizeBytes = ref(64)
const ctInput = ref('')
const tagInput = ref('')

const copiedField = ref('')

const MASK64 = 0xffffffffffffffffn
const RCS = [0xf0n, 0xe1n, 0xd2n, 0xc3n, 0xb4n, 0xa5n, 0x96n, 0x87n, 0x78n, 0x69n, 0x5an, 0x4bn]

function ror(x: bigint, n: number): bigint {
  const bn = BigInt(n)
  return ((x >> bn) | (x << (64n - bn))) & MASK64
}

function asconRound(s: bigint[], C: bigint) {
  s[2] ^= C
  s[0] ^= s[4]
  s[4] ^= s[3]
  s[2] ^= s[1]
  const xtemp = s[0] & (~s[4] & MASK64)
  s[0] ^= s[2] & (~s[1] & MASK64)
  s[2] ^= s[4] & (~s[3] & MASK64)
  s[4] ^= s[1] & (~s[0] & MASK64)
  s[1] ^= s[3] & (~s[2] & MASK64)
  s[3] ^= xtemp
  s[1] ^= s[0]
  s[3] ^= s[2]
  s[0] ^= s[4]

  let t = s[0] ^ ror(s[0], 28 - 19)
  s[0] ^= ror(t, 19)
  t = s[1] ^ ror(s[1], 61 - 39)
  s[1] ^= ror(t, 39)
  t = s[2] ^ ror(s[2], 6 - 1)
  s[2] ^= ror(t, 1)
  t = s[3] ^ ror(s[3], 17 - 10)
  s[3] ^= ror(t, 10)
  t = s[4] ^ ror(s[4], 41 - 7)
  s[4] ^= ror(t, 7)
  s[2] = ~s[2] & MASK64
}

function permute(s: bigint[], nr: number) {
  for (let i = 12 - nr; i < 12; i++) {
    asconRound(s, RCS[i])
  }
}

function cleanHex(str: string): string {
  return str.trim().replace(/^0x/i, '').replace(/[\s_]/g, '').toLowerCase()
}

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function rev64(bytes16: Uint8Array): Uint8Array {
  const out = new Uint8Array(16)
  for (let i = 0; i < 8; i++) {
    out[i] = bytes16[7 - i]
    out[8 + i] = bytes16[15 - i]
  }
  return out
}

function loadLE64(bytes: Uint8Array, offset: number, len = 8): bigint {
  let v = 0n
  const limit = Math.min(len, bytes.length - offset)
  for (let i = 0; i < limit; i++) {
    v |= BigInt(bytes[offset + i]) << BigInt(8 * i)
  }
  return v
}

function storeLE64(w: bigint, out: Uint8Array, offset: number, len = 8) {
  for (let i = 0; i < len; i++) {
    out[offset + i] = Number((w >> BigInt(8 * i)) & 0xffn)
  }
}

function packWordsBE32(bytes: Uint8Array): string[] {
  const words: string[] = []
  for (let i = 0; i < bytes.length; i += 4) {
    const w =
      ((bytes[i] << 24) >>> 0) |
      (bytes[i + 1] << 16) |
      (bytes[i + 2] << 8) |
      bytes[i + 3]
    words.push('0x' + (w >>> 0).toString(16).padStart(8, '0'))
  }
  return words
}

function asconUpdate(
  s: bigint[],
  data: Uint8Array,
  mode: 'absorb' | 'encrypt' | 'decrypt'
): Uint8Array {
  const out = new Uint8Array(mode === 'absorb' ? 0 : data.length)
  const n = data.length
  let off = 0

  while (n - off >= 16) {
    const w0 = loadLE64(data, off, 8)
    const w1 = loadLE64(data, off + 8, 8)
    if (mode === 'absorb') {
      s[0] ^= w0
      s[1] ^= w1
    } else if (mode === 'encrypt') {
      s[0] ^= w0
      s[1] ^= w1
      storeLE64(s[0], out, off, 8)
      storeLE64(s[1], out, off + 8, 8)
    } else {
      storeLE64(s[0] ^ w0, out, off, 8)
      storeLE64(s[1] ^ w1, out, off + 8, 8)
      s[0] = w0
      s[1] = w1
    }
    permute(s, 8)
    off += 16
  }

  let rem = n - off
  let i = 0
  if (rem >= 8) {
    const w0 = loadLE64(data, off, 8)
    if (mode === 'absorb') {
      s[0] ^= w0
    } else if (mode === 'encrypt') {
      s[0] ^= w0
      storeLE64(s[0], out, off, 8)
    } else {
      storeLE64(s[0] ^ w0, out, off, 8)
      s[0] = w0
    }
    off += 8
    rem -= 8
    i = 1
  }

  if (rem > 0) {
    const w = loadLE64(data, off, rem)
    if (mode === 'absorb') {
      s[i] ^= w
    } else if (mode === 'encrypt') {
      s[i] ^= w
      storeLE64(s[i], out, off, rem)
    } else {
      storeLE64(s[i] ^ w, out, off, rem)
      const mask = (~0n << BigInt(8 * rem)) & MASK64
      s[i] = (s[i] & mask) ^ w
    }
  }

  s[i] ^= 1n << BigInt(8 * rem)
  return out
}

function runAscon128a(
  keyHex: string,
  nonceHex: string,
  adHex: string,
  dataHex: string,
  encrypt: boolean
) {
  const kRev = rev64(hexToBytes(keyHex))
  const nRev = rev64(hexToBytes(nonceHex))
  const ad = hexToBytes(adHex)
  const data = hexToBytes(dataHex)

  const k0 = loadLE64(kRev, 0, 8)
  const k1 = loadLE64(kRev, 8, 8)
  const n0 = loadLE64(nRev, 0, 8)
  const n1 = loadLE64(nRev, 8, 8)

  const s = [0x00001000808c0001n, k0, k1, n0, n1]
  permute(s, 12)
  s[3] ^= k0
  s[4] ^= k1

  if (ad.length > 0) {
    asconUpdate(s, ad, 'absorb')
    permute(s, 8)
  }

  s[4] ^= 0x80n << 56n

  const out = asconUpdate(s, data, encrypt ? 'encrypt' : 'decrypt')

  s[2] ^= k0
  s[3] ^= k1
  permute(s, 12)
  s[3] ^= k0
  s[4] ^= k1

  const tag = new Uint8Array(16)
  storeLE64(s[3], tag, 0, 8)
  storeLE64(s[4], tag, 8, 8)

  return {
    outBytes: out,
    tagBytes: tag,
    nonceBytes: hexToBytes(nonceHex),
    outHex: bytesToHex(out),
    tagHex: bytesToHex(tag)
  }
}

// Initialize decrypt tab with reference CT & Tag
const initEnc = runAscon128a(DEFAULT_KEY, DEFAULT_NONCE, DEFAULT_AD, DEFAULT_PT, true)
ctInput.value = initEnc.outHex
tagInput.value = initEnc.tagHex

const isHex = (s: string) => /^[0-9a-f]*$/.test(s)

type FieldKind = 'key' | 'nonce' | 'ad' | 'pt' | 'ct' | 'tag'

const commonValidation = computed(() => {
  const k = cleanHex(keyInput.value)
  const n = cleanHex(nonceInput.value)
  const ad = cleanHex(adInput.value)
  const expectedAdChars = Math.max(0, Number(adSizeBytes.value) || 0) * 2

  if (!isHex(k) || k.length !== 32) {
    return { ok: false as const, field: 'key' as FieldKind, targetChars: 32, error: `Key must be exactly 128 bits (32 hex chars). Currently ${k.length}.` }
  }
  if (!isHex(n) || n.length !== 32) {
    return { ok: false as const, field: 'nonce' as FieldKind, targetChars: 32, error: `Nonce must be exactly 128 bits (32 hex chars). Currently ${n.length}.` }
  }
  if (!isHex(ad) || ad.length !== expectedAdChars) {
    return {
      ok: false as const,
      field: 'ad' as FieldKind,
      targetChars: expectedAdChars,
      error: `Associated Data must match configured size (${adSizeBytes.value} bytes = ${expectedAdChars} hex chars). Currently ${ad.length}.`
    }
  }
  return { ok: true as const, k, n, ad }
})

const encValidation = computed(() => {
  if (!commonValidation.value.ok) return commonValidation.value
  const pt = cleanHex(ptInput.value)
  const expectedPtChars = Math.max(0, Number(ptSizeBytes.value) || 0) * 2
  if (!isHex(pt) || pt.length !== expectedPtChars) {
    return {
      ok: false as const,
      field: 'pt' as FieldKind,
      targetChars: expectedPtChars,
      error: `Plaintext must match configured size (${ptSizeBytes.value} bytes = ${expectedPtChars} hex chars). Currently ${pt.length}.`
    }
  }
  return { ...commonValidation.value, pt }
})

const decValidation = computed(() => {
  if (!commonValidation.value.ok) return commonValidation.value
  const ct = cleanHex(ctInput.value)
  const tag = cleanHex(tagInput.value)
  const expectedCtChars = Math.max(0, Number(ctSizeBytes.value) || 0) * 2
  if (!isHex(ct) || ct.length !== expectedCtChars) {
    return {
      ok: false as const,
      field: 'ct' as FieldKind,
      targetChars: expectedCtChars,
      error: `Ciphertext must match configured size (${ctSizeBytes.value} bytes = ${expectedCtChars} hex chars). Currently ${ct.length}.`
    }
  }
  if (!isHex(tag) || tag.length !== 32) {
    return {
      ok: false as const,
      field: 'tag' as FieldKind,
      targetChars: 32,
      error: `Expected Tag must be exactly 128 bits (32 hex chars). Currently ${tag.length}.`
    }
  }
  return { ...commonValidation.value, ct, tag }
})

function fixFieldLength(field: FieldKind, targetChars: number, mode: 'zero' | 'random') {
  const refMap = {
    key: keyInput,
    nonce: nonceInput,
    ad: adInput,
    pt: ptInput,
    ct: ctInput,
    tag: tagInput
  }
  const targetRef = refMap[field]
  let cur = cleanHex(targetRef.value).replace(/[^0-9a-f]/g, '')
  if (cur.length >= targetChars) {
    targetRef.value = cur.slice(0, targetChars)
    return
  }
  const missing = targetChars - cur.length
  if (mode === 'zero') {
    targetRef.value = cur + '0'.repeat(missing)
  } else {
    const extra = randomHex(Math.ceil(missing / 2)).slice(0, missing)
    targetRef.value = cur + extra
  }
}

const serepaWarnings = computed(() => {
  const warnings: string[] = []
  const ad = cleanHex(adInput.value)
  if (Number(adSizeBytes.value) !== 16 || ad !== DEFAULT_AD) {
    warnings.push(
      'Associated Data (AD) differs from SEREPA default (16 zero bytes). Results are valid ASCON-128a, but SEREPA hardware does not use custom/non-zero AD.'
    )
  }
  if (activeTab.value === 'encrypt' && Number(ptSizeBytes.value) !== 64) {
    warnings.push(
      `Plaintext size is ${ptSizeBytes.value} bytes. Results are valid ASCON-128a, but SEREPA hardware only supports 64-byte (512-bit) cache-line blocks.`
    )
  }
  if (activeTab.value === 'decrypt' && Number(ctSizeBytes.value) !== 64) {
    warnings.push(
      `Ciphertext size is ${ctSizeBytes.value} bytes. Results are valid ASCON-128a, but SEREPA hardware only supports 64-byte (512-bit) cache-line blocks.`
    )
  }
  return warnings
})

const encResult = computed(() => {
  if (!encValidation.value.ok || !('pt' in encValidation.value)) return null
  const out = runAscon128a(
    encValidation.value.k!,
    encValidation.value.n!,
    encValidation.value.ad!,
    encValidation.value.pt!,
    true
  )
  let asmSnippet = ''
  if (Number(ptSizeBytes.value) === 64) {
    const ctWords = packWordsBE32(out.outBytes)
    const nonceWords = packWordsBE32(out.nonceBytes)
    const tagWords = packWordsBE32(out.tagBytes)
    asmSnippet =
      `# .ciphertext_space (64 bytes = 16 x 32-bit words)\n` +
      `.word ${ctWords.slice(0, 8).join(', ')}\n` +
      `.word ${ctWords.slice(8, 16).join(', ')}\n\n` +
      `# .metadata_space (32 bytes = 4 Nonce words + 4 Tag words)\n` +
      `.word ${nonceWords.join(', ')}\n` +
      `.word ${tagWords.join(', ')}`
  }
  return {
    ctHex: out.outHex,
    tagHex: out.tagHex,
    asmSnippet
  }
})

const decResult = computed(() => {
  if (!decValidation.value.ok || !('ct' in decValidation.value)) return null
  const out = runAscon128a(
    decValidation.value.k!,
    decValidation.value.n!,
    decValidation.value.ad!,
    decValidation.value.ct!,
    false
  )
  const expectedTag = decValidation.value.tag!
  const authPass = out.tagHex === expectedTag
  return {
    ptHex: out.outHex,
    computedTagHex: out.tagHex,
    expectedTagHex: expectedTag,
    authPass
  }
})

function randomHex(byteCount: number): string {
  const n = Math.max(0, Math.min(512, Number(byteCount) || 0))
  const arr = new Uint8Array(n)
  if (n > 0) crypto.getRandomValues(arr)
  return bytesToHex(arr)
}

function useDefaultKey() {
  keyInput.value = DEFAULT_KEY
}

function randomizeNonce() {
  nonceInput.value = randomHex(16)
}

function randomizeAd() {
  adInput.value = randomHex(adSizeBytes.value)
}

function resetAdDefault() {
  adSizeBytes.value = 16
  adInput.value = DEFAULT_AD
}

function onAdSizeChange() {
  const targetChars = Math.max(0, Math.min(256, Number(adSizeBytes.value) || 0)) * 2
  adSizeBytes.value = targetChars / 2
  const cur = cleanHex(adInput.value).replace(/[^0-9a-f]/g, '')
  adInput.value = cur.length >= targetChars ? cur.slice(0, targetChars) : cur.padEnd(targetChars, '0')
}

function randomizePlaintext() {
  ptInput.value = randomHex(ptSizeBytes.value)
}

function onPtSizeChange() {
  const targetChars = Math.max(0, Math.min(512, Number(ptSizeBytes.value) || 0)) * 2
  ptSizeBytes.value = targetChars / 2
  const cur = cleanHex(ptInput.value).replace(/[^0-9a-f]/g, '')
  ptInput.value = cur.length >= targetChars ? cur.slice(0, targetChars) : cur.padEnd(targetChars, '0')
}

function randomizeCiphertext() {
  ctInput.value = randomHex(ctSizeBytes.value)
}

function randomizeTag() {
  tagInput.value = randomHex(16)
}

function onCtSizeChange() {
  const targetChars = Math.max(0, Math.min(512, Number(ctSizeBytes.value) || 0)) * 2
  ctSizeBytes.value = targetChars / 2
  const cur = cleanHex(ctInput.value).replace(/[^0-9a-f]/g, '')
  ctInput.value = cur.length >= targetChars ? cur.slice(0, targetChars) : cur.padEnd(targetChars, '0')
}

function loadReferenceEncrypt() {
  keyInput.value = DEFAULT_KEY
  nonceInput.value = DEFAULT_NONCE
  adSizeBytes.value = 16
  adInput.value = DEFAULT_AD
  ptSizeBytes.value = 64
  ptInput.value = DEFAULT_PT
}

function sendToDecrypt() {
  if (!encResult.value) return
  ctSizeBytes.value = ptSizeBytes.value
  ctInput.value = encResult.value.ctHex
  tagInput.value = encResult.value.tagHex
  activeTab.value = 'decrypt'
}

function loadReferenceDecrypt() {
  keyInput.value = DEFAULT_KEY
  nonceInput.value = DEFAULT_NONCE
  adSizeBytes.value = 16
  adInput.value = DEFAULT_AD
  ctSizeBytes.value = 64
  const ref = runAscon128a(DEFAULT_KEY, DEFAULT_NONCE, DEFAULT_AD, DEFAULT_PT, true)
  ctInput.value = ref.outHex
  tagInput.value = ref.tagHex
}

async function copyText(label: string, text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedField.value = label
    setTimeout(() => {
      if (copiedField.value === label) copiedField.value = ''
    }, 1800)
  } catch {
    // ignore clipboard restrictions
  }
}
</script>

<template>
  <div class="ascon-card">
    <div class="ascon-tabs">
      <button
        type="button"
        class="ascon-tab"
        :class="{ active: activeTab === 'encrypt' }"
        @click="activeTab = 'encrypt'"
      >
        Encryption
      </button>
      <button
        type="button"
        class="ascon-tab"
        :class="{ active: activeTab === 'decrypt' }"
        @click="activeTab = 'decrypt'"
      >
        Decryption
      </button>
    </div>

    <div class="ascon-toolbar">
      <button type="button" class="ascon-btn" @click="useDefaultKey">
        Default RoT Session Key
      </button>
      <button type="button" class="ascon-btn" @click="randomizeNonce">
        Random 128-bit Nonce
      </button>
      <button type="button" class="ascon-btn" @click="randomizeAd">
        Random {{ adSizeBytes * 8 }}-bit AD
      </button>
      <button type="button" class="ascon-btn" @click="resetAdDefault">
        Reset AD to SEREPA Default
      </button>
      <template v-if="activeTab === 'encrypt'">
        <button type="button" class="ascon-btn" @click="randomizePlaintext">
          Random Plaintext ({{ ptSizeBytes }}B)
        </button>
        <button type="button" class="ascon-btn" @click="loadReferenceEncrypt">
          Load Reference Vector
        </button>
      </template>
      <template v-else>
        <button type="button" class="ascon-btn" @click="randomizeCiphertext">
          Random Ciphertext ({{ ctSizeBytes }}B)
        </button>
        <button type="button" class="ascon-btn" @click="randomizeTag">
          Random 128-bit Tag
        </button>
        <button type="button" class="ascon-btn" @click="loadReferenceDecrypt">
          Load Reference CT & Tag
        </button>
      </template>
    </div>

    <div class="ascon-grid">
      <div class="ascon-field">
        <label for="ascon-key">Session Key (128-bit / 16 bytes)</label>
        <input id="ascon-key" v-model="keyInput" type="text" spellcheck="false" />
      </div>

      <div class="ascon-field">
        <label for="ascon-nonce">Nonce (128-bit / 16 bytes)</label>
        <input id="ascon-nonce" v-model="nonceInput" type="text" spellcheck="false" />
      </div>
    </div>

    <div class="ascon-field">
      <div class="ascon-label-row">
        <label for="ascon-ad">
          Associated Data (AD) — Default SEREPA: 16 zero bytes
          <span class="ascon-hint">(Do not modify for standard SEREPA vectors)</span>
        </label>
        <div class="ascon-size-box">
          <span>Size (bytes):</span>
          <input
            v-model.number="adSizeBytes"
            type="number"
            min="0"
            max="256"
            @change="onAdSizeChange"
          />
        </div>
      </div>
      <input id="ascon-ad" v-model="adInput" type="text" spellcheck="false" />
    </div>

    <div v-if="activeTab === 'encrypt'" class="ascon-field">
      <div class="ascon-label-row">
        <label for="ascon-pt">Plaintext ({{ ptSizeBytes }} bytes / {{ ptSizeBytes * 8 }} bits)</label>
        <div class="ascon-size-box">
          <span>Size (bytes):</span>
          <input
            v-model.number="ptSizeBytes"
            type="number"
            min="0"
            max="512"
            @change="onPtSizeChange"
          />
        </div>
      </div>
      <textarea id="ascon-pt" v-model="ptInput" rows="3" spellcheck="false" />
    </div>

    <template v-else>
      <div class="ascon-field">
        <div class="ascon-label-row">
          <label for="ascon-ct">Ciphertext ({{ ctSizeBytes }} bytes / {{ ctSizeBytes * 8 }} bits)</label>
          <div class="ascon-size-box">
            <span>Size (bytes):</span>
            <input
              v-model.number="ctSizeBytes"
              type="number"
              min="0"
              max="512"
              @change="onCtSizeChange"
            />
          </div>
        </div>
        <textarea id="ascon-ct" v-model="ctInput" rows="3" spellcheck="false" />
      </div>

      <div class="ascon-field">
        <label for="ascon-tag">Expected Authentication Tag (128-bit / 16 bytes)</label>
        <input id="ascon-tag" v-model="tagInput" type="text" spellcheck="false" />
      </div>
    </template>

    <div v-if="serepaWarnings.length > 0" class="ascon-warn">
      <div v-for="(w, idx) in serepaWarnings" :key="idx">
        <strong>Note:</strong> {{ w }}
      </div>
    </div>

    <template v-if="activeTab === 'encrypt'">
      <div v-if="!encValidation.ok" class="ascon-error">
        <span>{{ encValidation.error }}</span>
        <div class="ascon-error-actions">
          <button type="button" class="ascon-fix-btn" @click="fixFieldLength(encValidation.field, encValidation.targetChars, 'zero')">
            Pad with Zeros
          </button>
          <button type="button" class="ascon-fix-btn" @click="fixFieldLength(encValidation.field, encValidation.targetChars, 'random')">
            Fill Remainder Randomly
          </button>
        </div>
      </div>

      <div v-else-if="encResult" class="ascon-outputs">
        <div class="ascon-out-block">
          <div class="ascon-out-header">
            <span>Ciphertext ({{ ptSizeBytes }} bytes / {{ ptSizeBytes * 8 }} bits)</span>
            <div class="ascon-out-actions">
              <button type="button" class="ascon-copy" @click="sendToDecrypt">
                Send to Decrypt Tab
              </button>
              <button type="button" class="ascon-copy" @click="copyText('ct', encResult.ctHex)">
                {{ copiedField === 'ct' ? 'Copied' : 'Copy CT' }}
              </button>
            </div>
          </div>
          <pre class="ascon-pre">{{ encResult.ctHex || '(empty 0-byte ciphertext)' }}</pre>
        </div>

        <div class="ascon-out-block">
          <div class="ascon-out-header">
            <span>Authentication Tag (128 bits)</span>
            <button type="button" class="ascon-copy" @click="copyText('tag', encResult.tagHex)">
              {{ copiedField === 'tag' ? 'Copied' : 'Copy Tag' }}
            </button>
          </div>
          <pre class="ascon-pre highlight">{{ encResult.tagHex }}</pre>
        </div>

        <div v-if="encResult.asmSnippet" class="ascon-out-block">
          <div class="ascon-out-header">
            <span>SEREPA Assembly (.ciphertext_space & .metadata_space)</span>
            <button type="button" class="ascon-copy" @click="copyText('asm', encResult.asmSnippet)">
              {{ copiedField === 'asm' ? 'Copied' : 'Copy .word' }}
            </button>
          </div>
          <pre class="ascon-pre">{{ encResult.asmSnippet }}</pre>
        </div>
      </div>
    </template>

    <template v-else>
      <div v-if="!decValidation.ok" class="ascon-error">
        <span>{{ decValidation.error }}</span>
        <div class="ascon-error-actions">
          <button type="button" class="ascon-fix-btn" @click="fixFieldLength(decValidation.field, decValidation.targetChars, 'zero')">
            Pad with Zeros
          </button>
          <button type="button" class="ascon-fix-btn" @click="fixFieldLength(decValidation.field, decValidation.targetChars, 'random')">
            Fill Remainder Randomly
          </button>
        </div>
      </div>

      <div v-else-if="decResult" class="ascon-outputs">
        <div class="ascon-auth-banner" :class="decResult.authPass ? 'ok' : 'fail'">
          <span v-if="decResult.authPass">
            AUTHENTICATED — Computed tag matches expected tag.
          </span>
          <span v-else>
            AUTHENTICATION FAILED (SEREPA mcause = 26) — Computed tag does not match expected tag.
          </span>
        </div>

        <div class="ascon-out-block">
          <div class="ascon-out-header">
            <span>Decrypted Plaintext ({{ ctSizeBytes }} bytes / {{ ctSizeBytes * 8 }} bits)</span>
            <button type="button" class="ascon-copy" @click="copyText('pt', decResult.ptHex)">
              {{ copiedField === 'pt' ? 'Copied' : 'Copy PT' }}
            </button>
          </div>
          <pre class="ascon-pre">{{ decResult.ptHex || '(empty 0-byte plaintext)' }}</pre>
        </div>

        <div class="ascon-out-block">
          <div class="ascon-out-header">
            <span>Computed Authentication Tag (128 bits)</span>
            <button type="button" class="ascon-copy" @click="copyText('dtag', decResult.computedTagHex)">
              {{ copiedField === 'dtag' ? 'Copied' : 'Copy Tag' }}
            </button>
          </div>
          <pre class="ascon-pre" :class="decResult.authPass ? 'ok-text' : 'highlight'">{{ decResult.computedTagHex }}</pre>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.ascon-card {
  margin-top: 1.25rem;
  padding: 1.25rem;
  border-radius: 14px;
  background: #101318;
  border: 1px solid rgba(239, 35, 42, 0.35);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}

.ascon-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 0.75rem;
}

.ascon-tab {
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0b0d10;
  color: #cbd5e1;
  transition: all 0.15s ease;
}

.ascon-tab.active {
  background: #ef232a;
  border-color: #ef232a;
  color: #ffffff;
  box-shadow: 0 0 16px rgba(239, 35, 42, 0.35);
}

.ascon-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.ascon-btn {
  padding: 0.42rem 0.8rem;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid rgba(239, 35, 42, 0.45);
  background: rgba(239, 35, 42, 0.14);
  color: #f8fafc;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.ascon-btn:hover {
  background: rgba(239, 35, 42, 0.28);
  border-color: #ef232a;
}

.ascon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 0.9rem;
}

.ascon-field {
  margin-bottom: 0.95rem;
}

.ascon-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.ascon-field label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 0.35rem;
}

.ascon-label-row label {
  margin-bottom: 0;
}

.ascon-hint {
  color: #fca5a5;
  font-weight: 500;
  font-size: 0.8rem;
  margin-left: 0.35rem;
}

.ascon-size-box {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: #94a3b8;
}

.ascon-size-box input {
  width: 78px !important;
  padding: 0.25rem 0.45rem !important;
  font-size: 0.82rem !important;
  text-align: center;
}

.ascon-field input,
.ascon-field textarea {
  width: 100%;
  padding: 0.62rem 0.8rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #0b0d10;
  color: #f8fafc;
  font-family: var(--vp-font-family-mono);
  font-size: 0.86rem;
  line-height: 1.45;
}

.ascon-field input:focus,
.ascon-field textarea:focus {
  outline: none;
  border-color: #ef232a;
}

.ascon-warn {
  margin-bottom: 0.9rem;
  padding: 0.7rem 0.95rem;
  border-radius: 8px;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.55);
  color: #fde68a;
  font-size: 0.86rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.ascon-error {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: rgba(239, 35, 42, 0.16);
  border: 1px solid #ef232a;
  color: #fecaca;
  font-size: 0.9rem;
}

.ascon-error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.ascon-fix-btn {
  padding: 0.32rem 0.72rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  background: rgba(239, 35, 42, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  transition: background 0.15s ease;
}

.ascon-fix-btn:hover {
  background: #ef232a;
}

.ascon-auth-banner {
  padding: 0.7rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 700;
}

.ascon-auth-banner.ok {
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(16, 185, 129, 0.6);
  color: #6ee7b7;
}

.ascon-auth-banner.fail {
  background: rgba(239, 35, 42, 0.18);
  border: 1px solid #ef232a;
  color: #fecaca;
}

.ascon-outputs {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-top: 0.5rem;
}

.ascon-out-block {
  border-radius: 10px;
  background: #0b0d10;
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.ascon-out-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.85rem;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 0.82rem;
  font-weight: 600;
  color: #e2e8f0;
}

.ascon-out-actions {
  display: flex;
  gap: 0.45rem;
}

.ascon-copy {
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  background: rgba(239, 35, 42, 0.2);
  border: 1px solid rgba(239, 35, 42, 0.45);
  color: #ffffff;
  cursor: pointer;
}

.ascon-copy:hover {
  background: #ef232a;
}

.ascon-pre {
  margin: 0;
  padding: 0.75rem 0.85rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  line-height: 1.5;
  color: #e2e8f0;
  white-space: pre-wrap;
  word-break: break-all;
}

.ascon-pre.highlight {
  color: #fca5a5;
  font-weight: 600;
}

.ascon-pre.ok-text {
  color: #6ee7b7;
  font-weight: 600;
}
</style>
