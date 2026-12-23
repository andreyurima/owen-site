"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dm=iso=>+iso.slice(8,10)+"/"+iso.slice(5,7);
const num=n=>n==null?"—":Number(n).toLocaleString("pt-BR");
const today=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo"}).format(new Date());
const COLS=["Ideia","Produzindo","Em revisão","Pronta","Agendada","No ar"];
const hashParts0=location.hash.slice(1).split("&").filter(Boolean);
const perfilParam=(hashParts0.find(p=>p.startsWith("perfil="))||"").slice(7);
const DEFAULT_PERFIL=Object.keys(PROFILES)[0];
let perfil=PROFILES[perfilParam]?perfilParam:DEFAULT_PERFIL;
const PLATFORMS=[["instagram","Instagram"],["linkedin","LinkedIn"],["facebook","Facebook"],["tiktok","TikTok"],["youtube","YouTube"]];
const platParam=(hashParts0.find(p=>p.startsWith("plataforma="))||"").slice(11);
let plataforma=PLATFORMS.some(p=>p[0]===platParam)?platParam:"instagram";
const platLabel=()=>PLATFORMS.find(p=>p[0]===plataforma)[1];
const planPlat=x=>x.platform||"instagram";
let CLIENT,PLAN,POSTS,byDate,published,next,views;
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function refreshPlan(){byDate=[...PLAN].sort((a,b)=>a.date.localeCompare(b.date));next=byDate.find(x=>x.date>=today)}
function setProfile(p){perfil=PROFILES[p]?p:DEFAULT_PERFIL;const P=PROFILES[perfil];CLIENT=P.client;POSTS=P.posts;
 const fresh=lsGet("owen-new:"+CLIENT.id)||[];
 PLAN=[...P.plan.map(x=>({slides:[],canva:"",cover:"",caption:"",platform:"instagram",...x})),...fresh];
 const edits=lsGet("owen-edits:"+CLIENT.id)||{};
 PLAN.forEach(x=>{if(edits[x.id])Object.assign(x,edits[x.id])});
 refreshPlan();
 published=[...POSTS].sort((a,b)=>(b.datetime||b.date).localeCompare(a.datetime||a.date));
 views=published.filter(x=>x.type==="reel"&&x.views!=null).sort((a,b)=>b.views-a.views);}
const url=p=>`https://www.instagram.com/${p.type}/${p.code}/`;

// Board tile: exact post cover via Instagram embed; reel views overlay only
// (like Instagram grid), carousel badge top-right, no likes overlay.
// Click opens the in-page post view with the verbatim caption.
const tile=p=>`<div class="tile"><iframe loading="lazy" title="@${esc(CLIENT.handle)} ${esc(p.date)}" src="${url(p)}embed/"></iframe><button type="button" class="tileBtn" data-postview="${esc(p.code)}" aria-label="Abrir post de ${esc(p.date)}"></button>${p.media==="carousel"?'<em class="car" aria-hidden="true">⧉</em>':""}${p.type==="reel"&&p.views!=null?`<em>▶ ${num(p.views)}</em>`:""}</div>`;
const cover=(x,approve=false)=>`<div class="plan" data-open="${esc(x.id)}" role="button" tabindex="0" aria-label="Abrir ${esc(x.title)}" style="background:${esc(x.bg||"#111")}">${x.cover?`<img src="${esc(x.cover)}" alt="${esc(x.title)}" loading="lazy">`:`<span class="planT">${esc(x.emoji||"")} ${esc(x.title)}</span>`}<small>${dm(x.date)}</small>${approve?`<button class="simTile" data-simtile="${esc(x.id)}">Sim</button>`:""}</div>`;
const links=x=>{const a=[];if(x.slides&&x.slides.length)a.push(`<button data-slides="${esc(x.id)}">Ver ${x.slides.length} telas</button>`);
  if(x.canva)a.push(`<a href="${esc(x.canva)}" target="_blank" rel="noopener">Abrir no Canva</a>`);return a.length?`<div class="links">${a.join("")}</div>`:""};
