import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div className={styles.top}>
        <span className={styles.label}>SHRINK · 2026</span>
        <span className={styles.label}>BUILT WITH SPRING BOOT + REDIS</span>
      </div>
      <div className={styles.bottom}>
        <span className={styles.txt}>Designed &amp; developed by</span>
        <a
          href="https://www.linkedin.com/in/ankush-gulwani-abc/"
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          Ankush Gulwani
        </a>
      </div>
    </footer>
  );
}
