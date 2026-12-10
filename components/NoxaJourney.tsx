"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowLeft, Check, MapPin, RotateCcw, UsersRound, Music2 } from "lucide-react";
import s from "./NoxaProduct.module.css";

const groups=[
 {title:"Techno am Ostkreuz",en:"Techno near Ostkreuz",time:"23:00",enTime:"11 pm",people:4,spots:2,x:73,y:42,meet:"Ostkreuz",meetTime:"22:30",enMeetTime:"10:30 pm",host:"Lea",dest:"Club",mx:46,my:68,route:"M 46 68 L 57 57 L 64 54 L 73 42"},
 {title:"Bar in Kreuzberg",en:"Bar in Kreuzberg",time:"21:30",enTime:"9:30 pm",people:3,spots:3,x:31,y:72,meet:"Schlesisches Tor",meetTime:"21:15",enMeetTime:"9:15 pm",host:"Sam",dest:"Bar",mx:24,my:56,route:"M 24 56 L 39 61 L 31 72"},
 {title:"Live-Musik in Friedrichshain",en:"Live music in Friedrichshain",time:"20:30",enTime:"8:30 pm",people:5,spots:1,x:58,y:23,meet:"Warschauer Straße",meetTime:"20:15",enMeetTime:"8:15 pm",host:"Toni",dest:"Live-Musik",mx:46,my:43,route:"M 46 43 L 52 32 L 58 23"}
];
export default function NoxaJourney({german:de}:{german:boolean}) {
 const [selected,setSelected]=useState(0),[step,setStep]=useState(0),reduced=useReducedMotion(),g=groups[selected];
 function choose(i:number){setSelected(i);setStep(0)}
 return <div className={s.journey}>
  <div className={s.map}>
   <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={s.mapSvg}>
    <defs><pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M 12 0 L 0 0 0 12" fill="none" stroke="#283d57" strokeWidth=".42"/></pattern></defs>
    <rect width="100" height="100" fill="#101c2c"/><rect width="100" height="100" fill="url(#grid)"/>
    <path d="M -3 61 Q 18 45 37 61 T 67 72 Q 83 63 102 57" fill="none" stroke="#1b4a70" strokeWidth="8"/>
    {[["M -10 17 L 106 64"],["M 5 102 L 74 -8"],["M -10 90 L 103 11"],["M 24 -5 L 87 105"],["M -10 34 L 109 89"],["M 0 4 L 96 24"]].map(([d])=><path key={d} d={d} stroke="#3b526e" strokeWidth=".8" fill="none"/>)}
    {step===2&&<motion.path d={g.route} fill="none" stroke="#83a6ff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" initial={reduced?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:.8}}/>}
   </svg>
   <div className={s.mapHeader}><span><i/> BERLIN</span><small>{de?"SCHEMATISCHE BEISPIELKARTE":"SCHEMATIC SAMPLE MAP"}</small></div>
   <span className={s.district1}>FRIEDRICHSHAIN</span><span className={s.district2}>KREUZBERG</span><span className={s.river}>SPREE</span>
   {groups.map((item,i)=><button key={item.title} type="button" className={s.pin} data-active={selected===i} style={{left:`${item.x}%`,top:`${item.y}%`}} onClick={()=>choose(i)} aria-pressed={selected===i} aria-label={de?item.title:item.en}><Music2 size={17}/><span>{item.spots}</span></button>)}
   {step===2&&<div className={s.meetPin} style={{left:`${g.mx}%`,top:`${g.my}%`}}><MapPin size={22}/><span>{de?"Treffpunkt":"Meeting point"}</span></div>}
   <div className={s.mapLegend}><i/>{de?"Freie Plätze · fiktive Daten":"Free spots · fictional data"}</div>
  </div>
  <div className={s.panel}>
   <div className={s.panelTop}><span>{de?"DEIN BEISPIELABEND":"YOUR SAMPLE NIGHT"}</span><button aria-label={de?"Neu starten":"Restart"} onClick={()=>{setSelected(0);setStep(0)}}><RotateCcw size={18}/></button></div>
   <div className={s.progress}>{(de?["Entdecken","Anfragen","Treffen"]:["Discover","Request","Meet"]).map((label,i)=><div key={label} data-state={i===step?"current":i<step?"done":"next"}><i>{i<step?<Check size={12}/>:i+1}</i>{label}</div>)}</div>
   <motion.div key={selected+"-"+step} className={s.panelBody} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.26}}>
    {step===0&&<><span className={s.spots}>{g.spots} {de?"Plätze frei":"spots available"}</span><h3>{de?g.title:g.en}</h3><p>{de?g.time:g.enTime} · {g.people} {de?"gehen hin":"going"}</p><div className={s.faces}>{[g.host[0],"A","T","S","J"].slice(0,g.people).map((person,i)=><span key={i}>{person}</span>)}</div><p>{de?`${g.host}: Komm gern dazu. Wir treffen uns vorher und gehen gemeinsam hin.`:`${g.host}: Feel free to join us. We’ll meet first and go together.`}</p><button className={s.primary} onClick={()=>setStep(1)}>{de?"Anfrage ausprobieren":"Try a request"}<ArrowRight size={18}/></button></>}
    {step===1&&<><div className={s.confirm}><Check size={28}/></div><h3>{de?"Anfrage simuliert.":"Request simulated."}</h3><p>{de?`In diesem Beispiel hat ${g.host} deine Anfrage angenommen.`:`In this example, ${g.host} accepted your request.`}</p><button className={s.primary} onClick={()=>setStep(2)}>{de?"Treffpunkt anzeigen":"Show meeting point"}<ArrowRight size={18}/></button><button className={s.back} onClick={()=>setStep(0)}><ArrowLeft size={16}/>{de?"Zurück":"Back"}</button></>}
    {step===2&&<><span className={s.spots}>{de?"Beispiel: Du bist dabei":"Example: you’re in"}</span><h3>{g.meet}</h3><div className={s.schedule}><MapPin size={21}/><p><strong>{de?g.meetTime:g.enMeetTime} · {de?"Treffen":"Meet"}</strong><br/>{de?"Am Eingang":"At the entrance"} · {g.host}</p></div><div className={s.schedule}><UsersRound size={21}/><p><strong>{de?g.time:g.enTime} · {de?"Gemeinsam los":"Go together"}</strong><br/>{de?g.title:g.en}</p></div><button className={s.primary} onClick={()=>setStep(0)}>{de?"Weitere Runde entdecken":"Explore another group"}<ArrowRight size={18}/></button></>}
   </motion.div>
   <div className={s.groupSelector} role="group" aria-label={de?"Beispielgruppe auswählen":"Select sample group"}>{groups.map((item,i)=><button key={item.title} onClick={()=>choose(i)} aria-pressed={i===selected}>{de?item.title:item.en}</button>)}</div>
   <p className={s.demoNote}>{de?"Reines App-Konzept. Keine Live-Standorte, echten Events oder gesendeten Anfragen.":"App concept only. No live locations, real events or requests sent."}</p>
  </div>
 </div>;
}
