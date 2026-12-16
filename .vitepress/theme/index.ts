// Project: SEREPA
// File: .vitepress/theme/index.ts
// Component / Stage: VitePress Theme
// Description: Registers SEREPA dark theme and all Interactive Tools Vue components.
// Author: Mohammad Ismael

import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import AsconGenerator from './components/AsconGenerator.vue'
import SerepaInstructionCodec from './components/SerepaInstructionCodec.vue'
import RegisterTaintSim from './components/RegisterTaintSim.vue'
import CacheFsmSim from './components/CacheFsmSim.vue'
import RotSessionKeySim from './components/RotSessionKeySim.vue'
import SerepaFullDemo from './components/SerepaFullDemo.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AsconGenerator', AsconGenerator)
    app.component('SerepaInstructionCodec', SerepaInstructionCodec)
    app.component('RegisterTaintSim', RegisterTaintSim)
    app.component('CacheFsmSim', CacheFsmSim)
    app.component('RotSessionKeySim', RotSessionKeySim)
    app.component('SerepaFullDemo', SerepaFullDemo)
  }
} satisfies Theme
