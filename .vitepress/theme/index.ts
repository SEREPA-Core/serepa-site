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
