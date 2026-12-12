import { draftMode } from "next/headers";
import { exitPreview } from "@/app/api/draft/actions";

export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  return (
    <aside role="status">
      下書きプレビュー中です
      <form action={exitPreview}>
        <button type="submit">プレビューを終了</button>
      </form>
    </aside>
  );
}
