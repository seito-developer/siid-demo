"use client";
import { useActionState } from "react";
import { sendContact, type ContactState } from "./actions";
import { BackButton } from "@/components/BackButton";
import button from "@/components/Button.module.css";
import styles from "./ContactForm.module.css";

const initial: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  return (
    <form action={action} className={styles.form}>
      <label className={styles.field}>
        <span className={styles.label}>お名前</span>
        <input name="name" className={styles.input} />
        {state.errors?.name && <span role="alert" className={styles.error}>{state.errors.name}</span>}
      </label>
      <label className={styles.field}>
        <span className={styles.label}>メールアドレス</span>
        <input name="email" type="email" className={styles.input} />
        {state.errors?.email && <span role="alert" className={styles.error}>{state.errors.email}</span>}
      </label>
      <label className={styles.field}>
        <span className={styles.label}>内容</span>
        <textarea name="body" rows={6} className={styles.input} />
        {state.errors?.body && <span role="alert" className={styles.error}>{state.errors.body}</span>}
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" hidden />
      <div className={styles.actions}>
        <button className={`${button.button} ${button.primary}`} disabled={pending}>{pending ? "送信中…" : "送信する"}</button>
        <BackButton />
      </div>
      {state.message && <p className={state.ok ? styles.done : styles.error}>{state.message}</p>}
    </form>
  );
}
