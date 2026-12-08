"use client";

import { useState } from "react";
import styles from "./ProductCaseStudy.module.css";

const decks = {
  de: [
    {
      title: "Wer würde eher?",
      rules: "Lest die Karte laut vor. Zeigt auf drei gleichzeitig auf die Person, die am besten passt. Dann zieht ihr die nächste Karte.",
      cards: [
        "Wer würde eher spontan einen Roadtrip planen und noch am selben Abend losfahren?",
        "Wer würde eher auf einer Party mit allen ins Gespräch kommen?",
        "Wer würde eher einen Spieleabend bis zum Frühstück durchziehen?",
        "Wer würde eher in einer fremden Stadt ohne Karte den besten Laden finden?",
      ],
    },
    {
      title: "Chaos",
      rules: "Lest die Sofort-Aufgabe laut vor und führt sie gemeinsam aus. Danach zieht ihr die nächste Karte.",
      cards: [
        "Wähle jemanden aus, der die nächste Karte wie eine Nachrichtensprecherin oder ein Nachrichtensprecher vorliest.",
        "Alle zeigen gleichzeitig mit den Fingern eine Zahl von eins bis fünf. Wer dieselbe Zahl zeigt, denkt sich zusammen einen Teamnamen aus.",
        "Alle tauschen für die nächste Karte mit der Person rechts von ihnen den Platz.",
      ],
    },
  ],
  en: [
    {
      title: "Who would be most likely to?",
      rules: "Read the card aloud. On the count of three, point to the person who fits best. Then draw the next card.",
      cards: [
        "Who would be most likely to plan a surprise road trip and leave that same night?",
        "Who would be most likely to strike up a conversation with everyone at a party?",
        "Who would be most likely to keep game night going until breakfast?",
        "Who would be most likely to find the best spot in a new city without a map?",
      ],
    },
    {
      title: "Chaos",
      rules: "Read the immediate challenge aloud and do it together. Then draw the next card.",
      cards: [
        "Choose someone to read the next card like a news anchor.",
        "Everyone holds up one to five fingers at the same time. Anyone who picks the same number comes up with a team name together.",
        "Everyone switches places with the person to their right for the next card.",
      ],
    },
  ],
};

export default function ElixaDemo({ german }: { german: boolean }) {
  const modes = german ? decks.de : decks.en;
  const [mode, setMode] = useState(0);
  const [index, setIndex] = useState(0);
  const deck = modes[mode];
  const last = index === deck.cards.length - 1;

  return (
    <section id="play" className={`${styles.section} ${styles.demo}`} aria-labelledby="demo-title">
      <div className={styles.sectionHeading} data-reveal="up">
        <p className={styles.kicker}>{german ? "Spielbare Vorschau" : "Playable preview"}</p>
        <h2 id="demo-title">{german ? "Spielt eine Beispielrunde" : "Play a sample round"}</h2>
        <div className={styles.galleryControls} role="group" aria-label={german ? "Spielmodus" : "Game mode"}>
          {modes.map(({ title }, n) => <button key={title} type="button" aria-pressed={n === mode}
            onClick={() => { if (n !== mode) { setMode(n); setIndex(0); } }}>{title}</button>)}
        </div>
        <p aria-live="polite">{deck.rules}</p>
      </div>
      <div className={styles.demoDeck}>
        <div className={styles.demoCard} aria-live="polite" aria-atomic="true">
          <div key={`${mode}-${index}`} className={styles.demoCardText}>
            <span>{german ? "Beispielkarte" : "Sample card"} {index + 1} / {deck.cards.length}</span>
            <p>{deck.cards[index]}</p>
          </div>
        </div>
        <div className={styles.demoActions}>
          <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            {german ? "Zurück" : "Back"}
          </button>
          <button className={styles.drawButton} type="button" onClick={() => setIndex(last ? 0 : index + 1)}>
            {last ? (german ? "Neu starten" : "Start over") : (german ? "Nächste Karte" : "Next card")}
          </button>
        </div>
      </div>
    </section>
  );
}
