import type { ReactNode } from "react";
import Link from "next/link";
import { getDictionary, routeFor } from "@/lib/i18n";
import WebsiteUpdated from "@/components/WebsiteUpdated";

export default function LegacyLegalPage({ title, kicker, children }: {
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  const locale = "de";
  const { footer } = getDictionary(locale);

  return (
    <main className="legal-page">
      <section className="legal-shell">
        <Link href="/" className="legal-back">← Zurück zu Klex Studios</Link>
        <p className="legal-kicker">{kicker}</p>
        <h1>{title}</h1>
        <div className="legal-content">{children}</div>
      </section>
      <footer className="site-footer legal-footer">
        <span>{footer.rights}</span>
        <WebsiteUpdated locale={locale} />
        <div className="footer-links">
          <Link href={routeFor(locale, "impressum")}>{footer.imprint}</Link>
          <Link href={routeFor(locale, "privacy")}>{footer.privacy}</Link>
        </div>
      </footer>
    </main>
  );
}
