import { cacheLife } from "next/cache";
import { isMicroCMSRequestError } from "microcms-js-sdk";
import { client } from "./client";
import type { Post } from "./types";

export async function getPosts() {
  "use cache";
  cacheLife("max");
  return client.getList<Post>({ endpoint: "blogs" });
}

export async function getPost(id: string) {
  "use cache";
  cacheLife("max");
  try {
    return await client.getListDetail<Post>({ endpoint: "blogs", contentId: id });
  } catch (e) {
    if (isMicroCMSRequestError(e) && e.status === 404) return null;
    throw e;
  }
}

export async function getAllPostIds() {
  "use cache";
  cacheLife("max");
  return client.getAllContentIds({ endpoint: "blogs" });
}
