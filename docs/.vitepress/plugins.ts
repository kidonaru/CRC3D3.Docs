export type PluginEntry = {
  /** 初期設定の操作キー */
  key: string
  /** 名前を改行してよい位置で分けたもの。つなげると正式名になる */
  nameParts: string[]
  /** base を含まないサイト内パス */
  link: string
  /** GitHub Releases の最新版。リリースのたびに書き換える */
  release: {
    /** タグ名（例 `v0.3.0`） */
    version: string
    /** 公開日（日本時間、`YYYY-MM-DD`） */
    date?: string
  }
  /** トップページに出す 1 行の説明 */
  what: string
  /** トップページと専用ページの画像 */
  shot: {
    /** 比較するときだけオフの画像を指定する */
    off?: string
    /** プラグインがオンの画像。base を含まないサイト内パス */
    on: string
    /** 画像の代替テキスト */
    alt: string
  }
}

/** 公開日を `2026/12/05` の形で返す */
export const releaseDate = (plugin: PluginEntry) => plugin.release.date?.replaceAll('-', '/') ?? ''

/** プラグインの正式名（例 `AdvWindowCustom`）を返す */
export const pluginName = (plugin: PluginEntry) => plugin.nameParts.join('')

/** リンクを貼ったときに出すプラグインのカード画像。docs/public からの相対パス */
export const pluginCardFile = (plugin: PluginEntry) => `card/${plugin.link.split('/').at(-1)}.jpg`

/** プラグインの一覧。この並び順のままサイドバーとトップページに出る */
export const plugins: readonly PluginEntry[] = [
  {
    key: 'Alt+P',
    nameParts: ['Post', 'Effects'],
    link: '/plugins/post-effects',
    release: { version: 'v0.5.0', date: '2026-12-23' },
    what: '40 種類以上のポストエフェクトを掛け、プリセットに保存する',
    shot: {
      off: '/home/post-effects-off.webp',
      on: '/home/post-effects-on.webp',
      alt: '観覧車の脇を延びる大通り。オンでは道の先が空色にかすみ、明るい部分がほのかに光って、全体が柔らかい色調になる',
    },
  },
  {
    key: 'Alt+F',
    nameParts: ['Field', 'Tweaks'],
    link: '/plugins/field-tweaks',
    release: { version: 'v0.4.0', date: '2026-12-26' },
    what: '空や海、地面の見た目を調整する。屋外の見えない壁を通り抜ける',
    shot: {
      off: '/home/field-tweaks-off.webp',
      on: '/home/field-tweaks-on.webp',
      alt: '島の海辺の同じ景色。オフは海面が平坦な水色一色で、オンは波の陰影と空の映り込みが海面全体に広がる',
    },
  },
  {
    key: 'Alt+O',
    nameParts: ['Perf', 'Tweaks'],
    link: '/plugins/perf-tweaks',
    release: { version: 'v0.1.1', date: '2026-12-19' },
    what: '見えていない物や遠くの小さな物の処理を減らして、フィールドを軽くする',
    shot: {
      off: '/home/perf-tweaks-off.webp',
      on: '/home/perf-tweaks-on.webp',
      alt: '夜の広場を真上から見た図。カメラに映る範囲の中で、物陰で見えない物がオフでは塗られ、オンでは輪郭だけになり描かれない',
    },
  },
  {
    key: 'Alt+T',
    nameParts: ['First', 'Person'],
    link: '/plugins/first-person',
    release: { version: 'v0.1.2', date: '2026-12-19' },
    what: 'ADV とフィールドを、主人公の目線で見る',
    shot: {
      off: '/home/first-person-off.webp',
      on: '/home/first-person-on.webp',
      alt: 'オフは主人公の肩越しの三人称視点、オンは主人公の目の高さから正面のキャラを見る一人称視点',
    },
  },
  {
    key: 'Alt+N',
    nameParts: ['AdvWindow', 'Custom'],
    link: '/plugins/adv-window-custom',
    release: { version: 'v0.1.0', date: '2026-12-03' },
    what: 'ADV のウィンドウと選択肢を、ノベルゲーム風にする',
    shot: {
      off: '/home/adv-window-custom-off.webp',
      on: '/home/adv-window-custom-on.webp',
      alt: '同じ台詞のメッセージウィンドウ。オフは枠付きの箱、オンは画面下の半透明の帯に縁取り文字と大きな名前が乗る',
    },
  },
  {
    key: 'Alt+M',
    nameParts: ['MToon', 'Maid'],
    link: '/plugins/mtoon-maid',
    release: { version: 'v0.2.1', date: '2026-12-14' },
    what: 'キャラのシェーダーを MToon にして、影・リム・輪郭線を調整する',
    shot: {
      off: '/home/mtoon-maid-off.webp',
      on: '/home/mtoon-maid-on.webp',
      alt: '同じキャラのバストアップ。オンでは MToon の陰影と輪郭線になり、瞳に影とハイライトが重なる',
    },
  },
  {
    key: 'Space / B',
    nameParts: ['Field', 'Jump'],
    link: '/plugins/field-jump',
    release: { version: 'v0.10.0', date: '2026-12-26' },
    what: '段差をジャンプで越える。電動キックボードで同行メイドと二人乗りする',
    shot: {
      on: '/home/field-jump.webp',
      alt: '観覧車を背に、メイドが脚を前後に伸ばしてジャンプする様子を横から見たゲーム画面',
    },
  },
  {
    key: 'Alt+I',
    nameParts: ['Mod', 'Item', 'Explorer'],
    link: '/plugins/mod-item-explorer',
    release: { version: 'v0.1.1', date: '2026-12-19' },
    what: 'フィールドに小道具や背景を置き、配置をプリセットに保存する',
    shot: {
      on: '/home/mod-item-explorer.webp',
      alt: 'ホテルの前に置いたハロウィンの撮影ブースと人形。左に公式や Mod などのカテゴリ、右に配置したモデルの親子関係と位置や回転の設定',
    },
  },
]

/**
 * Markdown のページ（`page.relativePath`）に対応するプラグインを返す。
 * 対応が無いときは例外を投げ、ビルドを失敗させる。`caller` は例外の文言に出す部品名
 */
export const pluginForPage = (relativePath: string, caller: string): PluginEntry => {
  const link = '/' + relativePath.replace(/\.md$/, '')
  const found = plugins.find((entry) => entry.link === link)
  // 対応が無いときに何も出さない案は採らない。置き場所の誤りや plugins.ts への書き忘れに誰も気づけない
  if (!found) throw new Error(`${caller}: ${relativePath} に対応するプラグインが plugins.ts に無い（link が ${link} の項目を探した）`)
  return found
}