const card=x=>`<div class="card"><div class="thumb">${cover(x)}</div><div class="mid"><div class="dt" data-open="${esc(x.id)}">${dm(x.date)} · ${esc(x.title)} · ${esc((PLATFORMS.find(p=>p[0]===planPlat(x))||[])[1]||"Instagram")}</div><p class="cap">${esc(x.caption||"Legenda pendente")}</p>${links(x)}</div><div class="ap" data-post="${esc(x.id)}"></div></div>`;

function bioHtml(){let h=esc(CLIENT.bio);
  h=h.replace(/@([a-z0-9_.]+)/g,'<a href="https://www.instagram.com/$1/" target="_blank" rel="noopener">@$1</a>');
  return h}
function bioLinkHtml(){const l=CLIENT.bioLink;if(!l)return"";
  return `<div class="biolink"><span aria-hidden="true">🔗</span> <a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.title||l.url.replace(/^https?:\/\//,""))}</a></div>`}
function avatarHtml(){const a=PROFILES[perfil].avatar;return a==="logo"
 ?`<div class="av"><div class="lg">INSTA<br><em>TOTEM</em><small>FOTOGRÁFICO</small></div></div>`
 :`<div class="av plain">${esc(a)}</div>`}
function phone(preview){const P=PROFILES[perfil];if(plataforma!=="instagram")return `<div class="ph"><div class="handle"><span class="chev">‹</span><span>${esc(platLabel())}</span><span class="dots">···</span></div><div class="platEmpty"><b>${esc(platLabel())} ainda não conectado</b><p>Studio Multi Premium pronto para até 4 contas/plataformas. Zero posts, métricas ou seguidores inventados nesta plataforma.</p><p>Planejamento desta plataforma aparece aqui depois da conexão e do sim.</p></div></div>`;return `<div class="ph"><div class="handle"><span class="chev">‹</span><span>${esc(CLIENT.handle)}</span><span class="dots">···</span></div>
<div class="prow">${avatarHtml()}<div class="nums"><div class="nm">${esc(CLIENT.name)}</div><div class="row"><span><b>${num(CLIENT.posts)}</b>publicações</span><span><b>${num(CLIENT.followers)}</b>seguidores</span><span><b>${num(CLIENT.following)}</b>seguindo</span></div></div></div>
<div class="bio">${bioHtml()}</div>${bioLinkHtml()}
<div class="acts"><a href="https://www.instagram.com/${esc(CLIENT.handle)}/" target="_blank" rel="noopener">Following ▾</a><a href="${esc(CLIENT.messageUrl)}" target="_blank" rel="noopener">Message</a>${CLIENT.contactUrl?`<a href="${esc(CLIENT.contactUrl)}" target="_blank" rel="noopener">Contact</a>`:""}</div>
${P.highlights&&P.highlights.length?`<div class="hl">${P.highlights.map(h=>`<div><i><b>${esc(h[0])}</b></i>${esc(h[1])}</div>`).join("")}</div>`:""}</div>
<div class="icons"><span class="on">▦</span><span>▷</span><span>⇄</span><span>◎</span></div>
<div class="grid">${preview?byDate.filter(x=>x.date>=today&&planPlat(x)===plataforma).map(x=>cover(x,true)).join(""):""}${preview?"":published.slice(0,12).map(tile).join("")}</div>`}
function render(){
$("phone1").innerHTML=phone(false);$("phone2").innerHTML=phone(true);
const topViews=views[0];
$("kpis").innerHTML=[[num(CLIENT.followers),"seguidores em "+dm(CLIENT.asOf)],[num(CLIENT.posts),"publicações"],
 [topViews?num(topViews.views):"—","top views (posts próprios)"],
 [CLIENT.medianLikes==null?"—":"♥ "+CLIENT.medianLikes,"mediana likes"],
 ...(CLIENT.relRows||[])].map(k=>`<div><span>${esc(k[1])}</span><b>${esc(k[0])}</b></div>`).join("");
$("relExtra").innerHTML=CLIENT.relHtml||"";
$("bars").innerHTML=views.length?views.slice(0,5).map(p=>`<div class="bar"><span>${esc(p.author?"@"+p.author+" · ":"")}${dm(p.date)} · ${esc((p.caption||p.title||"").split("\n")[0].slice(0,60))}</span><b>▶ ${num(p.views)}</b></div>`).join(""):'<p class="note">Sem views próprias retornadas pelo Instagram nesta leitura.</p>';
$("prova").innerHTML=views.slice(0,3).map(tile).join("");
const platPlan=byDate.filter(x=>planPlat(x)===plataforma);$("appr").innerHTML=platPlan.length?platPlan.map(card).join(""):'<p class="note">Nenhum rascunho nesta plataforma ainda. Toque em Novo post para criar no Owen Studio.</p>';const nt=$("note");if(nt)nt.textContent="Studio Multi Premium · "+platLabel()+" · toque num post do Planejamento para abrir o Owen Studio: ajustar, Canva, aprovar e publicar com gate.";
}
// ---- in-page post view (exact caption/data, link out only via Ver no Instagram) ----
function openPost(code){const p=published.find(x=>x.code===code);if(!p)return;
 const d=$("postview");
 const meta=[p.likes!=null?`♥ ${num(p.likes)} curtidas`:null,
   p.comments!=null?`💬 ${num(p.comments)} comentários`:null,
   p.views!=null?`▶ ${num(p.views)} views`:null].filter(Boolean).join(" · ");
 d.innerHTML=`<div class="pv-head"><button type="button" class="pv-x" data-pv-close aria-label="Fechar">✕</button><b>@${esc(p.author||CLIENT.handle)}</b><span>${esc(p.datetime||p.date)}</span></div>
<div class="pv-embed"><iframe loading="lazy" title="Post @${esc(CLIENT.handle)}" src="${url(p)}embed/"></iframe></div>
${meta?`<p class="pv-meta">${esc(meta)}</p>`:""}
<p class="pv-cap"><b>@${esc(p.author||CLIENT.handle)}</b> ${p.caption?esc(p.caption):"Legenda não lida nesta auditoria — ver no Instagram."}</p>
<p class="pv-link"><a href="${url(p)}" target="_blank" rel="noopener">Ver no Instagram</a></p>`;
 if(!d.open)d.showModal();}
