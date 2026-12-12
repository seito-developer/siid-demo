import { notFound } from "next/navigation";
import { getCategories, getPosts } from "@/lib/microcms";
import { PostList } from "@/components/PostList";
import { PageTitle } from "@/components/PageTitle";

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ id: c.id }));
}

export default async function Page({ params }: PageProps<"/categories/[id]">) {
  const { id } = await params;
  const category = (await getCategories()).find((c) => c.id === id);
  if (!category) notFound();
  const { contents, totalCount } = await getPosts({ filters: `category[equals]${id}`, limit: 100 });
  return (
    <>
      <PageTitle sub={`${totalCount}件の記事`}>カテゴリ：{category.name}</PageTitle>
      <PostList posts={contents} />
    </>
  );
}
