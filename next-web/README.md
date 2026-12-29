# Next.js講座（App Router版）のデモコード

講座で作るブログのコードと、microCMS に取り込む仮データです。

| フォルダ | 中身 |
|---|---|
| `lesson-03/` 〜 `lesson-15/` | 各回の終わりの時点の `my-blog`。動画のとおりに進まなかったときの答え合わせに使う |
| `complete/` | 完成形のブログ（記事の一覧・詳細、カテゴリ、タグ、ページ送り、検索、記事の更新の反映、下書きのプレビュー、お問い合わせフォーム）。コードは `lesson-15/` と同じで、AIに引き継ぐための書類（`AGENTS.md`・`docs/`）が付いている |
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

## 講座の後、AIと改造を続ける

機能を足す・消す、デザインを変えるときに、Claude Code や Codex などのAIへ渡す書類を `complete/` に用意しています。

| 書類 | 中身 |
|---|---|
| `AGENTS.md` | AIが最初に読む指示書。使っている技術、守ること、確認のしかた |
| `docs/SPEC.md` | 画面と機能、あえて作っていないもの |
| `docs/ARCHITECTURE.md` | microCMS の項目、更新が反映される仕組み、環境変数、つまずきやすい所 |
| `docs/DESIGN.md` | 色と大きさの決まり |
| `docs/TASKS.md` | やることの一覧と、改造のアイデア |

### 使い方

1. 自分の `my-blog` の変更を、すべてコミットしておきます（うまくいかないときに戻せます）。
2. `complete/` の `AGENTS.md` と `docs/` を、`my-blog` の直下にコピーします。`AGENTS.md` は上書きします（自分で書き足した内容があれば、先に別の場所へ控えておきます）。
3. `my-blog` でAIを開き、次の文を貼り付けます。書類が、自分のコードに合った内容に直ります。

```text
AGENTS.md と docs/ の4つの書類は、SiiDのNext.js講座の完成形に合わせて書かれています。
私のコードは完成形と違う所があるので、書類を私のコードに合わせて直してください。

- 先に、コード全体と書類を見比べてください。
- 直すのは AGENTS.md と docs/ だけです。コードは変えないでください。
- まだ作っていない機能の説明は消し、作るときの注意点と一緒に docs/TASKS.md の「次にやること」に移してください。
- AGENTS.md の nextjs-agent-rules と書かれた囲みの中は、Next.jsが自動で書く部分なので変えないでください。
- .env.local の中身は読まないでください。
- コードを見ても分からないこと（サイトの目的、microCMSやVercelの設定など）は、書き換えずに、最後に質問としてまとめてください。

終わったら、直した所を一覧で教えてください。
```

4. AIからの質問に答え、直った書類を読んで、コミットします。
5. `docs/TASKS.md` の「次にやること」に、やりたいことを書いて頼みます。
