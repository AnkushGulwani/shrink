import styles from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        Shr<b>ink</b>
        <span className={styles.dot}>.</span>
      </div>
      <div className={styles.badge}>OPEN SOURCE · FREE</div>
    </nav>
  );
}
