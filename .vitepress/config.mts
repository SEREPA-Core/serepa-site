import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SEREPA',
  description: 'Hardware-Enforced Confidential Execution & Cache-Line Authentication for RISC-V CVA6',
  base: '/serepa-site/',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Architecture', link: '/architecture/overview' },
      { text: 'ISA & Trackers', link: '/architecture/isa-and-trackers' },
      { text: 'Exceptions', link: '/security/exceptions' },
      { text: 'Verification', link: '/verification/regression' }
    ],

    sidebar: [
      {
        text: 'Architecture',
        items: [
          { text: 'Overview & Threat Model', link: '/architecture/overview' },
          { text: 'ISA Extensions & Trackers', link: '/architecture/isa-and-trackers' },
          { text: 'Root of Trust & Key Management', link: '/architecture/key-management' },
          { text: 'Memory Map & ASCON Metadata', link: '/architecture/memory-and-metadata' }
        ]
      },
      {
        text: 'Security Enforcement',
        items: [
          { text: 'Synchronous Exceptions (mcause 24–27)', link: '/security/exceptions' }
        ]
      },
      {
        text: 'Verification',
        items: [
          { text: 'VCS & Verilator Regression (57/57)', link: '/verification/regression' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/SEREPA-Core/serepa-site' }
    ],

    search: {
      provider: 'local'
    },

    footer: {
      message: 'SEREPA RISC-V Security Architecture (CVA6 + ASCON-128a)',
      copyright: 'SEREPA Project Documentation'
    }
  }
})
