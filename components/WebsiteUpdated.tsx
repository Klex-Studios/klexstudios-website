import type { Locale } from "@/lib/i18n";
import { formatWebsiteUpdated, WEBSITE_UPDATED } from "@/lib/website-updated";

export default function WebsiteUpdated({ locale, withLabel = false }: { locale: Locale; withLabel?: boolean }) {
  const date = <time dateTime={WEBSITE_UPDATED}>{formatWebsiteUpdated(locale)}</time>;
  return withLabel
    ? <span>{locale === "de" ? "Website zuletzt aktualisiert am" : "Website last updated on"} {date}</span>
    : date;
}
