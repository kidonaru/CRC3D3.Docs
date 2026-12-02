import { defineConfig } from 'vitepress'

// 固定値だけにはしない。リポジトリ名を変えると GitHub Pages の URL とずれる
const base = process.env.BASE_PATH ?? '/CRC3D3.Docs/'

const plugins = [
  { text: 'AdvWindowCustom', link: '/plugins/adv-window-custom' },
  { text: 'FieldTweaks', link: '/plugins/field-tweaks' },
  { text: 'FirstPerson', link: '/plugins/first-person' },
  { text: 'MToonMaid', link: '/plugins/mtoon-maid' },
  { text: 'PostEffects', link: '/plugins/post-effects' },
]

export default defineConfig({
  lang: 'ja-JP',
  title: 'CRC3D3 Plugins',
  description: 'カスタムロマンスシティ3D3（CRC 3D 3）向け BepInEx プラグインの導入と使い方',
  base,
  cleanUrls: true,
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&display=swap' }],
  ],
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'はじめに', link: '/guide/bepinex' },
      { text: 'プラグイン', items: plugins },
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
      { text: 'プラグイン', items: plugins },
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
