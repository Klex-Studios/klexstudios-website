import WebsiteUpdated from "./WebsiteUpdated";
import ConceptMockup, { type ConceptView } from "./ConceptMockup";
import { ChevronDown, FlaskConical, MessageSquare } from "lucide-react";
import ElixaDemo from "./ElixaDemo";
import ProductGallery from "./ProductGallery";
import effects from "./effects.module.css";
import PageEffects from "@/components/PageEffects";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { HomeHeader, HomeFooter } from "@/components/HomeChrome";
import { routeFor, type Locale } from "@/lib/i18n";

import styles from "./ProductCaseStudy.module.css";

type ProductKey = "noxa" | "reson" | "elixa";

type Feature = {
  readonly icon: string;
  readonly title: string;
  readonly text: string;
};

type StoryPoint = {
  readonly title: string;
  readonly text: string;
};

type TimelineStatus = "done" | "current" | "planned";

type TimelineItem = {
  title: string;
  text: string;
  meta?: string;
  status: TimelineStatus;
};

type Preview = {
  label: string;
  caption?: string;
  src?: string;
  objectPosition?: string;
  view?: ConceptView;
  title?: string;
  text?: string;
};

type ChangelogItem = {
  date: string;
  title: string;
  text: string;
};

type BuildSnapshot = {
  kicker: string;
  title: string;
  lead: string;
  current: string;
  done: readonly string[];
  next: readonly string[];
  note?: string;
};

type HeroMedia = {
  src: string;
  alt: string;
  badge?: string;
};

type ShowcaseItem = {
  src: string;
  alt: string;
  label?: string;
};

type Showcase = {
  kicker: string;
  title: string;
  lead: string;
  hero?: ShowcaseItem;
  items: readonly ShowcaseItem[];
};

export type ProductCaseStudyConfig = {
  key: ProductKey;

  name: string;
  logo: string;

  accent: string;
  accentRgb: string;

  kicker: string;
  title: ReactNode;
  lead: string;

  primaryLabel: string;
  secondaryLabel: string;

  status: string;
  build: string;
  platform: string;

  version?: string;
  progress?: number;

  snapshot?: BuildSnapshot;
  heroMedia?: HeroMedia;
  heroPreviews?: readonly Preview[];
  showcase?: Showcase;
  videos?: readonly { src: string; title: string; poster?: string; captions?: string }[];

  features: readonly Feature[];

  story: {
    kicker: string;
    title: ReactNode;
    text: string;
    points?: readonly StoryPoint[];
  };

  previews?: readonly Preview[];
  previewKicker?: string;
  previewTitle?: string;
  previewLead?: string;

  timeline: {
    kicker: string;
    title: string;
    lead: string;
    items: readonly TimelineItem[];
  };

  changelog?: readonly ChangelogItem[];

  techStack: readonly string[];
  techNote?: string;
};

type Props = {
  locale: Locale;
  config: ProductCaseStudyConfig;
};

const timelineClasses: Record<TimelineStatus, string> = {
  done: styles.timelineDone,
  current: styles.timelineCurrent,
  planned: styles.timelinePlanned,
};

