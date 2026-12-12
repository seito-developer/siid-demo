import { notFound } from "next/navigation";
import { getPosts, getTags } from "@/lib/microcms";
import { PostList } from "@/components/PostList";
import { PageTitle } from "@/components/PageTitle";

export async function generateStaticParams() {
  return (await getTags()).map((t) => ({ id: t.id }));
}

export default async function Page({ params }: PageProps<"/tags/[id]">) {
  const { id } = await params;
  const tag = (await getTags()).find((t) => t.id === id);
  if (!tag) notFound();
  const { contents, totalCount } = await getPosts({ filters: `tags[contains]${id}`, limit: 100 });
  return (
    <>
      <PageTitle sub={`${totalCount}件の記事`}>タグ：{tag.name}</PageTitle>
      <PostList posts={contents} />
    </>
  );
}
