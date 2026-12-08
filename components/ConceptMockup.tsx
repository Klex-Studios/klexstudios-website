"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, CalendarDays, Check, ChevronLeft, Compass, Heart, MapPin, MessageCircle, Music2, Send, UsersRound, X } from "lucide-react";
import styles from "./concept-mockup.module.css";

export type ConceptView = "discover" | "groups" | "plans" | "daily" | "compatibility" | "chat";

export default function ConceptMockup({ view, german: de, label, badge, portrait = false }: {
  view: ConceptView;
  german: boolean;
  label: string;
  badge: string;
  portrait?: boolean;
}) {
  const noxa = view === "discover" || view === "groups" || view === "plans";
  const [detail, setDetail] = useState(false);
  const [joined, setJoined] = useState(false);
  const [choice, setChoice] = useState<"skip" | "like" | null>(null);
  const [sent, setSent] = useState(false);
  const noxaTitle = de ? "Noch Platz bei uns." : "Room for one more.";
  const sharedPrompt = de ? "Mein perfekter Sonntag" : "My ideal Sunday";
  const message = de ? "Welcher Flohmarkt lohnt sich sonntags wirklich?" : "Which flea market is actually worth it on a Sunday?";

  return (
    <div className={styles.stage} data-app={noxa ? "noxa" : "reson"} data-portrait={portrait}>
      <figure className={styles.screen}>
        <figcaption className={styles.top}>
          <span><Image src={noxa ? "/logos/noxa-logo.png" : "/logos/reson-logo.png"} width={26} height={26} alt="" />{noxa ? "Noxa" : "Reson"}</span>
          <span>{badge}</span>
        </figcaption>
        <div className={styles.body}>
          {noxa ? (
            <>
              <div className={styles.context}><MapPin size={14} aria-hidden="true" /> Berlin · Friedrichshain <span>{de ? "Heute" : "Tonight"}</span></div>
              <h4>{detail || view === "groups" ? noxaTitle : view === "plans" ? (de ? "Euer Abend" : "Your night") : (de ? "Wer geht heute raus?" : "Who’s going out tonight?")}</h4>
              <p className={styles.subhead}>{de ? "Freitagabend · Beispielrunde" : "Friday night · sample group"}</p>
              {view === "discover" && !detail && (
                <button className={styles.event} type="button" onClick={() => setDetail(true)}>
                  <span className={styles.eventArt} aria-hidden="true"><Music2 size={29} /></span>
                  <span>
                    <strong>{de ? "Techno am Ostkreuz" : "Techno near Ostkreuz"}</strong>
                    <small>{de ? "23:00 · 4 gehen hin · 2 Plätze frei" : "11 pm · 4 going · 2 spots left"}</small>
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
              {view !== "plans" && (
                <div className={styles.detail}>
                  {view === "discover" && !detail ? (
                    <div className={styles.groupNote}><span className={styles.avatar}>L</span><p>{de ? "Lea: Wir treffen uns vorher am Ostkreuz. Komm gern direkt dazu." : "Lea: We’re meeting at Ostkreuz first. Come join us there."}</p></div>
                  ) : (
                    <>
                      <span className={styles.subhead}>{de ? "TECHNO AM OSTKREUZ" : "TECHNO NEAR OSTKREUZ"}</span>
                      <div className={styles.groupNote}><span className={styles.avatar}>L</span><p>{de ? "Wir sind zu viert. Wenn du allein unterwegs bist, passt das. Wir gehen zusammen rein." : "There are four of us. Coming solo is fine. We’ll go in together."}</p></div>
                      <div className={styles.place}><UsersRound size={16} aria-hidden="true" /><strong>{de ? "Lea, Sam, Toni und Alex" : "Lea, Sam, Toni and Alex"}</strong></div>
                      <button className={styles.primary} type="button" aria-pressed={joined} onClick={() => setJoined(!joined)}>
                        {joined ? <Check size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
                        {joined ? (de ? "Ich bin dabei" : "Count me in") : (de ? "Anschluss anfragen" : "Ask to join")}
                      </button>
                      <span className={styles.feedback} role="status">{joined ? (de ? "Beispiel: Anfrage an die Runde." : "Example: request sent to the group.") : ""}</span>
                      {view === "discover" && <button className={styles.textButton} type="button" onClick={() => setDetail(false)}><ChevronLeft size={16} aria-hidden="true" />{de ? "Zurück zu heute Abend" : "Back to tonight"}</button>}
                    </>
                  )}
                </div>
              )}
              {view === "plans" && (
                <div className={styles.detail}>
                  <div className={styles.place}><CalendarDays size={18} aria-hidden="true" /><div><strong>{de ? "22:30 · Treffpunkt Ostkreuz" : "10:30 pm · Meet at Ostkreuz"}</strong><p>{de ? "Vor dem Haupteingang. Lea wartet dort." : "Outside the main entrance. Lea will be there."}</p></div></div>
                  <div className={styles.place}><Music2 size={18} aria-hidden="true" /><div><strong>{de ? "23:00 · Zusammen in den Club" : "11 pm · Go to the club together"}</strong><p>{de ? "Ihr geht als Gruppe weiter." : "Head over as a group."}</p></div></div>
                </div>
              )}
              <div className={styles.tabBar} aria-hidden="true"><span><Compass size={17} />{de ? "Heute Abend" : "Tonight"}</span><span><UsersRound size={17} />{de ? "Meine Runde" : "My group"}</span></div>
            </>
          ) : (
            <>
              <div className={styles.context}><Heart size={14} aria-hidden="true" /> Dating <span>{de ? "Beispielprofil" : "Sample profile"}</span></div>
              <h4>{label}</h4>
              {view === "daily" && (
                <>
                  <div className={styles.profile}>
                    <div className={styles.profileMonogram} aria-hidden="true">M</div>
                    <div><strong>Mara, 24</strong><small>Berlin</small></div>
                    <span>01</span>
                  </div>
                  <div className={styles.prompt}><small>{sharedPrompt}</small><p>{de ? "Über den Flohmarkt ziehen und mit einer Platte heimkommen, die ich gar nicht gesucht hab." : "Browse the flea market and come home with a record I never meant to buy."}</p></div>
                  <div className={styles.choices}>
                    <button type="button" aria-pressed={choice === "skip"} onClick={() => setChoice("skip")}><X size={15} aria-hidden="true" />{de ? "Weiter" : "Pass"}</button>
                    <button type="button" aria-pressed={choice === "like"} onClick={() => setChoice("like")}><Heart size={15} aria-hidden="true" />{de ? "Interessiert" : "Interested"}</button>
                  </div>
                  <span className={styles.feedback} role="status">{choice === "like" ? (de ? "Beispiel: Du hast Interesse gezeigt." : "Example: you showed interest.") : choice === "skip" ? (de ? "Beispiel: Du hast das Profil übersprungen." : "Example: you passed on this profile.") : ""}</span>
                </>
              )}
              {view === "compatibility" && (
                <>
                  <p className={styles.subhead}>{de ? "Du und Mara habt dieselbe Frage beantwortet." : "You and Mara answered the same question."}</p>
                  <div className={styles.prompt}>
                    <small>{de ? "Was machst du gern am Wochenende?" : "What do you like doing on weekends?"}</small>
                    <p><strong>Mara</strong> {de ? "Flohmarkt und Plattenläden." : "Flea markets and record stores."}</p>
                    <p><strong>{de ? "Du" : "You"}</strong> {de ? "Alte Platten finden und neue Musik hören." : "Hunting for old records and finding new music."}</p>
                  </div>
                  <div className={styles.place}><Check size={16} aria-hidden="true" /><strong>{de ? "Ihr sucht beide gern nach alten Platten." : "You both enjoy looking for old records."}</strong></div>
                </>
              )}
              {view === "chat" && (
                <>
                  <div className={styles.place}><div className={styles.avatar}>M</div><div><strong>Mara</strong><p>{de ? "Ihr habt euch beide füreinander entschieden." : "You both showed interest."}</p></div></div>
                  <div className={styles.chat}>
                    <span>{sharedPrompt} <ArrowDown size={13} aria-hidden="true" /></span>
                    {sent && <><p>{message}</p><p>{de ? "Boxi! Ich zeig dir den Laden mit den besten Platten." : "Boxi! I’ll show you the stall with the best records."}</p></>}
                  </div>
                  {!sent && <button className={styles.primary} type="button" onClick={() => setSent(true)}><Send size={15} aria-hidden="true" />{message}</button>}
                </>
              )}
              <div className={styles.tabBar} aria-hidden="true"><span><Heart size={17} />{de ? "Profile für heute" : "Today’s profiles"}</span><span><MessageCircle size={17} />Chat</span></div>
            </>
          )}
        </div>
      </figure>
    </div>
  );
}
