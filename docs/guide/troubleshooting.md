# うまく動かないとき

まず `BepInEx\LogOutput.log` を開いてください。プラグインのエラーや警告はここに出ます。

## BepInEx が動いていない {#bepinex-not-loaded}

ゲームを起動しても `BepInEx\config\` や `BepInEx\LogOutput.log` ができないときは、BepInEx が読み込まれていません。

- `winhttp.dll` と `doorstop_config.ini` が `CRC 3D 3.exe` と同じフォルダにあるか確かめます
- ダウンロードしたのが win_x64 版（`BepInEx_win_x64_5.4.23.6.zip`）か確かめます
- `doorstop_config.ini` の `enabled` が `true` になっているか確かめます
## プラグインのウィンドウが開かない

| 確かめること | 対処 |
|---|---|
| `BepInEx.cfg` の `HideManagerGameObject` が `true` か | `false` のままだと、プラグインが起動の途中で止まります。[BepInEx の導入](/guide/bepinex#hide-manager) の手順 4 を行います |
| DLL の場所が正しいか | 各プラグインのページの「導入」にある配置図のとおりか確かめます。フォルダが二重（`plugins\CRC3D3.xxx\BepInEx\plugins\…`）になっていたら置き直します |
| 開閉キーがほかのプラグインと重なっていないか | 各プラグインの設定ファイルで開閉キーを変えます |
| `LogOutput.log` にエラーが出ていないか | エラーの内容を添えて、各プラグインのリポジトリの Issues で報告してください |

## 一部の機能だけ動かない

プラグインによっては、DLL のほかにシェーダーやテクスチャのフォルダが必要です。zip の中身を**すべて**展開したか確かめてください。

| プラグイン | 必要なフォルダ |
|---|---|
| AdvWindowCustom | `fonts`（無いとゲームのフォントで表示されます） |
| FieldTweaks | `Textures`・`Shaders`（`Shaders` が無いと影の補正・海面の波・水平線のかすみ・観覧車の彩度・星・雲が働きません） |
| PerfTweaks | `Shaders`（無いと隠れた背景を描かない機能が働きません） |
| PostEffects | `PostEffects\Shaders`（無いとほとんどのエフェクトが動きません） |
