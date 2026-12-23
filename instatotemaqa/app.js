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
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function refreshPlan(){byDate=[...PLAN].sort((a,b)=>a.date.localeCompare(b.date));next=byDate.find(x=>x.date>=today)}
function setProfile(p){perfil=PROFILES[p]?p:"totem";const P=PROFILES[perfil];CLIENT=P.client;POSTS=P.posts;
 // In-app adjustments + locally created drafts (this device/link for now).
 const fresh=lsGet("owen-new:"+CLIENT.id)||[];
 PLAN=[...P.plan.map(x=>({...x})),...fresh];
 const edits=lsGet("owen-edits:"+CLIENT.id)||{};
 PLAN.forEach(x=>{if(edits[x.id])Object.assign(x,edits[x.id])});
 refreshPlan();
 published=[...POSTS].sort((a,b)=>b.date.localeCompare(a.date));
 views=published.filter(x=>x.icon==="▶"&&x.value!=null).sort((a,b)=>b.value-a.value);}
const url=p=>`https://www.instagram.com/${p.type}/${p.code}/`;
const metric=p=>p.value==null?p.icon:p.icon+" "+p.value;

// ---- cards ----
const tile=p=>`<div class="tile">${p.cover?`<img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">`:`<iframe loading="lazy" title="${esc(p.title)}" src="${url(p)}embed/"></iframe>`}<a href="${url(p)}" target="_blank" rel="noopener" aria-label="${esc(p.title)}"></a><em>${metric(p)}</em></div>`;
const cover=(x,approve=false)=>`<div class="plan" data-open="${esc(x.id)}" role="button" tabindex="0" aria-label="Abrir ${esc(x.title)}" style="background:${esc(x.bg)}">${x.cover?`<img src="${esc(x.cover)}" alt="${esc(x.title)}" loading="lazy">`:""}<small>${dm(x.date)}</small>${approve?`<button class="simTile" data-simtile="${esc(x.id)}">Sim</button>`:""}</div>`;
const links=x=>{const a=[];if(x.slides.length)a.push(`<button data-slides="${esc(x.id)}">Ver ${x.slides.length} telas</button>`);
  if(x.canva)a.push(`<a href="${esc(x.canva)}" target="_blank" rel="noopener">Abrir no Canva</a>`);return a.length?`<div class="links">${a.join("")}</div>`:""};
const card=x=>`<div class="card"><div class="thumb">${cover(x)}</div><div class="mid"><div class="dt" data-open="${esc(x.id)}">${dm(x.date)} · ${esc(x.title)}</div><p class="cap">${esc(x.caption)}</p>${links(x)}</div><div class="ap" data-post="${esc(x.id)}"></div></div>`;

// ---- page ----
function bioHtml(){return esc(CLIENT.bio).replace("@instatotemgifts",'<a href="https://www.instagram.com/instatotemgifts/" target="_blank" rel="noopener">@instatotemgifts</a>').replace("linktr.ee/instatotem",'<a href="https://linktr.ee/instatotem" target="_blank" rel="noopener">linktr.ee/instatotem</a>')}
function avatarHtml(){const a=PROFILES[perfil].avatar;return a==="logo"
 ?`<div class="av"><div class="lg">INSTA<br><em>TOTEM</em><small>FOTOGRÁFICO</small></div></div>`
 :`<div class="av plain">${esc(a)}</div>`}
