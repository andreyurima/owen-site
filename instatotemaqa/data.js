// Single source of truth for this page. Edit here only.
// cover: image for the card. slides: every carousel image, in order. canva: link to the design.
const TOTEM_CLIENT={id:"instatotem",name:"Insta Totem",handle:"instatotemaqa",posts:98,followers:748,following:529,medianLikes:11,asOf:"2026-12-23",approver:"Gustavo",
bio:"📸 Totem Fotográfico | Plataforma 360° | Arcos LED\n📍 Araraquara - SP e Região\n🔗 linktr.ee/instatotem"};

const TOTEM_PLAN=[
{id:"2027-01-06-xv",date:"2027-01-06",title:"XV",emoji:"👑",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",
 caption:"Seu XV com totem, plataforma 360° e arcos LED ✨ Chama no WhatsApp 📲",cover:"covers/2027-01-06-xv.svg",slides:["covers/2027-01-06-xv.svg"],canva:"https://www.canva.com/d/Fg1AcnR3-PGVgqA"},
{id:"2027-01-08-casamento",date:"2027-01-08",title:"Casamento",emoji:"💍",col:"Produzindo",bg:"linear-gradient(150deg,#1a1a2e,#7b2d5b 55%,#ffb3c8)",
 caption:"Casamento inesquecível, memória que vai pra casa 💍",cover:"covers/2027-01-08-casamento.svg",slides:["covers/2027-01-08-casamento.svg"],canva:"https://www.canva.com/d/KA26clf2k3Vp4ti"},
{id:"2027-01-13-corporativo",date:"2027-01-13",title:"Corporativo",emoji:"🥂",col:"Produzindo",bg:"linear-gradient(150deg,#04211C,#104238 55%,#E4EE2D)",
 caption:"Confraternização da empresa com experiência completa 🥂",cover:"covers/2027-01-13-corporativo.svg",slides:["covers/2027-01-13-corporativo.svg"],canva:"https://www.canva.com/d/ojBz5tgoLtYTmJt"},
{id:"2027-01-15-formatura",date:"2027-01-15",title:"Formatura",emoji:"🎓",col:"Ideia",bg:"linear-gradient(150deg,#0d1b4c,#2456a6 55%,#9fd8ff)",
 caption:"Formatura merece registro à altura 🎓",cover:"covers/2027-01-15-formatura.svg",slides:["covers/2027-01-15-formatura.svg"],canva:"https://www.canva.com/d/bFN_mHOmqGuKiZ2"},
{id:"2027-01-20-feedback",date:"2027-01-20",title:"Feedback",emoji:"💚",col:"Ideia",bg:"linear-gradient(150deg,#2d4a00,#6a9a00 55%,#E4EE2D)",
 caption:"Quem viveu, recomenda 💚",cover:"covers/2027-01-20-feedback.svg",slides:["covers/2027-01-20-feedback.svg"],canva:"https://www.canva.com/d/Z3gwwY56Pj53vpc"},
{id:"2027-01-22-adicionais",date:"2027-01-22",title:"Adicionais",emoji:"🎁",col:"Ideia",bg:"linear-gradient(150deg,#4a1a00,#c25e00 55%,#ffd23f)",
 caption:"Scrapbook, fotoímã e moldura 3D pra levar pra casa 🎁",cover:"covers/2027-01-22-adicionais.svg",slides:["covers/2027-01-22-adicionais.svg"],canva:"https://www.canva.com/d/4QGeThBddBvZ8xi"},
{id:"2027-01-27-bastidores",date:"2027-01-27",title:"Bastidores",emoji:"📸",col:"Ideia",bg:"linear-gradient(150deg,#111,#3a3a3a 55%,#E4EE2D)",
 caption:"Bastidores de um evento Insta Totem 📸",cover:"covers/2027-01-27-bastidores.svg",slides:["covers/2027-01-27-bastidores.svg"],canva:"https://www.canva.com/d/W65z-RZi3MDydFZ"},
{id:"2027-01-29-orcamento",date:"2027-01-29",title:"Orçamento",emoji:"📲",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E4EE2D)",
 caption:"Data aberta? Pede orçamento no WhatsApp 📲",cover:"covers/2027-01-29-orcamento.svg",slides:["covers/2027-01-29-orcamento.svg"],canva:"https://www.canva.com/d/rXVFYVrCrSH1oK2"},
];

