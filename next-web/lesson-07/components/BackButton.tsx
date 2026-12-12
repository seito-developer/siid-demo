"use client";

import { useRouter } from "next/navigation";
import styles from "./Button.module.css";

export function BackButton() {
  const router = useRouter();
  return <button className={styles.button} onClick={() => router.back()}>前のページに戻る</button>;
}
