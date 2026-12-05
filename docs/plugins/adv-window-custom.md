# AdvWindowCustom

ADV のメッセージウィンドウと選択肢の見た目を、ノベルゲーム風に変えます。

<PluginCompare />

- 画面下に、横いっぱいの半透明の帯を敷きます。帯の上端は透明へぼけます
- 本文は白文字に暗い縁取りで出します
- 名前は枠を消し、帯の上に大きめの縁取り文字で出します。上半分が白、下端がゲームの話者別の色になるグラデーションです
- フォントを源ノ角ゴシック（Source Han Sans JP）に変えます
- 選択肢は画面中央に縦に並べます。下地は左右の端が透明へぼける薄い白、文字は縁取りつきの白です

対象は通常の ADV ウィンドウと選択肢です。バックログと、吹き出し型や動画風のウィンドウは変えません。

| | |
|---|---|
| 開閉キー | `Alt+N` |
| 最新版 | <PluginRelease /> |
| ダウンロード | [Releases](https://github.com/kidonaru/CRC3D3.AdvWindowCustom/releases) |
| 設定ファイル | `BepInEx\config\CRC3D3.AdvWindowCustom.cfg` |

## 導入

[Releases](https://github.com/kidonaru/CRC3D3.AdvWindowCustom/releases) から zip をダウンロードし、ゲームを終了した状態で、zip の中身を**ゲームフォルダ**（`CRC 3D 3.exe` があるフォルダ）へそのまま展開します。次のように置かれます。

```
（ゲームフォルダ）\BepInEx\plugins\CRC3D3.AdvWindowCustom\
├── CRC3D3.AdvWindowCustom.dll
└── fonts\
```

## 使い方

`Alt+N` で設定ウィンドウを開閉します。ADV を含む、どの場面でも開けます。

- 変更はすぐ画面に反映され、設定ファイルに保存されます。スライダーはドラッグを終えたときにまとめて保存します
- ウィンドウや、色・フォントのポップアップの上の操作では ADV は進みません
- 入力欄に入力している間は、ゲームのキー操作が止まります
- 「全体」タブの「すべての見た目を既定に戻す」で、見た目の設定をまとめて既定値に戻せます。押すと確認が出ます。開閉キー、ウィンドウの位置と倍率は戻りません

ゲーム内コンフィグの「メッセージウィンドウの透明度」は、帯の濃さにそのまま掛かります。

::: tip 長い台詞が切れないように
既定の文字サイズ・幅・行間は、元のウィンドウと同じ文字数（3 行で約 96 文字）が収まるように決めています。文字を大きくする・幅を狭める・フォントを変えるときは、長い台詞が途中で切れないか確認してください。
:::

## フォント

`fonts` フォルダの `.otf` / `.ttf` を、設定の `FontFile` にファイル名で指定して使えます。

- 指定したファイルが無い・読めないときは、警告をログに出してゲームのフォントで表示します
- フォントに収録されていない文字も、ゲームのフォントで表示します
- 同梱の源ノ角ゴシックは SIL Open Font License 1.1 で配布されています（`fonts\SourceHanSansJP-LICENSE.txt`）

## 設定

ウィンドウで変えられる項目は、すべて設定ファイルにも入っています。ゲームの起動中に設定ファイルを保存すると、1 秒ほどで画面へ反映されます。

長さと位置は、画面を 1920×1080 としたときの値です。色は `RRGGBBAA` で書きます。

::: details 設定項目の一覧
| セクション | キー | 既定 | 内容 |
|---|---|---|---|
| General | Enabled | true | false にすると、ウィンドウも選択肢も元の見た目に戻し、テキスト送りの効果音も鳴らす |
| Window | ToggleKey | Alt+N | ウィンドウを開閉するキー。読めない値や、修飾キーだけ・Enter・マウスのボタンの値のときは既定のキーを使う |
| Window | UIScale | 1 | ウィンドウの表示倍率（0.5〜3） |
| Window | X / Y | -1 | ウィンドウの位置。負なら右寄せで開く |
| Window | Width / Height | -1 | ウィンドウの大きさ。負なら 360 × 480 |
| Band | Color | FFFFFF8C | 帯の色。アルファは帯の濃さ |
| Band | Height | 240 | 帯の高さ |
| Band | FadeRatio | 0.3 | 帯の上端が透明へぼける範囲（帯の高さに対する割合、0〜1） |
| Message | FontFile | SourceHanSansJP-Bold.otf | 本文のフォント。空にするとゲームのフォント |
| Message | FontSize | 36 | 本文の文字サイズ |
| Message | Width | 1200 | 本文の表示幅（画面中央に置く） |
| Message | Height | 160 | 本文の表示高さ。はみ出た行は表示されない |
| Message | BottomOffset | 32 | 画面下端から本文の下端までの距離 |
| Message | LineSpacing | -25 | 本文の行間の調整（0 でフォント既定の行間） |
| Message | UseTalkerColor | false | true にすると、本文にゲームの話者別の色を使う |
| Message | AdvanceSound | false | true にすると、クリックや Enter でテキストを送るときにゲームの効果音を鳴らす |
| Message | TextColor | FFFFFFFF | 本文の文字色 |
| Message | OutlineColor | 281914FF | 本文の縁取りの色 |
| Message | OutlineWidth | 0.1 | 本文の縁取りの太さ（0〜0.5） |
| Message | ShadowEnabled | true | 本文の文字に影を付ける |
| Message | ShadowColor | 281914FF | 本文の影の色。アルファは影の濃さ |
| Message | ShadowOffsetX / Y | 1.5 | 本文の影の右・下方向へのずれ（-20〜20） |
| Message | ShadowSoftness | 0 | 本文の影のぼかし（0〜1） |
| Message | ShadowSpread | 0 | 本文の影の広がり（-0.5〜0.5） |
| Name | FontFile | SourceHanSansJP-Heavy.otf | 名前のフォント。空にするとゲームのフォント |
| Name | FontSize | 44 | 名前の文字サイズ |
| Name | OffsetX | -40 | 本文の左端から名前の左端までの横方向の距離 |
| Name | OffsetY | 250 | 画面下端から名前の中心までの距離 |
| Name | TextColor | FFFFFFFF | 名前の文字色。グラデーションのときは上側の元になる色 |
| Name | TalkerGradient | true | 名前を上から下へのグラデーションにする。下端はゲームの話者別の色 |
| Name | GradientWhiteRatio | 0.3 | グラデーションで上端の色のままにする範囲（0〜1） |
| Name | GradientTopStrength | 0.15 | 上端に混ぜる話者別の色の強さ（0〜1） |
| Name | GradientStrength | 0.6 | 下端に出す話者別の色の強さ（0〜1） |
| Name | OutlineColor | 000000FF | 名前の縁取りの色 |
| Name | OutlineTalkerTint | 0.35 | 縁取りに混ぜる話者別の色の割合（0〜1） |
| Name | OutlineWidth | 0.15 | 名前の縁取りの太さ（0〜0.5） |
| Name | ShadowEnabled | true | 名前の文字に影を付ける |
| Name | ShadowColor | 000000FF | 名前の影の色 |
| Name | ShadowTalkerTint | 0.35 | 影に混ぜる話者別の色の割合（0〜1） |
| Name | ShadowOffsetX / Y | 3 | 名前の影の右・下方向へのずれ（-20〜20） |
| Name | ShadowSoftness | 0 | 名前の影のぼかし（0〜1） |
| Name | ShadowSpread | 0 | 名前の影の広がり（-0.5〜0.5） |
| Choices | Enabled | true | false にすると、選択肢だけ元の見た目に戻す |
| Choices | FontFile | SourceHanSansJP-Bold.otf | 選択肢のフォント。空にするとゲームのフォント |
| Choices | FontSize | 30 | 選択肢の文字サイズ |
| Choices | TextColor | FFFFFFFF | 選択肢の文字色。縁取りと影は本文の設定を使う |
| Choices | Color | FFFFFF66 | 選択肢の下地の色 |
| Choices | HighlightTextColor | FFB8CCFF | マウスを乗せた選択肢の文字色 |
| Choices | Width / Height | 900 / 72 | 選択肢 1 つの幅と高さ |
| Choices | Spacing | 22 | 選択肢どうしの間隔 |
| Choices | CenterY | 540 | 画面上端から、並んだ選択肢全体の中心までの距離（540 で上下中央） |
| Choices | EdgeFadeRatio | 0.35 | 下地の左右の端が透明へぼける範囲（0〜0.5） |
| Choices | SlideDistance | 40 | 選択肢が右から滑り込む距離（0 でその場に現れる） |
:::

## 削除

`BepInEx\plugins\CRC3D3.AdvWindowCustom\` を消します。設定も消すときは `BepInEx\config\CRC3D3.AdvWindowCustom.cfg` を消します。
