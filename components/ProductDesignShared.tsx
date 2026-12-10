import type { ProductKey } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";
import { Check, Circle, Clock3 } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { HomeHeader, HomeFooter } from "./HomeChrome";
import { routeFor, type Locale } from "@/lib/i18n";
import styles from "./ProductDesignShared.module.css";
import PageEffects from "./PageEffects";
import effects from "./effects.module.css";

type PhaseStatus = "done" | "current" | "planned";

type ProductConfig = {
  key: ProductKey;
  name: string;
  logo: string;
  accent: string;
  accentRgb: string;
  status: string;
  version?: string;
  platform?: string;
  snapshot?: { lead: string; done: readonly string[]; next: readonly string[] };
  timeline: {
    title: string;
    lead: string;
    items: readonly { title: string; text: string; meta?: string; status: PhaseStatus }[];
  };
  changelog?: readonly { date: string; title: string; text: string }[];
  techStack: readonly string[];
  techNote?: string;
};

const phaseIcons = { done: Check, current: Clock3, planned: Circle };

export type ProductProps = { locale: Locale; config: ProductConfig };

export function ProductFrame({ locale, config, className, children }: ProductProps & { className: string; children: ReactNode }) {
  return <div className={`${styles.frame} ${effects.scope} ${className}`} lang={locale} data-product={config.key}
    style={{ "--accent": config.accent, "--product-accent": config.accent, "--product-light": config.accent, "--product-accent-rgb": config.accentRgb } as CSSProperties}>
    <PageEffects product />
    <HomeHeader locale={locale} page={config.key} />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <HomeFooter locale={locale} page={config.key} />
  </div>;
}

export function Wordmark({ config }: { config: ProductConfig }) {
  return <div className={styles.mark}><Image src={config.logo} alt="" width={38} height={38}/><span>{config.name}</span></div>;
}

export function Status({ config }: { config: ProductConfig }) {
  const { status, version, platform } = config;
  const label = version ? [status, version, platform].filter(Boolean).join(" · ") : status;
  return <span className={styles.status}><i aria-hidden="true" /> {label}</span>;
}

export function Development({ locale, config }: ProductProps) {
  const de = locale === "de";
  const labels = de
    ? { done: "Abgeschlossen", current: "In Arbeit", planned: "Geplant" }
    : { done: "Completed", current: "In progress", planned: "Planned" };
  const phases = config.timeline.items;
  return <section className={styles.development} id="development" aria-labelledby={`${config.key}-roadmap`}>
    <div className={styles.roadmapHeader}>
      <div>
        <p className={styles.eyebrow}>ROADMAP · {config.name.toUpperCase()}</p>
        <h2 id={`${config.key}-roadmap`}>{config.timeline.title}</h2>
        <p>{config.timeline.lead}</p>
      </div>
      <div className={styles.roadmapLegend} aria-label={de?"Statuslegende":"Status legend"}>
        <span data-state="done"><Check size={14}/>{labels.done}</span>
        <span data-state="current"><Clock3 size={14}/>{labels.current}</span>
        <span data-state="planned"><Circle size={13}/>{labels.planned}</span>
      </div>
    </div>
    <ol className={styles.timeline}>
      {phases.map((item,index)=>{
        const Icon = phaseIcons[item.status];
        return <li key={item.title} data-state={item.status} data-reveal="up" aria-current={item.status === "current" ? "step" : undefined}>
          <div className={styles.phaseIndex}><span>PHASE {String(index+1).padStart(2,"0")}</span>{item.meta && <small>{item.meta}</small>}</div>
          <div className={styles.phaseMarker} aria-hidden="true"><Icon size={19}/></div>
          <article className={styles.phaseCard}>
            <div className={styles.phaseTop}><span className={styles.phaseStatus}>{labels[item.status]}</span>{item.status==="current" && <span className={styles.now}>{de ? "JETZT" : "NOW"}</span>}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        </li>;
      })}
    </ol>
    <p className={styles.roadmapNote}>{de?"Geplante Schritte und Zeiträume können sich im Lauf der Entwicklung ändern.":"Planned milestones and time frames may change during development."}</p>
    {config.snapshot && <details><summary>{de ? "Details zum Entwicklungsstand" : "Development details"}</summary>
      <p>{config.snapshot.lead}</p>
      <div className={styles.snapshot}><div><h3>{de ? "Bisher" : "So far"}</h3><ul>{config.snapshot.done.map(item=><li key={item}>{item}</li>)}</ul></div><div><h3>{de ? "Als Nächstes" : "Next"}</h3><ul>{config.snapshot.next.map(item=><li key={item}>{item}</li>)}</ul></div></div>
    </details>}
    <details><summary>{de ? "Updates & Technik" : "Updates & technology"}</summary>
      {config.changelog?.map(item=><div key={item.date+item.title} className={styles.update}><small>{item.date}</small><h3>{item.title}</h3><p>{item.text}</p></div>)}
      <p>{config.techStack.join(" · ")}</p><p>{config.techNote}</p>
    </details>
    <Link className={styles.contact} href={`${routeFor(locale,"home")}#contact`}>{de ? "Feedback geben" : "Share feedback"} <span aria-hidden="true">↗</span></Link>
  </section>;
}