// Published posts, newest first (dates read from the Instagram post codes, São Paulo time).
const TOTEM_POSTS=[
{code:"DhQUGJPm-eP",type:"p",title:"Feedback",icon:"♥",value:11,date:"2026-12-22",cover:""},
{code:"DhGsBcroXxC",type:"reel",title:"Confraternização",icon:"▶",value:155,date:"2026-12-18",cover:""},
{code:"DhBqTM3odsu",type:"reel",title:"XV Lívia",icon:"▶",value:284,date:"2026-12-16",cover:""},
{code:"DgyLAkCE41B",type:"p",title:"Adicionais",icon:"♥",value:13,date:"2026-12-10",cover:""},
{code:"Dgdk_yQoSIM",type:"reel",title:"XV Lara",icon:"▶",value:698,date:"2026-12-02",cover:""},
{code:"DgQq-wBm6pU",type:"p",title:"Totem",icon:"♥",value:13,date:"2026-11-27",cover:""},
{code:"DgI80jPIPxW",type:"reel",title:"Evento",icon:"▶",value:263,date:"2026-11-24",cover:""},
{code:"Df8Bnkjop0G",type:"reel",title:"Evento",icon:"▶",value:177,date:"2026-11-19",cover:""},
{code:"DfpzkjboVBI",type:"reel",title:"Evento",icon:"▶",value:119,date:"2026-11-12",cover:""},
{code:"DfXg4DDoOrB",type:"reel",title:"Evento",icon:"▶",value:143,date:"2026-11-05",cover:""},
{code:"DfF-5QJo1WY",type:"reel",title:"Evento",icon:"▶",value:237,date:"2026-10-29",cover:""},
{code:"Dezv5o7I79v",type:"reel",title:"Casamento",icon:"▶",value:743,date:"2026-10-22",cover:""},
];

