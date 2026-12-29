# タスク

## 進行中

なし

## 未着手

なし

## 完了

| タスク | 主な実装 |
|---|---|
| 記事一覧、ページ送り、記事詳細、関連記事 | `app/page.tsx`、`app/page/[page]`、`app/posts/[id]` |
| カテゴリ別・タグ別の一覧 | `app/categories/[id]`、`app/tags/[id]` |
| 記事の検索 | `app/search` |
| メタデータ、サイトマップ、robots.txt、JSON-LD | `app/layout.tsx`、`app/posts/[id]`、`app/sitemap.ts`、`app/robots.ts` |
| Webhook によるキャッシュの再検証 | `app/api/revalidate` |
| 下書きプレビュー | `app/api/draft`、`components/PreviewBanner.tsx` |
| お問い合わせフォームとメール送信 | `app/contact` |
