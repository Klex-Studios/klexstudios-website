import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductCaseStudy from "@/components/ProductCaseStudy";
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
  const screenRoot = "/images/elixa/screens-real";

  return (
    <ProductCaseStudy
      locale={locale}
      config={{
        key: "elixa",

        name: "Elixa",
        logo: "/logos/elixa-logo.png",

        accent: "#38F06F",
        accentRgb: "56, 240, 111",

        kicker: de ? "Elixa von Klex Studios" : "Elixa by Klex Studios",

        title: (
          <>
            {de ? "Sieben Partyspiele" : "Seven party games"}
            <br />
            <span>{de ? "für eure Runde." : "to play together."}</span>
          </>
        ),

        lead: de
          ? "Wählt ein Spiel wie „Wer würde eher?“, „Hot Seat“ oder „Chaos“. Fügt eure Namen hinzu und zieht die erste Karte. Die Android-App wird gerade intern über Google Play getestet."
          : "Pick a game like “Who Would Be Most Likely To?”, “Hot Seat” or “Chaos”. Add your names and draw the first card. The Android app is in internal testing through Google Play.",

        primaryLabel: de ? "Screenshots ansehen" : "See screenshots",
        secondaryLabel: de ? "Jetzt ausprobieren" : "Try it now",

        status: de ? "Interner Test" : "Internal testing",
        build: de ? "Testversion" : "Test version",
        platform: "Android",
        version: "v1.0.2",

        heroPreviews: [
          {
            label: de ? "Einstellungen" : "Settings",
            caption: de ? "Helles oder dunkles Design wählen und Ton oder Vibration einstellen." : "Choose a light or dark theme and adjust sound or vibration.",
            src: `${screenRoot}/settings.png`,
            objectPosition: "center top",
          },
          {
            label: "Home",
            caption: de ? "Eins von sieben Spielen aussuchen oder die App zufällig wählen lassen." : "Pick one of seven games or start a random round.",
            src: `${screenRoot}/home.png`,
            objectPosition: "center top",
          },
          {
            label: "Chaos",
            caption: de ? "Die Karte gibt euch direkt eine neue Aufgabe." : "The card gives your group a new challenge to do right away.",
            src: `${screenRoot}/game-chaos.png`,
            objectPosition: "center top",
          },
        ],

        snapshot: {
          kicker: de ? "Entwicklungsstand" : "Development status",
          title: de
            ? "Elixa wird gerade getestet"
            : "Elixa is being tested now",
          lead: de
            ? "Wir testen die Android-App über Google Play. Dabei prüfen wir die Spiele und Käufe auf verschiedenen Geräten und beheben Fehler."
            : "We’re testing the Android app through Google Play. We’re checking the games and purchases on different devices and fixing bugs.",
          current: de ? "Interner Test" : "Internal testing",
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
          note: de
            ? "Die Screenshots auf dieser Seite stammen aus der Android-Testversion."
            : "The screenshots on this page are from the Android test version.",
        },

        features: de
          ? [
              {
                icon: "07",
                title: "Sieben Spiele",
                text: "In „Wer würde eher?“ stimmt ihr über eine Person ab. In „Chaos“ bekommt ihr Aufgaben, die ihr sofort ausführt.",
              },
              {
                icon: "↯",
                title: "So startet ihr eine Runde",
                text: "Wählt ein Spiel, tippt eure Namen ein und lest die erste Karte laut vor.",
              },
              {
                icon: "◎",
                title: "Intensität einstellen",
                text: "Wählt, wie persönlich die Fragen werden sollen. Ihr könnt auch Spieler oder Karten wechseln.",
              },
              {
                icon: "✦",
                title: "Ton und Vibration",
                text: "In den Einstellungen könnt ihr Ton und Vibration anpassen.",
              },
            ]
          : [
              {
                icon: "07",
                title: "Seven games",
                text: "In “Who Would Be Most Likely To?” you vote for a person. In “Chaos” you get challenges to do right away.",
              },
              {
                icon: "↯",
                title: "Start a round",
                text: "Pick a game, enter your names and read the first card aloud.",
              },
              {
                icon: "◎",
                title: "Set the intensity",
                text: "Choose how personal the questions should get. You can also change the players or the cards.",
              },
              {
                icon: "✦",
                title: "Sound and vibration",
                text: "Adjust sound and vibration in settings.",
              },
            ],

        previews: [
          {
            label: de ? "Wer würde eher" : "Most likely to",
            caption: de ? "Eine Frage vorlesen und gemeinsam abstimmen." : "Read a question and vote together.",
            src: `${screenRoot}/game-question.png`,
            objectPosition: "center top",
          },
          {
            label: de ? "Spieler" : "Players",
            caption: de ? "Die Gruppe vor der ersten Karte zur Runde hinzufügen." : "Add your group before drawing the first card.",
            src: `${screenRoot}/players.png`,
            objectPosition: "center top",
          },
        ],

        previewKicker: de ? "Android-Testversion" : "Android test version",
        previewTitle: de ? "Screenshots aus Elixa" : "Elixa screenshots",
        previewLead: de
          ? "Wische durch die Screenshots aus dem Android-Testversion. Im Vollbild kannst du die Details vergrößern."
          : "Swipe through screenshots from the Android test version. Open one full size to zoom in.",

        story: {
          kicker: de ? "Warum Elixa existiert" : "Why Elixa exists",
          title: (
            <>
              {de ? "So spielt ihr" : "How to play"}
              <br />
              {de ? "mit Elixa" : "with Elixa"}
            </>
          ),
          text: de
            ? "Ihr braucht ein Handy für die Runde. Eine Person liest die Karte vor. Je nach Spiel antwortet ihr, stimmt ab oder macht gemeinsam eine Aufgabe."
            : "You need one phone for the group. One person reads the card aloud. Depending on the game, you answer, vote or do a challenge together.",
          points: de
            ? [
                {
                  title: "Ein Spiel aussuchen",
                  text: "Wenn ihr euch nicht entscheiden könnt, lasst Elixa ein Spiel auswählen.",
                },
                {
                  title: "Hot Seat ausprobieren",
                  text: "Bei Hot Seat steht eine Person im Mittelpunkt der Runde.",
                },
                {
                  title: "Fragen auswählen",
                  text: "Für Gruppen, die sich gerade kennenlernen, könnt ihr mit leichteren Fragen anfangen.",
                },
                {
                  title: "Im Browser ausprobieren",
                  text: "Die Beispielkarten für „Wer würde eher?“ und „Chaos“ könnt ihr oben spielen.",
                },
              ]
            : [
                {
                  title: "Pick a game",
                  text: "If you can’t decide, let Elixa pick a game for you.",
                },
                {
                  title: "Try Hot Seat",
                  text: "Hot Seat puts one person in the middle of the round.",
                },
                {
                  title: "Choose the questions",
                  text: "Start with lighter questions if your group is still getting to know each other.",
                },
                {
                  title: "Try it in your browser",
                  text: "You can play sample cards from “Who Would Be Most Likely To?” and “Chaos” above.",
                },
              ],
        },

        timeline: {
          kicker: de ? "Entwicklung" : "Development",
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
