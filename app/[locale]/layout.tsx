import "../globals.css";
import { siteMetadata } from "@/lib/metadata";
import { locales } from "@/lib/i18n";
import { getLocale, type LocaleProps } from "./locale";

export const metadata = siteMetadata;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleProps & { children: React.ReactNode }) {
  const locale = await getLocale(params);

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
