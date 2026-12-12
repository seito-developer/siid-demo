import { revalidateTag } from "next/cache";

// microCMSのWebhook（カスタム通知）から呼ばれる
export async function POST(request: Request) {
  const secret = request.headers.get("x-webhook-secret");
  if (!secret || secret !== process.env.MICROCMS_WEBHOOK_SECRET) {
    return Response.json({ message: "Invalid secret" }, { status: 401 });
  }
  revalidateTag("posts", "max");
  return Response.json({ revalidated: true });
}
