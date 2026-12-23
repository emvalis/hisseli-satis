"use strict";
const $=id=>document.getElementById(id);
const store=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};

/* ===== ses, toast, tema ===== */
let AC=null,soundOn=load("hh-snd")!=="0";
const SND={click:[[700,.07,.15]],copy:[[880,.08,.2],[1320,.12,.2]],ok:[[523,.13,.2],[659,.13,.2],[784,.25,.2]],err:[[220,.2,.25,"triangle"],[165,.3,.25,"triangle"]]};
function play(k){
  if(!soundOn)return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==="suspended")AC.resume();
    let t=AC.currentTime;
    SND[k].forEach(([f,d,v,ty])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.7});
  }catch(e){}
}
let tt;
function toast(m,ms){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),ms||1800)}
$("snd").textContent=soundOn?"🔊":"🔇";
$("snd").onclick=()=>{soundOn=!soundOn;$("snd").textContent=soundOn?"🔊":"🔇";store("hh-snd",soundOn?"1":"0");play("click")};
const thm=$("thm"),tmeta=document.querySelector("meta[name=theme-color]"),root_=document.documentElement;
function paintTheme(){const d=root_.getAttribute("data-theme")==="dark";thm.setAttribute("aria-pressed",String(d));thm.setAttribute("aria-label",d?"Açık temaya geç":"Koyu temaya geç");if(tmeta)tmeta.content=d?"#09111a":"#2a8579"}
function setTheme(t,sv){root_.setAttribute("data-theme",t);paintTheme();if(sv)store("emv",t)}
paintTheme();
thm.onclick=()=>{
  const next=root_.getAttribute("data-theme")==="dark"?"light":"dark",r=thm.getBoundingClientRect();
  const x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  play("click");
  if(!document.startViewTransition||matchMedia("(prefers-reduced-motion:reduce)").matches){setTheme(next,1);return}
  root_.classList.add("theme-vt");
  const vt=document.startViewTransition(()=>setTheme(next,1));
  vt.ready.then(()=>root_.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:700,easing:"cubic-bezier(.65,0,.25,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{});
  vt.finished.finally(()=>root_.classList.remove("theme-vt"));
};
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",e=>{if(!load("emv"))setTheme(e.matches?"dark":"light")});
addEventListener("storage",e=>{if(e.key==="emv"&&(e.newValue==="dark"||e.newValue==="light"))setTheme(e.newValue)});
