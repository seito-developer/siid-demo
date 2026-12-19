"use server";
import { Resend } from "resend";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: { name?: string; email?: string; body?: string };
  values?: { name: string; email: string; body: string };
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const website = String(formData.get("website") ?? "");

  // おとりの欄が埋まっていたら、送ったふりをして何もしない
  if (website) return { ok: true, message: "送信しました" };

  const errors: ContactState["errors"] = {};
  if (!name || name.length > 50) errors.name = "お名前を50文字以内で入力してください";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "メールアドレスの形式が正しくありません";
  if (!body || body.length > 2000) errors.body = "内容を2000文字以内で入力してください";
  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "入力内容を確認してください", errors, values: { name, email, body } };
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
    return {
      ok: false,
      message: "送信に失敗しました。時間をおいてお試しください",
      values: { name, email, body },
    };
  }
  return { ok: true, message: "送信しました" };
}
