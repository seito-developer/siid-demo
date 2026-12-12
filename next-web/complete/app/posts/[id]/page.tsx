import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cookies, draftMode } from "next/headers";
import { getAllPostIds, getDraftPost, getPost, getPosts } from "@/lib/microcms";
import { formatDate, PostList } from "@/components/PostList";
import { CopyUrlButton } from "@/components/CopyUrlButton";
import { BackButton } from "@/components/BackButton";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return (await getAllPostIds()).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/posts/[id]">): Promise<Metadata> {
  const post = await getPost((await params).id);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: post.eyecatch ? { images: [post.eyecatch.url] } : undefined,
  };
}

export default async function Page({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params;
  const { isEnabled } = await draftMode();
  const draftKey = isEnabled
    ? (await cookies()).get("microcms-draft-key")?.value
    : undefined;
  const post = draftKey
    ? await getDraftPost(id, draftKey).catch(() => null)
    : await getPost(id);
  if (!post) notFound();

  const related = post.category
    ? (
        await getPosts({
          filters: `category[equals]${post.category.id}[and]id[not_equals]${post.id}`,
          limit: 3,
        })
      ).contents
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.publishedAt,
    author: post.author
      ? { "@type": "Person", name: post.author.name }
      : undefined,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <nav aria-label="パンくずリスト" className={styles.breadcrumb}>
            <Link href="/">ホーム</Link>
            {post.category && (
              <Link href={`/categories/${post.category.id}`}>
                {post.category.name}
              </Link>
            )}
          </nav>
          <h1 className={styles.title}>{post.title}</h1>
        </div>
      </div>

      <div className={styles.column}>
        <div className={styles.meta}>
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt)}
          </time>
          {post.category && (
            <Link
              href={`/categories/${post.category.id}`}
              className={styles.category}
            >
              {post.category.name}
            </Link>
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
          {post.eyecatch && (
            <Image
              className={styles.eyecatch}
              src={post.eyecatch.url}
              alt=""
              width={post.eyecatch.width ?? 1200}
              height={post.eyecatch.height ?? 630}
              sizes="(max-width: 860px) 100vw, 800px"
              priority
            />
          )}
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          <div className={styles.actions}>
            <CopyUrlButton label="この記事のURLをコピー" />
            <BackButton />
          </div>
        </div>
      </div>

      <section className={styles.related}>
        <h2 className={styles.relatedTitle}>関連記事</h2>
        <PostList posts={related} />
      </section>
    </article>
  );
}
