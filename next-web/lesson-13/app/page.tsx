import { getPosts, PER_PAGE } from "@/lib/microcms";
import { PostList } from "@/components/PostList";
import { Pagination } from "@/components/Pagination";
import { PageTitle } from "@/components/PageTitle";

export default async function Home() {
  const { contents, totalCount } = await getPosts({ limit: PER_PAGE });
  return (
    <>
      <PageTitle>新着記事</PageTitle>
      <PostList posts={contents} />
      <Pagination totalCount={totalCount} perPage={PER_PAGE} current={1} />
    </>
  );
}
