import { products, type ProductKey } from "./products";

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const pagePaths = {
  home: "",
  noxa: "/noxa",
  reson: "/reson",
  elixa: "/elixa",
  impressum: "/impressum",
  privacy: { de: "/datenschutz", en: "/privacy" },
} satisfies Record<"home" | ProductKey | "impressum" | "privacy", string | Record<Locale, string>>;

export type PageKey = keyof typeof pagePaths;
export const pageKeys = Object.keys(pagePaths) as PageKey[];

export function routeFor(locale: Locale, page: PageKey): string {
  const path = pagePaths[page];
  return `/${locale}${typeof path === "string" ? path : path[locale]}`;
}

export function alternateRoutes(page: PageKey, baseUrl = "") {
  return { de: baseUrl + routeFor("de", page), en: baseUrl + routeFor("en", page) };
}

const dictionaries = {
  en: {
    meta: {
      title: "Klex Studios",
      description:
        "Klex Studios builds social apps against digital loneliness: dating, parties, events, friendships, and real connection.",
    },
    nav: {
      studio: "Studio",
      noxa: products.noxa.name,
      reson: products.reson.name,
      elixa: products.elixa.name,
      about: "About",
      manifesto: "Manifesto",
      contact: "Contact",
    },
    footer: {
      rights: "© 2026 Klex Studios. All rights reserved.",
      imprint: "Impressum",
      privacy: "Privacy",
    },
    home: {
      kicker: "Independent social app studio",
      titleA: "Built for",
      titleB: "real-life.",
      lead:
        "Klex Studios builds social apps for a generation that grew up online — but still lacks real connection. No feed traps. No artificial frustration. No products built against their users.",
      primary: "Explore the apps",
      secondary: "Read the manifesto",
      purposeKicker: "Built with a reason",
      purpose1: "Real connection",
      purpose2: "Fair mechanics",
      purpose3: "Less isolation",
      appsKicker: "Our apps",
      appsTitleA: "Three problems.",
      appsTitleB: "One direction.",
      appsLead:
        "Dating apps feel broken. Party apps feel cheap. Social discovery barely exists for Generation Digital. Klex Studios builds alternatives for exactly those gaps.",
      manifestoKicker: "Our manifesto",
      manifestoTitleA: "Users over",
      manifestoTitleB: "growth tricks.",
      contactKicker: "Contact",
      contactTitle: "Building apps that do not work against you.",
      contactLead:
        "Klex Studios is currently developing its first ecosystem around dating, party games, and social discovery for real-world connection.",
      studio: {
        kicker: "Behind the apps",
        titleA: "Digital ideas.",
        titleB: "Shared moments.",
        textA: "Klex Studios is an independent studio focused on social apps. The starting point is everyday life: wanting to meet new people, make better dating choices, or enjoy a game night with friends.",
        textB: "Noxa, Reson, and Elixa approach different situations with the same ambition: technology that helps people do something together. The app is a tool; the experience happens between people.",
        focus: [
          { title: "Meet people", text: "Noxa explores how people and groups can find real plans nearby." },
          { title: "Choose with intention", text: "Reson focuses on meaningful dating choices instead of endless swiping." },
          { title: "Play together", text: "Elixa focuses on shared game nights, good questions, and a quick start." },
        ],
      },
      faq: {
        kicker: "A closer look",
        title: "Good to know.",
        lead: "Three app projects, one studio. Here is how the ideas fit together and where to find their current progress.",
        items: [
          { question: "What connects the three apps?", answer: "Noxa, Reson, and Elixa are separate app projects with a shared focus on real-world connection. Social discovery, dating, and game nights are different situations in which digital tools can bring people together." },
          { question: "Who are the apps for?", answer: "For people who want more from social apps than another feed: meeting new people, making thoughtful dating choices, or spending a good evening with friends. Each project has its own audience and purpose." },
          { question: "How far along are the projects?", answer: "The current status is shown on each app card and product page. Noxa is in the concepting phase. Reson is in development, and Elixa is currently in internal testing. Elixa now uses real product screenshots on its product page." },
          { question: "Can I share an idea or feedback?", answer: "Yes. You can contact the studio at info.klexstudios@gmail.com. Mention the app your message is about and what you would like to improve or discuss." },
        ],
      },
      apps: [
        {
          key: "noxa",
          status: "In concepting phase",
          title: "For people who want to go out, but lack the right connection.",
        },
        {
          key: "reson",
          status: "In development",
          title: "Dating without endless swiping and broken choice dynamics.",
        },
        {
          key: "elixa",
          status: "Internal testing",
          title: "Drinking games without ad traps, paywalls, and bad questions.",
        },
      ],
      principles: [
        {
          title: "Users are not the enemy",
          text: "Apps should solve user problems, not create frustration and sell the solution back to them.",
        },
        {
          title: "Digital is not the problem",
          text: "The internet can connect people. Bad products turn that potential into isolation and empty scrolling.",
        },
        {
          title: "Fair by design",
          text: "No fake progress, no fake screenshots, no manipulative mechanics hidden behind polished design.",
        },
      ],
    },
    noxa: {
      lead: "Noxa is a planned app for finding people nearby to go out with. See what others are doing tonight, ask to join a group, and agree on where to meet. You can go alone or bring your friends.",
      primary: "Explore Noxa",
    },
    reson: {
      lead: "Reson is a dating app in development. You’ll see a limited number of profiles each day. If you both like each other, you match and can chat.",
      primary: "Explore Reson",
    },
    elixa: {
      lead: "Elixa is an app with seven party games. Pick a game, add your names and draw the first card. The Android app is in internal testing.",
      primary: "Explore Elixa",
      intensities: {
        items: [
          { tag: "01", title: "Casual", text: "For an easy start, mixed groups, and a night that is just getting going. The focus is on light questions and joining the conversation." },
          { tag: "02", title: "Personal", text: "For groups that want to learn more about one another. More room for stories, opinions, and conversations beyond small talk." },
          { tag: "03", title: "Spicy", text: "For groups that feel comfortable with more direct questions. Choose the intensity together so it suits the people in the round." },
        ],
      },
    },
    legal: {
      back: "← Back to Klex Studios",
      imprintTitle: "Legal Notice",
      privacyTitle: "Privacy Policy",
    },
  },

  de: {
    meta: {
      title: "Klex Studios",
      description:
        "Klex Studios entwickelt Social Apps gegen digitale Einsamkeit: Dating, Partys, Events, Freundschaften und echte Verbindung.",
    },
    nav: {
      studio: "Studio",
      noxa: products.noxa.name,
      reson: products.reson.name,
      elixa: products.elixa.name,
      about: "Über uns",
      manifesto: "Manifest",
      contact: "Kontakt",
    },
    footer: {
      rights: "© 2026 Klex Studios. Alle Rechte vorbehalten.",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
    home: {
      kicker: "Unabhängiges Social-App-Studio",
      titleA: "Gebaut für",
      titleB: "echtes Leben.",
      lead:
        "Klex Studios baut Social Apps für eine Generation, die online aufgewachsen ist — aber echte Verbindung vermisst. Keine Feed-Fallen. Keine künstliche Frustration. Keine Produkte, die gegen ihre Nutzer arbeiten.",
      primary: "Apps ansehen",
      secondary: "Manifest lesen",
      purposeKicker: "Mit echtem Grund gebaut",
      purpose1: "Echte Verbindung",
      purpose2: "Faire Mechaniken",
      purpose3: "Weniger Einsamkeit",
      appsKicker: "Unsere Apps",
      appsTitleA: "Drei Probleme.",
      appsTitleB: "Eine Richtung.",
      appsLead:
        "Dating-Apps fühlen sich kaputt an. Trinkspiel-Apps wirken billig. Social Discovery existiert für Generation Digital kaum noch. Klex Studios baut Alternativen für genau diese Lücken.",
      manifestoKicker: "Unser Manifest",
      manifestoTitleA: "Nutzer vor",
      manifestoTitleB: "Wachstumstricks.",
      contactKicker: "Kontakt",
      contactTitle: "Apps bauen, die nicht gegen dich arbeiten.",
      contactLead:
        "Klex Studios entwickelt aktuell ein erstes Ökosystem rund um Dating, Trinkspiele und Social Discovery für echte Verbindung.",
      studio: {
        kicker: "Hinter den Apps",
        titleA: "Digitale Ideen.",
        titleB: "Gemeinsame Momente.",
        textA: "Klex Studios ist ein unabhängiges Studio mit Fokus auf Social Apps. Ausgangspunkt ist der Alltag: neue Leute kennenlernen, beim Dating bewusster entscheiden oder einen Spieleabend mit Freunden verbringen.",
        textB: "Noxa, Reson und Elixa setzen an unterschiedlichen Situationen an – mit demselben Anspruch: Technik, die Menschen dabei hilft, gemeinsam etwas zu erleben. Die App ist das Werkzeug; das Erlebnis entsteht zwischen Menschen.",
        focus: [
          { title: "Menschen kennenlernen", text: "Noxa beschäftigt sich damit, wie Menschen und Gruppen echte Pläne in ihrer Nähe finden können." },
          { title: "Bewusster entscheiden", text: "Reson stellt sinnvolle Dating-Entscheidungen in den Mittelpunkt, statt endloses Swipen." },
          { title: "Gemeinsam spielen", text: "Elixa konzentriert sich auf gemeinsame Spieleabende, gute Fragen und einen schnellen Einstieg." },
        ],
      },
      faq: {
        kicker: "Genauer hingeschaut",
        title: "Gut zu wissen.",
        lead: "Drei App-Projekte, ein Studio. So hängen die Ideen zusammen und hier findest du ihren aktuellen Stand.",
        items: [
          { question: "Was verbindet die drei Apps?", answer: "Noxa, Reson und Elixa sind eigenständige App-Projekte mit einem gemeinsamen Fokus auf echte Verbindung. Social Discovery, Dating und Spieleabende sind unterschiedliche Situationen, in denen digitale Werkzeuge Menschen zusammenbringen können." },
          { question: "Für wen entstehen die Apps?", answer: "Für Menschen, die von Social Apps mehr erwarten als einen weiteren Feed: neue Leute kennenlernen, bewusstere Dating-Entscheidungen treffen oder einen guten Abend mit Freunden verbringen. Jedes Projekt hat seine eigene Zielgruppe und Aufgabe." },
          { question: "Wie weit sind die Projekte?", answer: "Der aktuelle Stand steht auf jeder App-Karte und Produktseite. Noxa ist in der Konzeptphase, Reson ist in Entwicklung und Elixa befindet sich aktuell im internen Test. Auf der Elixa-Produktseite werden inzwischen echte App-Screenshots gezeigt." },
          { question: "Kann ich eine Idee oder Feedback teilen?", answer: "Ja. Du erreichst das Studio unter info.klexstudios@gmail.com. Schreib dazu, um welche App es geht und was du verbessern oder besprechen möchtest." },
        ],
      },
      apps: [
        {
          key: "noxa",
          status: "Konzeptphase",
          title: "Für alle, die raus wollen, aber keinen Anschluss finden.",
        },
        {
          key: "reson",
          status: "In Entwicklung",
          title: "Dating ohne endloses Swipen und kaputte Auswahl-Dynamik.",
        },
        {
          key: "elixa",
          status: "Interner Test",
          title: "Trinkspiele ohne Werbefallen, Paywalls und schlechte Fragen.",
        },
      ],
      principles: [
        {
          title: "Nutzer sind nicht der Gegner",
          text: "Apps sollten Probleme lösen, nicht Frust erzeugen und die Lösung danach verkaufen.",
        },
        {
          title: "Digital ist nicht das Problem",
          text: "Das Internet kann Menschen verbinden. Schlechte Produkte machen daraus Isolation und leeres Scrollen.",
        },
        {
          title: "Fair im Design",
          text: "Keine Fake-Traktion, keine falschen Screenshots, keine manipulativen Mechaniken unter schöner Oberfläche.",
        },
      ],
    },
    noxa: {
      lead: "Noxa ist eine geplante App, um Leute in deiner Nähe zum Ausgehen zu finden. Schau, wer heute Abend etwas vorhat, frag, ob du mitkommen kannst, und vereinbare einen Treffpunkt. Du kannst allein oder mit Freunden losziehen.",
      primary: "Noxa ansehen",
    },
    reson: {
      lead: "Reson ist eine Dating-App in Entwicklung. Du bekommst pro Tag nur eine begrenzte Anzahl an Profilen. Wenn ihr euch gegenseitig ein Like gebt, habt ihr ein Match und könnt euch schreiben.",
      primary: "Reson ansehen",
    },
    elixa: {
      lead: "Elixa ist eine App mit sieben Partyspielen. Wählt ein Spiel, fügt eure Namen hinzu und zieht die erste Karte. Die Android-App wird gerade intern getestet.",
      primary: "Elixa ansehen",
      intensities: {
        items: [
          { tag: "01", title: "Locker", text: "Für einen entspannten Einstieg, gemischte Gruppen und einen Abend, der gerade erst beginnt. Im Fokus stehen leichte Fragen und das Ankommen in der Runde." },
          { tag: "02", title: "Persönlich", text: "Für Gruppen, die mehr voneinander erfahren möchten. Mehr Raum für Geschichten, Meinungen und Gespräche jenseits von Small Talk." },
          { tag: "03", title: "Spicy", text: "Für Gruppen, die sich mit direkteren Fragen wohlfühlen. Wählt die Intensität gemeinsam, damit sie zu den Menschen in der Runde passt." },
        ],
      },
    },
    legal: {
      back: "← Zurück zu Klex Studios",
      imprintTitle: "Impressum",
      privacyTitle: "Datenschutzerklärung",
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}