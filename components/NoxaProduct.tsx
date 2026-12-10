import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, UsersRound, Compass } from "lucide-react";
import { ProductFrame, Wordmark, Status, Development, type ProductProps } from "./ProductDesignShared";
import NoxaJourney from "./NoxaJourney";
import s from "./NoxaProduct.module.css";

export default function NoxaProduct(props:ProductProps){
 const {locale,config}=props,de=locale==="de";
 return <ProductFrame {...props} className={s.page}>
  <section className={s.hero}>
   <div className={s.heroPhoto}><Image src="/images/home/noxa-friends-v2.webp" alt={de?"Freunde gemeinsam in der Stadt":"Friends out in the city together"} fill priority sizes="(max-width:850px) 100vw, 64vw"/></div>
   <div className={s.heroCopy}><Wordmark config={config}/><span className={s.kicker}><i/>{de?"DEIN ABEND BEGINNT HIER":"YOUR NIGHT STARTS HERE"}</span><h1>{de?"Heute noch":"Any plans"}<br/><em>{de?"was vor?":"tonight?"}</em></h1><p>{de?"Noxa ist ein App-Konzept für Menschen, die Gruppen und gemeinsame Erlebnisse in ihrer Nähe finden möchten.":"Noxa is an app concept for finding groups and shared experiences nearby."}</p><a href="#discover" className={s.cta}>{de?"Einen Abend ausprobieren":"Try a night out"}<ArrowDown size={18}/></a><Status config={config}/></div>
   <div className={s.heroTag}><MapPin size={20}/><span>Berlin · {de?"Beispielabend":"Sample night"}<small>{de?"FREITAG · 22:30":"FRIDAY · 10:30 PM"}</small></span></div>
  </section>
  <section data-reveal="up" className={s.discover} id="discover">
   <div className={s.sectionHead}><div><p className={s.kicker}>01 / {de?"ENTDECKEN":"DISCOVER"}</p><h2>{de?"Die Stadt ist voller Pläne.":"The city is full of plans."}</h2></div><p>{de?"Wähle einen Treffpunkt aus und spiele einen fiktiven Abend in Berlin durch.":"Pick a gathering and try a fictional night out in Berlin."}</p></div>
   <NoxaJourney german={de}/>
  </section>
  <section className={s.story}><div><p className={s.kicker}>02 / {de?"VOM PLAN ZUR REALITÄT":"FROM PLAN TO REALITY"}</p><h2>{de?"Raus aus dem Feed.":"Out of the feed."}<br/><em>{de?"Rein ins echte Leben.":"Into real life."}</em></h2></div><ol>{[
   {title:de?"Entdecke, wer rausgeht":"Find out who’s going out",body:de?"Suche nach einer Runde, die zu deinem Abend passt.":"Look for a group that fits your plans.",icon:Compass},
   {title:de?"Finde Anschluss":"Find your group",body:de?"Entdecke, wer dabei ist und frage an, ob du mitkommen kannst.":"Find out who’s going and ask if you can join.",icon:UsersRound},
   {title:de?"Trefft euch":"Meet up",body:de?"Ein gemeinsamer Treffpunkt bringt euch zusammen.":"A meeting point brings everyone together.",icon:MapPin}
   ].map(({title,body,icon:Icon},i)=><li data-reveal="up" key={title}><span className={s.stepNumber}>0{i+1}</span><Icon size={28}/><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>
  <section data-reveal="up" className={s.scenarios}><p className={s.kicker}>03 / {de?"DEIN ABEND, DEINE SITUATION":"YOUR NIGHT, YOUR SITUATION"}</p><h2>{de?"Du musst nicht allein bleiben.":"You don’t have to stay in."}</h2><div>{(de?[["Allein unterwegs","Deine Freunde haben keine Zeit. Entdecke eine Runde, die rausgeht."],["Mit Freunden","Ihr habt schon Pläne, aber wollt neue Leute kennenlernen."],["Neu in der Stadt","Finde Menschen mit ähnlichen Plänen in deiner Nähe."]]:[["Going solo","Your friends are busy. Find a group that’s going out."],["With friends","You already have plans but want to meet new people."],["New in town","Find people with similar plans nearby."]]).map(([title,body])=><article key={title}><ArrowUpRight size={25}/><h3>{title}</h3><p>{body}</p></article>)}</div><p className={s.pledge}>{de?"Unser Ziel: gemeinsame Erlebnisse statt passiver Unterhaltung. Noxa soll Menschen zusammenbringen, nicht mit einem endlosen Feed beschäftigen.":"Our aim: shared experiences instead of passive entertainment. Noxa should bring people together, not keep them scrolling an endless feed."}</p></section>
  <Development {...props}/>
 </ProductFrame>;
}