const GIFTS_CLIENT={id:"instatotemgifts",name:"Insta Totem | Presentes Criativos",handle:"instatotemgifts",posts:23,followers:331,following:378,medianLikes:25,asOf:"2026-12-23",approver:"Gustavo",
bio:"🎨 Impressão 3D\n🎁 Polaroids, ímãs, impressão de fotos e muito mais\nAraraquara - SP\nFaça já o seu pedido! ⬇️"};
const GIFTS_PLAN=[{"id": "2027-01-05-ferias", "date": "2027-01-05", "title": "Férias", "emoji": "🏖️", "col": "Ideia", "bg": "linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)", "caption": "Férias em polaroid: suas fotos fora da galeria 🏖️ Chama no WhatsApp 📲", "cover": "covers/gifts-2027-01-05-ferias.svg", "slides": ["covers/gifts-2027-01-05-ferias.svg"], "canva": "https://www.canva.com/d/oys1d-QGmVsfHzJ"}, {"id": "2027-01-07-formatura", "date": "2027-01-07", "title": "Formatura", "emoji": "🎓", "col": "Ideia", "bg": "linear-gradient(150deg,#1a1a2e,#7b2d5b 55%,#ffb3c8)", "caption": "Lembrança de formatura pra guardar e presentear 🎓", "cover": "covers/gifts-2027-01-07-formatura.svg", "slides": ["covers/gifts-2027-01-07-formatura.svg"], "canva": "https://www.canva.com/d/wWTTjDeJbgqutLx"}, {"id": "2027-01-12-fotoima", "date": "2027-01-12", "title": "Foto-ímã", "emoji": "🧲", "col": "Produzindo", "bg": "linear-gradient(150deg,#04211C,#104238 55%,#E4EE2D)", "caption": "Foto-ímã direto pra geladeira 🧲", "cover": "covers/gifts-2027-01-12-fotoima.svg", "slides": ["covers/gifts-2027-01-12-fotoima.svg"], "canva": "https://www.canva.com/d/tmBYMmOjYFOsVzF"}, {"id": "2027-01-14-polaroid", "date": "2027-01-14", "title": "Polaroid", "emoji": "📸", "col": "Produzindo", "bg": "linear-gradient(150deg,#0d1b4c,#2456a6 55%,#9fd8ff)", "caption": "Pack polaroid: da galeria pra casa 📸", "cover": "covers/gifts-2027-01-14-polaroid.svg", "slides": ["covers/gifts-2027-01-14-polaroid.svg"], "canva": "https://www.canva.com/d/MURtooCidojIAFe"}, {"id": "2027-01-19-3d", "date": "2027-01-19", "title": "3D", "emoji": "🖨️", "col": "Ideia", "bg": "linear-gradient(150deg,#2d4a00,#6a9a00 55%,#E4EE2D)", "caption": "Impressão 3D personalizada por encomenda 🖨️", "cover": "covers/gifts-2027-01-19-3d.svg", "slides": ["covers/gifts-2027-01-19-3d.svg"], "canva": "https://www.canva.com/d/HTkjw8uh7LhXlBU"}, {"id": "2027-01-21-prova", "date": "2027-01-21", "title": "Prova", "emoji": "💚", "col": "Ideia", "bg": "linear-gradient(150deg,#4a1a00,#c25e00 55%,#ffd23f)", "caption": "Quem recebeu, amou: presente com memória 💚", "cover": "covers/gifts-2027-01-21-prova.svg", "slides": ["covers/gifts-2027-01-21-prova.svg"], "canva": "https://www.canva.com/d/GdQ6VHMfhGQencs"}, {"id": "2027-01-26-aulas", "date": "2027-01-26", "title": "Volta às aulas", "emoji": "🎒", "col": "Ideia", "bg": "linear-gradient(150deg,#111,#3a3a3a 55%,#E4EE2D)", "caption": "Volta às aulas com foto-ímã e polaroid 🎒", "cover": "covers/gifts-2027-01-26-aulas.svg", "slides": ["covers/gifts-2027-01-26-aulas.svg"], "canva": "https://www.canva.com/d/2K2I9Etms-cytVl"}, {"id": "2027-01-28-orcamento", "date": "2027-01-28", "title": "Orçamento", "emoji": "📲", "col": "Ideia", "bg": "linear-gradient(150deg,#04211C,#076653 55%,#E4EE2D)", "caption": "Quer presentear? Pede orçamento no WhatsApp 📲", "cover": "covers/gifts-2027-01-28-orcamento.svg", "slides": ["covers/gifts-2027-01-28-orcamento.svg"], "canva": "https://www.canva.com/d/IEa4e5Je6lMpYRS"}];
const GIFTS_POSTS=[{"code": "DgtInY7BP0O", "type": "reel", "title": "Impressora 3D a todo vapor no Natal", "icon": "▶", "value": null, "date": "2026-12-08", "cover": ""}, {"code": "DgTcHuVByX3", "type": "reel", "title": "Amigo Secreto pra quem ama futebol", "icon": "▶", "value": null, "date": "2026-11-28", "cover": ""}, {"code": "DgGeDzTpdGP", "type": "reel", "title": "Natal tricô impresso em 3D", "icon": "▶", "value": null, "date": "2026-11-23", "cover": ""}, {"code": "Df5lSE7B-h3", "type": "reel", "title": "Se ele soubesse, tinha chegado mais cedo", "icon": "▶", "value": null, "date": "2026-11-18", "cover": ""}, {"code": "DXW9LWziWV8", "type": "reel", "title": "Desenhos do filho eternizados", "icon": "▶", "value": null, "date": "2026-04-20", "cover": ""}, {"code": "DXDLCszjarw", "type": "reel", "title": "Bottons magnéticos na feirinha", "icon": "▶", "value": null, "date": "2026-04-12", "cover": ""}, {"code": "DWzAeVVBhFm", "type": "reel", "title": "Caixas de chocolate de Páscoa", "icon": "▶", "value": null, "date": "2026-04-06", "cover": ""}, {"code": "DWZ9EtYBZmy", "type": "reel", "title": "Caixa de chocolate pra Páscoa", "icon": "▶", "value": null, "date": "2026-03-27", "cover": ""}, {"code": "DWSOKIDDZhS", "type": "reel", "title": "Bottons personalizados de Páscoa", "icon": "▶", "value": null, "date": "2026-03-24", "cover": ""}, {"code": "DWFP8u8BC5l", "type": "reel", "title": "Detalhes dos foto-ímãs", "icon": "▶", "value": null, "date": "2026-03-19", "cover": ""}, {"code": "DVwtBajlpa1", "type": "p", "title": "O que saber sobre os produtos", "icon": "♥", "value": null, "date": "2026-03-11", "cover": ""}, {"code": "DVqzUSPDRKd", "type": "p", "title": "Presentes DIY com polaroids", "icon": "♥", "value": null, "date": "2026-03-09", "cover": ""}, {"code": "DVoRf6QjaZW", "type": "p", "title": "Feliz Dia das Mulheres", "icon": "♥", "value": null, "date": "2026-03-08", "cover": ""}, {"code": "DVj_MbrDfyO", "type": "reel", "title": "Como nasce um foto-ímã", "icon": "▶", "value": null, "date": "2026-03-06", "cover": ""}, {"code": "DVggv7JDXZ7", "type": "reel", "title": "Memórias pro Dia das Mulheres", "icon": "▶", "value": 1289, "date": "2026-03-05", "cover": ""}, {"code": "DVY1Oa4DWeD", "type": "p", "title": "Momentos eternizados na geladeira", "icon": "♥", "value": 28, "date": "2026-03-02", "cover": ""}, {"code": "DVPQICLkh4v", "type": "reel", "title": "Ímãs na Feira de Extensão do IQ", "icon": "▶", "value": 1085, "date": "2026-02-26", "cover": ""}, {"code": "DVKE5hSkm23", "type": "p", "title": "Polaroid clássica 9x7cm", "icon": "♥", "value": 29, "date": "2026-02-24", "cover": ""}, {"code": "DVJWhrvDes8", "type": "p", "title": "Mini polaroids queridinhas", "icon": "♥", "value": 19, "date": "2026-02-24", "cover": ""}, {"code": "DVHsB76jckL", "type": "p", "title": "Grandes momentos em 5x5cm", "icon": "♥", "value": null, "date": "2026-02-23", "cover": ""}, {"code": "DU_0MgOEovc", "type": "reel", "title": "Memórias direto pra geladeira", "icon": "▶", "value": 1289, "date": "2026-02-20", "cover": ""}, {"code": "DUrhdzDjZ_h", "type": "p", "title": "Memórias de formatura", "icon": "♥", "value": 25, "date": "2026-02-12", "cover": ""}, {"code": "DUq8NHOkt_f", "type": "p", "title": "Da galeria do celular pra casa", "icon": "♥", "value": 29, "date": "2026-02-12", "cover": ""}];
// Owen app dropdown profiles — João Fued Psi + SysMap. Extracted 2026-12-23,
// nothing published/sent. João Fued is on André's skip-prospecting list:
// data only, no outreach.
// Sources: Instagram connector live read 2026-12-23 ~17:33 America/Sao_Paulo
// (profile + posts, via linked @owenstrategy); existing site data in
// ~/workspace/proactivity/owen-insta-editorial-23-12/push-src/joaofuedpsi/
// and .../push-src/sysmap/ (January drafts, approver state).
// Unknown numbers are null; none invented.
// posts[]: newest 12 own-author posts, newest first; collabs authored by
// other accounts excluded (Fued: @unibasquete/@guzinpenna etc.; SysMap:
// @triggolabs reel). type "reel" value = public play_count (Views);
// type "p" value = likes (null = likes not returned/hidden).
// Post dates are connector dates (naive, not SP-converted — site data flags
// the timezone conversion as unproven for these accounts).
// medianLikes: SysMap = median of likes over the 12 posts listed (32.5).
// Fued = null: likes were not returned for 6 of the 12 listed posts, so a
// median over the known half would misrepresent the profile.
// approver null = no named approver in sources (both: "sem prova / a nomear").
// highlights [] / cover "" = no proven highlight list or cover files extracted.
// Plan items are internal January drafts only: no final art/caption/cover,
// nothing approved, sent or scheduled. caption/cover/slides/canva empty =
// not made. col "Ideia" = board state in the site data.

