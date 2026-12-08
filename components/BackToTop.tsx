"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import styles from "./site-actions.module.css";

export default function BackToTop({ german }: { german: boolean }) {
  const [visible, setVisible] = useState(false);
  const label = german ? "Nach oben" : "Back to top";

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 520);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button className={styles.top} type="button" aria-label={label} onClick={() => {
      document.querySelector<HTMLElement>("#main-content")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }}>
      <ArrowUp size={19} aria-hidden="true" />
      <span aria-hidden="true">{label}</span>
    </button>
  );
}
