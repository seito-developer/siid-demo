"use server";
import { Resend } from "resend";

export type ContactState = { ok: boolean; message: string; errors?: Record<string, string> };

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const website = String(formData.get("website") ?? ""); // スパム対策のおとり欄

  if (website) return { ok: true, message: "送信しました" };
  const errors: Record<string, string> = {};
  if (!name || name.length > 50) errors.name = "お名前を50文字以内で入力してください";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "メールアドレスの形式が正しくありません";
  if (!body || body.length > 2000) errors.body = "お問い合わせ内容を2000文字以内で入力してください";
  if (Object.keys(errors).length) return { ok: false, message: "入力内容を確認してください", errors };

  if (!process.env.RESEND_API_KEY) {
    console.log("[contact] RESEND_API_KEY が無いので送信を省略", { name, email });
    return { ok: true, message: "送信しました（検証：メールは送っていません）" };
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: process.env.CONTACT_TO_EMAIL!,
    replyTo: email,
    subject: `お問い合わせ：${name}`,
    text: body,
  });
  if (error) {
    console.error(error);
    return { ok: false, message: "送信に失敗しました。時間をおいてお試しください" };
  }
  return { ok: true, message: "送信しました" };
}
