import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SEREPA',
  description: 'Secure RISC-V Edge Processor Architecture — Hardware-Enforced Confidentiality & Integrity',
  base: '/serepa-site/',
  cleanUrls: true,
  appearance: 'force-dark',
  head: [
    ['link', { rel: 'icon', type: 'image/jpeg', href: '/serepa-site/images/serepa_processor_logo.jpeg' }]
  ],
  themeConfig: {
    logo: '/images/serepa_processor_logo.jpeg',
    siteTitle: 'SEREPA',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Architecture', link: '/architecture/overview' },
      { text: 'Security Policy', link: '/security/exceptions' },
      {
        text: 'Interactive Tools',
        items: [
          { text: 'ASCON-128a CT & Tag Generator', link: '/tools/ascon-generator' },
          { text: 'LENC* / SENC* Instruction Codec', link: '/tools/instruction-codec' },
          { text: '3-Stage Register Taint Simulator', link: '/tools/taint-simulator' },
          { text: 'Dual-FSM Cache & WB_EVICT Simulator', link: '/tools/cache-fsm-simulator' },
          { text: 'RoT & Session Key Derivation Generator', link: '/tools/rot-session-key' },
          { text: 'Full SEREPA Live Demo', link: '/tools/full-demo' }
        ]
      },
      { text: 'Full Demo', link: '/tools/full-demo' }
    ],
    sidebar: [
      {
        text: 'Architecture',
        items: [
          { text: 'Overview & Threat Model', link: '/architecture/overview' },
          { text: 'ISA & 3-Stage Trackers', link: '/architecture/isa-and-trackers' },
          { text: 'Key Management & PRNG', link: '/architecture/key-management' },
          { text: 'Cache, Metadata & Dual-FSM ASCON', link: '/architecture/memory-and-metadata' }
        ]
      },
      {
        text: 'Security Policy',
        items: [
          { text: 'SEREPA Exceptions (24-27)', link: '/security/exceptions' }
        ]
      },
      {
        text: 'Interactive Tools',
        items: [
          { text: 'ASCON-128a CT & Tag Generator', link: '/tools/ascon-generator' },
          { text: 'LENC* / SENC* Instruction Codec', link: '/tools/instruction-codec' },
          { text: '3-Stage Register Taint Simulator', link: '/tools/taint-simulator' },
          { text: 'Dual-FSM Cache & WB_EVICT Simulator', link: '/tools/cache-fsm-simulator' },
          { text: 'RoT & Session Key Derivation Generator', link: '/tools/rot-session-key' },
          { text: 'Full SEREPA Live Demo', link: '/tools/full-demo' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    footer: {
      message: 'SEREPA — Secure RISC-V Edge Processor Architecture',
      copyright: 'SEREPA-Core'
    }
  }
})
