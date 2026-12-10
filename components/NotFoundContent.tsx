import { STUDIO_LOGO } from "@/lib/products";
﻿import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routeFor, type Locale } from "@/lib/i18n";
import styles from "./not-found.module.css";

export default function NotFoundContent({ locale }: { locale: Locale }) {
  const de = locale === "de";
  return (
    <main id="main-content" tabIndex={-1} className={styles.main}>
      <Image src={STUDIO_LOGO} alt="Klex Studios" width={54} height={54} />
      <p className={styles.code}>404</p>
      <h1>{de ? "Seite nicht gefunden." : "Page not found."}</h1>
      <p>{de ? "Die Adresse ist möglicherweise veraltet oder die Seite wurde verschoben." : "The address might be out of date or the page may have moved."}</p>
      <Link className={styles.home} href={routeFor(locale, "home")}>
        {de ? "Zur Startseite" : "Back to the studio"} <ArrowRight size={18} aria-hidden="true" />
      </Link>
      <nav aria-label="Apps">
        {(["noxa", "reson", "elixa"] as const).map(key => <Link key={key} href={routeFor(locale, key)}>{key}</Link>)}
      </nav>
    </main>
  );
}
