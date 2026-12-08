import type { Locale } from "./i18n";

export const WEBSITE_UPDATED = "2026-12-08";

export function formatWebsiteUpdated(locale: Locale) {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(WEBSITE_UPDATED));
}
