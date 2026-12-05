import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './tokens.css'
import HomePage from './HomePage.vue'
import PluginCompare from './PluginCompare.vue'
import PluginRelease from './PluginRelease.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Vue の本番の既定（描画中の例外をログに出すだけ）は採らない。描けなかったページが壊れた HTML のままビルドを通る
    // ブラウザでも投げる案は採らない。1 つの部品の例外でページ全体が止まる
    if (import.meta.env.SSR) app.config.throwUnhandledErrorInProduction = true
    app.component('HomePage', HomePage)
    app.component('PluginCompare', PluginCompare)
    app.component('PluginRelease', PluginRelease)
  },
} satisfies Theme
