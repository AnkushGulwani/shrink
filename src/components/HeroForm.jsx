import ExpirySelector from "./ExpirySelector";
import ResultBox from "./ResultBox";
import ErrorBox from "./ErrorBox";
import styles from "./HeroForm.module.css";

const EXPIRY_OPTIONS = [
  { label: "7 days",   days: 7   },
  { label: "30 days",  days: 30  },
  { label: "6 months", days: 183 },
  { label: "Never",    days: null },
];

export default function HeroForm({
  url, setUrl,
  customSlug, setCustomSlug,
  expiryIdx, setExpiryIdx,
  advOpen, setAdvOpen,
  loading, shortUrl, error, copied,
  urlInputRef, onShorten, onCopy,
}) {
  function handleKeyDown(e) {
    if (e.key === "Enter") onShorten(EXPIRY_OPTIONS[expiryIdx].days);
  }

  return (
    <section className={styles.hero}>
      {/* Heading */}
      <span className={styles.tag}>url shortener</span>
      <h1 className={styles.titleBold}>Make it</h1>
      <h1 className={styles.titleThin}>shorter.</h1>
      <p className={styles.sub}>Paste your long URL. Get a clean short link. No sign-up.</p>

      {/* Form card */}
      <div className={styles.card}>

        {/* Input row */}
        <div className={styles.inputRow}>
          <input
            ref={urlInputRef}
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="https://your-very-long-url-goes-here.com/path"
            className={styles.urlInput}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            onClick={() => onShorten(EXPIRY_OPTIONS[expiryIdx].days)}
            disabled={loading}
            className={styles.shrinkBtn}
          >
            {loading ? "SHRINKING…" : "SHRINK →"}
          </button>
        </div>

        {/* Advanced toggle */}
        <button
          className={styles.toggleBtn}
          onClick={() => setAdvOpen((o) => !o)}
        >
          <span
            className={styles.toggleArrow}
            style={{ transform: advOpen ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            ↓
          </span>
          {advOpen ? "hide options" : "advanced options"}
        </button>

        {/* Advanced panel */}
        {advOpen && (
          <div className={styles.advPanel}>

            {/* Custom slug */}
            <div className={styles.advSection}>
              <div className={styles.advTitle}>Custom slug</div>
              <div className={styles.advHint}>
                Leave blank for a random code like{" "}
                <code className={styles.code}>g7xK2</code>. Enter something memorable instead.
              </div>
              <div className={styles.slugRow}>
                <span className={styles.slugPrefix}>shrink-backend.onrender.com/</span>
                <input
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  placeholder="my-custom-link"
                  className={styles.slugInput}
                />
              </div>
            </div>

            {/* Expiry */}
            <div className={styles.advSection} style={{ borderBottom: "none" }}>
              <div className={styles.advTitle}>Link expiry</div>
              <div className={styles.advHint}>
                How long the link stays active. Expired links show a "link expired" page.
              </div>
              <ExpirySelector selected={expiryIdx} onChange={setExpiryIdx} />
            </div>

          </div>
        )}

        {/* Feedback */}
        {shortUrl && <ResultBox shortUrl={shortUrl} onCopy={onCopy} copied={copied} />}
        {error    && <ErrorBox message={error} />}
      </div>
    </section>
  );
}