import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import ResonProduct from "@/components/ResonProduct";
import { isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
async function getLocale(params: Props["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(await getLocale(params), "reson");
}

export default async function ResonPage({ params }: Props) {
  const locale = await getLocale(params);
  const de = locale === "de";

  return (
    <ResonProduct locale={locale} config={{
      key: "reson",
      name: "Reson",
      logo: "/logos/reson-logo.png",
      accent: "#A66CFF",
      accentRgb: "166, 108, 255",
      status: de ? "In Entwicklung" : "In development",
      snapshot: {
        lead: de
          ? "Wir legen fest, was in die erste Version kommt und wie wir Profile, Likes und Matches speichern."
          : "We’re deciding what goes into the first version and how to store profiles, likes and matches.",
        done: de
          ? ["Die Idee mit weniger Profilen pro Tag festgelegt", "Den Ablauf vom Profil bis zum Match geplant", "Die Werkzeuge für die erste Testversion ausgewählt"]
          : ["Decided on a daily profile limit", "Planned the steps from profile to match", "Chose the tools for the first test version"],
        next: de
          ? ["Anmeldung und Profile bauen", "Profile für den Tag anzeigen und gegenseitige Likes erkennen", "Ausprobieren, wie Leute Profile liken oder überspringen"]
          : ["Build sign-up and profiles", "Show the daily profiles and detect mutual likes", "Test how people like or pass on profiles"],
      },
      timeline: {
        title: de ? "Von der Idee zur ersten Testversion" : "From idea to first test version",
        lead: de ? "Wir bauen zuerst Profile, Likes und Matches. Danach testen wir mit Nutzern, wie gut der Ablauf funktioniert." : "We’ll build profiles, likes and matches first. Then we’ll test how well they work with users.",
        items: [
          { meta: de ? "Okt. – Nov." : "Oct. – Nov.", title: de ? "Die App planen" : "Plan the app", text: de ? "Mit Leuten aus der Zielgruppe sprechen und planen, wie wir die App testen und Daten schützen." : "Talk to people the app is for and plan how to test it and protect their data.", status: "current" },
          { meta: de ? "Nov. – Dez." : "Nov. – Dec.", title: de ? "Erste Testversion bauen" : "Build the first test version", text: de ? "Anmeldung und Profile bauen. Nutzer sollen die Profile für heute ansehen, liken oder überspringen können." : "Build sign-up and profiles. Users should be able to see their daily suggestions, like them or pass.", status: "planned" },
          { meta: "Jan.", title: de ? "Erster Test mit Nutzern" : "First test with users", text: de ? "Beobachten, wie Nutzer die App bedienen und wo sie hängen bleiben." : "See how people use the app and where they get stuck.", status: "planned" },
          { meta: de ? "Jan. – Feb." : "Jan. – Feb.", title: de ? "Verbessern und erneut testen" : "Improve and test again", text: de ? "Datenschutz, Sicherheit und den Ablauf für beide Seiten prüfen. Danach erneut testen." : "Review privacy, security and how it works for both people. Then test again.", status: "planned" },
          { meta: de ? "März" : "March", title: de ? "Fehler beheben und App zeigen" : "Fix issues and show the app", text: de ? "Rückmeldungen auswerten, Fehler beheben und die App vorstellen." : "Review feedback, fix issues and show the app.", status: "planned" },
        ],
      },
      changelog: [{
        date: "02.10.2026",
        title: de ? "Produktseite erweitert" : "Product page expanded",
        text: de ? "Die Seite zeigt jetzt die App-Vorschau und den Stand der Entwicklung." : "The page now shows the app preview and how far development has got.",
      }],
      techStack: ["React Native", "Expo", "Supabase"],
      techNote: de ? "Für die App verwenden wir React Native und Expo. Profildaten sollen in Supabase gespeichert werden." : "We use React Native and Expo for the app. We plan to store profile data in Supabase.",
    }} />
  );
}