export default function ProductCaseStudy({
  locale,
  config,
}: Props) {
  const ui =
    locale === "de"
      ? {
          status: "Status",
          build: "App-Version",
          platform: "Plattform",
          version: "Version",
          updated: "Seite aktualisiert",
          progress: "Entwicklungsstand",
          buildSnapshot: "Entwicklungsstand",
          alreadyIn: "Schon fertig",
          nextUp: "Als Nächstes",
          currentStage: "Aktuelle Phase",

          featuresKicker: "Funktionen",
          featuresTitle: "Was du in der App machen kannst",

          previewKicker: "Vorschau",
          previewTitle: "So soll die App funktionieren",
          previewLead:
            "Wische durch die Ansichten oder benutze die Pfeile.",
          previewFallback: "Konzept",

          timelineLabel: "Entwicklung",

          changelogKicker: "Updates",
          changelogTitle: "Was sich geändert hat",
          changelogLead:
            "Änderungen an der App und an dieser Seite.",

          techKicker: "Technik",
          techTitle: "Womit wir die App bauen",

          back: "Alle Apps",
          contact: "Kontakt",

          finalKicker: "Klex Studios",
          finalTitle: "Hast du Fragen zur App?",
        }
      : {
          status: "Status",
          build: "App-Version",
          platform: "Platform",
          version: "Version",
          updated: "Page updated",
          progress: "Development progress",
          buildSnapshot: "Development status",
          alreadyIn: "Already in",
          nextUp: "Next up",
          currentStage: "Current stage",

          featuresKicker: "Features",
          featuresTitle: "What you can do in the app",

          previewKicker: "Product concept",
          previewTitle: "How it’s intended to work.",
          previewLead:
            "Swipe through the screens or use the arrows.",
          previewFallback: "Concept",

          timelineLabel: "Entwicklung",

          changelogKicker: "Updates",
          changelogTitle: "What’s changed",
          changelogLead:
            "Changes to the app and this page.",

          techKicker: "Technik",
          techTitle: "What we use to build the app",

          back: "All apps",
          contact: "Contact",

          finalKicker: "Klex Studios",
          finalTitle: "Have a question about the app?",
        };

  const heroScreens = (config.heroPreviews ?? []).filter(preview => preview.src).slice(0, 3);
  const completed = config.timeline.items.filter(item => item.status === "done").length;
  const progress =
    typeof config.progress === "number"
      ? Math.min(100, Math.max(0, config.progress))
      : undefined;

  return (
    <div
      className={`${styles.page} ${effects.scope}`}
      data-product-page
      data-product={config.key}
      lang={locale}
      style={
        {
          "--product-accent": config.accent,
          "--product-light": config.accent,
          "--product-accent-rgb": config.accentRgb,
        } as CSSProperties
      }
    >
      <PageEffects product />

      <HomeHeader locale={locale} page={config.key} />

      <main id="main-content" tabIndex={-1} className={styles.main}>
        {/* HERO */}
        <section className={styles.hero} id="top">
          <div className={styles.heroCopy} data-reveal="up">
            <div className={styles.eyebrow}>
              <Image
                src={config.logo}
                alt=""
                width={34}
                height={34}
              />

              <span>{config.kicker}</span>
            </div>

            <h1 className={styles.heroTitle}>
              {config.title}
            </h1>

            <p className={styles.heroLead}>
              {config.lead}
            </p>

            <div className={styles.actions}>
              <a
                href="#preview"
                className={styles.primaryButton}
                data-magnetic
              >
                {config.primaryLabel}
                <span aria-hidden="true">↘</span>
              </a>

              <a
                href={config.key === "elixa" ? "#play" : "#story"}
                className={styles.secondaryButton}
              >
                {config.secondaryLabel}
                <span aria-hidden="true">→</span>
              </a>
            </div>

          </div>

          <div
            className={styles.heroVisual}
            data-scroll-visual
            aria-label={`${config.name} · ${locale === "de" ? "Produktvorschau" : "Product preview"}`}
            data-reveal="fade"
            data-reveal-delay="120"
            data-parallax
            data-count={heroScreens.length}
          >
            <div
              className={styles.heroGlow}
              aria-hidden="true"
            />

            {config.heroMedia ? (
              <div className={styles.heroMediaFrame}>
                <Image
                  src={config.heroMedia.src}
                  alt={config.heroMedia.alt}
                  fill
                  priority
                  sizes="(max-width: 1100px) 100vw, 58vw"
                  className={styles.heroMediaImage}
                />

                <div
                  className={styles.heroMediaShade}
                  aria-hidden="true"
                />

                {config.heroMedia.badge && (
                  <span className={styles.heroMediaBadge}>
                    <i aria-hidden="true" />
                    {config.heroMedia.badge}
                  </span>
                )}
              </div>
            ) : (
              heroScreens.map((preview, index) => (
                  <PhonePreview
                    key={preview.label}
                    preview={preview}
                    index={index}
                  />
                ))
            )}
          </div>
        </section>

        {/* PRODUCT META */}
        <section
          className={styles.metaGrid}
          aria-label={`${config.name} product information`}
        >
          <article
            data-reveal="up"
            data-reveal-delay="0"
          >
            <span>{ui.status}</span>
            <strong>{config.status}</strong>
          </article>

          <article
            data-reveal="up"
            data-reveal-delay="60"
          >
            <span>{ui.build}</span>
            <strong>{config.build}</strong>
          </article>

          <article
            data-reveal="up"
            data-reveal-delay="120"
          >
            <span>
              {config.version ? ui.version : ui.platform}
            </span>
            <strong>
              {config.version ?? config.platform}
            </strong>
          </article>

          <article
            data-reveal="up"
            data-reveal-delay="180"
          >
            <span>
              {ui.updated}
            </span>
            <strong>
              <WebsiteUpdated locale={locale} />
            </strong>
          </article>
        </section>

        {progress !== undefined && (
          <section
            className={styles.progressSection}
            data-reveal="up"
            aria-label={ui.progress}
          >
            <div className={styles.progressHeader}>
              <div>
                <span>{ui.progress}</span>
                <strong>{progress}%</strong>
              </div>

              <span>{config.status}</span>
            </div>

            <div className={styles.progressTrack}>
              <div
                className={styles.progressValue}
                style={
                  {
                    "--progress": `${progress}%`,
                  } as CSSProperties
                }
              />
            </div>
          </section>
        )}

        {config.snapshot && (
          <section
            className={`${styles.section} ${styles.snapshotSection}`}
            aria-labelledby={`${config.key}-snapshot`}
          >
            <div
              className={styles.snapshotIntro}
              data-reveal="left"
            >
              <p className={styles.kicker}>
                {config.snapshot.kicker || ui.buildSnapshot}
              </p>

              <h2 id={`${config.key}-snapshot`}>
                {config.snapshot.title}
              </h2>

              <p className={styles.snapshotLead}>
                {config.snapshot.lead}
              </p>

              <div className={styles.currentStageCard}>
                <span>{ui.currentStage}</span>
                <strong>{config.snapshot.current}</strong>
              </div>

              {config.snapshot.note && (
                <p className={styles.snapshotNote}>
                  {config.snapshot.note}
                </p>
              )}
            </div>

            <div className={styles.snapshotColumns}>
              <article
                className={styles.snapshotCard}
                data-reveal="up"
                data-tilt
              >
                <span className={styles.snapshotCardLabel}>
                  {ui.alreadyIn}
                </span>

                <ul>
                  {config.snapshot.done.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article
                className={styles.snapshotCard}
                data-reveal="up"
                data-reveal-delay="80"
                data-tilt
              >
                <span className={styles.snapshotCardLabel}>
                  {ui.nextUp}
                </span>

                <ul>
                  {config.snapshot.next.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        )}

        {/* FEATURES */}
        <section
          className={styles.section}
          aria-labelledby={`${config.key}-features`}
        >
          <SectionHeading
            kicker={ui.featuresKicker}
            title={ui.featuresTitle}
            id={`${config.key}-features`}
          />

          <div className={styles.featureGrid} data-feature-list>
            {config.features.map((feature, index) => (
              <article
                key={feature.title}
                className={styles.featureCard}
                data-reveal="up"
                data-reveal-delay={index * 55}
              >
                <div className={styles.featureTop}>
                  <span
                    className={styles.featureIcon}
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </span>
                </div>

                <div className={styles.featureCopy}>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {config.key === "elixa" && <ElixaDemo german={locale === "de"} />}

        {/* PRODUCT PREVIEW */}
        {config.showcase ? (
          <section
            id="preview"
            className={`${styles.section} ${styles.previewSection}`}
            aria-labelledby={`${config.key}-preview`}
          >
            <div className={styles.previewHeading}>
              <SectionHeading
                kicker={config.showcase.kicker}
                title={config.showcase.title}
                id={`${config.key}-preview`}
              />

              <p data-reveal="up">
                {config.showcase.lead}
              </p>
            </div>

            {config.showcase.hero && (
              <figure
                className={styles.showcaseHero}
                data-reveal="fade"
                data-parallax
              >
                <Image
                  src={config.showcase.hero.src}
                  alt={config.showcase.hero.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 1400px"
                  className={styles.showcaseHeroImage}
                />

                {config.showcase.hero.label && (
                  <figcaption>{config.showcase.hero.label}</figcaption>
                )}
              </figure>
            )}

            <div className={styles.showcaseGrid}>
              {config.showcase.items.map((item, index) => (
                <figure
                  key={`${item.src}-${index}`}
                  className={styles.showcaseCard}
                  data-reveal="up"
                  data-reveal-delay={(index % 3) * 60}
                  data-tilt
                >
                  <div className={styles.showcaseCardMedia}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 520px) 88vw, (max-width: 900px) 46vw, 30vw"
                      className={styles.showcaseCardImage}
                    />
                  </div>

                  {item.label && (
                    <figcaption>
                      <span aria-hidden="true" />
                      {item.label}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        ) : (
          config.previews &&
          config.previews.length > 0 && (
            <section
              id="preview"
              className={`${styles.section} ${styles.previewSection}`}
              aria-labelledby={`${config.key}-preview`}
            >
              <div className={styles.previewHeading}>
                <SectionHeading
                  kicker={config.previewKicker ?? ui.previewKicker}
                  title={config.previewTitle ?? ui.previewTitle}
                  id={`${config.key}-preview`}
                />

                <p data-reveal="up">
                  {config.previewLead ?? ui.previewLead}
                </p>
              </div>

              <ProductGallery german={locale === "de"} label={config.previewTitle ?? ui.previewTitle}
                items={[...config.previews, ...(config.key === "elixa" ? config.heroPreviews ?? [] : [])].map(preview => ({
                  label: preview.label,
                  title: preview.title,
                  src: preview.src,
                  caption: preview.caption ?? preview.text,
                  screen: preview.src
                    ? <Image className={styles.carouselScreenshot} src={preview.src} alt={preview.label}
                        width={490} height={1190} sizes="(max-width: 760px) 61vw, 278px" quality={90} />
                    : preview.view
                      ? <ConceptMockup portrait view={preview.view} german={locale === "de"} label={preview.label} badge={ui.previewFallback} />
                      : null,
                }))}
              />
              {config.videos?.length ? (
                <div className={styles.videoGrid}>
                  {config.videos.map(video => (
                    <figure key={video.src}>
                      <video controls playsInline preload="none" poster={video.poster} src={video.src} aria-label={video.title}>
                        {video.captions && <track kind="captions" src={video.captions} srcLang={locale} label={locale.toUpperCase()} default />}
                      </video>
                      <figcaption>{video.title}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </section>
          )
        )}

        {config.key === "elixa" && (
          <section className={styles.section + " " + styles.plusSection} aria-labelledby="plus-title" data-reveal="up">
            <div>
              <p className={styles.kicker}>{locale === "de" ? "Im Test" : "In testing"}</p>
              <h2 id="plus-title">Elixa Plus</h2>
              <p>{locale === "de"
                ? "Im Android-Test prüfen wir, ob man Elixa Plus kaufen kann und der Kauf funktioniert."
                : "In the Android test, we’re checking whether people can buy Elixa Plus and whether the purchase works."}</p>
            </div>
            <div className={styles.plusPanel}>
              <FlaskConical size={24} aria-hidden="true" />
              <p>{locale === "de"
                ? "Wir testen den Kauf, bevor Elixa im Play Store erscheint."
                : "We’re testing purchases before Elixa goes live on Google Play."}</p>
            </div>
          </section>
        )}

        {/* STORY */}
        <section
          id="story"
          className={`${styles.section} ${styles.storySection}`}
        >
          <div
            className={styles.storyCopy}
            data-reveal="left"
          >
            <p className={styles.kicker}>
              {config.story.kicker}
            </p>

            <h2>{config.story.title}</h2>

            <p className={styles.storyLead}>
              {config.story.text}
            </p>
          </div>

          {config.story.points && (
            <div className={styles.storyGrid}>
              {config.story.points.map((point, index) => (
                <article
                  key={point.title}
                  className={styles.storyCard}
                  data-reveal="up"
                  data-reveal-delay={index * 70}
                  data-tilt
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ROADMAP */}
        <section
          className={`${styles.section} ${styles.timelineSection}`}
          aria-labelledby={`${config.key}-timeline`}
        >
          <div
            className={styles.timelineIntro}
            data-reveal="left"
          >
            <p className={styles.kicker}>
              {config.timeline.kicker || ui.timelineLabel}
            </p>

            <h2 id={`${config.key}-timeline`}>
              {config.timeline.title}
            </h2>

            <p>{config.timeline.lead}</p>
            <div className={styles.milestoneProgress}>
              <span>{completed} {locale === "de" ? "von" : "of"} {config.timeline.items.length}
                {locale === "de" ? " Meilensteinen abgeschlossen" : " milestones complete"}</span>
              <progress max={config.timeline.items.length} value={completed}
                aria-label={locale === "de" ? "Abgeschlossene Meilensteine" : "Completed milestones"} />
            </div>
          </div>

          <div className={styles.timeline}>
            {config.timeline.items.map((item, index) => (
              <article
                key={`${item.title}-${index}`}
                className={`${styles.timelineItem} ${
                  timelineClasses[item.status]
                }`}
                data-reveal="up"
                data-reveal-delay={index * 75}
              >
                <div className={styles.timelineTrack}>
                  <span className={styles.timelineDot} />

                  {index <
                    config.timeline.items.length - 1 && (
                    <span className={styles.timelineLine} />
                  )}
                </div>

                <details data-disclosure open={item.status === "current"} className={styles.timelineContent}>
                  <summary className={styles.milestoneSummary}>
                    <span>
                      <span className={styles.timelineStatus} data-status={item.status}>
                        {locale === "de"
                          ? { done: "Abgeschlossen", current: "In Arbeit", planned: "Geplant" }[item.status]
                          : { done: "Complete", current: "In progress", planned: "Planned" }[item.status]}
                      </span>
                      {item.meta && <span className={styles.timelineMeta}>{item.meta}</span>}
                      <strong>{item.title}</strong>
                    </span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{item.text}</p>
                </details>
              </article>
            ))}
          </div>
        </section>

        {/* CHANGELOG */}
        {config.changelog &&
          config.changelog.length > 0 && (
            <section
              className={`${styles.section} ${styles.changelogSection}`}
              aria-labelledby={`${config.key}-changelog`}
            >
              <div
                className={styles.changelogIntro}
                data-reveal="left"
              >
                <p className={styles.kicker}>
                  {ui.changelogKicker}
                </p>

                <h2 id={`${config.key}-changelog`}>
                  {ui.changelogTitle}
                </h2>

                <p>{ui.changelogLead}</p>
              </div>

              <div className={styles.changelogList}>
                {config.changelog.map((entry, index) => (
                  <article
                    key={`${entry.date}-${entry.title}`}
                    className={styles.changelogItem}
                    data-reveal="up"
                    data-reveal-delay={index * 70}
                  >
                    <span className={styles.changelogDate}>
                      {entry.date}
                    </span>

                    <details data-disclosure open={index === 0}>
                      <summary><strong>{entry.title}</strong><ChevronDown size={17} aria-hidden="true" /></summary>
                      <p>{entry.text}</p>
                    </details>
                  </article>
                ))}
              </div>
            </section>
          )}

        {/* TECH STACK */}
        <section
          className={`${styles.section} ${styles.techSection}`}
        >
          <div
            className={styles.techCopy}
            data-reveal="left"
          >
            <p className={styles.kicker}>
              {ui.techKicker}
            </p>

            <h2>{ui.techTitle}</h2>

            {config.techNote && (
              <p>{config.techNote}</p>
            )}
          </div>

          <div className={styles.techGrid}>
            {config.techStack.map((technology, index) => (
              <div
                key={technology}
                className={styles.techItem}
                data-reveal="up"
                data-reveal-delay={index * 55}
              >
                <span aria-hidden="true" />
                {technology}
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          className={styles.finalCta}
          data-reveal="scale"
        >
          <p className={styles.kicker}>
            {ui.finalKicker}
          </p>

          <h2>{ui.finalTitle}</h2>

          <div className={styles.finalActions}>
            <Link
              href={`${routeFor(locale, "home")}#apps`}
              className={styles.primaryButton}
            >
              {ui.back}
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href={"mailto:info.klexstudios@gmail.com?subject=" + encodeURIComponent(config.name + (locale === "de" ? " – Rückmeldung" : " – Feedback"))}
              className={styles.secondaryButton}
            >
              {locale === "de" ? "Feedback geben" : "Send feedback"}
              <MessageSquare size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <HomeFooter locale={locale} page={config.key} />
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  id,
}: {
  kicker: string;
  title: string;
  id: string;
}) {
  return (
    <div
      className={styles.sectionHeading}
      data-reveal="up"
    >
      <p className={styles.kicker}>
        {kicker}
      </p>

      <h2 id={id}>{title}</h2>
    </div>
  );
}

function PhonePreview({ preview, index }: {
  preview: Preview;
  index: number;
}) {
  if (!preview.src) return null;
  const depth = index === 1 ? "1.25" : "0.8";

  return (
    <figure className={[styles.phoneWrap, styles["phone" + (index + 1)]].join(" ")}
      data-parallax-layer={depth}>
      <div className={styles.phone + " " + styles.phoneRealScreen}>
        <div className={styles.phoneScreen}>
          <Image
            src={preview.src}
            alt={preview.label}
            fill
            quality={90}
            loading="eager"
            fetchPriority={index === 1 ? "high" : undefined}
            sizes="(max-width: 760px) 64vw, 320px"
            className={styles.screenImage}
            style={{ objectPosition: preview.objectPosition ?? "center top" }}
          />
        </div>
      </div>
      <figcaption>{preview.label}</figcaption>
    </figure>
  );
}
