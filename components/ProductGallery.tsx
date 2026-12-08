"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Maximize, Minus, Plus } from "lucide-react";
import styles from "./ProductCaseStudy.module.css";

type Item = { label: string; title?: string; screen: ReactNode; src?: string; caption?: string };

export default function ProductGallery({ items, german, label }: {
  items: Item[];
  german: boolean;
  label: string;
}) {
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const item = items[selected];
  function select(index: number) {
    const rail = track.current;
    const slide = rail?.children.item(index);
    if (!rail || !(slide instanceof HTMLElement)) return;
    const left = rail.scrollLeft + slide.getBoundingClientRect().left - rail.getBoundingClientRect().left
      - (rail.clientWidth - slide.offsetWidth) / 2;
    rail.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function updateSlide(rail: HTMLDivElement) {
    const center = rail.getBoundingClientRect().left + rail.clientWidth / 2;
    const closest = Array.from(rail.children).reduce((nearest, slide, index) => {
      const bounds = slide.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - center);
      return distance < nearest.distance ? { index, distance } : nearest;
    }, { index: 0, distance: Infinity });
    setSelected(closest.index);
  }

  function move(offset: number) {
    const next = selected + offset;
    select(Math.max(0, Math.min(items.length - 1, next)));
  }

  return (
    <div className={styles.portraitGallery} role="region" aria-label={label} onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey || dialog.current?.open) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        if (track.current?.contains(event.target as Node)) track.current.focus({ preventScroll: true });
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <div className={styles.portraitTrack} id={id} ref={track} tabIndex={0}
        aria-label={german ? "Wischbare Vorschau" : "Swipeable preview"}
        onScroll={event => updateSlide(event.currentTarget)}>
        {items.map(({ label, screen }, index) => (
          <div key={label} className={styles.portraitSlide} data-active={index === selected} inert={index !== selected}>
            {screen}
          </div>
        ))}
      </div>
      <div className={styles.portraitControls} role="group" aria-label={german ? "Galerie steuern" : "Gallery controls"}>
        <button type="button" disabled={selected === 0} onClick={() => move(-1)}
          aria-label={german ? "Vorherige Ansicht" : "Previous view"}><ArrowLeft size={18} aria-hidden="true" /></button>
        {items.map(({ label }, index) => (
          <button key={label} type="button" className={styles.portraitDot} aria-label={label}
            aria-controls={id} aria-pressed={selected === index} onClick={() => select(index)} />
        ))}
        <button type="button" disabled={selected === items.length - 1} onClick={() => move(1)}
          aria-label={german ? "Nächste Ansicht" : "Next view"}><ArrowRight size={18} aria-hidden="true" /></button>
        {item.src && <button type="button" onClick={() => dialog.current?.showModal()}
          aria-label={german ? "Vollbild ansehen" : "View full size"}><Maximize size={17} aria-hidden="true" /></button>}
      </div>
      <div className={styles.portraitCaption} aria-live="polite" aria-atomic="true">
        <h3>{item.title ?? item.label}</h3>
        {item.caption && <p>{item.caption}</p>}
      </div>
      {item.src && (
        <dialog ref={dialog} className={styles.screenDialog} aria-label={item.label} onClose={() => setZoom(false)}>
          <div className={styles.lightboxControls}>
            <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
              {zoom ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
              Zoom
            </button>
            <form method="dialog"><button type="submit">{german ? "Schließen" : "Close"}</button></form>
          </div>
          <div className={styles.lightboxViewport} data-zoom={zoom} tabIndex={zoom ? 0 : undefined}
            role="region" aria-label="Screenshot">
            {/* The lightbox loads the original screenshot. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.label} loading="lazy" />
          </div>
        </dialog>
      )}
    </div>
  );
}
