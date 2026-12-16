---
layout: home

hero:
  name: "SEREPA"
  text: "Secure RISC-V Execution via Cache-Line Authentication"
  tagline: "Hardware-enforced confidentiality, integrity, and taint tracking built on 64-bit CVA6 with ASCON-128a."
  actions:
    - theme: brand
      text: Architecture Overview
      link: /architecture/overview
    - theme: alt
      text: ISA & Trackers
      link: /architecture/isa-and-trackers
    - theme: alt
      text: Verification (57/57)
      link: /verification/regression

features:
  - title: Cache-Line ASCON-128a Crypto
    details: Authenticated encryption and decryption at 64-byte D-Cache granularity with overlapped nonce/ciphertext streaming and zero overhead on cache hits.
  - title: Non-Speculative Taint Tracking
    details: Commit-stage 31-bit GPR and 32-bit FPU sensitivity trackers (secure_gprs) plus per-set/way D-Cache sensitivity and dirty tracking (secure_cachelines).
  - title: Hardware Root of Trust & KDF
    details: Dedicated serepa_rot, 12-round ASCON startup Key Manager (serepa_key_manager), and write-once isolated Key Storage (serepa_key_storage) with zero software readback.
  - title: Deterministic Security Traps
    details: Synchronous M-mode traps for sensitive GPR/FPR leaks (mcause 24), unauthorized sensitive cache access (mcause 25), and ASCON tag/bounds failures (mcause 26), plus trap-boundary register scrubbing.
---
