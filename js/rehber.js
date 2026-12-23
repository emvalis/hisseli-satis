"use strict";
/* ===== tapu rehberi (popup + sağ alt buton) ===== */
const gov=$("gov"),gfab=$("gfab");
let gtm;
async function gcopy(t){
  let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch(e){
    try{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();ok=document.execCommand("copy");a.remove()}catch(_){}
  }
  if(ok){play("copy");toast("Kopyalandı: "+t)}else{play("err");toast("Kopyalanamadı")}
}
let lastF=null;
function guideOpen(){lastF=document.activeElement;clearTimeout(gtm);gfab.classList.remove("on");gov.classList.add("on");$("gok").focus({preventScroll:true})}
function guideClose(){if(!gov.classList.contains("on"))return;gov.classList.remove("on");lastF?.focus?.({preventScroll:true});clearTimeout(gtm);gtm=setTimeout(()=>gfab.classList.add("on"),380);play("click")}
function guideHide(){clearTimeout(gtm);gov.classList.remove("on");gfab.classList.remove("on")}
const BEAD=`<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><g stroke="#127884" stroke-width="1" stroke-linejoin="round" fill="#35c3d0"><rect x="8" y="2" width="9" height="9"/><rect x="4.5" y="7" width="9" height="9"/><rect x="1" y="12" width="9" height="9"/></g><path d="M23 3V12" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M19 11L23 16L27 11Z" fill="currentColor"/><rect x="20" y="20" width="6.5" height="6.5" fill="#d11f1f" stroke="#7a0f0f" stroke-width="1"/></svg>`;
const gstep=(n,t,v)=>`<li class="gs gc${n}" style="--i:${n-1}"><span class="gn">${n}</span><span class="gt">${t}</span>${v?`<button class="chip" data-gc="${v}" title="Kopyala">${v} ⧉</button>`:""}</li>`;
function guideShow(keep,x,y,single,bp,bd){
  const px=keep?x:"1",py=keep?y:"1";
  $("gttl").textContent=keep?"Satıcıda hisse kalıyor: Çıkartma yöntemi":"Satıcıda hisse kalmıyor: Oran yöntemi";
  $("gsub").textContent=keep?"Takbis programında önce satıcının hissesinden satılacak kısmı çıkartın.":"Satıcının tüm hissesi devredildiği için oran 1/1 girilir.";
  $("gmock").innerHTML=
   `<div class="mk-box"><div class="mk-l">${keep?"Çıkartılacak Pay / Payda":"Çarpan Pay / Payda"}</div><div class="mk-r">`+
   `<span class="mk-in nb gc2" style="--i:1" data-n="2"><span>${px}</span></span><i>/</i>`+
   `<span class="mk-in nb gc3" style="--i:2" data-n="3"><span>${py}</span></span>`+
   `<span class="mk-bead nb gc4" style="--i:3" data-n="4">${BEAD}</span></div></div>`+
   `<div class="mk-rad"><div class="mk-t">Eksiltme</div>`+
   `<div class="mk-o${keep?"":" sel nb gc1"}" ${keep?"":'style="--i:0" data-n="1"'}>Oran</div>`+
   `<div class="mk-o${keep?" sel nb gc1":""}" ${keep?'style="--i:0" data-n="1"':""}>Çıkartma</div></div>`;
   
  $("gsteps").innerHTML=keep
   ?gstep(1,"<b>Çıkartma</b> seçeneğine tıklayın")+gstep(2,"<b>Pay</b> kısmına şunu yazın",px)+gstep(3,"<b>Payda</b> kısmına şunu yazın",py)+gstep(4,"<b>Boncuk</b> simgesine tıklayın "+BEAD)
   :gstep(1,"<b>Oran</b> seçeneği seçili kalsın")+gstep(2,"<b>Pay</b> kısmına şunu yazın","1")+gstep(3,"<b>Payda</b> kısmına şunu yazın","1")+gstep(4,"<b>Boncuk</b> simgesine tıklayın "+BEAD);

  $("gend").innerHTML=single
   ?`<b>${px} / ${py}</b>, satıcının hissesinden alıcıya verilecek paydır. Tek alıcı olduğu için alıcının payı <b>otomatik oluşur</b>, ayrıca girmenize gerek yok. Boncuğa tıkladıktan sonra alıcının payının <b>${bp} / ${bd}</b> olduğunu kontrol etmeniz yeterli.`
   :keep
   ?`<b>${px} / ${py}</b>, satıcının hissesinden alıcılara verilecek toplam paydır. Bu işlemi yaptıktan sonra alıcıların paylarını <b>sonuç tablosundan</b> girin.`
   :`Satıcının hissesinin tamamı devredildiği için çarpan <b>1 / 1</b> olur. Bu işlemi yaptıktan sonra alıcıların paylarını <b>sonuç tablosundan</b> girin.`;
  clearTimeout(gtm);gtm=setTimeout(guideOpen,500);
}
gov.addEventListener("click",e=>{
  const c=e.target.closest("[data-gc]");
  if(c){gcopy(c.dataset.gc);return}
  if(e.target===gov||e.target.closest("#gx,#gok"))guideClose();
});
gfab.addEventListener("click",()=>{play("click");guideOpen()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")guideClose();
  if(e.key==="Tab"&&gov.classList.contains("on")){const f=[...gov.querySelectorAll("button")],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
