"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { routeFor, type Locale } from "@/lib/i18n";
import { logoPoints } from "./KlexNetwork.points";
import s from "./KlexNetwork.module.css";

type Mode = "network" | keyof typeof logoPoints;
type Particle = {
  x: number; y: number; vx: number; vy: number;
  ox: number; oy: number; oz: number; size: number; color: number;
};
const COUNT = 300;
const colors = [[93, 248, 169], [113, 157, 255], [192, 139, 255]] as const;
const modeColor = { elixa: 0, noxa: 1, reson: 2 } as const;

const features = {
  network: [
    { de: ["Nutzer vor Gewinn.", "Wir sind ein unabhängiges Entwicklerstudio und arbeiten nicht für große Konzerne. Uns geht es darum, gute Apps für die Menschen zu bauen, die sie nutzen."], en: ["People before profit.", "We're an independent development studio and don't work for large corporations. We're here to build good apps for the people who use them."] },
    { de: ["Niemals Werbung.", "Du sollst unsere Apps nutzen können, ohne dass wir deine Aufmerksamkeit an Werbekunden verkaufen."], en: ["Never any ads.", "You should be able to use our apps without us selling your attention to advertisers."] },
    { de: ["Wir verkaufen keine Daten.", "Deine persönlichen Daten gehen uns nur etwas an, wenn wir sie für eine Funktion wirklich benötigen. Wir verkaufen sie nicht."], en: ["We don't sell your data.", "Your personal data is only our concern when we genuinely need it for a feature. We don't sell it."] },
    { de: ["Die Nutzer entscheiden mit.", "Wir wollen wissen, was euch an unseren Apps stört und was euch fehlt. Euer Feedback soll mitbestimmen, woran wir als Nächstes arbeiten."], en: ["Users get a say.", "We want to know what bothers you about our apps and what's missing. Your feedback should help determine what we work on next."] },
    { de: ["Einfach und ehrlich.", "Keine versteckten Kosten, keine absichtlich komplizierten Menüs und keine unnötigen Schritte. Du sollst verstehen, was eine App macht und was sie kostet."], en: ["Simple and honest.", "No hidden costs, deliberately complicated menus or unnecessary steps. You should understand what an app does and what it costs."] },
    { de: ["Das Internet soll Menschen verbinden.", "Wir wollen wieder stolz darauf sein können, was das Internet für Menschen möglich macht. Unsere Apps sollen euch zusammenbringen, nicht voneinander isolieren."], en: ["The internet should connect people.", "We want to feel proud again of what the internet makes possible. Our apps should bring you together, not isolate you from each other."] },
  ],
  elixa: [
    { de: ["Ein gutes Spiel muss nichts kosten.", "Elixa ist kostenlos spielbar. Ihr sollt einen guten Abend haben können, ohne vorher Geld ausgeben zu müssen. Elixa Plus ist freiwillig."], en: ["A good game doesn't have to cost anything.", "Elixa is free to play. You should be able to have a good evening without paying first. Elixa Plus is optional."] },
    { de: ["Kein Abo für ein Spiel.", "Wir finden es absurd, jeden Monat für ein Partyspiel zu bezahlen. Wer Elixa Plus möchte, soll dafür nur einmal zahlen."], en: ["No subscription for a game.", "We think paying every month for a party game is absurd. If you want Elixa Plus, you should only pay once."] },
    { de: ["Keine Accounts.", "App öffnen, Spiel aussuchen, loslegen. Niemand soll sich erst registrieren oder seine E-Mail-Adresse angeben müssen."], en: ["No accounts.", "Open the app, pick a game and get started. Nobody should have to register or give us their email address first."] },
    { de: ["Niemals Werbung.", "Wenn ihr gerade Spaß habt, soll kein Werbevideo den Abend unterbrechen. Auch nicht in der kostenlosen Version."], en: ["Never any ads.", "When you're having fun, no ad video should interrupt the evening. Not even in the free version."] },
    { de: ["Einnahmen fließen zurück in Elixa.", "Alle Einnahmen aus Elixa Plus sollen zurück in die Entwicklung fließen: bessere Spiele, gute Fragen, neue Inhalte und eine App, die zuverlässig funktioniert."], en: ["Revenue goes back into Elixa.", "All revenue from Elixa Plus is intended to go back into development: better games, good questions, new content and an app that works reliably."] },
    { de: ["Keine schlechten Fragen als Füllmaterial.", "Wir wollen Karten, über die man wirklich lachen oder reden kann. Nicht hundert Varianten derselben Frage, nur um eine größere Zahl versprechen zu können."], en: ["No bad questions just to fill space.", "We want cards that make you laugh or get a real conversation going. Not a hundred versions of the same question just to advertise a bigger number."] },
  ],
  reson: [
    { de: ["Liebe gehört nicht hinter eine Paywall.", "Du sollst jemanden kennenlernen, ein Match bekommen und dich unterhalten können, ohne dafür bezahlen zu müssen. Das ist unser Ziel für Reson."], en: ["Love doesn't belong behind a paywall.", "You should be able to meet someone, match and talk without having to pay. That's our goal for Reson."] },
    { de: ["Kein Geld für mehr Chancen.", "Niemand soll andere durch bezahlte Profil-Boosts verdrängen können. Deine Chancen sollen nicht davon abhängen, wie viel Geld du ausgibst."], en: ["No paying for better chances.", "Nobody should be able to push others out of the way with paid profile boosts. Your chances shouldn't depend on how much money you spend."] },
    { de: ["Wir wollen, dass du die App nicht mehr brauchst.", "Wenn du jemanden findest und Reson löschst, hat die App ihren Zweck erfüllt. Unser Ziel ist nicht, dich so lange wie möglich auf einer Dating-App zu halten."], en: ["We want you to stop needing the app.", "If you find someone and delete Reson, the app has done its job. Our goal isn't to keep you on a dating app for as long as possible."] },
    { de: ["Keine Tricks mit dem Algorithmus.", "Wir wollen keine künstlich verschlechterte Sichtbarkeit, um dich zum Kauf zu bewegen. Wie Profile vorgeschlagen werden, soll nachvollziehbar sein."], en: ["No algorithm tricks.", "We don't want to artificially reduce visibility to push you into paying. How profiles are suggested should be understandable."] },
    { de: ["Menschen sind keine Katalogware.", "Geplant sind fünf Profile und drei Likes pro Tag. Du sollst dir Zeit nehmen können, auch die Persönlichkeit hinter einem Profil kennenzulernen."], en: ["People aren't catalogue items.", "We're planning five profiles and three likes per day. You should have time to get to know the personality behind a profile."] },
    { de: ["Du bist kein Produkt.", "Wir wollen, dass Nutzer unabhängig von Aussehen, Geld oder Beliebtheit fair behandelt werden. Gegenseitiges Interesse soll zählen, nicht ein käuflicher Vorteil."], en: ["You're not a product.", "We want users to be treated fairly regardless of looks, money or popularity. Mutual interest should matter, not an advantage you can buy."] },
  ],
  noxa: [
    { de: ["Jeder soll Anschluss finden.", "Egal ob du neu in einer Stadt bist, dich einsam fühlst oder einfach mal andere Leute kennenlernen willst. Noxa soll nicht nur für Menschen sein, die schon einen großen Freundeskreis haben."], en: ["Everyone should be able to find their people.", "Whether you're new in town, feel lonely or just want to meet new people, Noxa shouldn't only be for people who already have a big circle of friends."] },
    { de: ["Social Media soll wieder sozial sein.", "Was wäre, wenn eine App dir hilft, Freunde zu finden, statt dir stundenlang das Leben anderer Menschen zu zeigen? Genau dafür wollen wir Noxa entwickeln."], en: ["Social media should be social again.", "What if an app helped you make friends instead of showing you other people's lives for hours? That's why we want to build Noxa."] },
    { de: ["Freunde finden darf kein Luxus sein.", "Die Möglichkeit, andere Menschen und Gruppen kennenzulernen, soll nicht hinter einem Abo verschwinden. Anschluss soll nicht vom Geldbeutel abhängen."], en: ["Making friends shouldn't be a luxury.", "The ability to meet other people and groups shouldn't disappear behind a subscription. Finding your people shouldn't depend on your wallet."] },
    { de: ["Nicht nur für Partys.", "Noxa soll Menschen mit unterschiedlichen Interessen zusammenbringen. Ob Spaziergang, Sport, Spieleabend, Konzert oder einfach ein Kaffee: Es soll Platz für euch alle geben."], en: ["Not just for parties.", "Noxa should bring together people with different interests. Whether it's a walk, sports, a game night, a concert or just coffee, there should be room for everyone."] },
    { de: ["Treffen statt scrollen.", "Du sollst Noxa öffnen, Leute oder einen Plan finden und dann das Handy weglegen können. Wir wollen keinen endlosen Feed bauen."], en: ["Meet up instead of scrolling.", "You should be able to open Noxa, find people or a plan, then put your phone away. We don't want to build an endless feed."] },
    { de: ["Eine Community, in der man sich wohlfühlt.", "Wir wollen eine Community mit klaren Regeln gegen Belästigung und Ausgrenzung aufbauen. Nutzer sollen mitgestalten können, was Noxa für sie braucht."], en: ["A community where people feel welcome.", "We want to build a community with clear rules against harassment and exclusion. Users should have a say in what Noxa needs to work for them."] },
  ],
} as const;
const modeNames = { network: "Klex Studios", elixa: products.elixa.name, reson: products.reson.name, noxa: products.noxa.name } as const;


