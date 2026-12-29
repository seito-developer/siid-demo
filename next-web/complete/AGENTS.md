# AGENTS.md

microCMS をコンテンツ管理に使う、Next.js（App Router）製のブログ。認証・自前のデータベース・自動テストは無い。

## ドキュメント

| ファイル | 内容 | 参照するとき |
|---|---|---|
| `README.md` | セットアップ、環境変数、デプロイ | 環境構築、環境変数の変更 |
| `docs/SPEC.md` | 画面・機能・入力検証・対象外 | 機能の追加・変更・削除 |
| `docs/ARCHITECTURE.md` | 構成、コンテンツモデル、キャッシュ、API、設計判断 | データ取得、キャッシュ、microCMS、Route Handler の変更 |
| `docs/DESIGN.md` | デザイントークン、レイアウト、コンポーネント | UI の変更 |
| `docs/TASKS.md` | 未着手・進行中・完了のタスク | 作業の開始時と終了時 |

ドキュメントとコードが食い違うときはコードを正とし、ドキュメントを修正する。

## コマンド

```bash
npm ci          # 依存関係のインストール
npm run dev     # 開発サーバー（http://localhost:3000）
npm run lint    # ESLint
npm run build   # 型検査と本番ビルド（microCMS に接続するため環境変数が必要）
```

変更後は `npm run lint` と `npm run build` を通す。環境変数が無くビルドできない場合は `npx next typegen && npx tsc --noEmit` で型検査し、ビルドが未確認であることを報告する。

## 実装ルール

- `cacheComponents: true` が前提。`export const revalidate`・`dynamic`、`unstable_cache` は使わず、`"use cache"` を使う。
- microCMS へのアクセスは `lib/microcms.ts` に集約し、ページやコンポーネントから `client` を直接呼ばない。
- 公開コンテンツの取得関数には `"use cache"`・`cacheTag("posts")`・`cacheLife("max")` を付ける。下書きの取得関数はキャッシュしない。
- Server Component を基本とし、`"use client"` は操作を伴う末端のコンポーネントに限る。
- スタイルは CSS Modules とし、色は `app/globals.css` の CSS 変数を使う。Tailwind CSS などは導入しない。
- 型エラーや lint エラーを `any`・`eslint-disable`・`@ts-ignore` で回避しない。

## セキュリティ

- シークレットは `.env.local` と Vercel の環境変数だけに置く。コード・ログ・コミットに含めず、`NEXT_PUBLIC_` を付けない。
- Route Handler のシークレット検証と、Server Action の入力検証を外さない。追加する場合も同様に検証する。
- `dangerouslySetInnerHTML` に渡してよいのは、microCMS の `content` とエスケープ済みの JSON-LD だけ。

## 事前に確認が必要な変更

- 依存パッケージの追加・更新
- microCMS のスキーマ変更を伴う実装
- URL の変更・削除
- `main` へのプッシュ（Vercel の本番環境に自動でデプロイされる）

microCMS・Vercel・Resend の管理画面での作業が必要な場合は、対象の画面・設定値・デプロイとの前後関係を示して依頼する。

## 完了の条件

1. lint とビルドが通っている。
2. 仕様・構成・環境変数・デザインの変更が、対応するドキュメントに反映されている。
3. `docs/TASKS.md` の状態が更新されている。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
