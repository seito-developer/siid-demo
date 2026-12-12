import { cacheLife, cacheTag } from "next/cache";
import { isMicroCMSRequestError, type MicroCMSQueries } from "microcms-js-sdk";
import { client } from "./client";
import type { Category, Post, Tag } from "./types";

export const PER_PAGE = 6;

export async function getPosts(queries?: MicroCMSQueries) {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  return client.getList<Post>({ endpoint: "blogs", queries });
}

export async function getPost(id: string) {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  try {
    return await client.getListDetail<Post>({ endpoint: "blogs", contentId: id });
  } catch (e) {
    if (isMicroCMSRequestError(e) && e.status === 404) return null;
    if ((e as { status?: number }).status === 404) return null; // モック用
    throw e;
  }
}

// 下書きは draftMode 中にだけ呼ぶ（キャッシュしない）
export async function getDraftPost(id: string, draftKey: string) {
  return client.getListDetail<Post>({ endpoint: "blogs", contentId: id, queries: { draftKey } });
}

export async function getAllPostIds() {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  return client.getAllContentIds({ endpoint: "blogs" });
}

export async function getCategories() {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  return (await client.getList<Category>({ endpoint: "categories", queries: { limit: 100 } })).contents;
}

export async function getTags() {
  "use cache";
  cacheTag("posts");
  cacheLife("max");
  return (await client.getList<Tag>({ endpoint: "tags", queries: { limit: 100 } })).contents;
}
