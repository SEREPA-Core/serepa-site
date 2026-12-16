# ASCON-128a Encryption & Decryption Generator

Compute **bit-exact** **ASCON-128a** Ciphertext, Plaintext, and 128-bit Authentication Tag vectors directly in your browser (matching `/home/mismail/mismael/ASCON/RM` and SEREPA's `rev64` key/nonce byte ordering).

- **SEREPA Standard Defaults:** `128`-bit Session Key (`623441e325aad17e60153f911db79090`), `128`-bit Nonce, `16`-byte all-zero Associated Data (`0x00...00`), and `64`-byte cache-line Plaintext/Ciphertext.
- **Custom Sizes & AD:** You may adjust the byte size of Associated Data and Plaintext/Ciphertext to test general ASCON-128a vectors; the tool automatically notifies you when an input size or AD differs from what SEREPA hardware supports.

<AsconGenerator />