const FUED={
 label:"João Fued Psi · Psicologia / Basquete",
 client:{id:"joaofuedpsi",name:"João Fued",handle:"joaofuedpsi",posts:21,followers:2716,following:1138,medianLikes:null,asOf:"2026-12-23",approver:null,
  bio:"Estudante de Psicologia Ψ\nEx atleta profissional de basquete ⛹🏻‍♂️ @universitariounijuniorcatalao ✌🏼@unibasquete 🏀"},
 // 15 January 2027 drafts from push-src/joaofuedpsi (rascunho interno —
 // a confirmar; personal account, not professional; minors in training
 // content need authorization on record, currently none).
 plan:[
  {id:"2027-01-01-fisico-arremesso",date:"2027-01-01",title:"Físico e arremesso: 7 cestas em 1 minuto",emoji:"🏀",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-05-desafio-ferias",date:"2027-01-05",title:"Desafio de férias: 50 arremessos",emoji:"🎯",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-06-core",date:"2027-01-06",title:"Core para basquete",emoji:"💪",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-08-por-que-joga",date:"2027-01-08",title:"Por que você joga basquete?",emoji:"❓",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-12-mao-fraca",date:"2027-01-12",title:"Treino de férias: mão fraca",emoji:"✋",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-13-mao-fraca-3",date:"2027-01-13",title:"Mão fraca em 3 exercícios",emoji:"🏋️",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-15-basquete-psicologia",date:"2027-01-15",title:"Do basquete profissional à Psicologia",emoji:"🧠",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-16-patrocinador-uni",date:"2027-01-16",title:"Seja patrocinador da Uni em 2027",emoji:"🤝",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-19-pais-arquibancada",date:"2027-01-19",title:"Pais na arquibancada: 3 frases que ajudam",emoji:"👨‍👩‍👧",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-20-mikan",date:"2027-01-20",title:"Mikan drill",emoji:"🏀",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-22-desafio-dupla",date:"2027-01-22",title:"Desafio da dupla: Mikan drill",emoji:"👥",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-26-volta",date:"2027-01-26",title:"Uma semana para a volta [confirmar data]",emoji:"🗓️",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-27-tripla-ameaca",date:"2027-01-27",title:"Tripla ameaça",emoji:"⚡",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-29-fisico-8-cestas",date:"2027-01-29",title:"Físico e arremesso: 8 cestas em 1 minuto",emoji:"🎯",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-30-treinar-uni",date:"2027-01-30",title:"Venha treinar na Uni [confirmar datas]",emoji:"🦅",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""}
 ],
 posts:[
  {code:"DgYzjoclWxx",type:"p",title:"Noite especial!",icon:"♥",value:209,date:"2026-11-30",cover:""},
  {code:"De-hZyNDGcY",type:"p",title:"Fim de semana de conhecimento",icon:"♥",value:169,date:"2026-10-26",cover:""},
  {code:"DbToeOEFVTY",type:"p",title:"(legenda mínima)",icon:"♥",value:null,date:"2026-07-27",cover:""},
  {code:"DaDylXViQCu",type:"reel",title:"Vídeo longo sem legenda",icon:"▶",value:811,date:"2026-06-26",cover:""},
  {code:"DaDK0ebD4jJ",type:"reel",title:"Vídeo longo sem legenda",icon:"▶",value:931,date:"2026-06-26",cover:""},
  {code:"DZv1StzjLrT",type:"p",title:"O que mais falar sobre você, Isadora?",icon:"♥",value:null,date:"2026-06-18",cover:""},
  {code:"DXmiln5kbgE",type:"p",title:"Sem roteiros, mente no lugar!",icon:"♥",value:null,date:"2026-04-26",cover:""},
  {code:"DTFxKVhFVSM",type:"p",title:"🦅",icon:"♥",value:236,date:"2026-01-04",cover:""},
  {code:"DSc4b-0ERbM",type:"p",title:"Por nós",icon:"♥",value:null,date:"2025-12-19",cover:""},
  {code:"DP8-mA2jH_C",type:"p",title:"☀️🏝️💛",icon:"♥",value:null,date:"2025-10-18",cover:""},
  {code:"DPZibagkdxm",type:"reel",title:"Estamos de volta!",icon:"▶",value:8520,date:"2025-10-04",cover:""},
  {code:"DEQ_MFsNfBC",type:"p",title:"Meu Porto Seguro!",icon:"♥",value:null,date:"2024-12-31",cover:""}
 ],
 avatar:"JF",
 highlights:[]
};

