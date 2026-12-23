"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dm=iso=>+iso.slice(8,10)+"/"+iso.slice(5,7);
const today=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo"}).format(new Date()); // YYYY-MM-DD
const MONTHS=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const COLS=["Ideia","Produzindo","Em revisão","Pronta","Agendada","No ar"];
const hashParts0=location.hash.slice(1).split("&").filter(Boolean);
const perfilParam=(hashParts0.find(p=>p.startsWith("perfil="))||"").slice(7);
let perfil=PROFILES[perfilParam]?perfilParam:"totem";
let CLIENT,PLAN,POSTS,byDate,published,next,views;
function setProfile(p){perfil=PROFILES[p]?p:"totem";const P=PROFILES[perfil];CLIENT=P.client;PLAN=P.plan;POSTS=P.posts;
 byDate=[...PLAN].sort((a,b)=>a.date.localeCompare(b.date));
 published=[...POSTS].sort((a,b)=>b.date.localeCompare(a.date));
 views=published.filter(x=>x.icon==="▶"&&x.value!=null).sort((a,b)=>b.value-a.value);
 next=byDate.find(x=>x.date>=today);}
const url=p=>`https://www.instagram.com/${p.type}/${p.code}/`;
const metric=p=>p.value==null?p.icon:p.icon+" "+p.value;

// ---- cards ----
const tile=p=>`<div class="tile">${p.cover?`<img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">`:`<iframe loading="lazy" title="${esc(p.title)}" src="${url(p)}embed/"></iframe>`}<a href="${url(p)}" target="_blank" rel="noopener" aria-label="${esc(p.title)}"></a><em>${metric(p)}</em></div>`;
const cover=(x,approve=false)=>`<div class="plan" style="background:${esc(x.bg)}">${x.cover?`<img src="${esc(x.cover)}" alt="${esc(x.title)}" loading="lazy">`:""}<small>${dm(x.date)}</small>${approve?`<button class="simTile" data-simtile="${esc(x.id)}">Sim</button>`:""}</div>`;
const links=x=>{const a=[];if(x.slides.length)a.push(`<button data-slides="${esc(x.id)}">Ver ${x.slides.length} telas</button>`);
  if(x.canva)a.push(`<a href="${esc(x.canva)}" target="_blank" rel="noopener">Abrir no Canva</a>`);return a.length?`<div class="links">${a.join("")}</div>`:""};
const card=x=>`<div class="card"><div class="thumb">${cover(x)}</div><div class="mid"><div class="dt">${dm(x.date)} · ${esc(x.title)}</div><p class="cap">${esc(x.caption)}</p>${links(x)}</div><div class="ap" data-post="${esc(x.id)}"></div></div>`;

// ---- page ----
function bioHtml(){return esc(CLIENT.bio).replace("@instatotemgifts",'<a href="https://www.instagram.com/instatotemgifts/" target="_blank" rel="noopener">@instatotemgifts</a>').replace("linktr.ee/instatotem",'<a href="https://linktr.ee/instatotem" target="_blank" rel="noopener">linktr.ee/instatotem</a>')}
function avatarHtml(){const a=PROFILES[perfil].avatar;return a==="logo"
 ?`<div class="av"><div class="lg">INSTA<br><em>TOTEM</em><small>FOTOGRÁFICO</small></div></div>`
 :`<div class="av plain">${esc(a)}</div>`}
