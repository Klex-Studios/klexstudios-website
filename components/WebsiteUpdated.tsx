import type { Locale } from "@/lib/i18n";
import { formatWebsiteUpdated, WEBSITE_UPDATED } from "@/lib/website-updated";

export default function WebsiteUpdated({ locale }: { locale: Locale }) {
  const label = locale === "de" ? "Website zuletzt aktualisiert am" : "Website last updated on";
  return <span>{label} <time dateTime={WEBSITE_UPDATED}>{formatWebsiteUpdated(locale)}</time></span>;
}
