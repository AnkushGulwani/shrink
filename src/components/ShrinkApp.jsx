import { useState, useRef, useEffect } from "react";
import NavBar from "./NavBar";
import HeroForm from "./HeroForm";
import Features from "./Features";
import Footer from "./Footer";
import styles from "./ShrinkApp.module.css";

export default function ShrinkApp() {
  const [url, setUrl] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [expiryIdx, setExpiryIdx] = useState(3); // "Never"
  const [advOpen, setAdvOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const urlInputRef = useRef(null);

  useEffect(() => {
    urlInputRef.current?.focus();
  }, []);

  function buildExpiry(days) {
    if (!days) return null;
    const d = new Date();
    d.setDate(d.getDate() + days);
    // Java LocalDateTime format (no timezone suffix)
    return d.toISOString().slice(0, 19);
  }

  async function handleShorten(expiryDays) {
    setError("");
    setShortUrl("");

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      setError("URL must start with http:// or https://");
      return;
    }

    const body = {
      longUrl: url.trim(),
      customCode: customSlug.trim() || null,
      customExpiry: buildExpiry(expiryDays),
    };

    setLoading(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
      const res = await fetch(`${baseUrl}/api/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Server error: ${res.status}`);
      }

      const result = await res.text();
      setShortUrl(result);
    } catch (err) {
      setError(err.message || "Something went wrong. Is the server running?");
    } finally {
      setLoading(false);
    }
  }
  function handleCopy() {
    if (!shortUrl) return;
    navigator.clipboard.writeText(shortUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className={styles.page}>
      <div className={styles.frame}>
        <NavBar />
        <HeroForm
          url={url}
          setUrl={(v) => { setUrl(v); setError(""); setShortUrl(""); }}
          customSlug={customSlug}
          setCustomSlug={setCustomSlug}
          expiryIdx={expiryIdx}
          setExpiryIdx={setExpiryIdx}
          advOpen={advOpen}
          setAdvOpen={setAdvOpen}
          loading={loading}
          shortUrl={shortUrl}
          error={error}
          copied={copied}
          urlInputRef={urlInputRef}
          onShorten={handleShorten}
          onCopy={handleCopy}
        />
        <Features />
        <Footer />
      </div>
    </div>
  );
}
