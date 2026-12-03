# CRC3D3.Docs

カスタムロマンスシティ3D3（CRC 3D 3）向け BepInEx プラグインの、導入と使い方をまとめたドキュメントサイトです。[VitePress](https://vitepress.dev/) で作り、GitHub Pages で公開します。

## 手元で確かめる

Node.js 18 以降が必要です。

```bash
npm install
npm run dev      # http://localhost:5173/CRC3D3.Docs/ で確認する
npm run build    # docs/.vitepress/dist に出力する
```

## 公開

`main` に push すると、`.github/workflows/deploy.yml` がビルドして GitHub Pages に公開します。初回だけ、リポジトリの Settings → Pages → Build and deployment の Source を「GitHub Actions」にします。

## ページの置き場所

| パス | 内容 |
|---|---|
| `docs/guide/` | BepInEx の導入、プラグインの共通の入れ方、トラブルシュート |
| `docs/plugins/` | プラグインごとのページ |
| `docs/dev/` | 開発者向けツール |
| `docs/.vitepress/config.mts` | サイドバーとナビゲーション |
| `docs/.vitepress/plugins.ts` | プラグインの一覧。ナビゲーション、トップページ、比較画像がここを読む |
| `docs/public/home/` | オフ／オンの比較画像（1600×900 の WebP） |
| `docs/public/card.jpg` | X などにリンクを貼ったときに出るカード画像（1200×630）。`scripts/card/` で作る |
| `scripts/card/` | カード画像の型紙（`card.html`）と、それを撮って書き出すスクリプト（`render.mjs`） |

カード画像を作り直すときは `npm run card` を実行し、できた `docs/public/card.jpg` をコミットします。手元の Google Chrome を使うので、Chrome を入れておいてください。使う比較画像は `render.mjs` の `SHOT` で変えられます。

利用者向けの説明（導入・使い方・設定）は、このサイトのプラグインのページだけに書きます。各リポジトリの README には概要とこのサイトへのリンクだけを置いています。プラグインの設定や操作を変えたときは、このサイトのページを直してください。
