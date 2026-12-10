import { WEBSITE_UPDATED } from "@/lib/website-updated";
import type { MetadataRoute } from "next";
import { alternateRoutes, locales, pageKeys } from "@/lib/i18n";
import { SITE_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap(page => {
    const languages = alternateRoutes(page, SITE_URL);
    return locales.map(locale => ({
      url: languages[locale],
      lastModified: WEBSITE_UPDATED,
      alternates: { languages },
    }));
  });
}
