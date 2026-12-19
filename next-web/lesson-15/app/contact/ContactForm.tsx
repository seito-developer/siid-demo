"use client";
import { useActionState } from "react";
import { sendContact, type ContactState } from "./actions";
import styles from "./ContactForm.module.css";

const initialState: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  return (
    <form action={formAction} className={styles.form}>
      <label className={styles.field}>
        <span className={styles.label}>お名前</span>
        <input name="name" defaultValue={state.values?.name} className={styles.input} />
        {state.errors?.name && <span className={styles.error}>{state.errors.name}</span>}
      </label>
      <label className={styles.field}>
        <span className={styles.label}>メールアドレス</span>
        <input name="email" defaultValue={state.values?.email} className={styles.input} />
        {state.errors?.email && <span className={styles.error}>{state.errors.email}</span>}
      </label>
      <label className={styles.field}>
        <span className={styles.label}>内容</span>
        <textarea name="body" rows={6} defaultValue={state.values?.body} className={styles.input} />
        {state.errors?.body && <span className={styles.error}>{state.errors.body}</span>}
      </label>
      <input name="website" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "送信中…" : "送信する"}
        </button>
      </div>
      {state.message && <p className={state.ok ? styles.done : styles.error}>{state.message}</p>}
    </form>
  );
}