// ---- tabs / approval key ----
const KEY="owen-approval-key:"+(CLIENT&&CLIENT.keyScope||"client");
const parts=location.hash.slice(1).split("&").filter(Boolean);
const found=parts.find(p=>p.startsWith("k="));
let key=found?decodeURIComponent(found.slice(2)):"";
let tab=parts.find(p=>!p.includes("="))||(found?"plan":"board");if(tab==="aprovar")tab="plan";
setProfile(perfil);
const keyName="owen-approval-key:"+(CLIENT.keyScope||CLIENT.id);
let keyPersisted=false;
function persistKey(k){keyPersisted=false;if(!k)return;
 for(const s of [localStorage,sessionStorage]){try{s.setItem(keyName,k);if(s.getItem(keyName)===k){keyPersisted=true;return}}catch(e){}}}
function storedKey(){for(const s of [localStorage,sessionStorage]){try{const v=s.getItem(keyName);if(v)return v}catch(e){}}return ""}
if(!key)key=storedKey();
persistKey(key);
document.getElementById("perfil").value=perfil;document.getElementById("plataforma").value=plataforma;document.title="Owen Studio Multi Premium · @"+CLIENT.handle;
function show(t){t=String(t||"").split("&")[0];if(t==="aprovar")t="plan";if(!["board","plan","rel"].includes(t))t="board";const b=document.querySelector(`.tab[data-t="${t}"]`);if(!b)return;
  document.querySelectorAll(".tab,section").forEach(e=>e.classList.remove("on"));b.classList.add("on");$(t).classList.add("on");history.replaceState(null,"",location.pathname+location.search+"#"+t+(perfil!==DEFAULT_PERFIL?"&perfil="+perfil:"")+(plataforma!=="instagram"?"&plataforma="+plataforma:"")+((key&&!keyPersisted)?"&k="+encodeURIComponent(key):""));scrollTo(0,0)}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>show(b.dataset.t)));
