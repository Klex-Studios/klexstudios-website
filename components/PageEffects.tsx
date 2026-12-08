"use client";

import { useEffect, useRef } from "react";
import styles from "./effects.module.css";

export default function PageEffects({ product = false }: { product?: boolean }) {
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = marker.current?.parentElement;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)");
    const selector = product ? "[data-reveal]" : "main > section:not(:first-child), [data-spotlight]";
    const elements = root.querySelectorAll<HTMLElement>(selector);
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        target.dataset.revealState = "visible";
        observer.unobserve(target);
      }
    });

    elements.forEach(element => {
      const delay = Number(element.dataset.revealDelay ?? 0);
      element.style.setProperty("--reveal-delay", `${Math.min(delay, 130)}ms`);
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });

    const cleanups: (() => void)[] = [];
    function track(area: HTMLElement, move: (x: number, y: number) => void, reset: () => void) {
      let frame = 0;
      const pointer = ({ clientX, clientY, pointerType }: PointerEvent) => {
        if (pointerType !== "mouse" || reduced.matches || !desktop.matches) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const rect = area.getBoundingClientRect();
          move(
            Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
            Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
          );
        });
      };
      const leave = () => {
        cancelAnimationFrame(frame);
        reset();
      };
      area.addEventListener("pointermove", pointer);
      area.addEventListener("pointerleave", leave);
      area.addEventListener("pointercancel", leave);
      reduced.addEventListener("change", leave);
      desktop.addEventListener("change", leave);
      cleanups.push(() => {
        leave();
        area.removeEventListener("pointermove", pointer);
        area.removeEventListener("pointerleave", leave);
        area.removeEventListener("pointercancel", leave);
        reduced.removeEventListener("change", leave);
        desktop.removeEventListener("change", leave);
      });
    }

    root.querySelectorAll<HTMLElement>("[data-spotlight], [data-tilt]").forEach(card => {
      track(card, (x, y) => {
        card.style.setProperty("--spot-x", `${x * 100}%`);
        card.style.setProperty("--spot-y", `${y * 100}%`);
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 4}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 4}deg`);
      }, () => {
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
      });
    });

    root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(button => {
      track(button, (x, y) => {
        button.style.setProperty("--magnetic-x", (x - 0.5) * 7 + "px");
        button.style.setProperty("--magnetic-y", (y - 0.5) * 5 + "px");
      }, () => {
        button.style.removeProperty("--magnetic-x");
        button.style.removeProperty("--magnetic-y");
      });
    });

    root.querySelectorAll<HTMLElement>("[data-parallax]").forEach(area => {
      const layers = area.querySelectorAll<HTMLElement>("[data-parallax-layer]");
      track(area, (x, y) => layers.forEach(layer => {
        const depth = Number(layer.dataset.parallaxLayer);
        layer.style.setProperty("--layer-x", `${(x - 0.5) * depth * 14}px`);
        layer.style.setProperty("--layer-y", `${(y - 0.5) * depth * 10}px`);
        layer.style.setProperty("--layer-turn", `${(x - 0.5) * depth * 5}deg`);
      }), () => layers.forEach(layer => {
        layer.style.removeProperty("--layer-x");
        layer.style.removeProperty("--layer-y");
        layer.style.removeProperty("--layer-turn");
      }));
    });

    return () => {
      observer.disconnect();
      cleanups.forEach(cleanup => cleanup());
    };
  }, [product]);

  return product
    ? <div ref={marker} hidden />
    : <div ref={marker} className={styles.ambient} aria-hidden="true"><span /><span /></div>;
}
