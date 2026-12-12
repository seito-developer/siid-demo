import type { MetadataRoute } from "next";
import { getAllPostIds } from "@/lib/microcms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL ?? "http://localhost:3000";
  const ids = await getAllPostIds();
  return [{ url: base }, ...ids.map((id) => ({ url: `${base}/posts/${id}` }))];
}
