export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export type PageKey =
  | "home"
  | "noxa"
  | "reson"
  | "elixa"
  | "impressum"
  | "privacy";

export function routeFor(locale: Locale, page: PageKey): string {
  const routes: Record<PageKey, string> = {
    home: `/${locale}`,
    noxa: `/${locale}/noxa`,
    reson: `/${locale}/reson`,
    elixa: `/${locale}/elixa`,
    impressum: `/${locale}/impressum`,
    privacy: locale === "de" ? `/${locale}/datenschutz` : `/${locale}/privacy`,
  };

  return routes[page];
}

export const dictionaries = {
  en: {
    meta: {
      title: "Klex Studios",
      description:
        "Klex Studios builds social apps against digital loneliness: dating, parties, events, friendships, and real connection.",
    },
    nav: {
      studio: "Studio",
      noxa: "Noxa",
      reson: "Reson",
      elixa: "Elixa",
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
          name: "Noxa",
          status: "In concepting phase",
          color: "#3B6DFF",
          logo: "/logos/noxa-logo.png",
          title: "For people who want to go out, but lack the right connection.",
        },
        {
          key: "reson",
          name: "Reson",
          status: "In development",
          color: "#A66CFF",
          logo: "/logos/reson-logo.png",
          title: "Dating without endless swiping and broken choice dynamics.",
        },
        {
          key: "elixa",
          name: "Elixa",
          status: "Internal testing",
          color: "#38F06F",
          logo: "/logos/elixa-logo.png",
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
      kicker: "Noxa by Klex Studios",
      titleA: "Find people",
      titleB: "to go out with.",
      lead: "Noxa is a planned app for finding people nearby to go out with. See what others are doing tonight, ask to join a group, and agree on where to meet. You can go alone or bring your friends.",
      primary: "Explore Noxa",
      features: [
        {
          icon: "⌖",
          title: "See who’s going out",
          text: "See who’s planning to go out nearby and whether there’s room to join.",
        },
        {
          icon: "☷",
          title: "Bring your friends",
          text: "Your group can find another group to go out with.",
        },
        {
          icon: "♡",
          title: "See where to meet",
          text: "Find out when and where the group is meeting before you head out.",
        },
        {
          icon: "▯",
          title: "Join on your own",
          text: "If your friends are busy, you can still ask to join a group.",
        },
      ],
      storyKicker: "Why Noxa exists",
      storyTitleA: "When you want to go out",
      storyTitleB: "and nobody is free",
      storyText: "Say you want to go to a club tonight and your friends are busy. With Noxa, you should be able to find a group that’s already going and ask to meet up.",
      principles: [
        {
          title: "New in town?",
          text: "Find a group to go out with, even if you don’t know anyone yet.",
        },
        {
          title: "Already going with friends?",
          text: "You can meet another group along the way.",
        },
        {
          title: "Got something in mind?",
          text: "Find other people who want to do the same thing.",
        },
        {
          title: "Who it’s for",
          text: "Noxa is aimed at young adults who want company for a night out.",
        },
      ],
    },
    reson: {
      kicker: "Reson by Klex Studios",
      titleA: "A dating app",
      titleB: "with fewer profiles.",
      lead: "Reson is a dating app in development. You’ll see a limited number of profiles each day. If you both like each other, you match and can chat.",
      primary: "Explore Reson",
      features: [
        {
          icon: "◎",
          title: "A daily profile limit",
          text: "You’ll see a limited number of profiles each day. With fewer profiles to swipe through, you can spend more time on each one. The goal is to help more people match.",
        },
        {
          icon: "☷",
          title: "A match takes two likes",
          text: "You get a match when someone you like likes you back. Then you can message each other.",
        },
        {
          icon: "♡",
          title: "Read what people say about themselves",
          text: "Read how someone answers questions on their profile. You might find a shared interest.",
        },
        {
          icon: "✦",
          title: "Start with a question",
          text: "After a match, you can ask about an answer on their profile to start the conversation.",
        },
      ],
      experienceText: "We’re building a daily limit so you can spend more time on each profile. We’ll test whether it helps more people match.",
      manifestTitleA: "How dating works",
      manifestTitleB: "on Reson",
      manifestText: "Look through today’s profiles, read their answers and decide who you’d like to meet. A mutual like lets you start a conversation.",
      bullets: ["Setting up a profile","Personal data","Fewer profiles per day"],
    },
    elixa: {
      kicker: "Elixa by Klex Studios",
      titleA: "No ad traps.",
      titleAccent: "No bad questions.",
      lead:
        "Elixa is a drinking game app for people who just want to play. Strong questions, fast setup, different intensity levels — without ad traps, subscription pressure, or lazy filler cards.",
      primary: "Explore Elixa",
      secondary: "See the games",
      micro: ["Internal testing", "Real app screenshots", "Built by Klex Studios"],
      placeholderStatus: "Internal Testing",
      placeholderTitle: "Real App Screenshots",
      placeholderText: "Elixa is now in internal testing, and the product page uses real screenshots from the current app build.",
      placeholderText2: "The current app UI is now shown with real product screenshots.",
      how: {
        kicker: "The flow",
        titleA: "Less setup.",
        titleB: "More time together.",
        lead: "Elixa is currently in internal testing. The flow stays simple: start a round, add your group, choose a game and play together. The focus is on the evening, not on navigating an app.",
        steps: [
          { title: "Start a round", text: "Get the evening going with a new round. The aim is a clear starting point without unnecessary app clutter." },
          { title: "Add your players", text: "Bring your group into the round. Elixa is designed around friends playing together." },
          { title: "Choose an intensity", text: "Casual, personal, or spicy: pick a direction that feels right for your group." },
          { title: "Play together", text: "Read the questions and enjoy the round. Good content should keep the conversation and the evening moving." },
        ],
      },
      intensities: {
        kicker: "Your group. Your mood.",
        title: "An intensity that fits.",
        lead: "A round with new people feels different from one with close friends. These three directions help you choose a tone that suits your group and your evening.",
        items: [
          { tag: "01", title: "Casual", text: "For an easy start, mixed groups, and a night that is just getting going. The focus is on light questions and joining the conversation." },
          { tag: "02", title: "Personal", text: "For groups that want to learn more about one another. More room for stories, opinions, and conversations beyond small talk." },
          { tag: "03", title: "Spicy", text: "For groups that feel comfortable with more direct questions. Choose the intensity together so it suits the people in the round." },
        ],
      },
      faq: {
        kicker: "About Elixa",
        title: "Before the first round.",
        lead: "What the app is designed for, what matters to us, and where the internal test currently stands.",
        items: [
          { question: "Who is Elixa designed for?", answer: "For friends who want to play together and for groups getting to know one another. Different intensities are intended to help the round match the people and the mood." },
          { question: "Will Elixa work offline?", answer: "Offline play is part of the intended feature set. The aim is to keep a shared round from depending on a permanent internet connection." },
          { question: "What is the approach to ads and subscriptions?", answer: "Elixa is being developed around uninterrupted play: good questions and a quick start instead of ad traps, subscription pressure, or forced upgrades in the middle of a round." },
          { question: "Can I download Elixa yet?", answer: "Elixa is currently in internal testing through Google Play. The public release is not available yet, but the product page now shows real screenshots from the current app build." },
        ],
        contact: "Questions or ideas for Elixa?",
        contactLink: "Send us an email",
      },
      features: [
        {
          icon: "♕",
          title: "Better questions",
          text: "No generic cards that get boring after five minutes.",
        },
        {
          icon: "ϟ",
          title: "Instant play",
          text: "Start a round, add players, and play. No unnecessary app bloat.",
        },
        {
          icon: "▣",
          title: "For every group",
          text: "Casual, personal, or spicy — for new people, close friends, and everything between.",
        },
        {
          icon: "✦",
          title: "Fair instead of annoying",
          text: "No game flow constantly interrupted by ads, paywalls, or forced upgrades.",
        },
      ],
      storyKicker: "Why Elixa exists",
      storyTitleA: "Drinking game apps",
      storyTitleB: "should not be trash.",
      storyText:
        "Most drinking game apps are full of ads, weak questions, and cheap monetization. Elixa focuses on the basics: good questions, fast setup, and a clean app that works.",
      storyLink: "Explore all games",
      vibeKicker: "The Elixa difference",
      vibeTitleA: "Less app noise.",
      vibeTitleB: "More game night.",
      vibeText:
        "Elixa is built for real groups and shared moments. No ad traps. No clutter. No pretending bad questions are premium content.",
      vibePoints: ["No ad traps", "Works offline", "Strong questions", "Made for friends"],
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
      noxa: "Noxa",
      reson: "Reson",
      elixa: "Elixa",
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
          name: "Noxa",
          status: "Konzeptphase",
          color: "#3B6DFF",
          logo: "/logos/noxa-logo.png",
          title: "Für alle, die raus wollen, aber keinen Anschluss finden.",
        },
        {
          key: "reson",
          name: "Reson",
          status: "In Entwicklung",
          color: "#A66CFF",
          logo: "/logos/reson-logo.png",
          title: "Dating ohne endloses Swipen und kaputte Auswahl-Dynamik.",
        },
        {
          key: "elixa",
          name: "Elixa",
          status: "Interner Test",
          color: "#38F06F",
          logo: "/logos/elixa-logo.png",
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
      kicker: "Noxa von Klex Studios",
      titleA: "Leute finden",
      titleB: "zum Ausgehen.",
      lead: "Noxa ist eine geplante App, um Leute in deiner Nähe zum Ausgehen zu finden. Schau, wer heute Abend etwas vorhat, frag, ob du mitkommen kannst, und vereinbare einen Treffpunkt. Du kannst allein oder mit Freunden losziehen.",
      primary: "Noxa ansehen",
      features: [
        {
          icon: "⌖",
          title: "Schauen, wer rausgeht",
          text: "Du siehst, wer in deiner Nähe heute ausgeht und ob noch jemand mitkommen kann.",
        },
        {
          icon: "☷",
          title: "Mit Freunden losziehen",
          text: "Wenn du schon mit Freunden unterwegs bist, könnt ihr euch mit einer anderen Gruppe zusammentun.",
        },
        {
          icon: "♡",
          title: "Treffpunkt sehen",
          text: "Du siehst, wann und wo sich die Gruppe trifft, bevor du losgehst.",
        },
        {
          icon: "▯",
          title: "Allein dazukommen",
          text: "Wenn deine Freunde keine Zeit haben, kannst du bei einer Runde nach einem freien Platz fragen.",
        },
      ],
      storyKicker: "Warum Noxa existiert",
      storyTitleA: "Wenn du raus willst",
      storyTitleB: "und niemand Zeit hat",
      storyText: "Du willst heute in einen Club, aber deine Freunde haben keine Zeit. Mit Noxa sollst du eine Gruppe finden können, die schon hingeht. Frag, ob du mitkommen kannst, und triff die anderen vorm Club.",
      principles: [
        {
          title: "Neu in der Stadt?",
          text: "Du kannst eine Runde zum Ausgehen finden, auch wenn du noch niemanden kennst.",
        },
        {
          title: "Schon mit Freunden verabredet?",
          text: "Ihr könnt euch unterwegs mit einer anderen Gruppe treffen.",
        },
        {
          title: "Du hast schon einen Plan?",
          text: "Finde andere, die das Gleiche vorhaben.",
        },
        {
          title: "Für wen Noxa gedacht ist",
          text: "Noxa richtet sich an junge Erwachsene, die Leute zum Ausgehen suchen.",
        },
      ],
    },
    reson: {
      kicker: "Reson von Klex Studios",
      titleA: "Eine Dating-App",
      titleB: "mit weniger Profilen.",
      lead: "Reson ist eine Dating-App in Entwicklung. Du bekommst pro Tag nur eine begrenzte Anzahl an Profilen. Wenn ihr euch gegenseitig ein Like gebt, habt ihr ein Match und könnt euch schreiben.",
      primary: "Reson ansehen",
      features: [
        {
          icon: "◎",
          title: "Begrenzte Profile pro Tag",
          text: "Du siehst pro Tag nur eine begrenzte Anzahl an Profilen. So kannst du dir die einzelnen Profile in Ruhe ansehen. Das Ziel ist, dass dadurch mehr Matches entstehen.",
        },
        {
          icon: "☷",
          title: "Ein Match braucht zwei Likes",
          text: "Sobald ihr euch gegenseitig ein Like gebt, könnt ihr euch schreiben.",
        },
        {
          icon: "♡",
          title: "Antworten im Profil lesen",
          text: "Lies, wie jemand die Fragen im Profil beantwortet. Vielleicht habt ihr ein gemeinsames Interesse.",
        },
        {
          icon: "✦",
          title: "Mit einer Frage starten",
          text: "Nach einem Match kannst du eine Antwort aus dem Profil aufgreifen und nachfragen.",
        },
      ],
      experienceText: "Wir bauen ein Tageslimit ein, damit du dir einzelne Profile genauer ansehen kannst. Ob dadurch mehr Matches entstehen, wollen wir testen.",
      manifestTitleA: "So funktioniert Dating",
      manifestTitleB: "mit Reson",
      manifestText: "Schau dir die Profile für heute an, lies die Antworten und entscheide, wen du kennenlernen willst. Wenn ihr euch gegenseitig ein Like gebt, könnt ihr chatten.",
      bullets: ["Ein Profil erstellen","Persönliche Daten","Weniger Profile pro Tag"],
    },
    elixa: {
      kicker: "Elixa von Klex Studios",
      titleA: "Keine Werbefallen.",
      titleAccent: "Keine Müllfragen.",
      lead:
        "Elixa ist eine Trinkspiel-App für Leute, die einfach spielen wollen. Gute Fragen, schneller Start, verschiedene Intensitäten — ohne Werbefallen, Abo-Druck oder lieblose Füllkarten.",
      primary: "Elixa ansehen",
      secondary: "Spiele ansehen",
      micro: ["Internal Testing", "Echte App-Screenshots", "Gebaut von Klex Studios"],
      placeholderStatus: "Interner Test",
      placeholderTitle: "Echte App-Screenshots",
      placeholderText: "Elixa befindet sich jetzt im internen Test. Auf der Produktseite werden echte Screenshots aus dem aktuellen App-Build gezeigt.",
      placeholderText2: "Die aktuelle App-UI wird jetzt mit echten Produkt-Screenshots gezeigt.",
      how: {
        kicker: "Der Ablauf",
        titleA: "Weniger Vorbereitung.",
        titleB: "Mehr Zeit zusammen.",
        lead: "Elixa befindet sich aktuell im internen Test. Der Ablauf bleibt einfach: Runde starten, eure Gruppe hinzufügen, ein Spiel wählen und gemeinsam spielen. Im Mittelpunkt steht der Abend, nicht die Bedienung einer App.",
        steps: [
          { title: "Runde starten", text: "Beginnt den Abend mit einer neuen Runde. Das Ziel ist ein klarer Einstieg ohne unnötigen App-Ballast." },
          { title: "Spieler hinzufügen", text: "Holt eure Gruppe in die Runde. Elixa ist für Freunde gedacht, die gemeinsam spielen." },
          { title: "Intensität wählen", text: "Locker, persönlich oder spicy: Entscheidet euch für eine Richtung, die zu eurer Gruppe passt." },
          { title: "Gemeinsam spielen", text: "Lest die Fragen und genießt die Runde. Gute Inhalte sollen das Gespräch und euren Abend in Bewegung halten." },
        ],
      },
      intensities: {
        kicker: "Eure Gruppe. Eure Stimmung.",
        title: "Eine Intensität, die passt.",
        lead: "Eine Runde mit neuen Leuten fühlt sich anders an als ein Abend mit engen Freunden. Die drei Richtungen helfen euch, den Ton auf eure Gruppe und euren Abend abzustimmen.",
        items: [
          { tag: "01", title: "Locker", text: "Für einen entspannten Einstieg, gemischte Gruppen und einen Abend, der gerade erst beginnt. Im Fokus stehen leichte Fragen und das Ankommen in der Runde." },
          { tag: "02", title: "Persönlich", text: "Für Gruppen, die mehr voneinander erfahren möchten. Mehr Raum für Geschichten, Meinungen und Gespräche jenseits von Small Talk." },
          { tag: "03", title: "Spicy", text: "Für Gruppen, die sich mit direkteren Fragen wohlfühlen. Wählt die Intensität gemeinsam, damit sie zu den Menschen in der Runde passt." },
        ],
      },
      faq: {
        kicker: "Über Elixa",
        title: "Vor der ersten Runde.",
        lead: "Für wen die App gedacht ist, worauf es uns ankommt und wo der interne Test gerade steht.",
        items: [
          { question: "Für wen ist Elixa gedacht?", answer: "Für Freunde, die gemeinsam spielen möchten, und für Gruppen, die sich gerade kennenlernen. Unterschiedliche Intensitäten sollen dabei helfen, die Runde auf die Menschen und die Stimmung abzustimmen." },
          { question: "Wird Elixa offline funktionieren?", answer: "Offline-Spielen gehört zum vorgesehenen Funktionsumfang. Das Ziel ist, dass eine gemeinsame Runde nicht von einer dauerhaften Internetverbindung abhängt." },
          { question: "Wie steht Elixa zu Werbung und Abos?", answer: "Elixa wird für ungestörtes Spielen entwickelt: gute Fragen und ein schneller Einstieg statt Werbefallen, Abo-Druck oder erzwungener Upgrades mitten in der Runde." },
          { question: "Kann ich Elixa schon herunterladen?", answer: "Elixa befindet sich aktuell im internen Test über Google Play. Der öffentliche Release ist noch nicht verfügbar, aber auf der Produktseite werden inzwischen echte Screenshots aus dem aktuellen App-Build gezeigt." },
        ],
        contact: "Fragen oder Ideen zu Elixa?",
        contactLink: "Schreib uns eine E-Mail",
      },
      features: [
        {
          icon: "♕",
          title: "Bessere Fragen",
          text: "Keine generischen Karten, die nach fünf Minuten langweilen.",
        },
        {
          icon: "ϟ",
          title: "Direkt spielbar",
          text: "Runde starten, Spieler hinzufügen, loslegen. Kein unnötiger App-Ballast.",
        },
        {
          icon: "▣",
          title: "Für jede Gruppe",
          text: "Locker, persönlich oder spicy — für neue Leute, enge Freunde und alles dazwischen.",
        },
        {
          icon: "✦",
          title: "Fair statt nervig",
          text: "Kein Spielspaß, der ständig durch Werbung, Paywalls oder Upgrades unterbrochen wird.",
        },
      ],
      storyKicker: "Warum Elixa existiert",
      storyTitleA: "Trinkspiel-Apps",
      storyTitleB: "sollten nicht Müll sein.",
      storyText:
        "Viele Trinkspiel-Apps sind voller Werbung, schwacher Fragen und billiger Monetarisierung. Elixa konzentriert sich auf das Wesentliche: gute Fragen, schneller Start und eine cleane App, die funktioniert.",
      storyLink: "Alle Spiele ansehen",
      vibeKicker: "Der Elixa Unterschied",
      vibeTitleA: "Weniger App-Nerv.",
      vibeTitleB: "Mehr Spiel.",
      vibeText:
        "Elixa ist für echte Gruppen und gemeinsame Momente gebaut. Keine Werbefallen. Kein Chaos. Kein Premium-Gelaber für schlechte Fragen.",
      vibePoints: ["Keine Werbefallen", "Funktioniert offline", "Starke Fragen", "Gemacht für Freunde"],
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