addEventListener("hashchange",()=>{if(/(^#|&)(k|perfil|plataforma)=/.test(location.hash))location.reload();else show(location.hash.slice(1))});
show(tab);
try{render()}catch(e){console.error("render",e)}

// ---- approvals (backend per CLIENT.id, or local-only for Owen own) ----
const API=(window.APPROVAL_URL||"").replace(/\/$/,"");
const LOCAL_APPR=CLIENT.approval==="local";
let saved=LOCAL_APPR?(lsGet("owen-local-appr:"+CLIENT.id)||{}):{}, me=LOCAL_APPR?"André":"", state=LOCAL_APPR?"ok":API?"loading":"off";
const version=x=>{let h=5381;for(const c of [x.date,x.caption,x.cover,x.canva,x.platform||"instagram",...(x.slides||[])].join("|"))h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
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
  if(!r.ok)throw new Error(r.status);return r.json();}
async function load(){if(LOCAL_APPR||!API)return paint();
  try{const d=await call("GET");saved=d.items;me=d.you||"";state="ok"}catch(e){state="error"}paint()}
async function answer(id,status,note){
  const x=post(id);
  if(LOCAL_APPR){saved[id]={status,note,version:version(x),by:me,at:new Date().toISOString()};
    lsSet("owen-local-appr:"+CLIENT.id,saved);paint();return}
  try{const d=await call("POST",{post:id,status,note,version:version(x)});saved[id]=d.item;paint()}
  catch(e){alert("Não salvou. Sua resposta NÃO foi registrada. Tente de novo.")}
}
// ---- Owen Studio sheet ----
let sheetId="";
function gateRows(x){
  const a=saved[x.id],stale=a&&a.version!==version(x);
  const sim=!!(a&&!stale&&a.status==="sim");
  const rows=[
    [!!(x.cover||x.canva),"Arte pronta (capa ou Canva)"],
    [!!(x.caption||"").trim(),"Legenda escrita"],
    [x.date>=today,"Data futura · "+dm(x.date)],
    [sim,`Sim do ${CLIENT.approver||"responsável"} nesta versão`],
    [false,"Sim final do André (Owen)"],
    [(x.platform||"instagram")==="instagram","Plataforma do post: "+((PLATFORMS.find(p=>p[0]===(x.platform||"instagram"))||[])[1]||"Instagram")],
    [false,"Meta/plataforma conectado para publicar/agendar"]];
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
  const d=$("sheet"),brand=PROFILES[perfil].brand||("@"+CLIENT.handle);
  const fmt=x.format||"Carrossel";
  d.innerHTML=`
<div class="sh-head"><div class="brand">OWEN STUDIO<br><em>${esc(brand.toUpperCase())}</em></div>
<div class="ttl"><b>${esc(x.title)}</b><span>${dm(x.date)} · ${esc(x.col||"Ideia")} · @${esc(CLIENT.handle)}</span></div>
<button type="button" class="sh-x" data-sheet-close aria-label="Fechar">✕</button></div>
<div class="sh-cover" style="background:${esc(x.bg||"#111")}">${x.cover?`<img src="${esc(x.cover)}" alt="${esc(x.title)}">`:`<div class="sh-noCover">${esc(x.emoji||"")} ${esc(x.title)}<small>sem capa ainda</small></div>`}<span class="pill">${dm(x.date)} · ${esc(x.col||"Ideia")}</span></div>
<div class="sh-actions">
${x.canva?`<a class="btn canva" href="${esc(x.canva)}" target="_blank" rel="noopener">Abrir no Canva</a>`:""}
${x.slides&&x.slides.length?`<button type="button" class="btn ghost" data-slides="${esc(x.id)}">Ver ${x.slides.length} telas</button>`:""}
</div>
<div class="sh-sec"><h3>Gerenciar · tabela do post</h3><div class="tbl">
<div class="row"><label>Título</label><div class="v"><input id="sh-title" value="${esc(x.title)}"></div></div>
<div class="row"><label>Data</label><div class="v"><input id="sh-date" type="date" value="${esc(x.date)}"></div></div>
<div class="row"><label>Horário</label><div class="v"><input id="sh-time" type="time" value="${esc(x.time||"")}" placeholder="18:00"></div></div>
<div class="row"><label>Plataforma</label><div class="v"><select id="sh-platform">${PLATFORMS.map(p=>`<option value="${p[0]}"${p[0]===(x.platform||"instagram")?" selected":""}>${p[1]}</option>`).join("")}</select></div></div>
<div class="row"><label>Formato</label><div class="v"><select id="sh-format">${["Carrossel","Reel","Foto","Story"].map(f=>`<option${f===fmt?" selected":""}>${f}</option>`).join("")}</select></div></div>
<div class="row"><label>Status</label><div class="v"><select id="sh-col">${COLS.map(c=>`<option${c===(x.col||"Ideia")?" selected":""}>${c}</option>`).join("")}</select></div></div>
<div class="row"><label>Legenda</label><div class="v"><textarea id="sh-caption" placeholder="Legenda pendente">${esc(x.caption||"")}</textarea></div></div>
<div class="row"><label>Canva</label><div class="v"><input id="sh-canva" value="${esc(x.canva||"")}" placeholder="Link do design no Canva"></div></div>
<div class="row"><label>Assets</label><div class="v"><span class="chip">${x.cover?"Capa pronta":"Sem capa"}</span><span class="chip">${(x.slides||[]).length} tela${(x.slides||[]).length===1?"":"s"}</span>${x.canva?'<span class="chip">Canva ligado</span>':""}</div></div>
<div class="row"><label>Conta</label><div class="v"><span class="chip">@${esc(CLIENT.handle)}</span><span class="chip">${esc((PLATFORMS.find(p=>p[0]===(x.platform||"instagram"))||[])[1]||"Instagram")}</span><span class="chip">Multi Premium</span></div></div>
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
    caption:$("sh-caption").value,canva:$("sh-canva").value.trim(),platform:$("sh-platform").value};
  Object.assign(x,v);
  if(String(x.id).startsWith("local-")){
    lsSet("owen-new:"+CLIENT.id,PLAN.filter(p=>String(p.id).startsWith("local-")));
  }else{
    const edits=lsGet("owen-edits:"+CLIENT.id)||{};edits[x.id]=v;lsSet("owen-edits:"+CLIENT.id,edits);
  }
  refreshPlan();render();paint();openSheet(x.id);
}
function resetSheet(){
  const x=post(sheetId);if(!x||String(x.id).startsWith("local-"))return;
  const edits=lsGet("owen-edits:"+CLIENT.id)||{};delete edits[x.id];lsSet("owen-edits:"+CLIENT.id,edits);
  setProfile(perfil);render();paint();openSheet(x.id);
}
$("newPost").onclick=()=>{
  const d=new Date(today+"T12:00:00");d.setDate(d.getDate()+7);
  const x={id:"local-"+Date.now(),date:d.toISOString().slice(0,10),title:"Novo post",emoji:"✨",col:"Ideia",
    bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:"",format:"Carrossel",time:"",platform:plataforma};
  PLAN.push(x);lsSet("owen-new:"+CLIENT.id,PLAN.filter(p=>String(p.id).startsWith("local-")));
  refreshPlan();render();paint();openSheet(x.id);
};
document.addEventListener("click",e=>{
  const pv=e.target.closest("[data-postview]");
  if(pv){openPost(pv.dataset.postview);return}
  const opener=e.target.closest("[data-open]");
  if(opener&&!e.target.closest("[data-simtile]")){openSheet(opener.dataset.open);return}
  const b=e.target.closest("button");if(!b)return;
  if("pvClose" in b.dataset){$("postview").close();return}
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
 location.hash="#"+t+(p!==DEFAULT_PERFIL?"&perfil="+p:"")+(plataforma!=="instagram"?"&plataforma="+plataforma:"")+(key?"&k="+encodeURIComponent(key):"");location.reload()};
document.getElementById("plataforma").onchange=e=>{const t=document.querySelector(".tab.on").dataset.t;location.hash="#"+t+(perfil!==DEFAULT_PERFIL?"&perfil="+perfil:"")+(e.target.value!=="instagram"?"&plataforma="+e.target.value:"")+(key?"&k="+encodeURIComponent(key):"");location.reload()};
load();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&API&&!LOCAL_APPR)load()});
