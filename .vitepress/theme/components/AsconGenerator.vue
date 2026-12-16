<script setup lang="ts">
import { computed, ref } from 'vue'

const DEFAULT_KEY = '623441e325aad17e60153f911db79090'
const DEFAULT_NONCE = 'd675e55363a5f56315239d1cc4a2df02'
const DEFAULT_PT =
  '00112233445566778899aabbccddeeff' +
  'a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5' +
  'a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5' +
  'a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5'

const keyInput = ref(DEFAULT_KEY)
const nonceInput = ref(DEFAULT_NONCE)
const ptInput = ref(DEFAULT_PT)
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

function loadLE64(bytes: Uint8Array, offset: number): bigint {
  let v = 0n
  for (let i = 0; i < 8; i++) {
    v |= BigInt(bytes[offset + i]) << BigInt(8 * i)
  }
  return v
}

function storeLE64(w: bigint, out: Uint8Array, offset: number) {
  for (let i = 0; i < 8; i++) {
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

function ascon128aSerepa(keyHex: string, nonceHex: string, ptHex: string) {
  const kRev = rev64(hexToBytes(keyHex))
  const nRev = rev64(hexToBytes(nonceHex))
  const m = hexToBytes(ptHex)

  const k0 = loadLE64(kRev, 0)
  const k1 = loadLE64(kRev, 8)
  const n0 = loadLE64(nRev, 0)
  const n1 = loadLE64(nRev, 8)

  const s = [0x00001000808c0001n, k0, k1, n0, n1]
  permute(s, 12)
  s[3] ^= k0
  s[4] ^= k1

  // 16-byte all-zero Associated Data
  permute(s, 8)
  s[0] ^= 1n
  permute(s, 8)

  // Domain separation
  s[4] ^= 0x80n << 56n

  // 64-byte plaintext (4 x 16-byte blocks)
  const ct = new Uint8Array(64)
  for (let blk = 0; blk < 64; blk += 16) {
    const m0 = loadLE64(m, blk)
    const m1 = loadLE64(m, blk + 8)
    s[0] ^= m0
    s[1] ^= m1
    storeLE64(s[0], ct, blk)
    storeLE64(s[1], ct, blk + 8)
    permute(s, 8)
  }
  s[0] ^= 1n

  // Finalization
  s[2] ^= k0
  s[3] ^= k1
  permute(s, 12)
  s[3] ^= k0
  s[4] ^= k1

  const tag = new Uint8Array(16)
  storeLE64(s[3], tag, 0)
  storeLE64(s[4], tag, 8)

  return {
    ctBytes: ct,
    tagBytes: tag,
    nonceBytes: hexToBytes(nonceHex),
    ctHex: bytesToHex(ct),
    tagHex: bytesToHex(tag)
  }
}

const validation = computed(() => {
  const k = cleanHex(keyInput.value)
  const n = cleanHex(nonceInput.value)
  const p = cleanHex(ptInput.value)

  const isHex = (s: string) => /^[0-9a-f]*$/.test(s)
  if (!isHex(k) || k.length !== 32) {
    return { ok: false, error: `Key must be exactly 128 bits (32 hex characters). Currently ${k.length} hex chars.` }
  }
  if (!isHex(n) || n.length !== 32) {
    return { ok: false, error: `Nonce must be exactly 128 bits (32 hex characters). Currently ${n.length} hex chars.` }
  }
  if (!isHex(p) || p.length !== 128) {
    return { ok: false, error: `Plaintext must be exactly 64 bytes (128 hex characters). Currently ${p.length} hex chars.` }
  }
  return { ok: true, k, n, p }
})

const result = computed(() => {
  if (!validation.value.ok) return null
  const out = ascon128aSerepa(validation.value.k!, validation.value.n!, validation.value.p!)
  const ctWords = packWordsBE32(out.ctBytes)
  const nonceWords = packWordsBE32(out.nonceBytes)
  const tagWords = packWordsBE32(out.tagBytes)
  const asmSnippet =
    `# .ciphertext_space (64 bytes = 16 x 32-bit words)\n` +
    `.word ${ctWords.slice(0, 8).join(', ')}\n` +
    `.word ${ctWords.slice(8, 16).join(', ')}\n\n` +
    `# .metadata_space (32 bytes = 4 Nonce words + 4 Tag words)\n` +
    `.word ${nonceWords.join(', ')}\n` +
    `.word ${tagWords.join(', ')}`
  return {
    ctHex: out.ctHex,
    tagHex: out.tagHex,
    asmSnippet
  }
})

function loadReference() {
  keyInput.value = DEFAULT_KEY
  nonceInput.value = DEFAULT_NONCE
  ptInput.value = DEFAULT_PT
}

function randomizeNonce() {
  const arr = new Uint8Array(16)
  crypto.getRandomValues(arr)
  nonceInput.value = bytesToHex(arr)
}

function zeroPadPlaintext() {
  let p = cleanHex(ptInput.value).replace(/[^0-9a-f]/g, '')
  if (p.length < 128) {
    p = p.padEnd(128, '0')
  } else if (p.length > 128) {
    p = p.slice(0, 128)
  }
  ptInput.value = p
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
    <div class="ascon-toolbar">
      <button type="button" class="ascon-btn secondary" @click="loadReference">
        Load SEREPA Reference Vector
      </button>
      <button type="button" class="ascon-btn secondary" @click="randomizeNonce">
        Random 128-bit Nonce
      </button>
      <button type="button" class="ascon-btn secondary" @click="zeroPadPlaintext">
        Pad/Trim Plaintext to 64B
      </button>
    </div>

    <div class="ascon-field">
      <label for="ascon-key">Session Key (128-bit / 32 hex chars)</label>
      <input id="ascon-key" v-model="keyInput" type="text" spellcheck="false" />
    </div>

    <div class="ascon-field">
      <label for="ascon-nonce">Nonce (128-bit / 32 hex chars)</label>
      <input id="ascon-nonce" v-model="nonceInput" type="text" spellcheck="false" />
    </div>

    <div class="ascon-field">
      <label for="ascon-pt">Plaintext Cache Line (64 bytes / 128 hex chars)</label>
      <textarea id="ascon-pt" v-model="ptInput" rows="3" spellcheck="false" />
    </div>

    <div v-if="!validation.ok" class="ascon-error">
      {{ validation.error }}
    </div>

    <div v-else-if="result" class="ascon-outputs">
      <div class="ascon-out-block">
        <div class="ascon-out-header">
          <span>Ciphertext (64 bytes / 512 bits)</span>
          <button type="button" class="ascon-copy" @click="copyText('ct', result.ctHex)">
            {{ copiedField === 'ct' ? 'Copied' : 'Copy CT' }}
          </button>
        </div>
        <pre class="ascon-pre">{{ result.ctHex }}</pre>
      </div>

      <div class="ascon-out-block">
        <div class="ascon-out-header">
          <span>Authentication Tag (128 bits)</span>
          <button type="button" class="ascon-copy" @click="copyText('tag', result.tagHex)">
            {{ copiedField === 'tag' ? 'Copied' : 'Copy Tag' }}
          </button>
        </div>
        <pre class="ascon-pre highlight">{{ result.tagHex }}</pre>
      </div>

      <div class="ascon-out-block">
        <div class="ascon-out-header">
          <span>SEREPA Assembly (.ciphertext_space & .metadata_space)</span>
          <button type="button" class="ascon-copy" @click="copyText('asm', result.asmSnippet)">
            {{ copiedField === 'asm' ? 'Copied' : 'Copy .word' }}
          </button>
        </div>
        <pre class="ascon-pre">{{ result.asmSnippet }}</pre>
      </div>
    </div>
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

.ascon-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1rem;
}

.ascon-btn {
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  font-size: 0.85rem;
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

.ascon-field {
  margin-bottom: 1rem;
}

.ascon-field label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #cbd5e1;
  margin-bottom: 0.35rem;
}

.ascon-field input,
.ascon-field textarea {
  width: 100%;
  padding: 0.65rem 0.8rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #0b0d10;
  color: #f8fafc;
  font-family: var(--vp-font-family-mono);
  font-size: 0.88rem;
  line-height: 1.45;
}

.ascon-field input:focus,
.ascon-field textarea:focus {
  outline: none;
  border-color: #ef232a;
}

.ascon-error {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: rgba(239, 35, 42, 0.16);
  border: 1px solid #ef232a;
  color: #fecaca;
  font-size: 0.9rem;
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
</style>
