import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/lib/types";
import styles from "./PostList.module.css";

export function formatDate(iso?: string) {
  return iso ? new Date(iso).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" }) : "";
}

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return <p className={styles.empty}>記事がありません</p>;
  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.id} className={styles.card}>
          <Link href={`/posts/${post.id}`}>
            <div className={styles.thumb}>
              {post.eyecatch ? (
                <Image
                  src={post.eyecatch.url}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 360px"
                />
              ) : (
                <span className={styles.noImage}>No Image</span>
              )}
              {post.category && <span className={styles.badge}>{post.category.name}</span>}
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.meta}>
                <span>{post.author?.name}</span>
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
