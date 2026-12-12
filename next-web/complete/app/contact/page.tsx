import { ContactForm } from "./ContactForm";
import { PageTitle } from "@/components/PageTitle";

export const metadata = { title: "お問い合わせ" };

export default function Page() {
  return (
    <>
      <PageTitle sub="ご質問・ご感想は、こちらのフォームからお送りください">お問い合わせ</PageTitle>
      <ContactForm />
    </>
  );
}
