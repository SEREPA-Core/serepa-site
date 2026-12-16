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
      { text: 'Security & Exceptions', link: '/security/exceptions' },
      { text: 'ASCON Generator', link: '/tools/ascon-generator' },
      { text: 'Verification', link: '/verification/regression' }
    ],
    sidebar: [
      {
        text: 'Architecture',
        items: [
          { text: 'System Overview', link: '/architecture/overview' },
          { text: 'ISA & Taint Trackers', link: '/architecture/isa-and-trackers' },
          { text: 'Key Management & RoT', link: '/architecture/key-management' },
          { text: 'Memory Map & Metadata', link: '/architecture/memory-and-metadata' }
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
          { text: 'ASCON-128a CT & Tag Generator', link: '/tools/ascon-generator' }
        ]
      },
      {
        text: 'Verification',
        items: [
          { text: 'Simulation & Regression', link: '/verification/regression' }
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
      message: 'SEREPA — Secure RISC-V Edge Processor Architecture',
      copyright: 'SEREPA-Core'
    }
  }
})
EOF
