# AGENTS.md

SiiDのNext.js講座で作ったブログ（`my-blog`）を、AIと一緒に改造していくための指示書です。
持ち主はプログラミングを学習中の人です。専門用語には一言添えて、日本語で説明してください。

## 最初に読むもの

| 書類 | いつ読むか |
|---|---|
| `docs/TASKS.md` | 毎回。今やることと、終わったこと |
| `docs/SPEC.md` | 機能を足す・消すとき |
| `docs/ARCHITECTURE.md` | データの取得、microCMS、キャッシュ、環境変数、フォームに触れるとき |
| `docs/DESIGN.md` | 見た目を変えるとき |

書類とコードが食い違っていたら、コードを正として、書類を直すことを提案してください。

## 使っている技術

- Next.js 16.4.6（**App Router**、**Cache Components が有効**）／React 19／TypeScript
- CSS Modules（Tailwind CSS は使わない）
- 記事の管理は microCMS、メールの送信は Resend、公開は Vercel
- テストは無い。自前のデータベースとログイン機能も無い

次の書き方は、このプロジェクトでは使いません。

- Pages Router の `getStaticProps`・`getServerSideProps`
- 前の方式のキャッシュ（`export const revalidate`、`unstable_cache`、`fetch` の `next.revalidate`）。代わりに `"use cache"` を使う

## 確認のしかた

```bash
npm run dev     # 手元で動かす（http://localhost:3000）
npm run lint    # 書き方の検査
npm run build   # 型の検査と本番用のビルド。microCMS につながる .env.local が必要
```

変更したら `npm run lint` と `npm run build` を通し、変えた画面のURLを持ち主に伝えて見てもらってください。

## 守ること

- **秘密の値を外に出さない**。APIキーと合言葉は `.env.local` と Vercel の環境変数だけに置く。コードに書かない。画面やログに表示しない。`NEXT_PUBLIC_` を付けない。`"use client"` のファイルで使わない。
- **外から届いた値はサーバーで確かめる**。フォーム、`app/api/` の入口、URLの値が対象。今ある合言葉の確認と入力の確認は消さない。
- **エラーを消すためだけの変更をしない**。`any` や `eslint-disable` で隠さず、原因を説明して直す。
- **頼まれた範囲だけ変える**。ついでの書き直しはせず、提案にとどめる。
- **先に聞く**：パッケージの追加、バージョンの更新、機能の削除で迷う点、費用がかかること。
- **`main` へのプッシュは公開と同じ**。Vercel が自動で公開し直すので、持ち主の了承を得てから行う。

## 持ち主にしかできないこと

microCMS・Vercel・Resend の管理画面の操作は、AIからはできません（microCMS のAPIキーは読み取り専用）。
必要になったら、**コードを公開する前に**、「どの画面で・何を・どんな値で設定するか」を手順にして伝えてください。

## 作業が終わったら

- `docs/TASKS.md` の項目を「終わったこと」に移す。
- 機能・データの項目・環境変数・見た目の決まりが変わったら、対応する書類も同じ作業の中で直す。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