function phone(preview){return `<div class="ph"><div class="handle"><span class="chev">‹</span><span>${esc(CLIENT.handle)}</span><span class="dots">···</span></div>
<div class="prow">${avatarHtml()}<div class="nums"><div class="nm">${esc(CLIENT.name)}</div><div class="row"><span><b>${CLIENT.posts??"—"}</b>posts</span><span><b>${CLIENT.followers??"—"}</b>followers</span><span><b>${CLIENT.following??"—"}</b>following</span></div></div></div>
<div class="bio">${bioHtml()}</div>
<div class="acts"><span>Following ▾</span><a href="https://wa.me/5516991883915" target="_blank" rel="noopener">Message</a><a href="https://wa.me/5516991883915" target="_blank" rel="noopener">Contact</a><span class="sq">＋</span></div>
<div class="hl">${PROFILES[perfil].highlights.map(h=>`<div><i><b>${esc(h[0])}</b></i>${esc(h[1])}</div>`).join("")}</div></div>
<div class="icons"><span class="on">▦</span><span>▷</span><span>⇄</span><span>◎</span></div>
<div class="grid">${preview?byDate.filter(x=>x.date>=today).reverse().map(x=>cover(x,true)).join(""):""}${published.slice(0,12).map(tile).join("")}</div>`}
function render(){
$("phone1").innerHTML=phone(false);$("phone2").innerHTML=phone(true);



$("kpis").innerHTML=[[CLIENT.followers??"—","seguidores em "+dm(CLIENT.asOf)],[CLIENT.posts??"—","posts"],[views[0]?views[0].value:"—","top views"],[CLIENT.medianLikes==null?"—":"♥ "+CLIENT.medianLikes,"mediana likes"]].map(k=>`<div><span>${k[1]}</span><b>${k[0]}</b></div>`).join("");
$("bars").innerHTML=views.length?views.slice(0,5).map(p=>`<div class="bar"><span>${esc(p.title)}</span><b>▶ ${p.value}</b></div>`).join(""):'<p class="note">Sem métricas ainda.</p>';
$("prova").innerHTML=views.slice(0,4).map(tile).join("");
$("appr").innerHTML=byDate.length?byDate.map(card).join(""):'<p class="note">Nenhum rascunho ainda.</p>';

}
// ---- tabs (the address can also carry the private key: #aprovar&k=CODE) ----
let KEY="owen-approval-key:instatotem";
const parts=location.hash.slice(1).split("&").filter(Boolean);
const found=parts.find(p=>p.startsWith("k="));
let key=found?decodeURIComponent(found.slice(2)):"";
let tab=parts.find(p=>!p.includes("="))||(found?"plan":"board");if(tab==="aprovar")tab="plan"; // Para aprovar lives inside Planejamento
setProfile(perfil);KEY="owen-approval-key:"+CLIENT.id;
try{if(key)localStorage.setItem(KEY,key);else key=localStorage.getItem(KEY)||""}catch(e){}
document.getElementById("perfil").value=perfil;const brandName=PROFILES[perfil].brand||PROFILES[perfil].label;document.title="Owen · "+brandName;
// Bind tabs and honor the hash BEFORE render: a render error must never leave
// Planejamento/Relatório clicks dead on Board (real-browser bug 23/12).
function show(t){t=String(t||"").split("&")[0];if(t==="aprovar")t="plan";if(!["board","plan","rel"].includes(t))t="board";const b=document.querySelector(`.tab[data-t="${t}"]`);if(!b)return;
  document.querySelectorAll(".tab,section").forEach(e=>e.classList.remove("on"));b.classList.add("on");$(t).classList.add("on");history.replaceState(null,"",location.pathname+location.search+"#"+t+(perfil!=="totem"?"&perfil="+perfil:""));scrollTo(0,0)}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>show(b.dataset.t)));
