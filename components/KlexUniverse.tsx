"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { products } from "@/lib/products";
import { routeFor, type Locale } from "@/lib/i18n";
import s from "./KlexUniverse.module.css";

const worlds = [
  { key: "noxa",  name: products.noxa.name,  number: "01", x: 20, y: 25, de: "Entdecken", en: "Discover" },
  { key: "reson", name: products.reson.name, number: "02", x: 81, y: 35, de: "Kennenlernen", en: "Connect" },
  { key: "elixa", name: products.elixa.name, number: "03", x: 31, y: 74, de: "Zusammen spielen", en: "Play together" },
] as const;
type World = (typeof worlds)[number];
type Flight = {
  world: World;
  style: CSSProperties;
};
const flightColors = {
  noxa: { end: "#080e1a", glow: "#507bff" },
  reson: { end: "#100d16", glow: "#a45bff" },
  elixa: { end: "#080b09", glow: "#2bed89" },
} as const;

// Fixed coordinates keep server and browser HTML identical.
const stars = [
  [486.15, 446.21], [288.41, 58.15], [348.29, 181.11], [502.54, 471.96], [311.14, 65.5], [596.3, 140.71],
  [454.86, 317.68], [602.74, 457.27], [467.93, 325.4], [574.25, 526.58], [603.76, 380.89], [525.4, 162.81],
  [313.62, 315.13], [319.71, 184.01], [391.91, 362.46], [294.61, 137.8], [299.69, 157.86], [602.43, 472.77],
  [191.7, 445.16], [353.0, 84.0], [426.3, 275.56], [699.04, 513.97], [436.77, 295.9], [258.42, 124.69],
  [135.61, 184.16], [120.32, 523.16], [461.42, 178.71], [395.97, 45.84], [585.84, 106.36], [635.67, 146.62],
  [278.85, 193.76], [262.11, 269.37], [495.9, 415.97], [659.46, 316.15], [439.43, 189.07], [458.34, 319.26],
  [271.78, 406.95], [219.02, 392.5], [321.92, 458.23], [509.22, 217.28], [394.16, 504.69], [127.31, 311.9],
  [506.3, 98.56], [210.77, 357.63], [258.96, 552.41], [399.56, 90.1], [140.38, 192.99], [214.84, 72.93],
  [351.77, 63.24], [128.74, 429.12], [251.81, 181.96], [240.52, 127.23], [614.92, 387.07], [673.45, 49.91],
  [694.45, 111.83], [659.66, 385.21], [626.84, 81.1], [578.75, 326.66], [462.89, 504.46], [509.84, 116.7],
  [486.68, 89.14], [295.9, 84.44], [310.46, 192.87], [142.18, 472.1], [657.08, 519.42], [305.1, 543.7],
  [367.91, 453.61], [660.53, 468.7], [463.21, 325.03], [219.95, 97.49], [182.7, 198.13], [274.38, 399.71],
  [597.69, 196.34], [135.85, 455.93], [636.98, 162.36], [205.43, 44.69],
] as const;

