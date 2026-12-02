export type PluginEntry = {
  /** 開閉キーの文字（Alt と一緒に押す 1 文字） */
  key: string
  /** 名前を改行してよい位置で分けたもの。つなげると正式名になる */
  nameParts: string[]
  /** base を含まないサイト内パス */
  link: string
  /** トップページに出す 1 行の説明 */
  what: string
}

export const plugins: readonly PluginEntry[] = [
  {
    key: 'N',
    nameParts: ['AdvWindow', 'Custom'],
    link: '/plugins/adv-window-custom',
    what: 'ADV のウィンドウと選択肢を、ノベルゲーム風にする',
  },
  {
    key: 'F',
    nameParts: ['Field', 'Tweaks'],
    link: '/plugins/field-tweaks',
    what: '地面を高解像度にし、影の縞と朝夕の空の濁りを消し、海に波を重ねる',
  },
  {
    key: 'T',
    nameParts: ['First', 'Person'],
    link: '/plugins/first-person',
    what: 'ADV とフィールドを、主人公の目線で見る',
  },
  {
    key: 'M',
    nameParts: ['MToon', 'Maid'],
    link: '/plugins/mtoon-maid',
    what: 'キャラのシェーダーを MToon にして、影・リム・輪郭線を調整する',
  },
  {
    key: 'P',
    nameParts: ['Post', 'Effects'],
    link: '/plugins/post-effects',
    what: '40 種類以上のポストエフェクトを掛け、プリセットに保存する',
  },
]
