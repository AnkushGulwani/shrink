import styles from "./ErrorBox.module.css";

export default function ErrorBox({ message }) {
  return (
    <div className={styles.box}>
      <span className={styles.icon}>✕</span>
      <span className={styles.msg}>{message}</span>
    </div>
  );
}
