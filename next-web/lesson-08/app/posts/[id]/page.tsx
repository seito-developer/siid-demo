import { notFound } from "next/navigation";
import { getAllPostIds, getPost } from "@/lib/microcms";
import { formatDate } from "@/components/PostList";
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

  return (
    <article>
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.title}>{post.title}</h1>
        </div>
      </div>

      <div className={styles.column}>
        <div className={styles.meta}>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          {post.category && <span className={styles.category}>{post.category.name}</span>}
          {post.author && <span>書いた人：{post.author.name}</span>}
        </div>
        {post.tags && post.tags.length > 0 && (
          <ul className={styles.tags}>
            {post.tags.map((t) => (
              <li key={t.id}>#{t.name}</li>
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
    </article>
  );
}
