# アーキテクチャ

## 全体構成

```mermaid
flowchart LR
  Reader[閲覧者] --> App[Next.js / Vercel]
  App -->|GET| CMS[microCMS]
  CMS -->|Webhook| Revalidate["/api/revalidate"]
  CMS -->|画面プレビュー| Draft["/api/draft"]
  Revalidate --> App
  Draft --> App
  App -->|お問い合わせ| Resend --> Owner[運営者]
```

## ディレクトリ

```text
app/
  layout.tsx, globals.css     共通レイアウト、デザイントークン
  page.tsx, page/[page]/      新着記事
  posts/[id]/                 記事詳細
  categories/[id]/, tags/[id]/  絞り込み一覧
  search/                     検索
  contact/                    フォーム（ContactForm.tsx）と Server Action（actions.ts）
  api/revalidate/             キャッシュの再検証
  api/draft/, api/draft/disable/  下書きプレビューの開始・終了
  sitemap.ts, robots.ts
components/                   UI コンポーネント
lib/
  client.ts                   microCMS クライアント
  microcms.ts                 取得関数とキャッシュ設定
  types.ts                    コンテンツの型
```

## コンテンツモデル

microCMS の API はすべてリスト形式。フィールド ID は `lib/types.ts` のプロパティ名と一致させる。

```mermaid
erDiagram
  categories |o--o{ blogs : "category"
  tags }o--o{ blogs : "tags"
  authors |o--o{ blogs : "author"
```

| API | フィールド ID | 種類 | 必須 |
|---|---|---|---|
| `blogs` | `title` | テキストフィールド | ○ |
| | `description` | テキストエリア | |
| | `content` | リッチエディタ（HTML） | ○ |
| | `eyecatch` | 画像 | |
| | `category` | コンテンツ参照（`categories`） | |
| | `tags` | 複数コンテンツ参照（`tags`） | |
| | `author` | コンテンツ参照（`authors`） | |
| `categories` | `name` | テキストフィールド | ○ |
| `tags` | `name` | テキストフィールド | ○ |
| `authors` | `name` | テキストフィールド | ○ |
| | `profile` | テキストエリア | |
| | `avatar` | 画像 | |

`id`・`publishedAt` などは microCMS が自動で付与する。`authors` の `profile` と `avatar` は、現在どの画面でも使っていない。

### スキーマ変更の順序

- **追加**：microCMS にフィールドを追加 → 型と実装を追加 → デプロイ。既存の記事では値が無いため、型は任意（`?`）にする。
- **削除**：実装から参照を削除 → デプロイ → microCMS から削除。使用中の API を先に削除すると、取得が 404 になりビルドも失敗する。
- 存在しないフィールドを `filters` に指定してもエラーにならず、0件が返る。

## レンダリングとキャッシュ

| ルート | 方式 |
|---|---|
| `/`、`/contact`、`/sitemap.xml`、`/robots.txt` | 静的 |
| `/posts/[id]`、`/categories/[id]`、`/tags/[id]`、`/page/[page]` | `generateStaticParams` で静的生成。未生成のパスはリクエスト時に生成 |
| `/search` | Partial Prerender。結果はリクエスト時にストリーミング |
| `/api/*` | 動的 |

- 公開コンテンツの取得関数は `"use cache"`・`cacheLife("max")` でキャッシュし、すべてに `posts` タグを付ける。
- コンテンツが更新されると、microCMS の Webhook が `/api/revalidate` を呼び、`revalidateTag("posts", "max")` で全体を再検証する。
- stale-while-revalidate で動くため、更新後の最初のアクセスには古い内容を返し、その後に新しい内容へ切り替わる。
- Webhook は microCMS の API ごとに設定する。現在の対象は `blogs` だけで、`categories`・`tags`・`authors` だけを変更しても、次に `blogs` が更新されるまで反映されない。

## API

| エンドポイント | 呼び出し元 | 検証 | 応答 |
|---|---|---|---|
| `POST /api/revalidate` | microCMS の Webhook | `x-webhook-secret` ヘッダー | 200／不一致は 401 |
| `GET /api/draft?secret=&id=&draftKey=` | microCMS の画面プレビュー | `secret` と、下書きの取得可否 | 記事詳細へリダイレクト／不正は 401、下書きを取得できなければ 404 |
| `GET /api/draft/disable` | プレビュー終了ボタン | なし | `/` へリダイレクト |

プレビューの開始時に Draft Mode を有効にし、`draftKey` を httpOnly の Cookie `microcms-draft-key` に保存する。記事詳細は、両方がそろっているときだけ下書きを取得する。

## 設計判断

| 判断 | 理由 |
|---|---|
| 全コンテンツで1つのキャッシュタグを共有 | 記事の更新が一覧・関連記事・サイトマップにも影響する。記事数が少なく、一括の再検証で足りる |
| Vercel の再ビルドではなく再検証で更新 | 記事の更新のたびに全体をビルドせずに済む |
| ページ送りはクエリではなくパス（`/page/2`） | `searchParams` を読まずに済み、静的生成できる |
| 検索結果の取得を `<Suspense>` で囲む | `searchParams` はリクエスト時に決まるため、静的な部分と分ける |
| プレビューの終了は `Link` ではなく `form` | `Link` のプリフェッチで、押す前に終了処理が実行されるのを防ぐ |
| `getDraftPost` をキャッシュしない | 下書きが古いまま表示されることや、共有キャッシュに残ることを防ぐ |

## 制約

- `generateStaticParams` が空配列を返すと、Cache Components ではビルドが失敗する。公開済みの記事が6件以下だと、`/page/[page]` がこれに該当する。
- キャッシュしていないデータの取得や、`cookies()`・`searchParams` の参照を追加する場合は、`<Suspense>` の内側に置く。
- microCMS の一覧取得は1回100件まで。全件が必要な場合は、`getAllPostIds` のように `getAllContentIds`・`getAllContents` を使う。
- 動的ルートに存在しない ID を指定すると、「見つからない」画面を表示するが、HTTP ステータスは 200 になる。
- `next/image` で表示できる外部画像は、`next.config.ts` の `remotePatterns` に登録したホストだけ。
- 送信元 `onboarding@resend.dev` からは、Resend アカウントのアドレス宛てにしか送信できない。
- 本文の HTML はサニタイズしていない。microCMS の編集権限を、信頼できる人に限定することが前提。
- Vercel の Hobby プランは商用利用できない。商用にする場合は Pro プランが必要。