const SYSMAP={
 label:"SysMap · transformação digital",
 client:{id:"sysmapsolutions",name:"SysMap",handle:"sysmapsolutions",posts:14,followers:2060,following:656,medianLikes:32.5,asOf:"2026-12-23",approver:null,
  bio:"Liderando a transformação digital e revolucionando os negócios dos nossos clientes."},
 // Only the 3 SysMap pieces from the combined SysMap+Triggo January panel
 // (push-src/sysmap); the 3 Triggo pieces belong to the Triggo profile.
 // [proposto] internal drafts, approver to name, split decision pending.
 plan:[
  {id:"2027-01-05-salesforce-atendimento",date:"2027-01-05",title:"Salesforce e o atendimento assistido",emoji:"🤖",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-12-medir-piloto",date:"2027-01-12",title:"Como medir um piloto de engenharia",emoji:"📏",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-22-jornada-backlog",date:"2027-01-22",title:"Da jornada ao backlog técnico",emoji:"🛠️",col:"Ideia",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""}
 ],
 posts:[
  {code:"DhS4tmMxbEl",type:"reel",title:"Feliz Natal",icon:"▶",value:461,date:"2026-12-23",cover:""},
  {code:"Df0J6jRRBTV",type:"p",title:"Novo capítulo do Grupo SysMap",icon:"♥",value:46,date:"2026-11-16",cover:""},
  {code:"DfUrfJbFZSp",type:"p",title:"O mercado mudou. Nós também.",icon:"♥",value:72,date:"2026-11-04",cover:""},
  {code:"DfSir-IJyjM",type:"p",title:"Algo está mudando por aqui",icon:"♥",value:33,date:"2026-11-03",cover:""},
  {code:"DfSii3ppaql",type:"p",title:"Uma nova forma de pensar, criar e entregar tecnologia",icon:"♥",value:15,date:"2026-11-03",cover:""},
  {code:"DfSidfNqNLK",type:"p",title:"Amanhã vai além de uma marca",icon:"♥",value:24,date:"2026-11-03",cover:""},
  {code:"DdN3od1KU6y",type:"p",title:"Dia do Programador",icon:"♥",value:32,date:"2026-09-13",cover:""},
  {code:"DYVF95gxS6C",type:"reel",title:"AgentForce World Tour 2026 (resumo)",icon:"▶",value:1525,date:"2026-05-14",cover:""},
  {code:"DYStU-sFd4z",type:"p",title:"Estamos no Agentforce",icon:"♥",value:129,date:"2026-05-13",cover:""},
  {code:"DYSQlhvqWqG",type:"reel",title:"Agentforce — palco Theater 2",icon:"▶",value:1845,date:"2026-05-13",cover:""},
  {code:"DYR-9FkqYar",type:"p",title:"O futuro já está em processo de inicialização",icon:"♥",value:13,date:"2026-05-13",cover:""},
  {code:"DYR-Dx6K4Cn",type:"p",title:"O futuro já está em processo de inicialização",icon:"♥",value:28,date:"2026-05-13",cover:""}
 ],
 avatar:"SM",
 highlights:[]
};

// Owen app dropdown profiles — Triggo (TriggoLabs) + Paze (Augusto Paze).
// Real data only, read 2026-12-23 (America/Sao_Paulo) via Instagram connector
// through linked @owenstrategy; cross-checked against
// ~/workspace/proactivity/owen-insta-editorial-23-12/08-batch-e.md (Triggo
// @triggolabs, Jan plan) and ~/workspace/owen/levantamento-owen-08-12.md +
// ~/memory/topics/owen-clients-prospecting.md (Paze portfolio/pilot, R$0).
// posts[]: newest 12 own-author posts, newest first. value = views (reel)
// or likes (p). cover "" = no cover file extracted. medianLikes = median of
// likes over the 12 posts listed. highlights [] = highlight titles were not
// returned by the connector (only story items), so none are invented.
// approver null = no named approver in sources (Triggo: "approvers to name";
// Paze: Isadora validates scripts, Augusto is contact — approver unconfirmed).
// Paze identity: @augustopaze "Augusto Paze | Direito do Agro" (matches the
// DM chat name in memory; bio links @pazeadvogados, 66 posts / 626 followers
// / 184 following on 2026-12-23 — the office profile, not used here).
// Collab posts authored by @pazeadvogados were excluded from PAZE.posts.
// PAZE.plan [] = no January titles in sources (33 scripts to Dec 15, titles
// not in the files searched); nothing invented.

