import Link from "next/link";
import styles from "./Pagination.module.css";

type Props = {
  totalCount: number;
  perPage: number;
  current: number;
  // 各ページのURLを返す関数（一覧は /page/2、検索は /search?q=…&page=2 など）
  href?: (page: number) => string;
};

export function Pagination({ totalCount, perPage, current, href = (n) => (n === 1 ? "/" : `/page/${n}`) }: Props) {
  const pages = Math.ceil(totalCount / perPage);
  if (pages <= 1) return null;
  return (
    <nav aria-label="ページ送り" className={styles.pagination}>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
        n === current ? (
          <span key={n} aria-current="page" className={`${styles.item} ${styles.current}`}>{n}</span>
        ) : (
          <Link key={n} href={href(n)} className={styles.item}>{n}</Link>
        ),
      )}
    </nav>
  );
}