addEventListener("hashchange",()=>{if(/(^#|&)(k|perfil)=/.test(location.hash))location.reload();else show(location.hash.slice(1))});
show(tab); // also takes the private key out of the address bar
try{render()}catch(e){console.error("render",e)}

// ---- approvals ----
const API=(window.APPROVAL_URL||"").replace(/\/$/,"");
let saved={}, me="", state=API?"loading":"off";
// Short fingerprint of what was approved: if caption or art changes, the old answer no longer counts.
const version=x=>{let h=5381;for(const c of [x.date,x.caption,x.cover,x.canva,...x.slides].join("|"))h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const post=id=>PLAN.find(x=>x.id===id);
const when=iso=>new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date(iso));
function paint(){
  $("note").textContent=state==="off"?"Aprovação ainda não está ligada: os botões não funcionam por enquanto."
    :state==="error"?"Não consegui falar com o servidor de aprovação. Recarregue a página."
    :state==="loading"?"Carregando respostas…"
    :me?`Você está respondendo como ${me}.`:`Somente leitura. Para aprovar, abra o link privado. Nada sai sem o sim do ${CLIENT.approver||"responsável"}.`;
  document.querySelectorAll(".ap").forEach(el=>{
    if(el.contains(document.activeElement)&&document.activeElement.tagName==="TEXTAREA")return;
    const x=post(el.dataset.post), a=saved[x.id], stale=a&&a.version!==version(x), off=state!=="ok"||!me;
    const text=!a?"Sem resposta":stale?`Mudou depois da resposta de ${a.by}. Aprovar de novo.`
      :`${a.status==="sim"?"✓ Aprovado":"✎ Ajuste pedido"} por ${a.by} · ${when(a.at)}`;
    el.innerHTML=`<div class="who"><button class="sim${a&&!stale&&a.status==="sim"?" done":""}" data-answer="sim"${off?" disabled":""}>${a&&!stale&&a.status==="sim"?"✓ Sim":"Sim"}</button><button class="aj${a&&!stale&&a.status==="ajuste"?" done":""}" data-answer="ajuste"${off?" disabled":""}>Ajuste</button></div>
<p class="st">${esc(text)}</p>${a&&a.note&&!stale?`<p>“${esc(a.note)}”</p>`:""}`;
  });
  document.querySelectorAll("[data-simtile]").forEach(b=>{const x=post(b.dataset.simtile),a=saved[x.id],stale=a&&a.version!==version(x);
    const done=a&&!stale&&a.status==="sim";b.textContent=done?"✓ Sim":"Sim";b.classList.toggle("done",!!done);b.disabled=state!=="ok"||!me;});
}
async function call(method,body){
  const r=await fetch(`${API}/v1/${CLIENT.id}`,{method,cache:"no-store",headers:{...(key?{Authorization:"Bearer "+key}:{}),...(body?{"Content-Type":"application/json"}:{})},body:body&&JSON.stringify(body)});
  if(!r.ok)throw new Error(r.status);return r.json();
}
async function load(){if(!API)return paint();
  try{const d=await call("GET");saved=d.items;me=d.you||"";state="ok"}catch(e){state="error"}paint()}
async function answer(id,status,note){
  const x=post(id);
  try{const d=await call("POST",{post:id,status,note,version:version(x)});saved[id]=d.item;paint()}
  catch(e){alert("Não salvou. Sua resposta NÃO foi registrada. Tente de novo.")}
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.slides){const x=post(b.dataset.slides),d=$("slides");
    d.innerHTML=x.slides.map((s,i)=>`<img src="${esc(s)}" alt="Tela ${i+1}">`).join("")+'<button data-close>Fechar</button>';d.showModal();return}
  if("close" in b.dataset){$("slides").close();return}
  if(b.dataset.simtile){answer(b.dataset.simtile,"sim","");return}
  const box=b.closest(".ap");if(!box)return;
  const id=box.dataset.post;
  if(b.dataset.answer==="sim")answer(id,"sim","");
  if(b.dataset.answer==="ajuste"&&!box.querySelector("textarea")){
    box.insertAdjacentHTML("beforeend",'<textarea rows="3" maxlength="500" placeholder="O que ajustar?"></textarea><button class="aj" data-send>Enviar ajuste</button>');box.querySelector("textarea").focus()}
  if("send" in b.dataset){const t=box.querySelector("textarea").value.trim();document.activeElement.blur();answer(id,"ajuste",t)}
});
$("editBtn").onclick=()=>{const on=document.body.classList.toggle("editing");document.querySelectorAll(".cap").forEach(p=>p.contentEditable=on);$("editBtn").textContent=on?"✓":"✎"};
document.getElementById("perfil").onchange=e=>{const p=e.target.value;const t=document.querySelector(".tab.on").dataset.t;
 location.hash="#"+t+(p!=="totem"?"&perfil="+p:"")+(key?"&k="+encodeURIComponent(key):"");location.reload()};
load();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&API)load()});
