import type { Metadata } from "next";
import Link from "next/link";
import Form from "next/form";
import { Geist, Geist_Mono } from "next/font/google";
import { PreviewBanner } from "@/components/PreviewBanner";
import { getCategories } from "@/lib/microcms";
import "./globals.css";
import styles from "./layout.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Sample Blog", template: "%s | Sample Blog" },
  description: "Next.jsとmicroCMSで作るブログ",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();

  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <PreviewBanner />
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.logo}>Sample Blog</Link>
            <nav className={styles.nav}>
              {categories.map((c) => (
                <Link key={c.id} href={`/categories/${c.id}`}>{c.name}</Link>
              ))}
            </nav>
            <Form action="/search" className={styles.search}>
              <input name="q" type="search" placeholder="記事を検索" aria-label="記事を検索" />
            </Form>
            <Link href="/contact" className={styles.contact}>お問い合わせ</Link>
          </div>
        </header>
        <main className={styles.main}>{children}</main>
        <footer className={styles.footer}>
          <p className={styles.footerInner}>© 2026 Sample Blog</p>
        </footer>
      </body>
    </html>
  );
}