function Orbits() {
  return (
    <svg className={s.orbits} viewBox="0 0 800 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ku-ring" x1="120" y1="110" x2="700" y2="500" gradientUnits="userSpaceOnUse">
          <stop stopColor="#638aff" stopOpacity=".67" />
          <stop offset=".46" stopColor="#d7ddff" stopOpacity=".2" />
          <stop offset="1" stopColor="#b779ff" stopOpacity=".74" />
        </linearGradient>
        <linearGradient id="ku-green" x1="220" y1="100" x2="450" y2="500" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6b9cff" stopOpacity=".12" />
          <stop offset=".5" stopColor="#8cffe0" stopOpacity=".55" />
          <stop offset="1" stopColor="#4cf99b" stopOpacity=".78" />
        </linearGradient>
        <radialGradient id="ku-glow">
          <stop stopColor="#73bcff" stopOpacity=".16" />
          <stop offset="1" stopColor="#17304f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="410" cy="292" rx="340" ry="260" fill="url(#ku-glow)" />
      {stars.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={i % 11 === 0 ? 1.65 : i % 3 === 0 ? 1 : .55} fill={i % 5 === 0 ? "#9baeff" : "#c5e1ed"} opacity={(.16 + (i % 7) * .075).toFixed(3)} />)}
      <g transform="rotate(-27 410 288)">
        <ellipse cx="410" cy="288" rx="337" ry="161" stroke="#8ca4bc" strokeOpacity=".14" strokeDasharray="1 9" />
        <ellipse cx="410" cy="288" rx="310" ry="144" stroke="url(#ku-ring)" strokeWidth="1.25" />
        <ellipse cx="410" cy="288" rx="280" ry="128" stroke="#9bb5db" strokeOpacity=".12" />
        <circle className={s.orbitDot} r="3" fill="#c6d6ff">
          <animateMotion dur="26s" repeatCount="indefinite" path="M100 288a310 144 0 1 0 620 0a310 144 0 1 0 -620 0" />
        </circle>
      </g>
      <g transform="rotate(58 410 288)">
        <ellipse cx="410" cy="288" rx="257" ry="156" stroke="url(#ku-green)" strokeWidth="1" />
        <ellipse cx="410" cy="288" rx="271" ry="167" stroke="#58ffd5" strokeOpacity=".12" strokeDasharray="4 10" />
        <circle className={s.orbitDot} r="2.7" fill="#8affc5">
          <animateMotion dur="20s" repeatCount="indefinite" path="M153 288a257 156 0 1 0 514 0a257 156 0 1 0 -514 0" />
        </circle>
      </g>
      <circle cx="410" cy="288" r="189" stroke="#89a2d0" strokeOpacity=".16" strokeDasharray="1 9" />
      <circle cx="410" cy="288" r="177" stroke="#9ed7f3" strokeOpacity=".13" />
      <path d="M253 196a182 182 0 0 1 224-79" stroke="#87c4ff" strokeOpacity=".62" strokeWidth="2" strokeLinecap="round" />
      <path d="M575 355a182 182 0 0 1-156 115" stroke="#bc83ff" strokeOpacity=".65" strokeWidth="2" strokeLinecap="round" />
      <path d="M160 150Q225 183 282 220M648 210Q584 225 549 251M248 444Q307 417 324 402" stroke="#a9c5e4" strokeOpacity=".24" strokeDasharray="3 7" />
    </svg>
  );
}

