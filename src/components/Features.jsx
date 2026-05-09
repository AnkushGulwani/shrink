import styles from "./Features.module.css";

const FEATURES = [
  {
    num: "01",
    title: "Lightning fast",
    desc: "Powered by Redis cache — repeated visits redirect in under a millisecond.",
  },
  {
    num: "02",
    title: "Custom links",
    desc: "Choose your own short code instead of a random one — make it memorable.",
  },
  {
    num: "03",
    title: "Auto-expiry",
    desc: "Set an expiry on any link — it dies automatically, no cleanup needed.",
  },
];

export default function Features() {
  return (
    <>
      <hr className={styles.divider} />
      <div className={styles.grid}>
        {FEATURES.map((f) => (
          <div key={f.num} className={styles.card}>
            <div className={styles.num}>{f.num}</div>
            <div className={styles.title}>{f.title}</div>
            <div className={styles.desc}>{f.desc}</div>
          </div>
        ))}
      </div>
    </>
  );
}
