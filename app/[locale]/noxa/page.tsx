import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import ProductCaseStudy from "@/components/ProductCaseStudy";
import { getDictionary, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

async function getLocale(params: Props["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(await getLocale(params), "noxa");
}

export default async function NoxaPage({ params }: Props) {
  const locale = await getLocale(params);
  const de = locale === "de";
  const t = getDictionary(locale).noxa;

  return (
    <ProductCaseStudy locale={locale} config={{
      key: "noxa",
      name: "Noxa",
      logo: "/logos/noxa-logo.png",
      accent: "#3B6DFF",
      accentRgb: "59, 109, 255",
      kicker: t.kicker,
      title: <>{t.titleA} <span>{t.titleB}</span></>,
      lead: t.lead,
      primaryLabel: de ? "Vorschau ansehen" : "See preview",
      secondaryLabel: de ? "Für wen ist Noxa?" : "Who is Noxa for?",
      status: de ? "In Planung" : "In planning",
      build: de ? "App-Entwurf" : "App design",
      platform: "Mobile",
      snapshot: {
        kicker: de ? "Entwicklungsstand" : "Development status",
        title: de ? "Noxa ist noch in Planung" : "Noxa is still in planning",
        lead: de
          ? "Wir planen, wie du Leute zum Ausgehen findest, einer Runde beitrittst und einen Treffpunkt ausmachst."
          : "We’re planning how you’ll find people to go out with, join a group and agree on a place to meet.",
        current: de ? "App entwerfen" : "Designing the app",
        done: de
          ? ["Festgelegt, für wen Noxa gedacht ist", "Geplant, wie du eine Runde findest und mitgehst", "Erste Entwürfe für die App erstellt"]
          : ["Decided who Noxa is for", "Planned how you’ll find and join a group", "Drew up the first app designs"],
        next: de
          ? ["Die Schritte in der App genauer ausarbeiten", "Eine erste Testversion fürs Handy bauen", "Die App-Idee mit Nutzern testen"]
          : ["Work out the steps in the app", "Build the first test version for phones", "Test the idea with users"],
      },
      features: t.features,
      story: {
        kicker: t.storyKicker,
        title: <>{t.storyTitleA} {t.storyTitleB}</>,
        text: t.storyText,
        points: t.principles,
      },
      heroMedia: {
        src: "/images/home/noxa-friends-v2.webp",
        alt: "",
        badge: de ? "Bild zur App-Idee" : "Concept image",
      },
      previewTitle: de ? "So findest du eine Runde fürs Ausgehen" : "How to find a group to go out with",
      previewLead: de
        ? "Spiel einen Beispielabend in Berlin durch. Finde eine Runde, frag nach einem freien Platz und schau, wo ihr euch vorm Club trefft."
        : "Try a sample night out in Berlin. Find a group, ask to join and see where you’ll meet before heading to the club.",
      previews: [
        {
          view: "discover",
          label: de ? "Heute Abend" : "Tonight",
          title: de ? "Wer geht heute raus?" : "Who’s going out tonight?",
          text: de ? "Leas Runde geht heute in einen Club am Ostkreuz. Zwei Plätze sind frei." : "Lea’s group is going to a club near Ostkreuz. There’s room for two more.",
        },
        {
          view: "groups",
          label: de ? "Anschluss finden" : "Join a group",
          title: de ? "Frag, ob du mitkommen kannst" : "Ask if you can join",
          text: de ? "Du siehst, wer mitgeht. Tippe auf die Anfrage, um es in der Vorschau auszuprobieren." : "See who’s going. Tap the button to try asking to join.",
        },
        {
          view: "plans",
          label: de ? "Treffpunkt" : "Meeting point",
          title: de ? "Ihr trefft euch am Ostkreuz" : "Meet at Ostkreuz",
          text: de ? "Lea wartet um 22:30 Uhr am Haupteingang. Von dort geht ihr zusammen zum Club." : "Lea will wait at the main entrance at 10:30 pm. From there you’ll head to the club together.",
        },
      ],
      timeline: {
        kicker: de ? "Entwicklung" : "Development",
        title: de ? "Von der Idee zur ersten Testversion" : "From idea to first test version",
        lead: de ? "Wir planen die App und bauen danach eine erste Version zum Ausprobieren." : "We’re planning the app. Next we’ll build a first version for people to try.",
        items: [
          { title: de ? "Die App planen" : "Plan the app", text: de ? "Festlegen, für wen die App ist und wie man damit Anschluss findet." : "Decide who the app is for and how people will find a group to join.", status: "current" },
          { title: de ? "Die App entwerfen" : "Design the app", text: de ? "Entwerfen, wie du Leute findest, Profile ansiehst und Treffen verabredest." : "Design how you’ll find people, view profiles and arrange to meet.", status: "planned" },
          { title: de ? "Erste Testversion bauen" : "Build the first test version", text: de ? "Die wichtigsten Funktionen in einer ersten Handy-App umsetzen." : "Build a test app with the main features.", status: "planned" },
          { title: de ? "Die App mit Nutzern testen" : "Test the app with users", text: de ? "Prüfen, ob Leute über Noxa eine Runde finden und sich zum Ausgehen treffen." : "See whether people can find a group and make plans to go out together.", status: "planned" },
        ],
      },
      changelog: [{
        date: "02.10.2026",
        title: de ? "Produktseite überarbeitet" : "Product page updated",
        text: de ? "Die Seite zeigt jetzt die geplanten Funktionen, eine App-Vorschau und die nächsten Entwicklungsschritte." : "The page now shows the planned features, an app preview and what’s next in development.",
      }],
      techStack: ["React Native", "Expo", "Supabase"],
      techNote: de ? "Diese Werkzeuge sind für die erste Testversion von Noxa geplant." : "These are the tools we plan to use for Noxa’s first test version.",
    }} />
  );
}
