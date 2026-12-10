"use client";

import { STUDIO_LOGO } from "@/lib/products";
import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import styles from "./navigation.module.css";

type Props = {
  locale: string; page: string; home: string;
  links: { key: string; label: string; href: string }[];
  languages: { key: string; href: string }[];
  labels: { navigation: string; language: string; menu: string; close: string; skip: string };
};

function LinkFeedback() {
  const { pending } = useLinkStatus();
  return pending ? <span className={styles.linkFeedback} aria-hidden="true" /> : null;
}

export default function StudioNavigation({ locale, page, home, links, languages, labels }: Props) {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const skipTarget = useRef<HTMLElement | null>(null);
  const id = useId();
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(page);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = header.current;
      if (!element) return;
      element.dataset.scrolled = String(window.scrollY > 24);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      element.style.setProperty("--reading-progress", String(distance > 0 ? Math.min(1, window.scrollY / distance) : 0));
      if (page === "home") {
        const section = ["contact", "manifesto", "about"].find(key => {
          const rect = document.getElementById(key)?.getBoundingClientRect();
          return rect && rect.top <= Math.max(150, innerHeight * .28);
        });
        setActive(section ?? "home");
      } else {
        setActive(page);
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [page]);

  useEffect(() => {
    if (!open) return;
    const element = header.current, details = menu.current;
    if (!element || !details) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const outside = [...(element.parentElement?.children ?? [])].filter(node => node !== element && node instanceof HTMLElement) as HTMLElement[];
    const previousInert = outside.map(node => node.inert);
    outside.forEach(node => { node.inert = true; });
    const close = () => { details.open = false; details.querySelector("summary")?.focus(); };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(); }
      if (event.key !== "Tab") return;
      const targets = [...element.querySelectorAll<HTMLElement>('a[href], summary, button')].filter(node => node.tabIndex >= 0 && node.getClientRects().length > 0);
      const first = targets[0], last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const desktop = window.matchMedia("(min-width: 1001px)");
    const resized = () => { if (desktop.matches) close(); };
    desktop.addEventListener("change", resized);
    document.addEventListener("keydown", keyboard);
    return () => {
      document.body.style.overflow = previousOverflow;
      outside.forEach((node, i) => { node.inert = previousInert[i]; });
      skipTarget.current?.focus({ preventScroll: true });
      skipTarget.current = null;
      document.removeEventListener("keydown", keyboard); desktop.removeEventListener("change", resized);
    };
  }, [open]);

  const closeMenu = () => { if (menu.current) menu.current.open = false; };
  function skipToMain(event: MouseEvent<HTMLAnchorElement>) {
    if (!open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    skipTarget.current = document.getElementById("main-content");
    closeMenu();
  }

  const navLinks = (desktop = false) => links.map(item => <Link key={item.key} href={item.href} onClick={closeMenu}
    className={item.key === "contact" ? styles.contact : undefined}
    aria-current={active === item.key ? (["about", "manifesto", "contact"].includes(item.key) ? "location" : "page") : undefined}>
    {desktop && active === item.key && (
      <motion.span className={styles.activeMarker} layoutId={reducedMotion ? undefined : "active-link"}
        initial={false} transition={{ type: "spring", stiffness: 430, damping: 38 }} aria-hidden="true" />
    )}
    <span>{item.label}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg><LinkFeedback />
  </Link>);

  return <header ref={header} className={styles.header} data-scrolled="false">
    <a className={styles.skip} href="#main-content" onClick={skipToMain}>{labels.skip}</a>
    <div className={styles.bar}>
      <Link className={styles.brand} href={home} onClick={closeMenu}>
        <Image src={STUDIO_LOGO} alt="" width={42} height={42} sizes="42px" />
        <span>Klex{" "}<small>Studios</small></span>
      </Link>
      <LayoutGroup id={id}>
        <nav className={styles.desktop} aria-label={labels.navigation}>{navLinks(true)}</nav>
      </LayoutGroup>
      <nav className={styles.languages} aria-label={labels.language}>
        {languages.map(language => <Link key={language.key} href={language.href} onClick={closeMenu}
          lang={language.key} hrefLang={language.key} aria-current={language.key === locale ? "page" : undefined}
          aria-label={language.key === "de" ? "DE – Deutsch" : "EN – English"}>{language.key.toUpperCase()}<LinkFeedback /></Link>)}
      </nav>
      <details ref={menu} className={styles.mobile} onToggle={event => setOpen(event.currentTarget.open)}>
        <summary aria-controls={id} aria-label={open ? labels.close : labels.menu}>
          <span className={styles.menuIcon} aria-hidden="true"><i /><i /></span>
        </summary>
        <div className={styles.panel} id={id}>
          <nav aria-label={labels.navigation}>{navLinks()}</nav>
        </div>
        <button className={styles.backdrop} type="button" onClick={() => { closeMenu(); menu.current?.querySelector("summary")?.focus(); }} aria-label={labels.close} tabIndex={-1} />
      </details>
    </div>
    <div className={styles.progress} aria-hidden="true" />
  </header>;
}
