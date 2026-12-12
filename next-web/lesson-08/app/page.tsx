import { getPosts } from "@/lib/microcms";
import { PostList } from "@/components/PostList";
import { PageTitle } from "@/components/PageTitle";

export default async function Home() {
  const { contents } = await getPosts();

  return (
    <>
      <PageTitle>新着記事</PageTitle>
      <PostList posts={contents} />
    </>
  );
}
