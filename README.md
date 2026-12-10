# Portfolio

HTML / CSS / JavaScript だけで作ったポートフォリオサイトです（ビルド不要）。

## ファイル構成

```
index.html   … ページ本体（文章・作品はここを書き換え）
style.css    … デザイン（色は :root の変数で変更可）
script.js    … テーマ切替・メニュー・アニメーション・作品フィルター
```

## GitHub Pages で公開する手順

1. GitHub で新しいリポジトリを作成（例: `portfolio`、Public）
2. このフォルダのファイルをアップロード、または以下を実行
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/<ユーザー名>/portfolio.git
   git push -u origin main
   ```
3. リポジトリの **Settings → Pages** を開く
4. **Source** を「Deploy from a branch」、Branch を `main` / `/ (root)` にして Save
5. 1〜2分後に `https://<ユーザー名>.github.io/portfolio/` で公開されます

> リポジトリ名を `<ユーザー名>.github.io` にすると `https://<ユーザー名>.github.io/` で公開できます。

## カスタマイズのポイント

- `Your Name` / `YN` / メールアドレス / SNSリンクを自分のものに置換
- `script.js` の `roles` 配列でタイピングの肩書きを変更
- 作品カードの `data-category` は `web` / `app` / `design`（フィルターと連動）
- サムネイルを画像にしたい場合は `.card__thumb` の中に `<img>` を入れる
