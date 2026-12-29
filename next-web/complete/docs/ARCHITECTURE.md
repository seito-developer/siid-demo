# ARCHITECTURE.md：仕組みと、そうした理由

コードを読むだけでは分かりにくいことをまとめています。

## 記事が表示されるまで

```text
microCMS → lib/microcms.ts（取得とキャッシュ）→ app/ の各ページ → 読む人
```

- microCMS からの取得は `lib/microcms.ts` に集める。ページから直接 `client` を呼ばない。
- データの型は `lib/types.ts` に書く。
- ページは基本 Server Component。`"use client"` は、ボタンやフォームのように操作がある部品だけに付ける。

## microCMS の項目

コードからは「フィールドID」で読むので、管理画面の名前とコードの名前を必ずそろえる。APIはすべて「リスト形式」。

| API（エンドポイント） | フィールドID | 種類 | 必須 |
|---|---|---|---|
| ブログ（`blogs`） | `title` | テキストフィールド | ○ |
| | `description` | テキストエリア | |
| | `content` | リッチエディタ | ○ |
| | `eyecatch` | 画像 | |
| | `category` | コンテンツ参照（カテゴリ） | |
| | `tags` | 複数コンテンツ参照（タグ） | |
| | `author` | コンテンツ参照（著者） | |
| カテゴリ（`categories`） | `name` | テキストフィールド | ○ |
| タグ（`tags`） | `name` | テキストフィールド | ○ |
| 著者（`authors`） | `name` | テキストフィールド | ○ |
| | `profile` | テキストエリア | |
| | `avatar` | 画像 | |

**項目を足すとき**は、①持ち主が管理画面で項目を足す → ②`lib/types.ts` に足す → ③画面に出す、の順に進める。前からある記事ではその項目が空なので、型は `?` 付きにして、空のときの表示も決める。項目が無い・フィールドIDが違うまま `filters` で絞り込んでも、**エラーにはならず0件が返る**。「出るはずの記事が出ない」ときは、まずフィールドIDを見比べる。

**項目やAPIを消すとき**は順番が逆。先にコードから消して公開し、その後で管理画面から消す。コードが使っているAPIを先に消すと、取得が404になり、ビルドも失敗する。管理画面で消すと、入れてあったデータも失われるので、消す前に持ち主に確かめる。

## 記事の更新が反映される仕組み

1. `lib/microcms.ts` の取得関数は `"use cache"` で結果をためておき、`cacheTag("posts")` で名札を付けている。
2. 記事を公開すると、microCMS の Webhook が `/api/revalidate` を呼ぶ。
3. 合言葉が合っていれば `revalidateTag("posts", "max")` が動き、`posts` の名札が付いたものが作り直される。

- `"max"` を付けているので、更新後の**1回目の表示は古いまま、2回目から新しくなる**。不具合ではない。
- 新しい取得関数にも `"use cache"`・`cacheTag("posts")`・`cacheLife("max")` の3行を付ける。`cacheTag` を忘れると、記事を直してもその部分だけ古いまま残る。
- 講座で Webhook を設定したのは「ブログ」のAPIだけ。カテゴリ名などを変えただけでは反映されない。すぐ反映したいAPIには、管理画面で同じ Webhook を足す。

## 下書きのプレビュー

microCMS の「画面プレビュー」→ `/api/draft` → 合言葉と下書きの有無を確認 → Draft Mode を開始、の順に動く。

- 下書きを取る `getDraftPost` だけは、`"use cache"` を付けない。付けると、下書きがほかの人に見えるおそれがある。
- 「プレビューを終了」は `Link` ではなく `form`。`Link` は先読みをするので、押す前に終了してしまうことがある。

## お問い合わせ

`app/contact/actions.ts` がサーバーで入力を確かめ、Resend で送る。

- `website` という見えない欄は、自動送信の迷惑メール対策。人には使わせないので、消さない。
- 送り元の `onboarding@resend.dev` はテスト用で、**Resend に登録した自分のアドレスにしか送れない**。ほかの人へ送るには、独自ドメインを Resend に登録する。

## 環境変数

手元は `.env.local`、公開サイトは Vercel の「Environment Variables」に入れる。Vercel で変えた値は、公開し直すまで使われない。

| 名前 | 中身 | 秘密 |
|---|---|---|
| `MICROCMS_SERVICE_DOMAIN` | 管理画面のURLの `.microcms.io` より前 | |
| `MICROCMS_API_KEY` | 読み取り（GET）だけのAPIキー | ○ |
| `MICROCMS_WEBHOOK_SECRET` | Webhook の合言葉 | ○ |
| `MICROCMS_PREVIEW_SECRET` | プレビューの合言葉 | ○ |
| `RESEND_API_KEY` | Resend のAPIキー | ○ |
| `CONTACT_TO_EMAIL` | お問い合わせを受け取るアドレス | |
| `SITE_URL` | 公開サイトのURL。サイトマップなどに使う | |

環境変数を増やしたら、`.env.example`（値は空のまま）とこの表にも足す。

## つまずきやすい所

- **`generateStaticParams` が0件を返すと、ビルドが失敗する**。記事・カテゴリ・タグは、公開中のものを1件以上残す。記事が6件以下に減ると `/page/[page]` も0件になる。
- **`cookies()`・`searchParams` や、キャッシュしない取得をページに足すと、ビルドで止まることがある**。その部分だけを別の部品に分けて `<Suspense>` で包む（例：`app/search/page.tsx`）。
- **microCMS が1回に返すのは最大100件**。全件が必要なら `getAllPostIds` のように、分けて取る方法を使う。
- **別のサイトの画像を `next/image` で出すとき**は、`next.config.ts` の `remotePatterns` に足す。
- **記事の本文は `dangerouslySetInnerHTML` でそのまま表示している**。microCMS で記事を書ける人を、信頼できる人だけにしておくことが前提。読む人が入力した文章には使わない。
- **Vercel の無料プラン（Hobby）は、個人の仕事ではないサイト専用**。仕事で使うなら Pro が必要。
