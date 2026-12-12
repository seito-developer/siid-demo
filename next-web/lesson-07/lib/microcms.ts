import { cacheLife } from "next/cache";
import { client } from "./client";
import type { Post } from "./types";

export async function getPosts() {
  "use cache";
  cacheLife("max");
  return client.getList<Post>({ endpoint: "blogs" });
}