export default function KlexUniverse({ locale, className }: { locale: Locale; className?: string }) {
  const de = locale === "de";
  const router = useRouter();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<World["key"] | null>(null);
  const [flight, setFlight] = useState<Flight | null>(null);
  const entering = flight?.world;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = useRef<World | null>(null);
  const navigated = useRef(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tiltX = useSpring(y, { stiffness: 85, damping: 22 });
  const tiltY = useSpring(x, { stiffness: 85, damping: 22 });

  useEffect(() => {
    const reset = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      pending.current = null;
      navigated.current = false;
      setFlight(null);
      setActive(null);
      x.set(0);
      y.set(0);
    };
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("pageshow", reset);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [x, y]);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse" || entering) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / rect.width * 12);
    y.set(-(event.clientY - rect.top - rect.height / 2) / rect.height * 10);
  }

  function finishFlight() {
    const world = pending.current;
    if (!world || navigated.current) return;
    navigated.current = true;
    if (timer.current) clearTimeout(timer.current);
    router.push(routeFor(locale, world.key));
    // Recover if navigation was interrupted or failed.
    timer.current = setTimeout(() => {
      pending.current = null;
      navigated.current = false;
      setFlight(null);
      setActive(null);
      timer.current = null;
    }, 5000);
  }

  function enter(event: MouseEvent<HTMLAnchorElement>, world: World) {
    // Preserve native new-tab, modifier-click, and reduced-motion behavior.
    if (reduced || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (pending.current) { event.preventDefault(); return; }

    const surface = event.currentTarget.querySelector<HTMLElement>("[data-flight-surface]");
    const texture = surface?.querySelector<HTMLImageElement>("[data-flight-texture]");
    const mark = surface?.querySelector<HTMLImageElement>("[data-flight-mark]");
    if (!surface || !texture?.complete || !texture.naturalWidth || !mark?.complete || !mark.naturalWidth) return;

    const rect = surface.getBoundingClientRect();
    const markRect = mark.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const size = Math.min(rect.width, rect.height);
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    const endX = window.innerWidth / 2;
    const endY = window.innerHeight / 2;
    const colors = flightColors[world.key];

    event.preventDefault();
    pending.current = world;
    navigated.current = false;
    x.set(0); y.set(0);
    setFlight({
      world,
      style: {
        "--from-x": `${startX - size / 2}px`,
        "--from-y": `${startY - size / 2}px`,
        "--to-x": `${endX - size / 2}px`,
        "--to-y": `${endY - size / 2}px`,
        "--orb-size": `${size}px`,
        "--end-scale": Math.max(4, Math.hypot(window.innerWidth, window.innerHeight) / (size * .82)),
        "--mark-w": `${markRect.width / size * 100}%`,
        "--mark-h": `${markRect.height / size * 100}%`,
        "--orb-image": `url("${texture.currentSrc || texture.src}")`,
        "--mark-image": `url("${mark.currentSrc || mark.src}")`,
        "--portal-end": colors.end,
        "--portal-glow": colors.glow,
      } as CSSProperties,
    });
    timer.current = setTimeout(finishFlight, 1500);
  }

  return (
    <div className={className} role="group" aria-label={de ? "Klex Universe – unsere Apps entdecken" : "Klex Universe – discover our apps"}>
      <div className={s.universe} data-active={active ?? undefined} data-entering={entering?.key ?? undefined}
        onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
        <div className={s.haze} aria-hidden="true" />
        <motion.div className={s.scene} style={{ rotateX: reduced ? 0 : tiltX, rotateY: reduced ? 0 : tiltY }}>
          <div className={s.camera}>
            <Orbits />
            <div className={s.core} aria-hidden="true">
              <div className={s.coreHalo} />
              <div className={s.coreSurface}>
                <Image src="/images/universe/klex-world.webp" alt="" fill sizes="(max-width: 760px) 36vw, 23vw" priority />
                <Image className={s.coreMark} src="/images/universe/klex-mark.webp" alt="" width={384} height={384} priority />
              </div>
              <span className={s.coreLabel}>KLEX <span>STUDIOS</span></span>
            </div>
            {worlds.map(world => (
              <Link key={world.key} href={routeFor(locale, world.key)} onClick={event => enter(event, world)}
                aria-label={de ? `${world.name} entdecken` : `Explore ${world.name}`}
                onPointerEnter={() => setActive(world.key)} onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(world.key)} onBlur={() => setActive(null)}
                data-selected={entering?.key === world.key ? "true" : undefined}
                className={`${s.world} ${s[world.key]}`}>
                <span className={s.worldSurface} data-flight-surface>
                  <Image data-flight-texture src={`/images/universe/${world.key}-world.webp`} alt="" fill sizes="(max-width: 760px) 23vw, 14vw" priority />
                  <Image data-flight-mark className={s.worldMark} src={`/images/universe/${world.key}-mark.webp`} alt="" width={384} height={384} priority />
                  <span className={s.worldRing} />
                </span>
                <span className={s.worldLabel}><span className={s.worldNumber}>{world.number}</span>{world.name}<svg className={s.arrow} aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                <span className={s.worldDescription}>{de ? world.de : world.en}</span>
              </Link>
            ))}
          </div>
        </motion.div>
        <div className={s.legend} aria-hidden="true"><span className={s.legendLine} /> KLEX UNIVERSE <span className={s.legendLine} /></div>
      </div>
      {flight && createPortal(
        <div className={s.flightOverlay} style={flight.style} aria-hidden="true">
          <div className={s.flightBackdrop} />
          <div className={s.flightPlanet} onAnimationEnd={event => {
            if (event.target === event.currentTarget) finishFlight();
          }}>
            <div className={s.flightAura} />
            <div className={s.flightTexture} />
            <div className={s.flightMark} />
          </div>
          <div className={s.flightDissolve} />
        </div>,
        document.body
      )}
    </div>
  );
}