function phone(preview){return `<div class="ph"><div class="handle"><span class="chev">‹</span><span>${esc(CLIENT.handle)}</span><span class="dots">···</span></div>
<div class="prow">${avatarHtml()}<div class="nums"><div class="nm">${esc(CLIENT.name)}</div><div class="row"><span><b>${CLIENT.posts??"—"}</b>posts</span><span><b>${CLIENT.followers??"—"}</b>followers</span><span><b>${CLIENT.following??"—"}</b>following</span></div></div></div>
<div class="bio">${bioHtml()}</div>
<div class="acts"><a href="https://www.instagram.com/${esc(CLIENT.handle)}/" target="_blank" rel="noopener">Following ▾</a><a href="https://wa.me/5516991883915" target="_blank" rel="noopener">WhatsApp</a><a href="${perfil==="gifts"?"https://www.instagram.com/instatotemgifts/":"https://linktr.ee/instatotem"}" target="_blank" rel="noopener">Contact</a></div>
<div class="hl">${PROFILES[perfil].highlights.map(h=>`<div><i><b>${esc(h[0])}</b></i>${esc(h[1])}</div>`).join("")}</div></div>
<div class="icons"><span class="on">▦</span><span>▷</span><span>⇄</span><span>◎</span></div>
<div class="grid">${preview?byDate.filter(x=>x.date>=today).map(x=>cover(x,true)).join(""):""}${published.slice(0,12).map(tile).join("")}</div>`}
function render(){
$("phone1").innerHTML=phone(false);$("phone2").innerHTML=phone(true);



$("kpis").innerHTML=[[CLIENT.followers??"—","seguidores em "+dm(CLIENT.asOf)],[CLIENT.posts??"—","posts"],[views[0]?views[0].value:"—","top views"],[CLIENT.medianLikes==null?"—":"♥ "+CLIENT.medianLikes,"mediana likes"]].map(k=>`<div><span>${k[1]}</span><b>${k[0]}</b></div>`).join("");
$("bars").innerHTML=views.length?views.slice(0,5).map(p=>`<div class="bar"><span>${esc(p.title)}</span><b>▶ ${p.value}</b></div>`).join(""):'<p class="note">Sem métricas ainda.</p>';
$("prova").innerHTML=views.slice(0,4).map(tile).join("");
$("appr").innerHTML=byDate.length?byDate.map(card).join(""):'<p class="note">Nenhum rascunho ainda.</p>';

}
// ---- tabs (the address can also carry the private key: #aprovar&k=CODE) ----
// One client key for Totem+Gifts: same Gustavo link approves both accounts,
// account scope stays in the backend endpoint, approvals never mix.
const KEY="owen-approval-key:totem-client";
const parts=location.hash.slice(1).split("&").filter(Boolean);
const found=parts.find(p=>p.startsWith("k="));
let key=found?decodeURIComponent(found.slice(2)):"";
let tab=parts.find(p=>!p.includes("="))||(found?"plan":"board");if(tab==="aprovar")tab="plan"; // Para aprovar lives inside Planejamento
setProfile(perfil);

// Token persistence: verify storage really kept the key; fall back to
// sessionStorage; if neither persists (private mode), keep k= in the hash
// so reload/sharing the current URL does not lose approval.
let keyPersisted=false;
function persistKey(k){keyPersisted=false;if(!k)return;
 for(const s of [localStorage,sessionStorage]){try{s.setItem(KEY,k);if(s.getItem(KEY)===k){keyPersisted=true;return}}catch(e){}}}
function storedKey(){for(const s of [localStorage,sessionStorage]){try{const v=s.getItem(KEY);if(v)return v}catch(e){}}return ""}

