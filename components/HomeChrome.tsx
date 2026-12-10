import { STUDIO_LOGO } from "@/lib/products";
import WebsiteUpdated from "./WebsiteUpdated";
import Image from "next/image";
import Link from "next/link";

import BackToTop from "./BackToTop";
import ShareLink from "./ShareLink";
import { SITE_URL } from "@/lib/metadata";
import StudioHeader from "./StudioHeader";
import {
  getDictionary,
  routeFor,
  type Locale,
} from "@/lib/i18n";

import styles from "@/app/[locale]/home.module.css";

type HeaderPage =
  | "home"
  | "noxa"
  | "reson"
  | "elixa"
  | "impressum"
  | "privacy";

function navigation(locale: Locale) {
  const t = getDictionary(locale);
  const home = routeFor(locale, "home");

  return [
    {
      label: t.nav.studio,
      href: home,
    },
    {
      label: t.nav.noxa,
      href: routeFor(locale, "noxa"),
    },
    {
      label: t.nav.reson,
      href: routeFor(locale, "reson"),
    },
    {
      label: t.nav.elixa,
      href: routeFor(locale, "elixa"),
    },
    {
      label: t.nav.about,
      href: `${home}#about`,
    },
    {
      label: t.nav.manifesto,
      href: `${home}#manifesto`,
    },
    {
      label: t.nav.contact,
      href: `${home}#contact`,
    },
  ];
}

function Brand({
  locale,
}: {
  locale: Locale;
}) {
  return (
    <Link
      className={styles.brand}
      href={routeFor(locale, "home")}
    >
      <Image
        src={STUDIO_LOGO}
        alt=""
        width={48}
        height={48}
        sizes="48px"
      />

      <span className={styles.brandText}>
        Klex{" "}
        <span>Studios</span>
      </span>
    </Link>
  );
}

export function HomeHeader({
  locale,
  page = "home",
}: {
  locale: Locale;
  page?: HeaderPage;
}) {
  return (
    <StudioHeader
      locale={locale}
      page={page}
    />
  );
}

export function HomeFooter({ locale, page = "home" }: { locale: Locale; page?: HeaderPage }) {
  const t = getDictionary(locale);

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <Brand locale={locale} />

        <nav
          className={styles.footerNavigation}
          aria-label={
            locale === "de"
              ? "Footernavigation"
              : "Footer navigation"
          }
        >
          {navigation(locale).map((item) => (
            <Link
              key={item.href}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ShareLink url={new URL(routeFor(locale, page), SITE_URL).href} german={locale === "de"} />

        <div className={styles.footerLegal}>
          <span>{t.footer.rights}</span>
          {(page === "home" || page === "impressum" || page === "privacy") && <WebsiteUpdated locale={locale} />}

          <Link
            href={routeFor(
              locale,
              "impressum"
            )}
          >
            {t.footer.imprint}
          </Link>

          <Link
            href={routeFor(
              locale,
              "privacy"
            )}
          >
            {t.footer.privacy}
          </Link>
        </div>
      </div>
      <BackToTop german={locale === "de"} />
    </footer>
  );
}
