"use strict";
/* ===== uygulama üreticisi: adv=false Basit, adv=true Gelişmiş ===== */
function makeApp(root,key,adv){
const q=s=>root.querySelector(s);
const fld=m=>m==="pay"?"ap":"am",kfld=m=>m==="pay"?"kalP":"kalM";
const mkB=()=>({n:"",am:"",ap:"",src:"m2"});
const mkDef=()=>({ver:2,mode:"m2",kalMode:"m2",alan:"",sp:"",spd:"",kal:false,kalM:"",kalP:"",kalSrc:"m2",buyers:[mkB()]});
function sanitize(j){
  const d=mkDef();
  if(!j||typeof j!=="object"||!Array.isArray(j.buyers)||!j.buyers.length)return d;
  d.mode=adv&&j.mode==="pay"?"pay":"m2";d.kalMode=adv&&j.kalMode==="pay"?"pay":"m2";
  ["alan","sp","spd","kalM","kalP"].forEach(k=>d[k]=S_(j[k]));d.kal=!!j.kal;d.kalSrc=j.kalSrc==="pay"?"pay":"m2";
  d.buyers=j.buyers.slice(0,5000).map(b=>{b=b&&typeof b==="object"?b:{};const x=mkB();x.n=S_(b.n);x.am=S_(b.am);x.ap=S_(b.ap);x.src=b.src==="pay"?"pay":"m2";return x});
  return d;
}
let st=mkDef();try{st=sanitize(JSON.parse(load(key)||"null"))}catch(e){}
const save=()=>{store(key,JSON.stringify(st));const o=root.querySelector('[data-r="out"]');if(o&&o.firstChild){markStale(o);guideHide()}};
const markStale=o=>{o.classList.add("stale");o.inert=true};
const clearOut=h=>{const o=R("out");o.innerHTML=h;o.classList.remove("stale");o.inert=false;return o};
let backup=null;
const keepBackup=()=>{backup=JSON.stringify(st.buyers);R("undo").hidden=false};
const kget=()=>st[kfld(st.kalMode)];
const kset=v=>{st[kfld(st.kalMode)]=v;st.kalSrc=st.kalMode};
const hasKeep=()=>adv?st.kal:!!st.kalM.trim();

root.innerHTML=`<main>
<section class="card"><h2><span class="st">1</span>Taşınmaz ve satıcı<button class="rst rh" data-r="rstH" title="Tüm girdileri sıfırla"><span>↺</span><span class="lb">Sıfırla</span></button></h2>
 <div class="g2">
  <div><label for="${key}-alan">Taşınmaz alanı (m²)</label><input id="${key}-alan" type="text" data-k="alan" inputmode="decimal" autocomplete="off" placeholder="${adv?"Tapudaki yüzölçümü, örn. 5000, 5.000 veya 1250,75":"Tapudaki taşınmaz yüzölçümü"}"><p class="fd" data-r="read" hidden></p></div>
  <div><label for="${key}-sp">Satıcının payı${adv?" (pay / payda)":""}</label><div class="pp"><input id="${key}-sp" type="text" data-k="sp" inputmode="numeric" autocomplete="off" placeholder="Pay" aria-label="Pay"><span>/</span><input type="text" data-k="spd" inputmode="numeric" autocomplete="off" placeholder="Payda" aria-label="Payda"></div></div>
 </div>
 ${adv?`<div class="info" data-r="info"></div>
 <div class="sw kpw"><label class="tg"><input type="checkbox" data-r="kal"><span class="trk"></span>Satıcıda m² kalacak</label>
  <input type="text" class="kv" data-r="kalv" autocomplete="off" hidden aria-label="Satıcıda kalacak miktar">
  <div class="seg2" data-r="kmode" hidden role="radiogroup" aria-label="Kalacak miktar türü"><button data-km="m2" role="radio">m²</button><button data-km="pay" role="radio">Hisse oranı</button></div></div>
  <p class="hint kh kpw" data-r="khint" hidden style="margin-top:12px"></p>
  <p class="hint kh" data-r="sn" hidden style="margin-top:12px"></p>`
 :`<div class="kp kpw"><label for="${key}-kal">Satıcıda kalacak m² <small>(isteğe bağlı)</small></label><input id="${key}-kal" type="text" data-r="kalv" inputmode="decimal" autocomplete="off" placeholder="Boş bırakırsanız hepsi satılır"></div><p class="hint kh" data-r="sn" hidden style="margin-top:18px"></p>`}
</section>
<section class="card"><h2><span class="st">2</span>Alıcılar</h2>
 ${adv?`<div class="cnt"><b>Alıcı sayısı</b><div class="step"><button data-r="minus" aria-label="Azalt">−</button><input type="number" data-r="n" min="1" max="5000" aria-label="Alıcı sayısı"><button data-r="plus" aria-label="Artır">+</button></div><span class="fd">En fazla 5000</span></div>
 <div class="modes" data-r="seg" role="radiogroup" aria-label="Giriş türü"><button class="mode" data-mode="m2" role="radio"><span class="mi">📏</span><span><b>Metrekare (m²) olarak</b><small>Alıcıya kaç m² vereceğinizi yazarsınız.</small><em>Örnek: 192 · 149,89</em></span></button><button class="mode" data-mode="pay" role="radio"><span class="mi">🍰</span><span><b>Hisse oranı olarak</b><small>Satıcının hissesinin kaçta kaçını vereceğinizi yazarsınız.</small><em>Örnek: 1/2 · 1/4 · 0,25</em></span></button></div>
 <p class="hint" data-r="hint" style="margin-top:12px"></p><div class="rowhead" data-r="rh"></div>`:`<p class="hint">${HINT.s}</p>`}
 <div data-r="rows"></div>
 <div class="act" style="margin:14px 0 0"><button class="sec" data-r="add">+ Alıcı ekle</button>${adv?`<button class="sec" data-r="eq" hidden title="Satılacak hisseyi tüm alıcılara eşit böler">⚖ Eşit böl</button>`:""}<button class="sec" data-r="paste">📋 Listeden yapıştır</button><button class="sec" data-r="undo" hidden>↶ Geri al</button><span class="fd" data-r="sum"></span></div>
 <div data-r="pbox" hidden style="margin-top:12px"><label for="${key}-list">Excel’den kopyalayıp yapıştırın: her satırda ad ve miktar. Son kişi kalanı alır.</label><textarea id="${key}-list" data-r="ptext" rows="5" style="width:100%;border-radius:12px;padding:10px;font:inherit;background:var(--solid);color:var(--tx);border:1px solid var(--br)"></textarea><button class="sec" data-r="pok">Listeyi aktar</button></div>
</section>
<div class="act act-c"><button class="pri" data-r="go">Hesapla</button></div>
<div data-r="out" aria-live="polite"></div></main>`;
const R=n=>q(`[data-r="${n}"]`);

/* kopyalama */
let lastTsv="",lastG=null;
async function copy(txt){
  let done=false;
  try{await navigator.clipboard.writeText(txt);done=true}catch(e){
    try{const a=document.createElement("textarea");a.value=txt;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();done=document.execCommand("copy");a.remove()}catch(_){}
  }
  if(done){play("copy");toast("Kopyalandı: "+(txt.length>40?txt.slice(0,40)+"…":txt))}else{play("err");toast("Kopyalanamadı")}
}
root.addEventListener("click",e=>{
  if(e.target.closest("[data-r=guide]")){play("click");guideShow(...lastG);clearTimeout(gtm);guideOpen();return}
  if(e.target.closest("[data-r=cpAll]")){copy(lastTsv);return}
  if(e.target.closest("[data-r=print]")){guideHide();print();return}
  const c=e.target.closest("[data-copy]");if(c)copy(c.getAttribute("data-copy"));
});

/* doğrulama ve hesap */
function P(v,l,io,noFrac){
  if(!String(v||"").trim())throw new Error(l+" girilmeli");
  if(noFrac&&String(v).includes("/"))throw new Error(l+": metrekare alanına kesir yazılamaz. Ondalık yazın (149,89)"+(adv?' ya da "Hisse oranı" seçeneğini kullanın.':"."));
  if(io&&String(v).includes("/"))throw new Error(l+": kesir yazılamaz, tam sayı girin");
  try{return parse(v,io)}catch(e){throw new Error(l+": "+e.message)}
}
function base(){
  const A=P(st.alan,"Taşınmaz alanı",false,true);
  if(A[0]<=0n)throw new Error("Alan sıfırdan büyük olmalı");
  const sp=P(st.sp,"Satıcı payı (pay)",true),sd=P(st.spd,"Satıcı payı (payda)",true);
  if(sd[0]===0n)throw new Error("Satıcı payının paydası sıfır olamaz");
  const S=div(sp,sd);
  if(S[0]<=0n||cmp(S,ONE)>0)throw new Error("Satıcı payı 0 ile 1 arasında olmalı (pay, paydadan büyük olamaz)");
  return{A,S,own:mul(A,S)};
}
function keepVal(own){
  if(!hasKeep())return ZERO;
  if(adv&&st.kalMode==="pay"){
    const f=P(kget(),"Satıcıda kalan hisse");
    if(f[0]<0n||cmp(f,ONE)>=0)throw new Error("Satıcıda kalan hisse oranı 0 ile 1 arasında olmalı (örn. 1/2)");
    return mul(own,f);
  }
  const k=P(kget(),"Kalacak m²",false,true);
  if(k[0]<0n)throw new Error("Kalacak m² negatif olamaz");
  return k;
}
function inputs(){
  const{A,S,own}=base(),n=st.buyers.length,single=n===1;
  let keep=single?ZERO:keepVal(own),sold=single?own:sub(own,keep);
  if(sold[0]<=0n)throw new Error("Satıcıda kalacak alan, satıcının sahip olduğu alandan ("+fm(own,4)+" m²) küçük olmalı");
  const req=[],f=fld(st.mode),pm=st.mode==="pay";let sum=ZERO;
  const cnt=single?n:n-1;
  for(let i=0;i<cnt;i++){
    let v=P(st.buyers[i][f],(i+1)+". alıcının "+(pm?"hissesi":"m²"),false,!pm);
    if(pm){if(cmp(v,ONE)>0)throw new Error((i+1)+". alıcının oranı 1 değerinden büyük olamaz");v=mul(own,v)}
    if(v[0]<=0n)throw new Error((i+1)+". alıcı için "+(pm?"oran":"m²")+" sıfırdan büyük olmalı");
    req.push(v);sum=add(sum,v);
  }
  const names=st.buyers.map((b,i)=>b.n.trim()||("Alıcı "+(i+1)));
  if(single){
    if(cmp(sum,own)>0)throw new Error("Alıcıya verilen alan ("+fm(sum,4)+" m²) satıcının sahip olduğu alandan ("+fm(own,4)+" m²) fazla olamaz");
    return{A,S,keep:sub(own,sum),own,sold:sum,req,n,names,single:true};
  }
  const rest=sub(sold,sum);
  if(rest[0]<=0n)throw new Error("Alıcı alanları toplamı ("+fm(sum,4)+" m²) satılacak alana ("+toDec(sold,4)+" m²) eşit veya fazla; son alıcıya alan kalmıyor");
  req.push(rest);
  return{A,S,keep,own,sold,req,n,names,single:false};
}
function live(){
  const el=R("live"),sm=R("sum");if(!el)return;
  try{
    const r=inputs();
    el.className="live";
    if(r.single){
      const f=div(r.keep,r.own);
      el.textContent=fm(r.keep,4)+" m²"+(adv&&st.mode==="pay"?" · "+f[0]+"/"+f[1]+" hisse":"")+" satıcıda kalıyor";
      sm.textContent="Satılacak: "+fm(r.sold,4)+" m² · Satıcıda kalan: "+fm(r.keep,4)+" m² · 1 alıcı";
      return;
    }
    const rest=r.req[r.n-1],f=div(rest,r.own);
    el.textContent="Kalan: "+(adv&&st.mode==="pay"?f[0]+"/"+f[1]+" hisse · ":"")+fm(rest,4)+" m²";
    sm.textContent="Satılacak toplam: "+fm(r.sold,4)+" m² · "+r.n+" alıcı";
  }catch(e){
    const w=/girilmeli$/.test(e.message),one=st.buyers.length===1;
    el.className=w?"live":"live bad";el.textContent=w?(one?"Satıcıda kalan: otomatik":"Kalan: otomatik"):e.message;sm.textContent=st.buyers.length+" alıcı";
  }
}
function calc(){
  const r=inputs(),{A,S,keep,req}=r;
  const targets=[...req.map(a=>div(a,A)),div(keep,A)];
  let shares,adjusted=false,D=null;
  if(targets.every(ok15))shares=targets;
  else{
    adjusted=true;
    const m=(10n**BigInt(MAXD)-1n)/S[1];
    if(m<1n)throw new Error("Satıcı payının paydası 15 basamağı aşıyor, ince ayar yapılamıyor");
    D=S[1]*m;
    const t=targets.map(x=>mul(x,[D,1n])),k=t.map(x=>x[0]/x[1]);
    let deficit=S[0]*m-k.reduce((a,b)=>a+b,0n);
    const order=t.map((x,i)=>[i,sub(x,[k[i],1n])]).sort((a,b)=>cmp(b[1],a[1]));
    for(let j=0;j<order.length&&deficit>0n;j++){k[order[j][0]]+=1n;deficit--}
    if(deficit!==0n)throw new Error("Dağıtım hatası");
    const z=k.slice(0,r.n).findIndex(v=>v===0n);
    if(z>=0)throw new Error((z+1)+". alıcının payı 15 basamak sınırında sıfıra yuvarlandı; alan taşınmaza göre çok küçük");
    shares=k.map(v=>F(v,D));
  }
  let tot=ZERO;shares.forEach(s=>tot=add(tot,s));
  return Object.assign(r,{shares,adjusted,D,exact:cmp(tot,S)===0,digitsOk:shares.every(ok15)});
}

/* sonuç */
const chip=(v,z)=>`<button class="chip" style="${z?"opacity:.5":""}" data-copy="${v}" title="Kopyalamak için tıkla">${v}</button>`;
const NT=`<span class="nt">Takbis'e girilmez</span>`;
const HBOX=`<div class="hbx gc5"><div class="ht"><b>Takbis'e giriş:</b> Her alıcının <b>Pay</b> ve <b>Payda</b> değerini <b>Hisse Oranı</b> kutularına girin. <u>Çarpan Pay/Payda kutusuna yazmayın.</u> “Satıcıda kalan” satırı girilmez.</div><div class="hbm"><small>Hisse Oranı</small><div><span>Pay</span>/<span>Payda</span></div></div></div>`;

function render(r){
  const good=r.exact&&r.digitsOk,showKeep=r.keep[0]>0n;
  const all=r.shares.map((s,i)=>({s,name:i<r.n?r.names[i]:"Satıcıda kalan",req:i<r.n?r.req[i]:r.keep,seller:i>=r.n,i})).filter(x=>!x.seller||showKeep);
  const sd=sub(r.S,r.shares[r.n]),b0=r.shares[0],hasG=good&&ok15(sd);
  lastG=hasG?[showKeep,sd[0].toString(),sd[1].toString(),r.single&&showKeep,b0[0].toString(),b0[1].toString()]:null;
  let h=`<div class="card"><h2><span class="st">✓</span>Sonuç</h2><div class="tiles">`+
   [["Satıcının toplam m²",fm(r.own,4),""],["Satılan m²",fm(r.sold,4),""],["Satıcıda kalan m²",fm(r.keep,4),showKeep?"k":""],["Doğrulama",good?"✔ Tam tutuyor":"✘ Hata var",good?"ok":"er"]]
   .map(t=>`<div class="tile ${t[2]}"><small>${t[0]}</small><b>${t[1]}</b></div>`).join("")+`</div>`+
   (adv?`<div class="bar" aria-hidden="true">${all.map(x=>`<i title="${esc(x.name)}" style="flex-grow:${Number(x.s[0]*10n**12n/x.s[1])};background:${x.seller?"#e0a93e":hue(x.i)};animation-delay:${Math.min(x.i,20)*35}ms"></i>`).join("")}</div>`:"")+
   (showKeep?`<p class="hint kh">🏠 Satıcıda <b>${fm(r.keep,4)} m²</b> kalıyor${r.single?" (otomatik hesaplandı)":""}.</p>`:"")+
   (good?"":`<p class="warn">Toplam satıcının payına eşit değil ya da bir değer 15 basamağı aşıyor. Sonucu kullanmayın.</p>`)+
   HBOX+(hasG?`<div class="act"><button class="sec" data-r="guide">🧭 Takbis adımları</button></div>`:"")+`<div class="wrap"><table><thead>`+
   (adv?`<tr class="gh"><th colspan="3"></th><th colspan="2" class="hb gc5">Hisse Oranı kutusuna ↓</th><th colspan="3"></th></tr><tr><th>#</th><th>Ad</th><th class="m">İstenen m²</th><th class="hc">Pay</th><th class="hc">Payda</th><th class="m">Gerçek m²</th><th class="m">Fark</th><th></th></tr>`
   :`<tr class="gh"><th colspan="2"></th><th colspan="2" class="hb gc5">Hisse Oranı kutusuna ↓</th></tr><tr><th>Ad</th><th class="m">m²</th><th class="hc">Pay</th><th class="hc">Payda</th></tr>`)+`</thead><tbody>`;
  lastTsv="Ad\tPay\tPayda\tm²\n";
  all.forEach((x,j)=>{
    const act=mul(r.A,x.s),z=x.s[0]===0n,dot=`<span class="dot" style="background:${x.seller?"#e0a93e":hue(x.i)}"></span>`;
    h+=`<tr class="${x.seller?"s":""}" style="animation-delay:${Math.min(j,15)*40}ms">`;
    if(adv){
      const dif=sub(act,x.req),d=dif[0]===0n?"0":(dif[0]<0n?"−":"+")+toDec([dif[0]<0n?-dif[0]:dif[0],dif[1]],10);
      h+=`<td class="x">${x.seller?"—":x.i+1}</td><td class="tn">${dot}${esc(x.name)}${x.seller?NT:""}</td><td class="m o" data-l="İstenen m²">${fm(x.req,4)}</td><td class="hc" data-l="Pay">${chip(x.s[0].toString(),z)}</td><td class="hc" data-l="Payda">${chip(x.s[1].toString(),z)}</td><td class="m o" data-l="Gerçek m²">${fm(act,8)}</td><td class="m fd o" data-l="Fark">${d}</td><td class="x"><button class="cr" data-copy="${x.s[0]}/${x.s[1]}" title="pay/payda olarak kopyala" aria-label="Kopyala">⧉</button></td>`;
    }else h+=`<td class="tn">${dot}${esc(x.name)}${x.seller?NT:""}</td><td class="m o" data-l="m²">${fm(act,4)}</td><td class="hc" data-l="Pay">${chip(x.s[0].toString(),z)}</td><td class="hc" data-l="Payda">${chip(x.s[1].toString(),z)}</td>`;
    h+=`</tr>`;
    lastTsv+=x.name.replace(/[\t\n]/g," ").replace(/^([=+\-@])/,"'$1")+"\t"+x.s[0]+"\t"+x.s[1]+"\t"+toDec(act,adv?8:4).replace(/\./g,"")+"\n";
  });
  h+=`</tbody></table></div>`;
  h+=`<p class="note">${r.exact?`Tüm paylar toplamı satıcının payına (${r.S[0]} / ${r.S[1]}) tam eşittir. `:""}`+
   (r.adjusted?`15 basamak sınırı için ince ayar yapıldı (ortak payda ${grp(r.D)}); her pay istenen alandan en fazla ${toDec(div(r.A,[r.D,1n]),10)} m² sapar. `:(adv?"Tam kesirler 15 basamağa sığdığı için ayar yapılmadı, fark yoktur. ":""))+
   `Pay veya paydaya dokununca o sayı kopyalanır.</p>`;
  h+=`<div class="act" style="margin:14px 0 0"><button class="sec" data-r="cpAll">Tümünü kopyala (Excel için)</button><button class="sec" data-r="print">🖨 Yazdır / PDF</button></div></div>`;
  const o=clearOut(h);play(good?"ok":"err");
  if(good&&!ok15(sd))toast("Satılacak pay 15 basamağı aşıyor, Takbis adımları gösterilmedi",6000);
  if(hasG)guideShow(...lastG);else guideHide();
  o.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
}
R("go").onclick=()=>{try{render(calc())}catch(e){guideHide();play("err");clearOut(`<div class="msg">${esc(e.message)}</div>`)}};
root.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT"&&e.target.type==="text")R("go").click()});
root.addEventListener("input",e=>{if(e.target===R("ptext"))return;const o=R("out");if(o.firstChild)markStale(o);guideHide()});

/* m² <-> oran çevirme (yalnız gelişmiş) */
const ownA=()=>{try{return base().own}catch(e){return null}};
function conv(s,to,own){
  s=String(s||"").trim();if(!s)return "";if(!own||(to==="pay"&&s.includes("/")))return null;
  try{if(to==="pay"){const f=div(parse(s),own);return f[1]===1n?String(f[0]):f[0]+"/"+f[1]}return exactDec(mul(own,parse(s)))}catch(e){return null}
}
function convAll(from,to){
  const own=ownA(),last=st.buyers.length-1;let lost=0;
  st.buyers.forEach((b,i)=>{
    if((i===last&&st.buyers.length>1)||b.src===to)return;
    const s=b[fld(from)];
    if(!s.trim()){b[fld(to)]="";return}
    const r=conv(s,to,own);
    if(r===null){b[fld(to)]="";lost++}else{b[fld(to)]=r;b.src=to}
  });
  return lost;
}
function convKeep(from,to){
  if(st.kalSrc===to)return 0;
  const s=st[kfld(from)];
  if(!s.trim()){st[kfld(to)]="";return 0}
  const r=conv(s,to,ownA());
  if(r===null){st[kfld(to)]="";return 1}
  st[kfld(to)]=r;st.kalSrc=to;return 0;
}
const lostMsg=(n,to)=>n+" değer "+(to==="m2"?"m² olarak":"oran olarak")+" tam yazılamadığı (örn. 1/3) ya da alan/pay eksik olduğu için boş bırakıldı. Orijinal değeriniz korunuyor, geri dönünce görünür.";

/* form */
["alan","sp","spd"].forEach(k=>{const el=q(`[data-k="${k}"]`);el.value=st[k];el.addEventListener("input",()=>{st[k]=el.value;save();live();info()})});
R("kalv").value=kget();
R("kalv").addEventListener("input",()=>{kset(R("kalv").value);save();live();info()});

function buildRows(fresh){
  const box=R("rows"),n=st.buyers.length,m=st.mode,f=fld(m),own=adv?ownA():null;
  if(adv)R("n").value=n;box.innerHTML="";
  st.buyers.forEach((b,i)=>{
    const last=i===n-1&&n>1,d=document.createElement("div");
    d.className="row"+(last?" last":"")+(i===fresh?" new":"");
    let amt;
    if(last)amt=`<div class="live" data-r="live">—</div>`;
    else{
      let ph=m==="pay"?"Hisse (1/2, 1/4 veya 0,25)":(adv?"m² (192 veya 149,89)":"m² (örn. 192)");
      const o=b[fld(b.src)];
      if(adv&&!b[f].trim()&&b.src!==m&&o.trim()){
        let ap="";
        if(m==="m2"&&own){try{ap="≈ "+toDec(mul(own,parse(o)),4)+" m² ("+o+") · m² girin"}catch(e){}}
        ph=ap||"("+o+(m==="m2"?" hisse":" m²")+") · "+(m==="m2"?"m²":"oran")+" girin";
      }
      amt=`<input type="text" class="am" data-i="${i}" inputmode="${m==="pay"?"text":"decimal"}" placeholder="${esc(ph)}" value="${esc(b[f])}" autocomplete="off" aria-label="${i+1}. alıcı miktarı">`;
    }
    d.innerHTML=`<span class="no">${i+1}</span><input type="text" class="nm" data-i="${i}" placeholder="Ad Soyad (isteğe bağlı)" value="${esc(b.n)}" autocomplete="off" aria-label="${i+1}. alıcı adı">${amt}<button class="rm" data-rm="${i}" title="Alıcıyı sil" aria-label="Alıcıyı sil"${n<2?" disabled":""}>×</button>`;
    box.appendChild(d);
    const a=d.querySelector(".am");if(a&&m==="m2"&&a.value.includes("/"))a.classList.add("bad");
  });
  if(n===1){
    const s=document.createElement("div");s.className="row last sellrow";
    s.innerHTML=`<span class="no">🏠</span><div class="live sl">Satıcıda kalan <small>(otomatik)</small></div><div class="live" data-r="live">—</div>`;
    box.appendChild(s);
  }
  root.dataset.single=n===1?"1":"0";
  const sn=R("sn");sn.hidden=n!==1;
  sn.innerHTML="🏠 <b>Tek alıcı:</b> Alıcıya yazdığınız miktar satılır, <b>geri kalanı satıcıda kalır</b> ve otomatik hesaplanır. Bu yüzden “satıcıda kalacak” alanı gizlendi.";
  live();info();
}
R("rows").addEventListener("input",e=>{
  const i=+e.target.dataset.i;if(isNaN(i)||!st.buyers[i])return;
  const b=st.buyers[i],v=e.target.value;
  if(e.target.classList.contains("nm"))b.n=v;
  else{b[fld(st.mode)]=v;b.src=st.mode;e.target.classList.toggle("bad",st.mode==="m2"&&v.includes("/"))}
  save();live();
});
R("rows").addEventListener("click",e=>{
  const b=e.target.closest("[data-rm]");if(!b||st.buyers.length<2)return;
  keepBackup();st.buyers.splice(+b.dataset.rm,1);save();buildRows();play("click");
});
function setN(v,fresh){
  v=Math.max(1,Math.min(5000,parseInt(v)||1));
  while(st.buyers.length<v){
    if(st.buyers.length===1)st.buyers.push(mkB());
    else st.buyers.splice(st.buyers.length-1,0,mkB());
  }
  if(v<st.buyers.length)keepBackup();
  while(st.buyers.length>v){
    if(st.buyers.length===2)st.buyers.pop();
    else st.buyers.splice(st.buyers.length-2,1);
  }
  save();buildRows(fresh);
}
R("add").onclick=()=>{
  if(st.buyers.length>=5000){toast("En fazla 5000 alıcı eklenebilir");return}
  const i=st.buyers.length===1?1:st.buyers.length-1;
  setN(st.buyers.length+1,i);play("click");
  q(`.nm[data-i="${i}"]`)?.focus();
};

R("undo").onclick=()=>{if(!backup)return;st.buyers=JSON.parse(backup);backup=null;R("undo").hidden=true;save();buildRows();play("click")};
R("paste").onclick=()=>{R("pbox").hidden=!R("pbox").hidden;R("ptext").focus()};
R("pok").onclick=()=>{
  const lines=R("ptext").value.split(/\r?\n/).filter(l=>l.trim());
  if(!lines.length){toast("Önce listeyi yapıştırın");return}
  if(lines.length>5000){toast("En fazla 5000 alıcı eklenebilir");return}
  keepBackup();
  st.buyers=lines.map(l=>{
    let p=l.split(/[\t;]/).map(x=>x.trim()).filter(Boolean);const b=mkB();
    const sp=p.length===1&&p[0].match(/^(.*\D)\s+(\d[\d.,]*(?:\/\d+)?)$/);if(sp)p=[sp[1].trim(),sp[2]];
    const v=p.length>1||/^[\d.,\/ ]+$/.test(p[0]||"")?p.pop()||"":"";
    b.n=p.join(" ");b[fld(st.mode)]=v;b.src=st.mode;return b;
  });
  R("pbox").hidden=true;R("ptext").value="";save();buildRows();
  toast(lines.length+" alıcı aktarıldı."+(lines.length>1?" Son kişiye listedeki miktar değil, kalan verilir.":""),6000);
};

function doReset(){
  st=mkDef();backup=null;R("undo").hidden=true;R("pbox").hidden=true;R("ptext").value="";try{localStorage.removeItem(key)}catch(e){}
  ["alan","sp","spd"].forEach(k=>q(`[data-k="${k}"]`).value="");
  R("kalv").value="";
  clearOut("");guideHide();setKM();setMode("m2");info();play("copy");toast("Tüm girdiler sıfırlandı");
}

/* gelişmiş: mod, kalan, bilgi, eşit böl */
function setMode(m){
  st.mode=adv&&m==="pay"?"pay":"m2";save();
  if(adv){
    root.querySelectorAll("[data-mode]").forEach(b=>{const on=b.dataset.mode===st.mode;b.classList.toggle("on",on);b.setAttribute("aria-checked",on)});
    R("hint").textContent=HINT[st.mode];R("eq").hidden=st.mode!=="pay";
    R("rh").innerHTML="<span></span><span>Ad Soyad</span><span>"+(st.mode==="pay"?"Verilecek hisse oranı":"Verilecek m²")+"</span><span></span>";
  }
  buildRows();
}
function setKM(){
  if(!adv)return;
  R("kalv").hidden=!st.kal;R("kmode").hidden=!st.kal;R("kmode").dataset.v=st.kalMode;R("kal").checked=st.kal;
  R("kalv").value=kget();
  root.querySelectorAll("[data-km]").forEach(b=>{const on=b.dataset.km===st.kalMode;b.classList.toggle("on",on);b.setAttribute("aria-checked",on)});
  R("kalv").placeholder=st.kalMode==="pay"?"Örn. 1/4 veya 0,25":"Örn. 100 veya 149,89";
  R("kalv").inputMode=st.kalMode==="pay"?"text":"decimal";
  const kh=R("khint");kh.hidden=!st.kal;
  kh.innerHTML=st.kalMode==="pay"
    ?"<b>Satıcının kendi hissesine göre</b> oran yazın (taşınmazın tamamına göre değil). <b>1/4</b> yazarsanız satıcının m²'sinin dörtte biri kendisinde kalır, kalan dörtte üçü satılır."
    :"Satıcının kendisinde bırakacağı alanı <b>m²</b> olarak yazın. Bu alan satıcının toplam m²'sinden düşülür, kalan satılır.";
}
function readBack(){
  const el=R("read");el.hidden=true;
  if(adv||!st.alan.includes("."))return;
  try{el.textContent="Okunan: "+gf(toDec(parse(st.alan),2))+" m²";el.hidden=false}catch(e){}
}
function info(){
  readBack();
  if(!adv)return;
  let h="";
  const ic=(l,v,c)=>`<div class="ic ${c||""}"><small>${l}</small><b>${v}</b></div>`;
  try{
    if(!String(st.alan).trim()||String(st.alan).includes("/"))throw 0;
    const A=parse(st.alan);h+=ic("Taşınmaz alanı",gf(toDec(A,2))+" m²","c1");
    if(!String(st.sp).trim()||!String(st.spd).trim())throw 0;
    const S=div(parse(st.sp,true),parse(st.spd,true));if(S[0]<=0n||cmp(S,ONE)>0)throw 0;
    const own=mul(A,S);h+=ic("Satıcının m²",gf(fm(own,4))+" m²","c2");
    if(st.kal&&kget().trim()&&st.buyers.length>1){
      const kv=parse(kget()),pay=st.kalMode==="pay",keep=pay?mul(own,kv):kv;
      if(cmp(keep,own)<0&&(pay||!kget().includes("/"))){
        h+=ic("Satılacak m²",gf(toDec(sub(own,keep),4))+" m²","c3");
        h+=ic("Satıcıda kalan",(pay?kv[0]+"/"+kv[1]+" hisse · ":"")+gf(toDec(keep,4))+" m²","c4");
      }
    }
  }catch(e){}
  R("info").innerHTML=h;
}
if(adv){
  R("kal").addEventListener("change",()=>{st.kal=R("kal").checked;save();setKM();live();info();play("click")});
  R("n").addEventListener("change",()=>setN(R("n").value));
  R("minus").onclick=()=>{setN(st.buyers.length-1);play("click")};
  R("plus").onclick=()=>{setN(st.buyers.length+1,st.buyers.length===1?1:st.buyers.length-1);play("click")};
  root.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{
    const nm=b.dataset.mode==="pay"?"pay":"m2";let lost=0;
    if(nm!==st.mode)lost=convAll(st.mode,nm);
    setMode(nm);play("click");if(lost)toast(lostMsg(lost,nm),6000);
  });
  root.querySelectorAll("[data-km]").forEach(b=>b.onclick=()=>{
    const nm=b.dataset.km==="pay"?"pay":"m2";let lost=0;
    if(nm!==st.kalMode)lost=convKeep(st.kalMode,nm);
    st.kalMode=nm;save();setKM();live();info();play("click");if(lost)toast(lostMsg(1,nm),6000);
  });
  R("eq").onclick=()=>{
    try{
      const n=st.buyers.length;
      if(n<2){toast("Eşit bölmek için en az 2 alıcı gerekir");return}
      const{own}=base(),sold=sub(own,keepVal(own));
      if(sold[0]<=0n)throw new Error("Satılacak alan sıfırdan büyük olmalı");
      const sh=div(div(sold,own),[BigInt(n),1n]),s=sh[0]+"/"+sh[1];
      keepBackup();st.buyers.forEach((b,i)=>{if(i<n-1){b.ap=s;b.src="pay"}});
      save();buildRows();play("ok");toast("Her alıcıya eşit oran yazıldı: "+s);
    }catch(e){play("err");toast(e.message,3000)}
  };
}
setKM();setMode(st.mode);info();
return{reset:doReset,get:()=>({alan:st.alan,sp:st.sp,spd:st.spd}),set:o=>{["alan","sp","spd"].forEach(k=>{st[k]=o[k];q(`[data-k="${k}"]`).value=o[k]});save();buildRows();info()}};
}

