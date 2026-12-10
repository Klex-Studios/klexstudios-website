import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ElixaProduct from "@/components/ElixaProduct";
import { isLocale, type Locale } from "@/lib/i18n";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

async function getLocale(params: Props["params"]): Promise<Locale> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return locale;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const de = locale === "de";
  return pageMetadata(locale, "elixa", de
      ? "Elixa ist eine App mit sieben Partyspielen. Wählt ein Spiel, fügt eure Namen hinzu und zieht die erste Karte. Die Android-App wird gerade intern getestet."
      : "Elixa is an app with seven party games. Pick a game, add your names and draw the first card. The Android app is in internal testing.");
}

export default async function ElixaPage({ params }: Props) {
  const locale = await getLocale(params);
  const de = locale === "de";

  return (
    <ElixaProduct
      locale={locale}
      config={{
        key: "elixa",
        name: "Elixa",
        logo: "/logos/elixa-logo.png",
        accent: "#38F06F",
        accentRgb: "56, 240, 111",

        status: de ? "Interner Test" : "Internal testing",
        platform: "Android",
        version: "v1.0.2",

        snapshot: {
          lead: de
            ? "Wir testen die Android-App über Google Play. Dabei prüfen wir die Spiele und Käufe auf verschiedenen Geräten und beheben Fehler."
            : "We’re testing the Android app through Google Play. We’re checking the games and purchases on different devices and fixing bugs.",
          done: de
            ? [
                "Sieben Spiele mit eigenen Karten",
                "Spieler hinzufügen, Karten wählen und Intensität einstellen",
                "Helles und dunkles Design sowie Vibration",
                "Google-Play-Eintrag und interner Test eingerichtet",
              ]
            : [
                "Seven games with their own cards",
                "Add players, choose cards and set the intensity",
                "Light and dark themes, plus vibration",
                "Google Play listing and internal testing set up",
              ],
          next: de
            ? [
                "Rückmeldungen auswerten und Fehler beheben",
                "Elixa Plus und Käufe auf verschiedenen Geräten testen",
                "Die Veröffentlichung im Play Store vorbereiten",
              ]
            : [
                "Review feedback and fix bugs",
                "Test Elixa Plus and purchases on different devices",
                "Prepare to publish on Google Play",
              ],
        },

        timeline: {
          title: de
            ? "Was bis zur Veröffentlichung fehlt"
            : "What’s left before release",
          lead: de
            ? "Wir testen die App intern. Wenn die Tests abgeschlossen sind, wollen wir Elixa im Play Store veröffentlichen."
            : "We’re testing the app internally. Once testing is complete, we plan to publish Elixa on Google Play.",
          items: [
            {
              title: de ? "Produktidee" : "Product concept",
              text: de
                ? "Auswählen, welche Partyspiele in die App kommen und wie man sie spielt."
                : "Choose which party games to include and how to play them.",
              status: "done",
            },
            {
              title: de ? "Spiele und Einstellungen" : "Games and settings",
              text: de
                ? "Spiele, Karten, Spielerliste und Einstellungen umsetzen."
                : "Build the games, cards, player list and settings.",
              status: "done",
            },
            {
              title: de ? "Play Store vorbereiten" : "Set up Google Play",
              text: de
                ? "Den Play-Store-Eintrag, die Android-Testversion und die Käufe für den Test vorbereiten."
                : "Prepare the Google Play listing, Android test version and purchases for testing.",
              status: "done",
            },
            {
              meta: de ? "Aktuell" : "Current",
              title: de ? "Interner Test" : "Internal testing",
              text: de
                ? "Die Spiele und Käufe auf verschiedenen Geräten testen und Fehler beheben."
                : "Test the games and purchases on different devices and fix bugs.",
              status: "current",
            },
            {
              title: de ? "Im Play Store veröffentlichen" : "Publish on Google Play",
              text: de
                ? "Die App nach Abschluss der Tests im Play Store anbieten."
                : "Make the app available on Google Play once testing is complete.",
              status: "planned",
            },
          ],
        },
        changelog: [
          {
            date: "06.10.2026",
            title: de ? "Interner Google-Play-Test" : "Internal Google Play testing",
            text: de
              ? "Der interne Test über Google Play hat begonnen. Auf dieser Seite siehst du Screenshots aus der Testversion."
              : "Internal testing through Google Play has started. This page shows screenshots from the test version.",
          },
        ],
        techStack: ["React Native", "Expo", "TypeScript", "RevenueCat", "Google Play"],

        techNote: de
          ? "Elixa ist mit React Native und Expo gebaut. Wir testen die Android-App über Google Play und die Plus-Käufe über RevenueCat."
          : "Elixa is built with React Native and Expo. We’re testing the Android app through Google Play and Plus purchases through RevenueCat.",
      }}
    />
  );
}
