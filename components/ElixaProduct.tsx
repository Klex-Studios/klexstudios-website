import { products } from "@/lib/products";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Gamepad2, Users, Zap, SlidersHorizontal } from "lucide-react";
import { ProductFrame, Wordmark, Status, Development, type ProductProps } from "./ProductDesignShared";
import ElixaDemo from "./ElixaDemo";
import ElixaStage from "./ElixaStage";
import { getDictionary } from "@/lib/i18n";
import s from "./ElixaProduct.module.css";

export default function ElixaProduct(props: ProductProps) {
  const { locale, config } = props, de = locale === "de";
  const t = getDictionary(locale).elixa;
  return <ProductFrame {...props} className={s.page}>
    <section className={s.hero}>
      <Wordmark config={config}/>
      <h1>{de ? "Sieben Spiele." : "Seven games."}<br/><em>{de ? "Ein Handy." : "One phone."}</em></h1>
      <p className={s.lead}>{de ? "Elixa ist eine Partyspiel-App für eure Runde. Wählt ein Spiel, gebt eure Namen ein und zieht eine Karte." : "Elixa is a party game app for your group. Pick a game, add your names and draw a card."}</p>
      <a className={s.cta} href="#play">{de ? "Demo spielen" : "Play the demo"} <ArrowDown size={18}/></a>
      <ElixaStage german={de}/>
      <Status config={config}/>
    </section>
    <section className={s.arena} aria-label={de ? "Live-Spielvorschau" : "Live game preview"}>
      <ElixaDemo german={de}/>
    </section>
    <section data-reveal="up" className={s.library} id="games">
      <div><p className={s.label}>07 / {de ? "SPIELE" : "GAMES"}</p><h2>{de ? "Für jede Runde ein Spiel." : "A game for every group."}</h2><p>{de ? "Wähle ein Deck oder lass Elixa zufällig entscheiden." : "Choose a deck or let Elixa pick at random."}</p></div>
      <div className={s.games}>
        {[
          {title:de?"Wer würde eher?":"Most likely to?",text:de?"Gemeinsam abstimmen.":"Vote together.",icon:Users,live:true},
          {title:"Chaos",text:de?"Aufgaben für die ganze Runde.":"Challenges for the whole group.",icon:Zap,live:true},
          {title:"Hot Seat",text:de?"Eine Person steht im Mittelpunkt.":"One person takes centre stage.",icon:Gamepad2,live:false},
          {title:"Truth or Drink",text:de?"Fragen für eure Runde.":"Questions for your group.",icon:SlidersHorizontal,live:false}
        ].map((g,i)=><article className={s.gameRow} key={g.title}><small>0{i+1}</small><g.icon size={22}/><div><h3>{g.title}</h3><p>{g.text}</p></div>{g.live&&<a href="#play" aria-label={`${g.title}: ${de?"Demo öffnen":"Open demo"}`}><ArrowUpRight size={18}/></a>}</article>)}
        <p className={s.more}>{de?"Weitere drei Spiele in der Android-Testversion.":"Three more games in the Android test version."}</p>
      </div>
    </section>
    <section data-reveal="up" className={s.intensity}><p className={s.label}>{de?"EURE RUNDE. EURE REGELN.":"YOUR GROUP. YOUR RULES."}</p><h2>{de?"Wie persönlich darf es werden?":"How personal should it get?"}</h2><div className={s.levels}>{t.intensities.items.map((level,i)=><article key={level.tag} ><span>{level.tag}</span><h3>{level.title}</h3><div className={s.meter}>{[0,1,2].map(n=><i key={n} data-active={n<=i}/>)}</div><p>{level.text}</p></article>)}</div></section>
    <section data-reveal="up" className={s.why}><div className={s.whyPhoto}><Image src={products.elixa.photo} alt={de?"Freunde bei einem gemeinsamen Spieleabend":"Friends enjoying a game night"} fill sizes="(max-width:700px) 100vw, 55vw"/></div><div className={s.whyCopy}><h2>{de?"Der Abend gehört euch.":"The night is yours."}</h2><p>{de?"Unser Ziel: Spielspaß ohne Werbefallen oder Abo-Druck.":"Our goal: uninterrupted play without ad traps or subscription pressure."}</p><ul>{(de?["Ein Handy für alle","Eigene Karten und Intensitäten","Runde starten, Namen eingeben, loslegen"]:["One phone for everyone","Distinct decks and intensity levels","Start a round, add names, play"]).map(x=><li key={x}><Check size={18}/>{x}</li>)}</ul></div></section>
    <Development {...props}/>
  </ProductFrame>;
}
