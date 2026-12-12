"use server";
import { draftMode, cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function exitPreview() {
  (await draftMode()).disable();
  (await cookies()).delete("microcms-draft-key");
  redirect("/");
}
