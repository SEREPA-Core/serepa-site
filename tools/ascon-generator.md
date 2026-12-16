# ASCON-128a Ciphertext & Tag Generator

Compute **bit-exact** SEREPA 64-byte **Ciphertext** and 128-bit **Authentication Tag** vectors directly in your browser using SEREPA's **ASCON-128a** configuration (`16`-byte zero associated data, `64`-byte cache-line block, `rev64` key/nonce byte ordering matching the ASCON C reference model).

<AsconGenerator />

## Vector Notes

- **Key (`128`-bit):** Default pre-filled key (`623441e325aad17e60153f911db79090`) is the session key derived by `serepa_key_manager` from the default simulation RoT key.
- **Associated Data (`128`-bit):** Fixed to 16 zero bytes (`0x00...00`) as used by SEREPA's `ascon_core` cache-line engine.
- **Assembly Output:** Formats the ciphertext and metadata (`Nonce` + `Tag`) into 32-bit `.word` directives compatible with `.ciphertext_space` and `.metadata_space` in `serepa.ld`.
