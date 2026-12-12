import { draftMode, cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDraftPost } from "@/lib/microcms";

// microCMSの画面プレビューのURL： https://<サイト>/api/draft?secret=<合言葉>&id={CONTENT_ID}&draftKey={DRAFT_KEY}
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const id = searchParams.get("id");
  const draftKey = searchParams.get("draftKey");

  if (secret !== process.env.MICROCMS_PREVIEW_SECRET || !id || !draftKey) {
    return new Response("Invalid request", { status: 401 });
  }
  // 記事が実在するか確かめてから有効にする（任意のURLへ飛ばされないように）
  const post = await getDraftPost(id, draftKey).catch(() => null);
  if (!post) return new Response("Not found", { status: 404 });

  (await draftMode()).enable();
  (await cookies()).set("microcms-draft-key", draftKey, { httpOnly: true, sameSite: "none", secure: true, path: "/" });
  redirect(`/posts/${post.id}`);
}
