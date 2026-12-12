import { defineConfig } from 'vitepress'
import { pluginCardFile, pluginName, plugins } from './plugins'

// 固定値だけにはしない。リポジトリ名を変えると GitHub Pages の URL とずれる
const base = process.env.BASE_PATH ?? '/CRC3D3.Docs/'
// 固定値だけにはしない。独自ドメインに移すと og:url と og:image が古いドメインを指す
const origin = process.env.SITE_ORIGIN ?? 'https://kidonaru.github.io'

/** リンクを貼ったときに出すカード画像。`npm run card`（scripts/card/render.mjs）がこの寸法で docs/public に書き出す */
const cardSize = { width: 1200, height: 630 }
const siteCard = {
  file: 'card.jpg',
  alt: 'ゲーム画面の左半分をプラグインのオフ、右半分をオンで並べた比較と、サイト名 CRC3D3 Plugins',
}
const cardFor = (path: string) => {
  const plugin = plugins.find((entry) => entry.link === `/${path}`)
  if (!plugin) return siteCard
  return { file: pluginCardFile(plugin), alt: `${pluginName(plugin)}。${plugin.shot.off ? 'オフとオンの比較。' : ''}${plugin.shot.alt}` }
}

const pluginLinks = plugins.map((plugin) => ({ text: pluginName(plugin), link: plugin.link }))

export default defineConfig({
  lang: 'ja-JP',
  title: 'CRC3D3 Plugins',
  description: 'カスタムロマンスシティ3D3（CRC 3D 3）向け BepInEx プラグインの導入と使い方',
  base,
  cleanUrls: true,
  lastUpdated: true,
  // '/favicon.ico' とは書かない。head の href には base が付かず、GitHub Pages のサブパスで 404 になる
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: 'any' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
  ],
  transformHead(ctx) {
    const path = ctx.page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ctx.siteConfig.cleanUrls ? '' : '.html')
    const card = cardFor(path)
    return [
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: ctx.siteData.title }],
      ['meta', { property: 'og:title', content: ctx.title }],
      ['meta', { property: 'og:description', content: ctx.description }],
      ['meta', { property: 'og:url', content: `${origin}${base}${path}` }],
      ['meta', { property: 'og:image', content: `${origin}${base}${card.file}` }],
      ['meta', { property: 'og:image:width', content: String(cardSize.width) }],
      ['meta', { property: 'og:image:height', content: String(cardSize.height) }],
      ['meta', { property: 'og:image:alt', content: card.alt }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ]
  },
  themeConfig: {
    nav: [
      { text: 'はじめに', link: '/guide/bepinex' },
      { text: 'プラグイン', items: pluginLinks },
      { text: '開発者向け', link: '/dev/dev-bridge' },
    ],
    sidebar: [
      {
        text: 'はじめに',
        items: [
          { text: 'BepInEx の導入', link: '/guide/bepinex' },
          { text: 'プラグインの導入・更新・削除', link: '/guide/install-plugin' },
          { text: 'うまく動かないとき', link: '/guide/troubleshooting' },
        ],
      },
      { text: 'プラグイン', items: pluginLinks },
      {
        text: '開発者向け',
        items: [{ text: 'DevBridge', link: '/dev/dev-bridge' }],
      },
      {
        text: 'その他',
        items: [{ text: '規約・ライセンス', link: '/terms' }],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/kidonaru' }],
    outline: { level: [2, 3], label: 'このページの内容' },
    docFooter: { prev: '前のページ', next: '次のページ' },
    lastUpdated: { text: '最終更新' },
    darkModeSwitchLabel: '外観',
    sidebarMenuLabel: 'メニュー',
    returnToTopLabel: 'ページの先頭へ',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '検索', buttonAriaLabel: '検索' },
          modal: {
            noResultsText: '見つかりませんでした',
            resetButtonTitle: 'リセット',
            footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' },
          },
        },
      },
    },
  },
})
