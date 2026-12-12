# Next.js講座（App Router版）のデモコード

講座で作るブログのコードと、microCMS に取り込む仮データです。

| フォルダ | 中身 |
|---|---|
| `lesson-03/` 〜 `lesson-11/` | 各回の終わりの時点の `my-blog`。動画のとおりに進まなかったときの答え合わせに使う |
| `complete/` | 完成形のブログ（記事の一覧・詳細、カテゴリ、タグ、ページ送り、検索、お問い合わせフォーム） |
| `seed/` | microCMS に取り込む仮の記事・カテゴリ・タグ・著者（CSV）と、ダミー画像7枚。取り込み方は [`seed/README.md`](seed/README.md) |

第12回以降の回のフォルダは、講座の公開に合わせて追加します。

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
