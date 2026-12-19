import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getDraftPost } from "@/lib/microcms";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const id = searchParams.get("id");
  const draftKey = searchParams.get("draftKey");

  if (secret !== process.env.MICROCMS_PREVIEW_SECRET || !id || !draftKey) {
    return new Response("Invalid request", { status: 401 });
  }

  const post = await getDraftPost(id, draftKey).catch(() => null);
  if (!post) {
    return new Response("Not found", { status: 404 });
  }

  (await draftMode()).enable();
  (await cookies()).set("microcms-draft-key", draftKey, { httpOnly: true, secure: true });
  redirect(`/posts/${post.id}`);
}
