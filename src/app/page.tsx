"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [auditData, setAuditData] = useState<any | null>(null);

  const handleRunAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    // Basic URL validation
    try {
      new URL(url);
    } catch (_) {
      setError("Please enter a valid URL (e.g. https://yoursite.framer.website)");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });

      if (!res.ok) {
        throw new Error("Failed to scan website. Please try again.");
      }

      const data = await res.json();
      setAuditData(data);
    } catch (err: any) {
      setError(err.message || "Failed to run audit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Hero / Input Section */}
      <header className={styles.hero} style={auditData ? { padding: "var(--space-4) 0", transition: "all 0.4s" } : {}}>
        <h1 style={auditData ? { fontSize: "2rem" } : {}}>
          Framer QA Engine
        </h1>
        {!auditData && <p>Analyze your Framer site for design consistency, broken links, and template requirements.</p>}

        <form onSubmit={handleRunAudit} className={styles.searchForm}>
          <input
            type="url"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError(null); }}
            placeholder="Paste your Framer URL here..."
            className={styles.searchInput}
            disabled={loading}
          />
          <button type="submit" className={styles.runBtn} disabled={loading || !url.trim()}>
            {loading ? "Scanning..." : "Run Audit"}
          </button>
        </form>
        {error && <div className={styles.error}>{error}</div>}
      </header>

      {/* Dashboard View */}
      {auditData && (
        <main className={styles.dashboard}>
          <Dashboard data={auditData} />
        </main>
      )}
    </div>
  );
}
