// Project: SEREPA
// File: .vitepress/theme/index.ts
// Component / Stage: VitePress Theme
// Description: Registers SEREPA dark theme and interactive Vue components.
// Author: Mohammad Ismael

import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import AsconGenerator from './components/AsconGenerator.vue'
import SerepaInstructionCodec from './components/SerepaInstructionCodec.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AsconGenerator', AsconGenerator)
    app.component('SerepaInstructionCodec', SerepaInstructionCodec)
  }
} satisfies Theme
