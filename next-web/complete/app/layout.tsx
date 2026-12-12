import type { Metadata } from "next";
import Link from "next/link";
import Form from "next/form";
import { Noto_Sans_JP } from "next/font/google";
import { Suspense } from "react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { getCategories } from "@/lib/microcms";
import "./globals.css";
import styles from "./layout.module.css";

const noto = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-noto" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "Sample Blog", template: "%s | Sample Blog" },
  description: "Next.jsとmicroCMSで作るブログ",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();
  return (
    <html lang="ja" className={noto.variable}>
      <body>
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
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
          <div className={styles.footerInner}>
            <p className={styles.footerTitle}>Sample Blog</p>
            <nav className={styles.footerNav}>
              {categories.map((c) => (
                <Link key={c.id} href={`/categories/${c.id}`}>{c.name}</Link>
              ))}
              <Link href="/contact">お問い合わせ</Link>
            </nav>
            <p className={styles.copyright}>© 2026 Sample Blog</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
