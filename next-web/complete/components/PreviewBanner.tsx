import { draftMode } from "next/headers";
import styles from "./PreviewBanner.module.css";

export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <aside role="status" className={styles.banner}>
      下書きのプレビュー中です
      <form action="/api/draft/disable" method="GET">
        <button type="submit">プレビューを終了</button>
      </form>
    </aside>
  );
}
