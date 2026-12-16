---
layout: home

hero:
  name: "SEREPA"
  text: "Secure RISC-V Edge Processor Architecture"
  tagline: "Hardware-enforced confidentiality, integrity, and non-speculative taint tracking built on 64-bit CVA6 with ASCON-128a."
  image:
    src: /images/serepa_processor_logo.jpeg
    alt: SEREPA Processor Logo
  actions:
    - theme: brand
      text: Architecture Overview
      link: /architecture/overview
    - theme: alt
      text: ASCON-128a Generator
      link: /tools/ascon-generator
    - theme: alt
      text: Register Taint Simulator
      link: /tools/taint-simulator
    - theme: alt
      text: Cache & FSM Simulator
      link: /tools/cache-fsm-simulator
    - theme: alt
      text: SEREPA RTL Repository
      link: https://github.com/SEREPA-Core/SEREPA

features:
  - title: Cache-Line ASCON-128a Crypto
    details: Authenticated encryption and decryption at 64-byte D-Cache granularity with overlapped nonce/ciphertext streaming and zero crypto overhead on cache hits.
  - title: Three-Stage Register Protection
    details: Decode-stage Security Management Unit (serepa_smu), Issue-stage AND read-port gating, and Commit-stage non-speculative GPR/FPR taint tracking (secure_gprs).
  - title: Hardware Root of Trust & KDF
    details: Dedicated serepa_rot, 12-round ASCON startup Key Manager (serepa_key_manager), and write-once isolated Key Storage (serepa_key_storage) with zero software readback.
  - title: Deterministic Security Traps
    details: Synchronous M-mode traps for sensitive GPR/FPR leaks (mcause 24), unauthorized sensitive cache access (mcause 25), and ASCON tag/bounds failures (mcause 26), plus trap-boundary register scrubbing.
---

<div class="serepa-diagram-frame">
  <img src="/images/SEREPA_MIC_ARCH.gif" alt="SEREPA Microarchitecture" />
  <div class="serepa-diagram-caption">
    SEREPA Microarchitecture: CVA6 64-bit pipeline, non-speculative taint tracking, and ASCON-128a D-Cache security controller.
  </div>
</div>
