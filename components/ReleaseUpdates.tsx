import { getDictionary, type Locale } from "@/lib/i18n";
import styles from "@/app/[locale]/home.module.css";

const waitlists = {
  Noxa: process.env.KLEX_NOXA_WAITLIST_URL,
  Reson: process.env.KLEX_RESON_WAITLIST_URL,
  Elixa: process.env.KLEX_ELIXA_WAITLIST_URL,
} as const;

function httpsUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export default function ReleaseUpdates({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const newsletter = httpsUrl(process.env.KLEX_NEWSLETTER_URL);

  return (
    <details className={styles.updates} data-disclosure>
      <summary>{de ? "Interesse an App-Updates?" : "Interested in app updates?"}</summary>
      <ul>
        {newsletter && <li><a href={newsletter}>{de ? "Newsletter abonnieren" : "Subscribe to the newsletter"}</a></li>}
        {getDictionary(locale).home.apps.map(app => {
          const waitlist = httpsUrl(waitlists[app.name]);
          const subject = app.name + (de ? " – Interesse an Updates" : " – Update interest");
          const href = waitlist ?? "mailto:info.klexstudios@gmail.com?subject=" + encodeURIComponent(subject);
          const label = waitlist
            ? (de ? app.name + " · Warteliste" : app.name + " · Waitlist")
            : (de ? app.name + " · per E-Mail" : app.name + " · by email");
          return <li key={app.name}><a href={href}>{label}</a></li>;
        })}
      </ul>
    </details>
  );
}