const TRIGGO={
 label:"TriggoLabs · transformação digital",
 client:{id:"triggolabs",name:"TriggoLabs",handle:"triggolabs",posts:371,followers:551,following:229,medianLikes:2,asOf:"2026-12-23",approver:null,
  bio:"Por excelência uma empresa viva, mutante, que se reinventa e evolui. Trabalhamos com transformação - digital📱, analógica🛒 e de comportamento 🧬"},
 // January 2027 pieces already drafted in the SysMap+Triggo panel
 // (data-plano.js, per 08-batch-e.md): internal draft, no final art/caption/
 // cover yet, approver to name. caption/cover/slides/canva empty = not made.
 plan:[
  {id:"2027-01-08-confianca-atendimento",date:"2027-01-08",title:"Como testar a confiança no atendimento",emoji:"🧠",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-15-sinistro-auto",date:"2027-01-15",title:"Sinistro de auto: a jornada por trás",emoji:"🚗",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""},
  {id:"2027-01-29-medir-lancamento",date:"2027-01-29",title:"O que medir depois de lançar",emoji:"📊",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#0a5c46 55%,#E4EE2D)",caption:"",cover:"",slides:[],canva:""}
 ],
 posts:[
  {code:"DhBfTQfvJ-h",type:"reel",title:"Parceira oficial Lovable",icon:"▶",value:309,date:"2026-12-16",cover:""},
  {code:"Df5ZHBjv3sT",type:"reel",title:"Design Day Porto Seguro",icon:"▶",value:415,date:"2026-11-18",cover:""},
  {code:"DdojMJBvcwV",type:"reel",title:"Design Day Natura",icon:"▶",value:2238,date:"2026-09-23",cover:""},
  {code:"DdN3UycPgRU",type:"p",title:"Dia do Programador",icon:"♥",value:0,date:"2026-09-13",cover:""},
  {code:"DTLYvgrFDnt",type:"p",title:"Dia da Gratidão",icon:"♥",value:0,date:"2026-01-06",cover:""},
  {code:"DSnMKIADgx2",type:"p",title:"Boas Festas",icon:"♥",value:3,date:"2025-12-23",cover:""},
  {code:"DRSOLCJDpPG",type:"p",title:"Consciência Negra",icon:"♥",value:2,date:"2025-11-20",cover:""},
  {code:"DRPPT__jlfT",type:"p",title:"Novembro Azul",icon:"♥",value:0,date:"2025-11-19",cover:""},
  {code:"DQMvALrEowQ",type:"p",title:"Outubro Rosa",icon:"♥",value:2,date:"2025-10-24",cover:""},
  {code:"DP_XTfzDo1y",type:"p",title:"TI e Inovação",icon:"♥",value:3,date:"2025-10-19",cover:""},
  {code:"DPtbnpJDMe8",type:"p",title:"Dia das Crianças",icon:"♥",value:1,date:"2025-10-12",cover:""},
  {code:"DMfhVHwvrDl",type:"reel",title:"Agilizando Sem Parar",icon:"▶",value:146,date:"2025-07-24",cover:""}
 ],
 avatar:"TL",
 highlights:[]
};

const PAZE={
 label:"Paze · Direito do Agro",
 client:{id:"augustopaze",name:"Augusto Paze | Direito do Agro",handle:"augustopaze",posts:19,followers:1743,following:1879,medianLikes:196.5,asOf:"2026-12-23",approver:null,
  bio:"🌾 Segurança jurídica e soluções estratégicas para o produtor rural.\n♟️Pós-graduando em Direito do Agronegócio e Política Agrícola.\n⚖️ @pazeadvogados"},
 plan:[],
 posts:[
  {code:"DgdK5ZSsUST",type:"reel",title:"Picanha ou carne de grilo?",icon:"▶",value:3640,date:"2026-12-02",cover:""},
  {code:"DZvedwKs_ml",type:"reel",title:"Não é fácil — agro/advocacia",icon:"▶",value:5712,date:"2026-06-18",cover:""},
  {code:"DZaK9FHjgps",type:"p",title:"Plano Safra 2026/2027",icon:"♥",value:27,date:"2026-06-10",cover:""},
  {code:"DZVEftxOxcc",type:"reel",title:"Crédito rural: detalhes do contrato",icon:"▶",value:1346,date:"2026-06-08",cover:""},
  {code:"DZI9bEiOEB6",type:"reel",title:"Barter e CPR",icon:"▶",value:1408,date:"2026-06-03",cover:""},
  {code:"DYxXQqaiTsp",type:"p",title:"Post pessoal 25/05",icon:"♥",value:244,date:"2026-05-25",cover:""},
  {code:"DLmrEHIs9WY",type:"p",title:"Aniversário (pessoal)",icon:"♥",value:334,date:"2025-07-02",cover:""},
  {code:"DKZys34NvPD",type:"p",title:"Torre Sul",icon:"♥",value:224,date:"2025-06-02",cover:""},
  {code:"DEnPDpiJP_h",type:"p",title:"Post pessoal",icon:"♥",value:169,date:"2025-01-09",cover:""},
  {code:"C7Ze8sYsxXl",type:"p",title:"365 dias (pessoal)",icon:"♥",value:331,date:"2024-05-25",cover:""},
  {code:"CnfjU89J5r9",type:"p",title:"Turistando — Olinda",icon:"♥",value:120,date:"2023-01-16",cover:""},
  {code:"CT0dnPtlpvr",type:"p",title:"Ninho das Águias",icon:"♥",value:315,date:"2021-09-14",cover:""}
 ],
 avatar:"AP",
 highlights:[]
};

// Owen app dropdown profiles — OABat + Black Finance. Extracted 2026-12-23, nothing published/sent.
// Sources: Instagram connector live read 2026-12-23 17:33 SP (profile + posts, via @owenstrategy);
// ~/workspace/owen/oab-at/ ; ~/workspace/proactivity/bf-volume-23-12-a-16-01.md ;
// ~/workspace/proactivity/bf-proof-index-22-12.md. Unknown numbers are null; none invented.
// Posts: newest first. type "reel" value = public play_count (Views); type "p" value = likes.
// medianLikes: OABat = median of all 9 published posts; Black Finance = median of the 12 posts below.
// Covers/highlights: no local cover files and no proven highlight list for either account -> "" / [].

const OABAT={
 label:"OABat · curso OAB",
 client:{id:"curso_oabat",name:"Curso OABat 🦇",handle:"curso_oabat",posts:9,followers:102,following:11,medianLikes:6,asOf:"2026-12-23",approver:"Augusto + Tarcísio",
  bio:"Um curso preparatório para a OAB um pouco diferente dos demais.\nOs estudos para o exame da ordem não precisam te esgotar.🔋\n🦇Acesse o link e garanta!"},
 // No January-dated drafts documented in ~/workspace/owen/oab-at/ (only an undated organic D1–D7
 // sequence in 05-kit-lancamento.md / 10-pacote-final-publicacao.md, not published, no dates) -> [].
 plan:[],
 posts:[
  {code:"DSC8jSjjah7",type:"p",title:"Estudar tudo em pouco tempo",icon:"♥",value:7,date:"2025-12-09",cover:""},
  {code:"DSC8P03jedW",type:"p",title:"Ética e estratégias pra prova",icon:"♥",value:4,date:"2025-12-09",cover:""},
  {code:"DSC79n7jb_K",type:"p",title:"Preparação sem desgaste",icon:"♥",value:6,date:"2025-12-09",cover:""},
  {code:"DRhm_26jRBH",type:"p",title:"Método OABat: menos matéria",icon:"♥",value:4,date:"2025-11-26",cover:""},
  {code:"DRhm7q2DX4H",type:"p",title:"Material no celular",icon:"♥",value:4,date:"2025-11-26",cover:""},
  {code:"DRhm1CSjdGx",type:"p",title:"OAB sem sofrimento",icon:"♥",value:6,date:"2025-11-26",cover:""},
  {code:"DRfYfGhEcnb",type:"p",title:"Chegou o OABat",icon:"♥",value:8,date:"2025-11-25",cover:""},
  {code:"DRfYavNkVDz",type:"p",title:"Saúde mental e aprovação",icon:"♥",value:6,date:"2025-11-25",cover:""},
  {code:"DRfYT_FkdvX",type:"p",title:"De aluno pra aluno",icon:"♥",value:6,date:"2025-11-25",cover:""}
 ],
 avatar:"OA",
 highlights:[]
};

const BLACKFINANCE={
 label:"Black Finance · PS 2027",
 client:{id:"blackfinancebrasil",name:"Black Finance",handle:"blackfinancebrasil",posts:154,followers:2724,following:240,medianLikes:78,asOf:"2026-12-23",approver:"Gabriel · André final",
  bio:"Por mais pessoas negras nos espaços de decisão.\nFormação gratuita, mentoria e conexões no mercado financeiro e corporativo."},
 // Plan = Instagram items from bf-volume-23-12-a-16-01.md (revised Dec 22, drafts only, nothing
 // published/sent/scheduled; LinkedIn repeats Wed/Fri per cadence not duplicated here).
 // Every item NOT READY per bf-proof-index-22-12.md (asset/authorization/Gabriel final pending) -> col "Em revisão".
 plan:[
  {id:"2026-12-23-mulheres",date:"2026-12-23",title:"Mulheres",emoji:"✊🏾",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"Mercado financeiro também é lugar de mulher preta protagonista. Processo Seletivo 2027 aberto. Marca uma amiga que precisa ver isso. Link na bio.",
   cover:"",slides:[],canva:"https://canva.link/ff9vq8kyl2mcutf"},
  {id:"2026-12-25-depoimentos-trio",date:"2026-12-25",title:"Depoimentos trio",emoji:"🎬",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"Quem viveu o Black Finance conta. Vinicius Fernandes (2026), Ana Beatriz Carvalho (2025) e Victor Oliveira (2026). Processo Seletivo 2027 com inscrições abertas. Link na bio.",
   cover:"",slides:[],canva:"https://canva.link/5ldviyr2ectz77m"},
  {id:"2026-12-30-retrospectiva",date:"2026-12-30",title:"Retrospectiva 2026",emoji:"🗓️",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"2026 foi ano de construir comunidade. Em 2027, a gente continua. Processo Seletivo 2027 com inscrições abertas. Link na bio.",
   cover:"",slides:[],canva:"https://canva.link/rgbeel25fcm7wqm"},
  {id:"2027-01-01-andressa",date:"2027-01-01",title:"Andressa Barreto · relato",emoji:"🎬",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"Começando o ano com quem já viveu o programa. Relatos semanais · Andressa Barreto, turma 2025. Processo Seletivo 2027 com inscrições abertas. Link na bio.",
   cover:"",slides:[],canva:""},
  {id:"2027-01-06-duvidas-ps",date:"2027-01-06",title:"Dúvidas do PS",emoji:"❓",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"Pensando em se inscrever? Começa por aqui. Ficou alguma dúvida? Deixa nos comentários. Inscrições abertas, link na bio.",
   cover:"",slides:[],canva:"https://canva.link/l4ecgpigj59ap56"},
  {id:"2027-01-08-sophia",date:"2027-01-08",title:"Sophia Schmidt · relato",emoji:"🎬",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"Relato novo, mesma comunidade. Relatos semanais · Sophia Schmidt, turma 2025. Processo Seletivo 2027 com inscrições abertas. Link na bio.",
   cover:"",slides:[],canva:""},
  {id:"2027-01-13-parceiro-temporada",date:"2027-01-13",title:"Parceiro / Temporada",emoji:"🤝🏾",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"Parceiro [condicional, autorização pendente]; fallback Temporada de estágio 2027. Processo Seletivo 2027 com inscrições abertas. Link na bio.",
   cover:"",slides:[],canva:"https://canva.link/u4hmlsj9u54g6sk"},
  {id:"2027-01-15-ana-carolina-tadeu",date:"2027-01-15",title:"Ana Carolina / Tadeu · relato",emoji:"🎬",col:"Em revisão",bg:"linear-gradient(150deg,#04211C,#076653 55%,#E3EF26)",
   caption:"História real, de quem já passou por aqui. Relatos semanais · Ana Carolina Carvalho (2026, @ a confirmar) ou Tadeu Lourenço (2026). Processo Seletivo 2027 com inscrições abertas. Link na bio.",
   cover:"",slides:[],canva:""}
 ],
 // Latest proven post: Jean reel DhGxV_ghlqk, 2026-12-18 (live 2026-12-23: 3,436 views / 154 likes).
 posts:[
  {code:"DhGxV_ghlqk",type:"reel",title:"Jean Gonçalves · relato",icon:"▶",value:3436,date:"2026-12-18",cover:""},
  {code:"Dgz2V7-m1kL",type:"p",title:"Resultados turma 2025",icon:"♥",value:158,date:"2026-12-11",cover:""},
  {code:"Dgc1nVKlR5j",type:"p",title:"PS 2027 inscrições abertas",icon:"♥",value:36,date:"2026-12-02",cover:""},
  {code:"DgKoa3QhiHg",type:"reel",title:"Como se inscrever no PS 2027",icon:"▶",value:669,date:"2026-11-25",cover:""},
  {code:"DgINcgUDMPY",type:"p",title:"Inscrições abertas · passo a passo",icon:"♥",value:124,date:"2026-11-24",cover:""},
  {code:"DgD-MarCIl7",type:"reel",title:"Gabriel · parte 5",icon:"▶",value:1159,date:"2026-11-22",cover:""},
  {code:"DgD9sBWO1gM",type:"reel",title:"Gabriel · parte 4",icon:"▶",value:1665,date:"2026-11-22",cover:""},
  {code:"DgD9DQFw5r-",type:"reel",title:"Evolução da remuneração",icon:"▶",value:4329,date:"2026-11-22",cover:""},
  {code:"DgD8jL0CvdW",type:"reel",title:"Diversidade nos bancos",icon:"▶",value:2413,date:"2026-11-22",cover:""},
  {code:"DgD75g4ixwT",type:"reel",title:"Gabriel na CNN Brasil",icon:"▶",value:3660,date:"2026-11-22",cover:""},
  {code:"Df-9gZrjDJk",type:"p",title:"Consciência Negra",icon:"♥",value:89,date:"2026-11-20",cover:""},
  {code:"DfkgAOKgRbK",type:"p",title:"Visita à Macquarie",icon:"♥",value:54,date:"2026-11-10",cover:""}
 ],
 avatar:"BF",
 highlights:[]
};

window.PROFILES={
 totem:{brand:"InstaTotem",label:"InstaTotem",client:TOTEM_CLIENT,plan:TOTEM_PLAN,posts:TOTEM_POSTS,avatar:"IT",highlights:[["📸","Eventos"],["💍","Casamentos"],["👑","XV"],["🥂","Corporativo"]]},
 gifts:{brand:"InstaGifts",label:"InstaGifts",client:GIFTS_CLIENT,plan:GIFTS_PLAN,posts:GIFTS_POSTS,avatar:"IG",highlights:[["🎁","Presentes"],["📸","Polaroid"],["🧲","Foto-ímã"],["🖨️","3D"]]},
 fued:{brand:"Fued Psi",...FUED},
 sysmap:{brand:"SysMap",...SYSMAP},
 triggo:{brand:"Triggo",...TRIGGO},
 paze:{brand:"Paze",...PAZE},
 oabat:{brand:"OABat",...OABAT},
 blackfinance:{brand:"Black Finance",...BLACKFINANCE}
};
window.CLIENT=TOTEM_CLIENT;window.PLAN=TOTEM_PLAN;window.POSTS=TOTEM_POSTS;
