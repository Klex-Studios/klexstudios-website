"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Heart, RotateCcw, Send, X, Check } from "lucide-react";
import s from "./ResonProduct.module.css";

const people=[
 {name:"Mara",age:24,hue:"#9c70bb",de:"Über den Flohmarkt ziehen und alte Platten entdecken.",en:"Browsing flea markets and discovering old records."},
 {name:"Alex",age:25,hue:"#727dc8",de:"Einen neuen Wanderweg ausprobieren.",en:"Trying a new hiking trail."},
 {name:"Sam",age:23,hue:"#a27494",de:"Mit Freunden kochen und lange reden.",en:"Cooking with friends and talking for hours."},
 {name:"Robin",age:26,hue:"#726890",de:"Mit einem guten Buch in ein Café.",en:"Taking a good book to a café."},
 {name:"Toni",age:24,hue:"#8b7cb7",de:"Ein kleines Konzert entdecken.",en:"Discovering a small concert."}
];
export function ResonComparison({german:de}:{german:boolean}) {
 const [swipes,setSwipes]=useState(0),reduced=useReducedMotion();
 return <div className={s.comparison}>
  <div className={s.endless}><span>{de?"ENDLOSE AUSWAHL":"ENDLESS CHOICES"}</span><div className={s.stack} aria-hidden="true">{[0,1,2,3,4].map(i=><motion.div key={i} style={{"--offset":i} as React.CSSProperties} animate={reduced?{}:{rotate:((i+swipes)%5-2)*7}}><span>{String((swipes+i)%99+1).padStart(2,"0")}</span><i/></motion.div>)}</div><p>{de?"Immer noch ein weiteres Profil.":"Always another profile."}</p><button onClick={()=>setSwipes(n=>n+1)}>{de?"Weiter swipen":"Swipe again"} <ArrowRight size={17}/></button><small>{swipes} {de?"Swipes in der Demo":"swipes in the demo"}</small></div>
  <div className={s.limited}><span>RESON · {de?"DEIN TAG":"YOUR DAY"}</span><div className={s.five}>{people.map((p,i)=><div key={p.name} style={{background:p.hue}}><span>{p.name[0]}</span><small>0{i+1}</small></div>)}</div><p>{de?"Eine überschaubare Auswahl.":"A manageable selection."}</p><a href="#experience">{de?"Profile erkunden":"Explore profiles"} <ArrowRight size={17}/></a><small>{de?"Illustratives Tageslimit · Konzept":"Illustrative daily limit · concept"}</small></div>
 </div>;
}

