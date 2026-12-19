import { notFound } from "next/navigation";
import { getPosts, PER_PAGE } from "@/lib/microcms";
import { PostList } from "@/components/PostList";
import { Pagination } from "@/components/Pagination";
import { PageTitle } from "@/components/PageTitle";

export async function generateStaticParams() {
  const { totalCount } = await getPosts({ limit: 0 });
  const pages = Math.ceil(totalCount / PER_PAGE);
  return Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export default async function Page({ params }: PageProps<"/page/[page]">) {
  const current = Number((await params).page);
  if (!Number.isInteger(current) || current < 2) notFound();
  const { contents, totalCount } = await getPosts({ limit: PER_PAGE, offset: (current - 1) * PER_PAGE });
  if (contents.length === 0) notFound();
  return (
    <>
      <PageTitle sub={`${current}ページ目`}>新着記事</PageTitle>
      <PostList posts={contents} />
      <Pagination totalCount={totalCount} perPage={PER_PAGE} current={current} />
    </>
  );
}
