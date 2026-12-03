# BepInEx の導入

このサイトのプラグインは、どれも **BepInEx 5** の上で動きます。最初に一度だけ、ゲームへ BepInEx を入れてください。

## 用意するもの

| もの | 内容 |
|---|---|
| カスタムロマンスシティ3D3（CRC 3D 3） | インストール済みのもの |
| BepInEx 5.4.23.6（win_x64 版） | 動作を確認している版です |

::: tip 版について
プラグインは BepInEx 5 向けに作っていて、BepInEx 6（プレリリース版）では確かめていません。迷ったら 5.4.23.6 を使ってください。5.4.21 でも動きます。
:::

## 1. BepInEx をダウンロードする

[BepInEx 5.4.23.6 のリリースページ](https://github.com/BepInEx/BepInEx/releases/tag/v5.4.23.6) の「Assets」から **`BepInEx_win_x64_5.4.23.6.zip`** をダウンロードします。

`win_x86`・`linux`・`macos` の付いたファイルは別の環境向けです。CRC 3D 3 は 64bit の Windows 用ゲームなので `win_x64` を選びます。

## 2. ゲームフォルダへ展開する

ダウンロードした zip の中身を、**ゲームフォルダ**（`CRC 3D 3.exe` があるフォルダ）へそのまま展開します。

展開すると、ゲームフォルダは次のようになります。

```
（ゲームフォルダ）\
├── CRC 3D 3.exe
├── CRC 3D 3_Data\
├── BepInEx\          ← 追加
│   └── core\
├── winhttp.dll       ← 追加
├── doorstop_config.ini ← 追加
├── .doorstop_version ← 追加
└── changelog.txt     ← 追加
```

::: warning よくある間違い
`BepInEx_win_x64_5.4.23.6` のようなフォルダごと置くと動きません。`winhttp.dll` が `CRC 3D 3.exe` と同じ場所にあるか確かめてください。
:::

## 3. 一度ゲームを起動して終了する

いつもどおりゲームを起動し、タイトル画面が出たら終了します。

BepInEx が初めて動くと、`BepInEx` フォルダの中に次のフォルダとファイルが作られます。

```
（ゲームフォルダ）\BepInEx\
├── cache\
├── config\
│   └── BepInEx.cfg   ← 次の手順で編集する
├── core\
├── patchers\
├── plugins\          ← プラグインはここに入る
└── LogOutput.log     ← 動作の記録
```

`config` フォルダや `LogOutput.log` ができていなければ、BepInEx が動いていません。[うまく動かないとき](/guide/troubleshooting#bepinex-not-loaded) を見てください。

## 4. BepInEx.cfg を 1 か所書き換える（必須） {#hide-manager}

::: danger この設定をしないとプラグインが止まります
CRC 3D 3 は、起動の途中で BepInEx の管理用オブジェクトを破棄します。既定の設定のままだと、プラグインが読み込まれた直後に止まってしまいます。
:::

1. ゲームを終了した状態で、`BepInEx\config\BepInEx.cfg` をメモ帳などで開きます
2. `[Chainloader]` にある `HideManagerGameObject` を探します
3. `false` を `true` に書き換えて保存します

書き換えるのは最後の `HideManagerGameObject = …` の 1 行だけです。`#` で始まる英語の説明の行はそのままにします。

```ini
[Chainloader]

## If enabled, hides BepInEx Manager GameObject from Unity.
## This can fix loading issues in some games that attempt to prevent BepInEx from being loaded.
## Use this only if you know what this option means, as it can affect functionality of some older plugins.
##
# Setting type: Boolean
# Default value: false
HideManagerGameObject = true
```

## 5. （任意）ログを画面に出す

プラグインのエラーを確かめたいときは、ゲームと一緒にログの窓を開けます。`BepInEx.cfg` の `[Logging.Console]` にある `Enabled = false` の行を `true` に書き換えます。

```ini
[Logging.Console]

## Enables showing a console for log output.
# Setting type: Boolean
# Default value: false
Enabled = true
```

ふだんは `false` のままで構いません。ログは窓を開けなくても `BepInEx\LogOutput.log` に残ります。

## 導入できたか確かめる

ゲームを起動してから終了し、`BepInEx\LogOutput.log` の先頭が次のようになっていれば導入できています。

```
[Message:   BepInEx] BepInEx 5.4.23.6 - CRC 3D 3 (…)
[Info   :   BepInEx] Running under Unity v2022.3.62…
```

これで準備ができました。次は [プラグインの導入](/guide/install-plugin) に進みます。

## BepInEx を取り除くには

ゲームフォルダから `winhttp.dll` を消すと、BepInEx とすべてのプラグインが読み込まれなくなります。完全に消すときは、さらに `BepInEx` フォルダ・`doorstop_config.ini`・`.doorstop_version`・`changelog.txt` を消します。
