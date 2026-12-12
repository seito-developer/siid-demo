"use client";

import { useState } from "react";
import styles from "./Button.module.css";

export function CopyUrlButton({ label }: { label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
  }

  return <button className={styles.button} onClick={copy}>{copied ? "コピーしました" : label}</button>;
}
