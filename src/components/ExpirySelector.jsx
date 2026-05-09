import styles from "./ExpirySelector.module.css";

const OPTIONS = [
  { label: "7 days",   sub: "Short-term" },
  { label: "30 days",  sub: "Monthly"    },
  { label: "6 months", sub: "Long-term"  },
  { label: "Never",    sub: "Permanent"  },
];

export default function ExpirySelector({ selected, onChange }) {
  return (
    <div>
      <div className={styles.btnGroup}>
        {OPTIONS.map((opt, i) => (
          <button
            key={opt.label}
            onClick={() => onChange(i)}
            className={`${styles.btn} ${selected === i ? styles.active : ""}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className={styles.subLabels}>
        {OPTIONS.map((opt) => (
          <span key={opt.sub} className={styles.sub}>
            {opt.sub}
          </span>
        ))}
      </div>
    </div>
  );
}
