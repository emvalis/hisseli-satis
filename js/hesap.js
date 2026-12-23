"use strict";
/* ===== ortak tam kesirli aritmetik (BigInt) ===== */
const MAXD=15;
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const F=(n,d=1n)=>{if(d===0n)throw new Error("Payda sıfır olamaz");if(d<0n){n=-n;d=-d}const g=G(n,d)||1n;return[n/g,d/g]};
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const sub=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>{if(y[0]===0n)throw new Error("Sıfıra bölme");return F(x[0]*y[1],x[1]*y[0])};
const cmp=(x,y)=>{const a=x[0]*y[1],b=y[0]*x[1];return a<b?-1:a>b?1:0};
const ZERO=[0n,1n],ONE=[1n,1n];
/* 5000 · 5.000 · 1.250,75 · 1,250.75 · 1250,75 geçerli; tek ayraç + tam 3'erli grup binliktir */
const GROUPED=/^[1-9]\d{0,2}([.,]\d{3})+$/;
function norm(s,intOnly){
  s=String(s).replace(/[\s\u00a0]/g,"");
  if(intOnly){if(/^\d+$/.test(s))return s;if(GROUPED.test(s))return s.replace(/[.,]/g,"");throw new Error("tam sayı olmalı ("+s+")")}
  const c=s.lastIndexOf(","),d=s.lastIndexOf("."),bad=()=>{throw new Error("Geçersiz sayı: "+s)};
  if(c>=0&&d>=0){
    if(c>d)return /^\d{1,3}(\.\d{3})+,\d*$/.test(s)?s.replace(/\./g,"").replace(",","."):bad();
    return /^\d{1,3}(,\d{3})+\.\d*$/.test(s)?s.replace(/,/g,""):bad();
  }
  /* Türkçe yazım: tek virgül HER ZAMAN ondalıktır (149,125) */
  if(c>=0){if(s.indexOf(",")===c)return s.replace(",",".");return GROUPED.test(s)?s.replace(/,/g,""):bad()}
  if(GROUPED.test(s))return s.replace(/\./g,"");
  if(s.indexOf(".")!==d)bad();
  return s;
}
function dec(s,intOnly){
  const t=norm(String(s),intOnly);
  if(t.length>80)throw new Error("Sayı çok uzun");
  if(!/^(\d+(\.\d*)?|\.\d+)$/.test(t))throw new Error("Geçersiz sayı: "+s);
  const [i,f=""]=t.split(".");
  return F(BigInt((i||"0")+f),10n**BigInt(f.length));
}
function parse(s,intOnly){
  s=(s||"").trim();if(!s)throw new Error("Boş alan var");
  if(s.includes("/")){
    const p=s.split("/");if(p.length!==2)throw new Error("Geçersiz kesir: "+s);
    const y=dec(p[1],intOnly);if(y[0]===0n)throw new Error("Payda sıfır olamaz");
    return div(dec(p[0],intOnly),y);
  }
  return dec(s,intOnly);
}
function toDec(x,k){
  const neg=x[0]<0n,n=neg?-x[0]:x[0],p=10n**BigInt(k);
  const v=(2n*n*p+x[1])/(2n*x[1]);
  const s=v.toString().padStart(k+1,"0");
  return (neg&&v!==0n?"−":"")+s.slice(0,-k)+","+s.slice(-k);
}
function exactDec(v){
  let d=v[1],a=0,b=0;
  while(d%2n===0n){d/=2n;a++}
  while(d%5n===0n){d/=5n;b++}
  if(d!==1n)return null;
  const k=Math.max(a,b);return k?toDec(v,k):v[0].toString();
}
const grp=s=>String(s).replace(/\B(?=(\d{3})+(?!\d))/g,".");
const gf=s=>{const p=s.split(",");return grp(p[0])+","+p[1]};
const fm=(x,k)=>gf(toDec(x,k));
const ok15=x=>x[0].toString().length<=MAXD&&x[1].toString().length<=MAXD;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PAL=["#7fc4b8","#e6a8c0","#8aaed6","#e8c58a","#a99ae0","#9ccf9a","#f0a58f","#6fb5d6"];
const hue=i=>PAL[i%PAL.length];
const S_=v=>typeof v==="string"?v:"";
const HINT={s:"Her alıcıya vereceğiniz m²’yi yazın. Son alıcı kalanın tamamını alır.",
 m2:"Her alıcının m²’sini yazın. Son alıcı kalanın tamamını alır.",
 pay:"Satıcının hissesinden verilecek oranı yazın (1/2, 1/4 veya 0,25). Son alıcı kalanı alır."};
