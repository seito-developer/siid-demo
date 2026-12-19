import { BackButton } from "@/components/BackButton";
import { ContactForm } from "./ContactForm";

export const metadata = { title: "お問い合わせ" };

export default function Contact() {
  return (
    <>
      <h1>お問い合わせ</h1>
      <ContactForm />
      <BackButton />
    </>
  );
}