function seedRandom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function createParticles(): Particle[] {
  const rand = seedRandom(811);
  const pts = Array.from({ length: COUNT }, (_, i) => {
    const group = i % 3;
    const a = rand() * Math.PI * 2;
    const radius = Math.pow(rand(), .65);
    const centers = [[-.27, .13], [.23, -.15], [.22, .21]];
    return {
      x: 0, y: 0, vx: 0, vy: 0,
      ox: centers[group][0] + Math.cos(a) * radius * .24,
      oy: centers[group][1] + Math.sin(a) * radius * .29,
      oz: (rand() - .5) * .63,
      size: .7 + rand() * 1.65,
      color: group,
    };
  });
  return pts.sort((a, b) => a.ox - b.ox);
}

function hotspotIndices(particles: Particle[], mode: Mode) {
  const shape = mode === "network" ? null : logoPoints[mode];
  const positions = particles.map((p, i) => shape
    ? [shape[i * 2] / 1000, shape[i * 2 + 1] / 1000]
    : [p.ox * 1.15, p.oy * .83]);
  const distance = (a: number, b: number) => Math.hypot(
    positions[a][0] - positions[b][0], positions[a][1] - positions[b][1]);
  // Use real particles that are part of a cluster, not isolated decorative stars.
  const dense = positions.map((_, i) => i).filter(i =>
    positions.filter((_, j) => i !== j && distance(i, j) < .105).length >= 3);
  const count = features[mode].length;
  const candidates = dense.length >= count ? dense : positions.map((_, i) => i);
  const first = candidates.reduce((a, b) => positions[b][1] < positions[a][1] ? b : a);
  const selected = [first];
  while (selected.length < count) {
    let best = -1, score = -1;
    for (const i of candidates) {
      if (selected.includes(i)) continue;
      const d = Math.min(...selected.map(j => distance(i, j)));
      if (d > score) { best = i; score = d; }
    }
    selected.push(best);
  }
  return selected;
}

