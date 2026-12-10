import Image from "next/image";
import { ArrowDown, Heart, MessageCircle, ShieldCheck } from "lucide-react";
import { ProductFrame, Wordmark, Status, Development, type ProductProps } from "./ProductDesignShared";
import { ResonComparison, ResonExperience } from "./ResonExperience";
import s from "./ResonProduct.module.css";

export default function ResonProduct(props: ProductProps) {
  const {locale,config}=props,de=locale==="de";
  return <ProductFrame {...props} className={s.page}>
    <section className={s.hero}>
      <div className={s.editorial}>
        <Wordmark config={config}/>
        <p className={s.kicker}>{de?"DATING MIT WENIGER PROFILEN":"DATING WITH FEWER PROFILES"}</p>
        <h1>{de?"Weniger swipen.":"Less swiping."}<br/><em>{de?"Besser kennenlernen.":"More connection."}</em></h1>
        <p className={s.lead}>{de?"Reson ist eine Dating-App in Entwicklung. Du bekommst eine begrenzte Anzahl an Profilen pro Tag und lernst Menschen über ihre Antworten kennen.":"Reson is a dating app in development. See a limited number of profiles each day and get to know people through their answers."}</p>
        <a className={s.cta} href="#experience">{de?"Lerne das Konzept kennen":"Explore the concept"}<ArrowDown size={18}/></a>
        <Status config={config}/>
      </div>
      <div className={s.image}><Image src="/images/home/reson-date-v2.webp" alt={de?"Zwei Menschen beim Kennenlernen":"Two people getting to know each other"} fill priority sizes="(max-width:760px) 100vw, 48vw"/><div className={s.photoNote}>{de?"Ein Moment, kein Feed.":"A moment, not a feed."}<small>{de?"Bild zur App-Idee":"Concept image"}</small></div></div>
    </section>
    <section data-reveal="up" className={s.contrast} id="story"><p className={s.kicker}>{de?"DAS PROBLEM MIT ENDLOSER AUSWAHL":"THE PROBLEM WITH ENDLESS CHOICE"}</p><h2>{de?"Noch ein Profil. Noch ein Swipe.":"Another profile. Another swipe."}<br/><em>{de?"Warum nicht weniger?":"What if there were fewer?"}</em></h2><p>{de?"Wir wollen, dass du dir Zeit für die Profile nimmst, statt sofort zum nächsten zu wechseln.":"We want you to spend time with each profile rather than immediately reaching for the next one."}</p><ResonComparison german={de}/></section>
    <section data-reveal="up" className={s.experience} id="experience">
      <div className={s.experienceCopy}><p className={s.kicker}>{de?"INTERAKTIVE KONZEPTVORSCHAU":"INTERACTIVE CONCEPT PREVIEW"}</p><h2>{de?"Mehr als ein Foto.":"More than a photo."}</h2><p>{de?"Lies ein Beispielprofil, entscheide, ob du Interesse hast, und erlebe, wie ein Gespräch entstehen könnte.":"Read a sample profile, decide whether you’re interested and see how a conversation could begin."}</p><div className={s.steps}><span>01 — {de?"Profil lesen":"Read the profile"}</span><span>02 — {de?"Gemeinsamkeiten entdecken":"Discover common ground"}</span><span>03 — {de?"Match & Chat":"Match & chat"}</span></div></div>
      <ResonExperience german={de}/>
    </section>
    <section data-reveal="up" className={s.principles}><p className={s.kicker}>{de?"WAS RESON ANDERS MACHEN WILL":"WHAT RESON AIMS TO DO DIFFERENTLY"}</p><h2>{de?"Dating ohne ständiges Weitersuchen.":"Dating without the constant search."}</h2>
      <div>{[
        {icon:Heart,title:de?"Weniger Profile":"Fewer profiles",body:de?"Ein tägliches Limit statt eines endlosen Feeds.":"A daily limit instead of an endless feed."},
        {icon:MessageCircle,title:de?"Ein echter Gesprächseinstieg":"A real conversation starter",body:de?"Antworten und gemeinsame Interessen geben dir einen Anlass zu schreiben.":"Answers and shared interests give you something to talk about."},
        {icon:ShieldCheck,title:de?"Beide entscheiden":"Both people decide",body:de?"Ein Chat entsteht erst nach gegenseitigem Interesse.":"Chats start only after mutual interest."}
      ].map(({icon:Icon,title,body})=><article key={title}><Icon size={28}/><h3>{title}</h3><p>{body}</p></article>)}</div>
      <p className={s.note}>{de?"Unser Ziel ist eine faire Dating-Erfahrung. Werbung und kostenpflichtige Profil-Boosts sollen nicht die Entscheidungen bestimmen. Das finale Geschäftsmodell steht noch nicht fest.":"Our aim is a fair dating experience. Ads and paid profile boosts should not drive decisions. The final business model is not yet set."}</p>
    </section>
    <Development {...props}/>
  </ProductFrame>;
}
