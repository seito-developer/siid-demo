import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostIds, getPost, getPosts } from "@/lib/microcms";
import { formatDate, PostList } from "@/components/PostList";
import { CopyUrlButton } from "@/components/CopyUrlButton";
import { BackButton } from "@/components/BackButton";
import styles from "./page.module.css";

export async function generateStaticParams() {
  const ids = await getAllPostIds();
  return ids.map((id) => ({ id }));
}

export default async function Page({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const related = post.category
    ? await getPosts({
        filters: `category[equals]${post.category.id}[and]id[not_equals]${post.id}`,
        limit: 3,
      })
    : null;

  return (
    <article>
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <nav aria-label="パンくずリスト" className={styles.breadcrumb}>
            <Link href="/">ホーム</Link>
            {post.category && <Link href={`/categories/${post.category.id}`}>{post.category.name}</Link>}
          </nav>
          <h1 className={styles.title}>{post.title}</h1>
        </div>
      </div>

      <div className={styles.column}>
        <div className={styles.meta}>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.category && (
            <Link href={`/categories/${post.category.id}`} className={styles.category}>{post.category.name}</Link>
          )}
          {post.author && <span>書いた人：{post.author.name}</span>}
        </div>
        {post.tags && post.tags.length > 0 && (
          <ul className={styles.tags}>
            {post.tags.map((t) => (
              <li key={t.id}>
                <Link href={`/tags/${t.id}`}>#{t.name}</Link>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.paper}>
          {post.eyecatch && <img className={styles.eyecatch} src={post.eyecatch.url} alt="" />}
          <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className={styles.actions}>
            <CopyUrlButton label="この記事のURLをコピー" />
            <BackButton />
          </div>
        </div>
      </div>

      {related && related.contents.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.relatedTitle}>関連記事</h2>
          <PostList posts={related.contents} />
        </section>
      )}
    </article>
  );
}