export default function KlexNetwork({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const [mode, setMode] = useState<Mode>("network");
  const [selected, setSelected] = useState<number | null>(null);
  const selectedRef = useRef<number | null>(null);
  const signalRef = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastNodeRef = useRef<number | null>(null);
  const modeRef = useRef<Mode>("network");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const redraw = useRef<(() => void) | null>(null);
  const currentFeatures = features[mode];
  const total = String(currentFeatures.length).padStart(2, "0");
  const detail = selected === null ? null : currentFeatures[selected][de ? "de" : "en"];
  const status = mode === "elixa" ? (de ? "Interner Test" : "Internal testing") :
    mode === "reson" ? (de ? "In Entwicklung" : "In development") :
    mode === "noxa" ? (de ? "Konzept" : "Concept") : (de ? "Studio-Prinzipien" : "Studio principles");

  function openPoint(index: number) {
    selectedRef.current = index;
    lastNodeRef.current = index;
    signalRef.current += 1;
    setSelected(index);
    pointer.current.active = false;
    redraw.current?.();
  }

  function closePoint() {
    selectedRef.current = null;
    setSelected(null);
    redraw.current?.();
  }

  useEffect(() => {
    if (selected !== null) closeRef.current?.focus({ preventScroll: true });
    else if (lastNodeRef.current !== null) {
      nodeRefs.current[lastNodeRef.current]?.focus({ preventScroll: true });
      lastNodeRef.current = null;
    }
  }, [selected]);

  function select(next: Mode) {
    modeRef.current = next;
    setMode(next);
    selectedRef.current = null;
    lastNodeRef.current = null;
    setSelected(null);
    pointer.current.active = false;
    redraw.current?.();
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    if (!canvas || !scene) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const particles = createParticles();
    const hotspots = { network: hotspotIndices(particles, "network"), elixa: hotspotIndices(particles, "elixa"), reson: hotspotIndices(particles, "reson"), noxa: hotspotIndices(particles, "noxa") };
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1, height = 1, dpr = 1, raf = 0, visible = true, last = 0, elapsed = 0;
    let initialized = false;
    let openness = 0, signalAge = 1000, signalVersion = 0;
    let sourceX = 0, sourceY = 0;
    const bridges = [[0, 1], [1, 2], [2, 0]].map(([a, b]) => {
      let best = Infinity;
      let pair: [Particle, Particle] | null = null;
      for (const p of particles) {
        if (p.color !== a) continue;
        for (const q of particles) {
          if (q.color !== b) continue;
          // Favor interior nodes rather than isolated exterior dots.
          const distance = Math.hypot(p.ox - q.ox, p.oy - q.oy) + Math.abs(p.oy + q.oy) * .15;
          if (distance < best) { best = distance; pair = [p, q]; }
        }
      }
      return pair;
    });

    function draw(now: number, snap = false) {
      if (!ctx || !canvas) return;
      const dt = last ? Math.min((now - last) / 16.667, 2) : 1;
      last = now;
      if (!media.matches) elapsed += dt;
      const current = modeRef.current;
      const base = Math.min(width * .94, height * 1.38);
      const logoSize = Math.min(width * .78, height * .79);
      const rotation = media.matches ? 0 : Math.sin(elapsed * .006) * .16;
      const cs = Math.cos(rotation), sn = Math.sin(rotation);
      const mouse = pointer.current;
      const reduced = media.matches;
      const shape = current === "network" ? null : logoPoints[current];
      const indices = hotspots[current];
      const activeIndex = selectedRef.current;
      const isOpen = activeIndex !== null;
      if (signalVersion !== signalRef.current) {
        signalVersion = signalRef.current;
        signalAge = 0;
        const origin = activeIndex === null ? null : particles[indices[activeIndex]];
        sourceX = origin?.x ?? width / 2;
        sourceY = origin?.y ?? height / 2;
      }
      signalAge += dt;
      const targetOpen = isOpen ? 1 : 0;
      openness = reduced || snap ? targetOpen : openness + (targetOpen - openness) * (1 - Math.pow(.92, dt));
      if (Math.abs(openness - targetOpen) < .002) openness = targetOpen;
      const waveRadius = signalAge * Math.max(5.5, width / 85);
      const pulse = (x: number, y: number) => reduced || signalAge > 85 ? 0 :
        Math.max(0, 1 - Math.abs(Math.hypot(x - sourceX, y - sourceY) - waveRadius) / Math.max(40, width * .17)) * Math.max(0, 1 - signalAge / 85);
      ctx.clearRect(0, 0, width, height);

      // Compute a gently moving three-dimensional constellation, or a real logo silhouette.
      particles.forEach((p, i) => {
        let tx: number, ty: number;
        const pinned = indices.includes(i) && openness === 0;
        if (shape) {
          tx = width / 2 + shape[i * 2] / 1000 * logoSize;
          ty = height / 2 + shape[i * 2 + 1] / 1000 * logoSize;
        } else {
          const px = pinned ? p.ox : p.ox * cs - p.oz * sn;
          const depth = pinned ? p.oz : p.oz * cs + p.ox * sn;
          const perspective = 1 / (1 + depth * .44);
          tx = width / 2 + px * base * perspective;
          ty = height / 2 + p.oy * height * .96 * perspective;
          if (!reduced && !pinned) {
            tx += Math.sin(elapsed * .017 + i * .19) * 5.2;
            ty += Math.cos(elapsed * .014 + i * .17) * 5.2;
          }
          if (mouse.active && !reduced && !pinned) {
            const dx = mouse.x - tx, dy = mouse.y - ty;
            const distance = Math.hypot(dx, dy);
            const reach = Math.min(150, width * .31);
            if (distance < reach) {
              const pull = (1 - distance / reach) * .45;
              tx += dx * pull; ty += dy * pull;
            }
          }
        }
        // Opening a point causes a signal to travel through the constellation.
        // The network parts organically around a space for its response.
        if (openness > 0) {
          const cx = width / 2, cy = height / 2;
          const angle = Math.atan2((ty - cy) / (height * .5), (tx - cx) / (width * .5));
          const flow = reduced ? 0 : Math.sin(elapsed * .018 + p.oz * 9 + i * .06) * .045;
          const radius = .80 + (p.oz + .315) * .22 + p.size * .014 + flow;
          const rx = cx + Math.cos(angle) * width * .50 * radius;
          const ry = cy + Math.sin(angle) * height * .48 * radius;
          // The nearest particles respond first as the signal moves outward.
          const localOpen = Math.pow(openness, 1 + .6 * Math.hypot(tx - sourceX, ty - sourceY) / Math.max(width, height));
          tx += (rx - tx) * localOpen;
          ty += (ry - ty) * localOpen;
        }
        const settled = pinned && Math.abs(tx - p.x) < .15 && Math.abs(ty - p.y) < .15 && Math.abs(p.vx) < .15 && Math.abs(p.vy) < .15;
        if (snap || reduced || !initialized || settled) { p.x = tx; p.y = ty; p.vx = 0; p.vy = 0; }
        else {
          p.vx = (p.vx + (tx - p.x) * .034 * dt) * Math.pow(.84, dt);
          p.vy = (p.vy + (ty - p.y) * .034 * dt) * Math.pow(.84, dt);
          p.x += p.vx * dt; p.y += p.vy * dt;
        }
      });
      initialized = true;

      // Native accessible buttons follow the exact live coordinates of their particle.
      // No detached boxes or artificial lines and no React re-render per frame.
      indices.forEach((particleIndex, buttonIndex) => {
        const node = nodeRefs.current[buttonIndex];
        if (!node) return;
        const p = particles[particleIndex];
        node.style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%)`;
        const color = current === "network" ? p.color : modeColor[current];
        if (node.dataset.color !== String(color)) node.dataset.color = String(color);
        node.style.visibility = "visible";
      });

      // Spatial grid limits connection work to neighboring particles.
      const reach = openness > .3 ? Math.max(30, Math.min(88, width * .15)) : current === "network" ? Math.max(30, Math.min(75, width * .105)) : Math.max(14, Math.min(32, logoSize * .092));
      const grid = new Map<string, number[]>();
      const key = (x: number, y: number) => x + ":" + y;
      particles.forEach((p, i) => {
        const k = key(Math.floor(p.x / reach), Math.floor(p.y / reach));
        const bucket = grid.get(k);
        if (bucket) bucket.push(i); else grid.set(k, [i]);
      });
      ctx.lineWidth = current === "network" ? .65 : .48;
      particles.forEach((p, i) => {
        const gx = Math.floor(p.x / reach), gy = Math.floor(p.y / reach);
        const candidates: { j: number; d: number }[] = [];
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
          for (const j of grid.get(key(gx + dx, gy + dy)) ?? []) {
            if (j <= i) continue;
            const q = particles[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < reach) candidates.push({ j, d });
          }
        }
        candidates.sort((a, b) => a.d - b.d);
        for (const { j, d } of candidates.slice(0, openness > .1 || current === "network" ? 4 : 3)) {
          const q = particles[j];
          const c = colors[current === "network" ? p.color : modeColor[current]];
          const illuminated = indices.includes(i) || indices.includes(j) || (mouse.active && Math.hypot(p.x - mouse.x, p.y - mouse.y) < reach * 2.4);
          const energy = pulse((p.x + q.x) / 2, (p.y + q.y) / 2);
          const baseAlpha = illuminated ? .74 : current === "network" ? .48 : .37;
          ctx.lineWidth = .55 + energy * 1.65;
          ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, (1 - d / reach) * baseAlpha * (1 - openness * .3) + energy * .85)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          if (!reduced && (i * 13 + j * 7) % 31 === 0) {
            const t = (elapsed * .012 + (i + j) * .071) % 1;
            const x = p.x + (q.x - p.x) * t, y = p.y + (q.y - p.y) * t;
            const a = Math.sin(t * Math.PI) * .8;
            ctx.fillStyle = `rgba(${c.join(",")},${a * .34})`;
            ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = `rgba(232,250,255,${a})`;
            ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
          }
        }
      });
      // Signals travel between the three clusters, making the connections visible.
      if (current === "network" && openness < .15) bridges.forEach((pair, i) => {
        if (!pair) return;
        const [p, q] = pair;
        const dx = q.x - p.x, dy = q.y - p.y;
        const distance = Math.hypot(dx, dy);
        const midX = (p.x + q.x) / 2 - dy * .23;
        const midY = (p.y + q.y) / 2 + dx * .23;
        const gradient = ctx.createLinearGradient(p.x, p.y, q.x, q.y);
        const a = colors[p.color], b = colors[q.color];
        gradient.addColorStop(0, `rgba(${a.join(",")},.5)`);
        gradient.addColorStop(1, `rgba(${b.join(",")},.5)`);
        ctx.strokeStyle = gradient; ctx.lineWidth = 1.15;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(midX, midY, q.x, q.y); ctx.stroke();
        if (!reduced && distance > 5) {
          const t = (elapsed * .012 + i / 3) % 1;
          const u = 1 - t;
          const sx = u*u*p.x + 2*u*t*midX + t*t*q.x;
          const sy = u*u*p.y + 2*u*t*midY + t*t*q.y;
          ctx.fillStyle = "rgba(165, 235, 255, .18)";
          ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#d9faff";
          ctx.beginPath(); ctx.arc(sx, sy, 2, 0, Math.PI * 2); ctx.fill();
        }
      });
      // A subtle halo around selected nodes, no full-canvas blur or costly filters.
      particles.forEach((p, i) => {
        const c = colors[current === "network" ? p.color : modeColor[current]];
        const energy = pulse(p.x, p.y);
        const size = (current === "network" ? p.size : Math.max(.85, logoSize / 185)) + energy * 2.4;
        if (energy > .08) {
          ctx.fillStyle = `rgba(${c.join(",")},${energy * .55})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, size * 4.5, 0, Math.PI * 2); ctx.fill();
        }
        if (i % 5 === 0) {
          ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},.10)`;
          ctx.beginPath(); ctx.arc(p.x, p.y, size * 3.1, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${i % 5 === 0 ? 1 : .68})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, Math.PI * 2); ctx.fill();
        if (i % 5 === 0) {
          ctx.fillStyle = "#e7faff";
          ctx.beginPath(); ctx.arc(p.x, p.y, size * .5, 0, Math.PI * 2); ctx.fill();
        }
      });
      if (current === "network" && mouse.active && !reduced) {
        ctx.strokeStyle = "rgba(200, 239, 255, .16)";
        ctx.lineWidth = 1;
        ctx.beginPath();ctx.arc(mouse.x, mouse.y, 13, 0, Math.PI * 2);ctx.stroke();
      }
    }

    function tick(now: number) {
      raf = 0;
      if (!visible || document.hidden || media.matches) return;
      draw(now);
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0; last = 0;
      if (!visible || document.hidden) return;
      if (media.matches) draw(performance.now(), true);
      else raf = requestAnimationFrame(tick);
    }
    function resize() {
      if (!canvas || !scene || !ctx) return;
      const rect = scene.getBoundingClientRect();
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now(), true);
    }
    const observer = new ResizeObserver(resize); observer.observe(scene);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin: "100px" });
    intersection.observe(scene);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    redraw.current = () => { if (media.matches) draw(performance.now(), true); };
    resize(); sync();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect(); intersection.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      redraw.current = null;
    };
  }, []);

  return (
    <section className={s.section} id="klex-network" data-mode={mode} aria-labelledby="klex-network-title">
      <div className={s.inner}>
        <div className={s.copy}>
          <div className={s.kicker}><span /> KLEX NETWORK</div>
          <h2 id="klex-network-title">{de ? "Was uns" : "What makes us"}<br /><em>{de ? "unterscheidet." : "different."}</em></h2>
          <p>{de ? "Wir bauen Apps so, wie wir sie selbst gerne nutzen würden." : "We build apps the way we'd want to use them ourselves."}</p>
          <div className={s.controls} role="group" aria-label={de ? "App auswählen" : "Choose app"}>
            {(["network", "elixa", "reson", "noxa"] as const).map(item => (
              <button type="button" className={s.control} data-mode={item} aria-pressed={mode === item} key={item} onClick={() => select(item)}>
                <Image src={`/logos/${item === "network" ? "klex" : item}-logo.png`} alt="" width={18} height={18}/>{modeNames[item]}
              </button>
            ))}
          </div>
          <div className={s.status}><i/> {status}</div>
        </div>
        <div className={s.visual}>
          <div className={s.scene} ref={sceneRef} data-mode={mode} data-open={selected !== null}
            onKeyDown={event => { if (event.key === "Escape" && selected !== null) closePoint(); }}
            onPointerMove={event => {
              if (event.pointerType === "touch") return;
              const bounds = event.currentTarget.getBoundingClientRect();
              pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true };
            }}
            onPointerDown={event => {
              const bounds = event.currentTarget.getBoundingClientRect();
              pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true };
            }}
            onPointerLeave={() => { pointer.current.active = false; }}
            onPointerUp={event => { if (event.pointerType !== "mouse") pointer.current.active = false; }}
            onPointerCancel={() => { pointer.current.active = false; }}
          >
            <div className={s.haze} aria-hidden="true" />
            <canvas ref={canvasRef} className={s.canvas} aria-hidden="true" />
            {currentFeatures.map((point,i) => (
              <button key={i} ref={element => { nodeRefs.current[i] = element; }} type="button" className={s.node}
                data-position={i} aria-pressed={selected === i} aria-expanded={selected === i} tabIndex={selected !== null ? -1 : 0} aria-hidden={selected !== null} aria-label={point[de ? "de" : "en"][0]}
                title={point[de ? "de" : "en"][0]} aria-controls={selected !== null ? "klex-network-detail" : undefined}
                onPointerEnter={() => { pointer.current.active = false; }}
                onPointerMove={event => event.stopPropagation()}
                onClick={() => openPoint(i)}>
                <span className={s.hotspot} aria-hidden="true"><i/></span>
              </button>
            ))}
            {detail && (
              <div className={s.response} id="klex-network-detail">
                <button className={s.closeResponse} ref={closeRef} type="button" onClick={closePoint} aria-label={de ? "Schließen" : "Close"}>
                  <span aria-hidden="true">×</span>
                </button>
                <div className={s.responseText} key={mode + "-" + selected} aria-live="polite">
                  <div className={s.responseKicker}><i /> {modeNames[mode]}</div>
                  <h3>{detail[0]}</h3>
                  <p>{detail[1]}</p>
                  {mode !== "network" && <Link className={s.detailLink} href={routeFor(locale,mode)}>{modeNames[mode]} <span aria-hidden="true">↗</span></Link>}
                </div>
                <div className={s.responseNav}>
                  <button type="button" onClick={() => openPoint((selected! + currentFeatures.length - 1) % currentFeatures.length)} aria-label={de ? "Vorheriger Punkt" : "Previous point"}>←</button>
                  <span>{String(selected!+1).padStart(2, "0")} <b>/</b> {total}</span>
                  <button type="button" onClick={() => openPoint((selected! + 1) % currentFeatures.length)} aria-label={de ? "Nächster Punkt" : "Next point"}>→</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