export function ResonExperience({german:de}:{german:boolean}) {
 const [index,setIndex]=useState(0),[likes,setLikes]=useState(0),[view,setView]=useState<"profile"|"answers"|"match"|"chat"|"end">("profile"),[sent,setSent]=useState(false);
 const reduced=useReducedMotion(),p=people[Math.min(index,people.length-1)];
 function reset(){setIndex(0);setLikes(0);setView("profile");setSent(false)}
 function next(){setSent(false);if(index===people.length-1)setView("end");else {setIndex(index+1);setView("profile")}}
 function like(){if(likes>=3)return;setLikes(likes+1);setView("answers")}
 return <div className={s.simulator}>
   <div className={s.simHead}><strong>Reson</strong><span>{de?"KONZEPT · KEINE ECHTEN PROFILE":"CONCEPT · FICTIONAL PROFILES"}</span><button aria-label={de?"Vorschau neu starten":"Restart preview"} onClick={reset}><RotateCcw size={17}/></button></div>
   <div className={s.limitBar}><span>{de?"Heute":"Today"} · {Math.min(index+1,5)}/5</span><span><Heart size={14}/> {likes}/3 Likes</span><div>{people.map((x,i)=><i key={x.name} data-active={i<=index}/>)}</div></div>
   <motion.div key={view+index} className={s.simBody} initial={reduced?false:{opacity:0,x:12}} animate={{opacity:1,x:0}} transition={{duration:.26}}>
   {view==="profile"&&<><div className={s.avatar} style={{"--hue":p.hue} as React.CSSProperties}><span>{p.name[0]}</span><small>{de?"BEISPIELPROFIL":"SAMPLE PROFILE"}</small></div><h3>{p.name}, {p.age}</h3><p className={s.question}>{de?"Mein perfekter Sonntag":"My ideal Sunday"}</p><p className={s.answer}>{de?p.de:p.en}</p><div className={s.actions}><button onClick={next}><X size={20}/>{de?"Weiter":"Pass"}</button><button disabled={likes>=3} onClick={like}><Heart size={20}/>{de?"Interessiert":"Interested"}</button></div>{likes>=3&&<small>{de?"Die Beispiel-Likes für heute sind aufgebraucht.":"Today’s sample likes have been used."}</small>}</>}
   {view==="answers"&&<><span className={s.question}>{de?"Gemeinsamkeiten":"Common ground"}</span><h3>{de?"Eine Frage. Zwei Antworten.":"One question. Two answers."}</h3><div className={s.bubble}><strong>{p.name}</strong><p>{de?p.de:p.en}</p></div><div className={s.bubble}><strong>{de?"Du · Beispielantwort":"You · Sample answer"}</strong><p>{de?"In der Stadt etwas Neues entdecken und gute Gespräche führen.":"Discovering something new in the city and having good conversations."}</p></div><button className={s.primary} onClick={()=>setView("match")}>{de?"Beispielmatch ansehen":"See example match"}<ArrowRight size={18}/></button><button className={s.secondary} onClick={next}>{de?"Nächstes Profil":"Next profile"}</button></>}
   {view==="match"&&<div className={s.match}><motion.div initial={reduced?false:{scale:.65}} animate={{scale:1}}><Heart fill="#d0a4ff" size={65}/></motion.div><h3>{de?"Ein Match braucht zwei.":"A match takes two."}</h3><p>{de?`In dieser Simulation hat auch ${p.name} Interesse gezeigt.`:`In this simulation, ${p.name} showed interest too.`}</p><button className={s.primary} onClick={()=>setView("chat")}>{de?"Chat ausprobieren":"Try chat"}<ArrowRight size={17}/></button></div>}
   {view==="chat"&&<><h3>{de?"Eine erste Nachricht":"A first message"}</h3><p className={s.question}>{de?"Starte mit einer Frage aus dem Profil.":"Start with a profile answer."}</p><div className={s.chat}>{sent?<><p>{de?"Was machst du am Wochenende am liebsten?":"What’s your favourite thing to do on weekends?"}</p><p>{de?"Gute Frage! Lass uns darüber reden.":"Good question! Let’s talk about it."}</p></>:<p>{de?"Noch keine Nachrichten · Beispielchat":"No messages yet · sample chat"}</p>}</div><button className={s.primary} disabled={sent} onClick={()=>setSent(true)}>{sent?<Check size={18}/>:<Send size={18}/>} {sent?(de?"Beispiel gesendet":"Sample sent"):(de?"Beispielnachricht senden":"Send sample message")}</button><button className={s.secondary} onClick={next}>{de?"Nächstes Profil":"Next profile"}</button></>}
   {view==="end"&&<div className={s.match}><Check size={45}/><h3>{de?"Das war's für heute.":"That’s it for today."}</h3><p>{de?"Keine endlose Warteschlange. Du hast alle Beispielprofile angesehen.":"No endless queue. You’ve seen every sample profile."}</p><button className={s.primary} onClick={reset}><RotateCcw size={18}/>{de?"Demo neu starten":"Restart demo"}</button></div>}
   </motion.div><p className={s.simFoot}>{de?"5 Profile / 3 Likes sind Beispielwerte der Demo. Keine echten Nachrichten.":"5 profiles / 3 likes are demo values. No real messages."}</p>
 </div>;
}
