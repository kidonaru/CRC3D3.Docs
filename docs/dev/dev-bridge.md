# DevBridge（開発者向け）

::: danger 開発者専用のツールです
稼働中のゲームで任意の C# を実行できるため、プラグイン開発者以外は入れないでください。認証は無く、`127.0.0.1` にだけ待ち受けることでアクセスを制限しています。
:::

稼働中の CRC 3D 3 に、localhost 限定の C# REPL を開くブリッジです。Claude Code や Codex から、ゲームを再起動せずに次のことができます。

- ゲームの状態を調べる
- 画面を撮る
- 値を毎フレーム監視する

| | |
|---|---|
| リポジトリ | [kidonaru/CRC3D3.DevBridge](https://github.com/kidonaru/CRC3D3.DevBridge) |
| 待ち受け | `http://127.0.0.1:24575/` |
| 設定ファイル | `BepInEx\config\CRC3D3.DevBridge.cfg` |

## 導入

### 1. ゲーム側のプラグイン

[Releases](https://github.com/kidonaru/CRC3D3.DevBridge/releases) に `CRC3D3.DevBridge-v<版>.zip` があれば、[プラグインの導入](/guide/install-plugin) と同じ手順で展開します。無いときはソースからビルドして配備します（.NET SDK と Node.js 18 以降が必要）。

```bash
npm install
cp .env.example .env   # GAME_DIR を CRC 3D 3 のインストール先に書き換える
npm run plugin:build   # ゲームを終了してから実行する
```

ゲームを起動し、`BepInEx\LogOutput.log` に次の行が出れば成功です。

```
CRC3D3.DevBridge listening on http://127.0.0.1:24575/ (…)
```

### 2. MCP サーバーとスキル

Claude Code:

```bash
claude plugin marketplace add kidonaru/CRC3D3.DevBridge
claude plugin install crc3d3-devbridge@crc3d3-devbridge
```

Codex CLI:

```bash
codex plugin marketplace add kidonaru/CRC3D3.DevBridge
codex plugin add crc3d3-devbridge@crc3d3-devbridge
```

ゲーム側の DLL と MCP サーバーは同じ版で揃えてください。

## できること

| ツール | 内容 |
|---|---|
| `ping` | 死活確認 |
| `eval_csharp` | ゲーム内で C# を評価する（メインスレッド） |
| `screenshot` / `capture` | 画面・IMGUI ウィンドウ・カメラを PNG で撮る |
| `watch_add` / `watch_read` | 式を毎フレーム評価して集める |
| `profile_add` / `profile_read` | メソッドを Harmony パッチで計測する |
| `list_characters` / `scene_info` | キャラクターとシーンの状態を見る |
| `tail_log` | `LogOutput.log` の末尾を読む（ゲームが落ちていても使える） |

ツールの詳しい説明、ポートの変更、トラブルシュートは [リポジトリの README](https://github.com/kidonaru/CRC3D3.DevBridge#readme) を参照してください。
