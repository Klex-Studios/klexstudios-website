"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import s from "./ElixaProduct.module.css";

const shots = [
  {file:"home", de:"Start", en:"Home"},
  {file:"game-question", de:"Wer würde eher?", en:"Most likely to?"},
  {file:"game-chaos", de:"Chaos", en:"Chaos"},
  {file:"players", de:"Spieler", en:"Players"},
  {file:"settings", de:"Einstellungen", en:"Settings"}
];

export default function ElixaStage({german: de}: {german:boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected,setSelected] = useState(0);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:ref,offset:["start end","end start"]});
  const left = useTransform(scrollYProgress,[0,1],[-18,25]);
  const right = useTransform(scrollYProgress,[0,1],[18,-25]);
  const shot = shots[selected];
  const label = de ? shot.de : shot.en;
  const src = `/images/elixa/screens-real/${shot.file}.png`;
  function move(delta: number) {
    setSelected(n => (n + delta + shots.length) % shots.length);
  }

  return <div id="preview" ref={ref} className={s.showcase}
    role="region" aria-label={de?"Elixa App-Vorschau":"Elixa app preview"}
    onKeyDown={event=>{
      if(dialog.current?.open || event.altKey || event.ctrlKey || event.metaKey) return;
      if(event.key==="ArrowLeft" || event.key==="ArrowRight"){
        event.preventDefault();
        move(event.key==="ArrowLeft"?-1:1);
      }
    }}>
    <div className={s.stage}>
      <div className={s.orbit} aria-hidden="true"/>
      <motion.div style={{x:reduced?0:left}} className={`${s.sidePhone} ${s.leftPhone}`} aria-hidden="true">
        <div className={s.phone}><Image src="/images/elixa/screens-real/game-question.png" alt="" width={490} height={1190} sizes="230px"/></div>
      </motion.div>
      <div className={s.centerPhone}>
        <motion.div key={selected} className={s.phone} initial={reduced?false:{opacity:.4,scale:.98}} animate={{opacity:1,scale:1}} transition={{duration:.25}}>
          <Image src={src} alt={label} width={490} height={1190} sizes="(max-width:700px) 57vw, 290px" priority={selected===0}/>
        </motion.div>
      </div>
      <motion.div style={{x:reduced?0:right}} className={`${s.sidePhone} ${s.rightPhone}`} aria-hidden="true">
        <div className={s.phone}><Image src="/images/elixa/screens-real/game-chaos.png" alt="" width={490} height={1190} sizes="230px"/></div>
      </motion.div>
    </div>
    <div className={s.galleryNav}>
      <button type="button" onClick={()=>move(-1)} aria-label={de?"Vorheriger Screenshot":"Previous screenshot"}><ChevronLeft size={22}/></button>
      <div aria-live="polite"><strong>{label}</strong><small>{selected+1} / {shots.length}</small></div>
      <button type="button" onClick={()=>move(1)} aria-label={de?"Nächster Screenshot":"Next screenshot"}><ChevronRight size={22}/></button>
      <button type="button" onClick={()=>dialog.current?.showModal()} aria-label={de?"Screenshot vergrößern":"Enlarge screenshot"}><Maximize size={19}/></button>
    </div>
    <div className={s.stageControls} role="group" aria-label={de?"App-Ansicht wechseln":"Change app screen"}>
      {shots.map((item,i)=><button key={item.file} onClick={()=>setSelected(i)} type="button" aria-pressed={i===selected}>{de?item.de:item.en}</button>)}
    </div>
    <dialog ref={dialog} className={s.zoomDialog} aria-label={label} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close()}}>
      <div className={s.zoomHeader}><strong>{label}</strong><button type="button" onClick={()=>dialog.current?.close()} aria-label={de?"Schließen":"Close"}><X size={24}/></button></div>
      <Image src={src} alt={label} width={490} height={1190} sizes="490px" unoptimized/>
    </dialog>
  </div>;
}
