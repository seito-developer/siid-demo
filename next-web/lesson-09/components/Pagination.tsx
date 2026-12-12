import Link from "next/link";
import styles from "./Pagination.module.css";

type Props = {
  totalCount: number;
  perPage: number;
  current: number;
};

export function Pagination({ totalCount, perPage, current }: Props) {
  const pages = Math.ceil(totalCount / perPage);
  if (pages <= 1) return null;
  return (
    <nav aria-label="ページ送り" className={styles.pagination}>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
        n === current ? (
          <span key={n} aria-current="page" className={`${styles.item} ${styles.current}`}>{n}</span>
        ) : (
          <Link key={n} href={n === 1 ? "/" : `/page/${n}`} className={styles.item}>{n}</Link>
        ),
      )}
    </nav>
  );
}