if(!key){key=storedKey()||(()=>{for(const id of ["instatotem","instatotemgifts"]){try{const v=localStorage.getItem("owen-approval-key:"+id);if(v)return v}catch(e){}}return ""})()}
persistKey(key);
document.getElementById("perfil").value=perfil;const brandName=PROFILES[perfil].brand||PROFILES[perfil].label;document.title="Owen · "+brandName;
// Bind tabs and honor the hash BEFORE render: a render error must never leave
// Planejamento/Relatório clicks dead on Board (real-browser bug 23/12).
function show(t){t=String(t||"").split("&")[0];if(t==="aprovar")t="plan";if(!["board","plan","rel"].includes(t))t="board";const b=document.querySelector(`.tab[data-t="${t}"]`);if(!b)return;
  document.querySelectorAll(".tab,section").forEach(e=>e.classList.remove("on"));b.classList.add("on");$(t).classList.add("on");history.replaceState(null,"",location.pathname+location.search+"#"+t+(perfil!=="totem"?"&perfil="+perfil:"")+((key&&!keyPersisted)?"&k="+encodeURIComponent(key):""));scrollTo(0,0)}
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
    :me?`Você está respondendo como ${me}.${key&&!keyPersisted?" Guarde este link: neste navegador a chave não fica salva.":""}`:`Somente leitura. Para aprovar, abra o link privado. Nada sai sem o sim do ${CLIENT.approver||"responsável"}.`;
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
  if(typeof paintSheet==="function")paintSheet();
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
// ---- Owen Studio: click a Planejamento post to adjust, manage, approve and
// see the publish gate. Ratoeira template pattern, Owen/client brand, Canva link. ----
let sheetId="";
function gateRows(x){
  const a=saved[x.id],stale=a&&a.version!==version(x);
  const sim=!!(a&&!stale&&a.status==="sim");
  const rows=[
    [!!(x.cover||x.canva),"Arte pronta (capa ou Canva)"],
    [!!x.caption.trim(),"Legenda escrita"],
    [x.date>=today,"Data futura · "+dm(x.date)],
    [sim,`Sim do ${CLIENT.approver||"responsável"} nesta versão`],
    [false,"Sim final do André (Owen)"],
    [false,"Meta conectado para publicar/agendar"]];
  return {sim,html:rows.map(r=>`<div><span class="${r[0]?"ok":"no"}">${r[0]?"✓":"✕"}</span><span>${esc(r[1])}</span></div>`).join("")};
}
function sheetApprovalHtml(x){
  const a=saved[x.id],stale=a&&a.version!==version(x),off=state!=="ok"||!me;
  const text=state==="off"?"Aprovação ainda não está ligada."
    :state==="error"?"Não consegui falar com o servidor de aprovação."
    :state==="loading"?"Carregando respostas…"
    :!me?`Somente leitura. Para aprovar, abra o link privado. Nada sai sem o sim do ${CLIENT.approver||"responsável"}.`
    :!a?`Sem resposta ainda. Você responde como ${me}.`
    :stale?`Mudou depois da resposta de ${a.by}. Aprovar de novo.`
    :`${a.status==="sim"?"✓ Aprovado":"✎ Ajuste pedido"} por ${a.by} · ${when(a.at)}${a.note?` · “${a.note}”`:""}`;
  return `<p class="sh-note" style="margin-top:0">${esc(text)}</p>
<div class="sh-actions" style="padding-top:0">
<button type="button" class="btn simB" data-sheet-sim${off?" disabled":""}>${a&&!stale&&a.status==="sim"?"✓ Sim":"Sim, aprovar"}</button>
<button type="button" class="btn ajB" data-sheet-aj${off?" disabled":""}>Pedir ajuste</button></div>
<div id="sheetAj"></div>`;
}
function openSheet(id){
  const x=post(id);if(!x)return;sheetId=id;
  const d=$("sheet"),brand=PROFILES[perfil].brand||PROFILES[perfil].label;
  const fmt=x.format||"Carrossel";
  d.innerHTML=`
<div class="sh-head"><div class="brand">OWEN STUDIO<br><em>${esc(brand.toUpperCase())}</em></div>
<div class="ttl"><b>${esc(x.title)}</b><span>${dm(x.date)} · ${esc(x.col||"Ideia")} · @${esc(CLIENT.handle)}</span></div>
<button type="button" class="sh-x" data-sheet-close aria-label="Fechar">✕</button></div>
<div class="sh-cover" style="background:${esc(x.bg)}">${x.cover?`<img src="${esc(x.cover)}" alt="${esc(x.title)}">`:""}<span class="pill">${dm(x.date)} · ${esc(x.col||"Ideia")}</span></div>
<div class="sh-actions">
${x.canva?`<a class="btn canva" href="${esc(x.canva)}" target="_blank" rel="noopener">Abrir no Canva</a>`:""}
${x.slides.length?`<button type="button" class="btn ghost" data-slides="${esc(x.id)}">Ver ${x.slides.length} telas</button>`:""}
</div>
<div class="sh-sec"><h3>Gerenciar · tabela do post</h3><div class="tbl">
<div class="row"><label>Título</label><div class="v"><input id="sh-title" value="${esc(x.title)}"></div></div>
<div class="row"><label>Data</label><div class="v"><input id="sh-date" type="date" value="${esc(x.date)}"></div></div>
<div class="row"><label>Horário</label><div class="v"><input id="sh-time" type="time" value="${esc(x.time||"")}" placeholder="18:00"></div></div>
<div class="row"><label>Formato</label><div class="v"><select id="sh-format">${["Carrossel","Reel","Foto","Story"].map(f=>`<option${f===fmt?" selected":""}>${f}</option>`).join("")}</select></div></div>
<div class="row"><label>Status</label><div class="v"><select id="sh-col">${COLS.map(c=>`<option${c===(x.col||"Ideia")?" selected":""}>${c}</option>`).join("")}</select></div></div>
<div class="row"><label>Legenda</label><div class="v"><textarea id="sh-caption">${esc(x.caption)}</textarea></div></div>
<div class="row"><label>Canva</label><div class="v"><input id="sh-canva" value="${esc(x.canva||"")}" placeholder="Link do design no Canva"></div></div>
<div class="row"><label>Assets</label><div class="v"><span class="chip">${x.cover?"Capa pronta":"Sem capa"}</span><span class="chip">${x.slides.length} tela${x.slides.length===1?"":"s"}</span>${x.canva?'<span class="chip">Canva ligado</span>':""}</div></div>
<div class="row"><label>Conta</label><div class="v"><span class="chip">@${esc(CLIENT.handle)}</span><span class="chip">Instagram</span></div></div>
</div></div>
<div class="sh-actions"><button type="button" class="btn save" data-sheet-save>Salvar ajustes</button>
<button type="button" class="btn ghost" data-sheet-reset>Desfazer ajustes</button></div>
<p class="sh-note">Ajustes salvos aqui neste aparelho/link por enquanto. Se legenda, data ou arte mudarem, o sim anterior deixa de valer e precisa aprovar de novo.</p>
<div class="sh-sec"><h3>Aprovação</h3><div id="sheetAppr">${sheetApprovalHtml(x)}</div></div>
<div class="sh-sec"><h3>Publicação</h3><div class="gate" id="sheetGate">${gateRows(x).html}</div></div>
<div class="sh-actions"><button type="button" class="btn pub" disabled>Publicar / agendar</button></div>
<p class="sh-note">Meta ainda não conectado nesta conta: zero agendado, nada publica sozinho. Publica só com sim do ${esc(CLIENT.approver||"responsável")}, sim final do André e Meta conectado.</p>`;
  if(!d.open)d.showModal();
}
function paintSheet(){const d=$("sheet");if(!d.open||!sheetId)return;const x=post(sheetId);if(!x)return;
  const ap=$("sheetAppr");if(ap)ap.innerHTML=sheetApprovalHtml(x);
  const g=$("sheetGate");if(g)g.innerHTML=gateRows(x).html;}
