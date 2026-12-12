import styles from "./PageTitle.module.css";

export function PageTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>{children}</h1>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  );
}
