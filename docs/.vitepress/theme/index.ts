import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HomeScene from './HomeScene.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeScene', HomeScene)
  },
} satisfies Theme
