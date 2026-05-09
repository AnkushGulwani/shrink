import styles from "./ResultBox.module.css";

export default function ResultBox({ shortUrl, onCopy, copied }) {
  return (
    <div className={styles.box}>
      <div className={styles.left}>
        <span className={styles.dot} />
        <span className={styles.url}>{shortUrl}</span>
      </div>
      <button
        onClick={onCopy}
        className={`${styles.copyBtn} ${copied ? styles.copied : ""}`}
      >
        {copied ? "COPIED ✓" : "COPY"}
      </button>
    </div>
  );
}
