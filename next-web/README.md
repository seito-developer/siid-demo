# Next.js講座（App Router版）のデモコード

講座で作るブログのコードと、microCMS に取り込む仮データです。

| フォルダ | 中身 |
|---|---|
| `lesson-03/` 〜 `lesson-15/` | 各回の終わりの時点の `my-blog`。動画のとおりに進まなかったときの答え合わせに使う |
| `complete/` | 完成形のブログ（記事の一覧・詳細、カテゴリ、タグ、ページ送り、検索、記事の更新の反映、下書きのプレビュー、お問い合わせフォーム）。コードは `lesson-15/` と同じで、README と仕様書（`AGENTS.md`・`docs/`）が付いている |
| `seed/` | microCMS に取り込む仮の記事・カテゴリ・タグ・著者（CSV）と、ダミー画像7枚。取り込み方は [`seed/README.md`](seed/README.md) |

## 動かし方

Node.js が入っている前提です。Next.js は講座と同じ 16.4.6 に固定しています。

```bash
cd next-web/lesson-05   # 動かしたい回のフォルダ
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

`lesson-06/` 以降と `complete/` は microCMS のデータを読むので、先に `.env.example` をコピーして `.env.local` を作り、自分の microCMS のサービスドメインと APIキーを書きます。

```bash
cd next-web/complete
cp .env.example .env.local
```

`.env.local` は GitHub に上げないでください（`.gitignore` で除外済み）。APIキーは「GET」の権限だけにしておきます。

`lesson-13/` 以降は Webhook の合言葉（`MICROCMS_WEBHOOK_SECRET`）、`lesson-14/` 以降は画面プレビューの合言葉（`MICROCMS_PREVIEW_SECRET`）、`lesson-15/` 以降は Resend の APIキー（`RESEND_API_KEY`）と受け取るアドレス（`CONTACT_TO_EMAIL`）も使います。合言葉は `openssl rand -hex 16` で作った文字列にします。