function saveSheet(){
  const x=post(sheetId);if(!x)return;
  const v={title:$("sh-title").value.trim()||x.title,date:$("sh-date").value||x.date,
    time:$("sh-time").value,format:$("sh-format").value,col:$("sh-col").value,
    caption:$("sh-caption").value,canva:$("sh-canva").value.trim()};
  Object.assign(x,v);
  if(String(x.id).startsWith("local-")){
    const fresh=PLAN.filter(p=>String(p.id).startsWith("local-"));
    lsSet("owen-new:"+CLIENT.id,fresh);
  }else{
    const edits=lsGet("owen-edits:"+CLIENT.id)||{};edits[x.id]=v;lsSet("owen-edits:"+CLIENT.id,edits);
  }
  refreshPlan();render();paint();openSheet(x.id);
}
function resetSheet(){
  const x=post(sheetId);if(!x)return;
  if(String(x.id).startsWith("local-"))return;
  const edits=lsGet("owen-edits:"+CLIENT.id)||{};delete edits[x.id];lsSet("owen-edits:"+CLIENT.id,edits);
  setProfile(perfil);render();paint();openSheet(x.id);
}
$("newPost").onclick=()=>{
  const d=new Date(today+"T12:00:00");d.setDate(d.getDate()+7);
  const iso=d.toISOString().slice(0,10);
  const x={id:"local-"+Date.now(),date:iso,title:"Novo post",emoji:"✨",col:"Ideia",
    bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:"",format:"Carrossel",time:""};
  PLAN.push(x);lsSet("owen-new:"+CLIENT.id,PLAN.filter(p=>String(p.id).startsWith("local-")));
  refreshPlan();render();paint();openSheet(x.id);
};
document.addEventListener("click",e=>{
  const opener=e.target.closest("[data-open]");
  if(opener&&!e.target.closest("[data-simtile]")){openSheet(opener.dataset.open);return}
  const b=e.target.closest("button");if(!b)return;
  if("sheetClose" in b.dataset){$("sheet").close();sheetId="";return}
  if("sheetSave" in b.dataset){saveSheet();return}
  if("sheetReset" in b.dataset){resetSheet();return}
  if("sheetSim" in b.dataset){answer(sheetId,"sim","");return}
  if("sheetAj" in b.dataset){const box=$("sheetAj");
    if(box&&!box.querySelector("textarea")){box.innerHTML='<textarea class="ajNote" rows="3" maxlength="500" placeholder="O que ajustar?"></textarea><div class="sh-actions"><button type="button" class="btn ajB" data-sheet-aj-send>Enviar ajuste</button></div>';
      box.querySelector("textarea").focus()}return}
  if("sheetAjSend" in b.dataset){const t=$("sheetAj").querySelector("textarea").value.trim();
    document.activeElement.blur();answer(sheetId,"ajuste",t);return}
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
document.addEventListener("keydown",e=>{
  const opener=e.target.closest&&e.target.closest("[data-open]");
  if(opener&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openSheet(opener.dataset.open)}
});
$("sheet").addEventListener("close",()=>{sheetId=""});
$("editBtn").onclick=()=>{const on=document.body.classList.toggle("editing");document.querySelectorAll(".cap").forEach(p=>p.contentEditable=on);$("editBtn").textContent=on?"✓":"✎"};
document.getElementById("perfil").onchange=e=>{const p=e.target.value;const t=document.querySelector(".tab.on").dataset.t;
 location.hash="#"+t+(p!=="totem"?"&perfil="+p:"")+(key?"&k="+encodeURIComponent(key):"");location.reload()};
load();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&API)load()});