/* ===== mod seçici ===== */
const HH={s:makeApp($("s-root"),"hh-basit2",false),a:makeApp($("a-root"),"hh-state",true)};
const SUB={s:"Tam hesap, yuvarlama hatası yok",a:"Tam kesirli, yuvarlamasız tapu payı hesabı"};
function setMode(m,fromUser){
  m=m==="a"?"a":"s";const old=document.documentElement.dataset.mode;
  if(fromUser&&old&&old!==m){
    const src=HH[old].get(),dst=HH[m].get();
    if(!dst.alan&&!dst.sp&&!dst.spd&&(src.alan||src.sp||src.spd))HH[m].set(src);
  }
  document.documentElement.dataset.mode=m;
   store("hh-mode",m);
  $("s-root").hidden=m!=="s";$("a-root").hidden=m!=="a";
  $("sub").textContent=SUB[m];
  document.querySelectorAll(".mt button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.m===m)));
  document.title="Hisseli Satış Hesaplama ("+(m==="a"?"Gelişmiş":"Basit")+") | Emvalis";
  try{history.replaceState(null,"",m==="a"?"#gelismis":location.pathname+location.search)}catch(e){}
  if(fromUser){guideHide();play("click")}
}
document.querySelectorAll(".mt button").forEach(b=>b.onclick=()=>setMode(b.dataset.m,true));
setMode(location.hash==="#gelismis"?"a":(load("hh-mode")==="a"?"a":"s"));

addEventListener("hashchange",()=>setMode(location.hash==="#gelismis"?"a":"s",true));

/* üst ve alt sıfırla butonları (iki dokunuşlu onay) */
function bindReset(b){
  let t;const orig=b.innerHTML;
  b.onclick=()=>{
    if(!b.classList.contains("armed")){
      b.classList.add("armed");b.textContent="⚠ Onaylamak için tekrar dokunun";play("err");
      clearTimeout(t);t=setTimeout(()=>{b.classList.remove("armed");b.innerHTML=orig},4000);return;
    }
    clearTimeout(t);b.classList.remove("armed");b.innerHTML=orig;
    HH.s.reset();HH.a.reset();
    scrollTo({top:0,behavior:"smooth"});
  };
}
document.querySelectorAll('[data-r="rstH"]').forEach(bindReset);
