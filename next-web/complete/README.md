# Sample Blog

microCMS で管理した記事を表示するブログ。

- フレームワーク：Next.js 16.4.6（App Router、Cache Components）、React 19、TypeScript 5
- スタイル：CSS Modules
- CMS：microCMS
- メール送信：Resend
- ホスティング：Vercel

## セットアップ

Node.js 20.9 以上が必要。

```bash
npm ci
cp .env.example .env.local   # 値を設定する
npm run dev
```

microCMS 側には `docs/ARCHITECTURE.md` の「コンテンツモデル」に示す4つの API が必要。記事・カテゴリ・タグは、それぞれ公開済みのコンテンツが1件以上、記事は7件以上無いとビルドに失敗する（理由は `docs/ARCHITECTURE.md` の「制約」）。

## 環境変数

| 変数 | 用途 | シークレット |
|---|---|---|
| `MICROCMS_SERVICE_DOMAIN` | microCMS のサービス ID（`https://<ここ>.microcms.io`） | |
| `MICROCMS_API_KEY` | microCMS の API キー。権限は GET のみ | ○ |
| `MICROCMS_WEBHOOK_SECRET` | `/api/revalidate` の検証用。任意の文字列 | ○ |
| `MICROCMS_PREVIEW_SECRET` | `/api/draft` の検証用。任意の文字列 | ○ |
| `SITE_URL` | 公開 URL。メタデータ・サイトマップ・robots.txt で使う。未設定時は `http://localhost:3000` | |
| `RESEND_API_KEY` | Resend の API キー | ○ |
| `CONTACT_TO_EMAIL` | お問い合わせの受信アドレス | |

検証用の文字列は `openssl rand -hex 16` などで生成する。

## 環境

| 項目 | 値 |
|---|---|
| 本番 URL | 未記入 |
| リポジトリ | 未記入 |
| microCMS の管理画面 | 未記入（開発と本番で共用） |
| Vercel のプロジェクト | 未記入 |
| Resend の送信元 | `onboarding@resend.dev`（テスト用） |

シークレットの値はここに書かない。

## スクリプト

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー |
| `npm run lint` | ESLint |
| `npm run build` | 型検査と本番ビルド |
| `npm run start` | ビルド結果の起動 |

## デプロイ

`main` へのプッシュで Vercel が本番環境へデプロイする。環境変数は Vercel の Environment Variables にも設定し、変更後は再デプロイする。

microCMS の「ブログ」API には次の設定が必要。

| 設定 | 値 |
|---|---|
| Webhook（カスタム通知）の URL | `<SITE_URL>/api/revalidate` |
| Webhook のカスタムリクエストヘッダー | `X-Webhook-Secret: <MICROCMS_WEBHOOK_SECRET>` |
| Webhook の通知タイミング | 公開・更新・公開終了・公開中コンテンツの削除 |
| 画面プレビューの遷移先 URL | `<SITE_URL>/api/draft?secret=<MICROCMS_PREVIEW_SECRET>&id={CONTENT_ID}&draftKey={DRAFT_KEY}` |

## ドキュメント

- [仕様](docs/SPEC.md)
- [アーキテクチャ](docs/ARCHITECTURE.md)
- [デザイン](docs/DESIGN.md)
- [タスク](docs/TASKS.md)
- [AI エージェント向けの指示](AGENTS.md)
