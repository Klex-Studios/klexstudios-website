"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import styles from "./site-actions.module.css";

export default function ShareLink({ url, german }: { url: string; german: boolean }) {
  const [message, setMessage] = useState("");
  const [showUrl, setShowUrl] = useState(false);

  async function share() {
    setMessage("");
    setShowUrl(false);
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage(german ? "Link kopiert." : "Link copied.");
    } catch {
      setMessage(german ? "Link zum Kopieren" : "Link to copy");
      setShowUrl(true);
    }
  }

  return (
    <div className={styles.share}>
      <button type="button" onClick={share}><Share2 size={16} aria-hidden="true" /> {german ? "Seite teilen" : "Share page"}</button>
      <span role="status">{message}</span>
      {showUrl && <input readOnly value={url} aria-label={message} onFocus={event => event.currentTarget.select()} />}
    </div>
  );
}
