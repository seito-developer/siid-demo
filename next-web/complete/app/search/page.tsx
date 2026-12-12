import type { Metadata } from "next";
import { Suspense } from "react";
import { getPosts, PER_PAGE } from "@/lib/microcms";
import { PostList } from "@/components/PostList";
import { Pagination } from "@/components/Pagination";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = { title: "検索結果", robots: { index: false } };

// 検索する言葉（searchParams）はアクセスのたびに変わるので、結果の部分だけをSuspenseで包む
export default function Page({ searchParams }: PageProps<"/search">) {
  return (
    <Suspense fallback={<PageTitle>検索しています…</PageTitle>}>
      <Results searchParams={searchParams} />
    </Suspense>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const current = Math.max(Number(params.page) || 1, 1);

  if (!q) return <PageTitle sub="ヘッダーの検索欄に、探したい言葉を入れてください">記事を検索</PageTitle>;

  const { contents, totalCount } = await getPosts({ q, limit: PER_PAGE, offset: (current - 1) * PER_PAGE });
  return (
    <>
      <PageTitle sub={`${totalCount}件見つかりました`}>「{q}」の検索結果</PageTitle>
      <PostList posts={contents} />
      <Pagination
        totalCount={totalCount}
        perPage={PER_PAGE}
        current={current}
        href={(n) => `/search?${new URLSearchParams({ q, page: String(n) })}`}
      />
    </>
  );
}
