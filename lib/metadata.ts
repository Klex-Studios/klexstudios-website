import type { Metadata } from "next";
import { alternateRoutes, getDictionary, routeFor, type Locale, type PageKey } from "./i18n";
import { isProductKey, STUDIO_LOGO } from "./products";

export const SITE_URL = "https://www.klexstudios.com";

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const t = getDictionary(locale);
  const titles = {
    home: t.meta.title,
    noxa: locale === "de" ? "Noxa – Leute zum Ausgehen finden" : "Noxa – Find people to go out with",
    reson: locale === "de" ? "Reson – Dating mit weniger Profilen" : "Reson – Dating with fewer profiles",
    elixa: locale === "de" ? "Elixa – Sieben Partyspiele für eure Runde" : "Elixa – Seven party games to play together",
    impressum: t.legal.imprintTitle,
    privacy: t.legal.privacyTitle,
  };
  const descriptions = {
    home: t.meta.description,
    noxa: t.noxa.lead,
    reson: t.reson.lead,
    elixa: t.elixa.lead,
    impressum: `${t.legal.imprintTitle} – Klex Studios.`,
    privacy: `${t.legal.privacyTitle} – Klex Studios.`,
  };
  const url = routeFor(locale, page);
  const languages = alternateRoutes(page);
  const title = titles[page];
  const description = descriptions[page];
  const socialTitle = page === "home" ? title : `${title} | Klex Studios`;
  const product = isProductKey(page);
  const image = {
    url: product ? SITE_URL + "/opengraph-image/" + page : SITE_URL + "/opengraph-image",
    width: 1200,
    height: 630,
    alt: product ? socialTitle : "Klex Studios – Noxa, Reson, Elixa",
  };

  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": languages.en },
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: "Klex Studios",
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_US",
      alternateLocale: locale === "de" ? "en_US" : "de_DE",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Klex Studios",
    template: "%s | Klex Studios",
  },
  description:
    "Klex Studios builds digital products for real social moments, dating, events, parties, and connection.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "1254x1254" },
      { url: STUDIO_LOGO, type: "image/png" },
    ],
    apple: STUDIO_LOGO,
  },
  openGraph: {
    title: "Klex Studios",
    description: "Digital products for real social moments.",
    url: SITE_URL,
    siteName: "Klex Studios",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Klex Studios",
      },
    ],
    type: "website",
  },
};
