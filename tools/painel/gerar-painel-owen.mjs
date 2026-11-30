// Gerador do Painel Owen: lê tools/painel/dados/<slug>.json e tools/painel/snapshots/<slug>-<data>.json
// e escreve <slug>/index.html e <slug>/phone.html na raiz do repositório (ou em --out <pasta>).
// painel-owen.css, painel-owen.js e materiais/ ficam na raiz do repositório e são a fonte única.
// Uso:  node tools/painel/gerar-painel-owen.mjs [slug ...] [--out <pasta>]
// Depois: python tools/painel/gerar-og.py   (cria <slug>/og.png)  e  node tools/painel/verificar.mjs
// Origem: 28.11 (Painel Owen). 30.11: noindex, og:*, botão no hero (direct do Instagram; WhatsApp com canal: whatsapp).
// 30.11 noite: layout "v2" (dados com "layout": "v2"): topo curto, 3 coisas para fazer, calendário de dezembro, achados e fecho.
// Páginas sem "layout" seguem o desenho antigo (Agropesca e Geovana, já enviadas, ficam byte a byte iguais).
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const tools = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(tools, '..', '..');
const SITE = 'https://andreyurima.github.io/owen-site/';
// Contato da Owen já publicado no site (index.html da raiz: rodapé, JSON-LD e links wa.me). verificar.mjs confere os dois.
const WA = '5511927515032';
// Direct do Instagram da Owen (link oficial ig.me).
const IG_DM = 'https://ig.me/m/owenstrategy';
const BLACK_FRIDAY = /black\s*friday|\bBF\b/i;

const args = process.argv.slice(2);
const outArg = args.indexOf('--out');
if (outArg !== -1 && (!args[outArg + 1] || args[outArg + 1].startsWith('--'))) {
  throw new Error('Informe um diretório depois de --out.');
}
const output = path.resolve(outArg === -1 ? repo : args[outArg + 1]);
const selected = args.filter((value, index) => outArg === -1 || ![outArg, outArg + 1].includes(index));
const files = selected.length ? selected.map(slug => slug + '.json') : (await readdir(path.join(tools, 'dados'))).filter(name => name.endsWith('.json'));

const readJson = async file => JSON.parse((await readFile(file, 'utf8')).replace(/^﻿/, ''));
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const date = value => value.slice(8, 10) + '/' + value.slice(5, 7);
const kpis = [['Seguidores','seguidores'],['Publicações','posts_total'],['Seguindo','seguindo']];
const value = (snapshot, key) => escape(snapshot[key] || '—');
// encodeURIComponent deixa !'()* sem codificar; o botão da Agropesca em produção usa %21.
const encode = text => encodeURIComponent(text).replace(/[!'()*]/g, char => '%' + char.charCodeAt(0).toString(16).toUpperCase());
const robots = '<meta name="robots" content="noindex, nofollow">';

function html(title, relative, head, body, className = '') {
  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' + robots + '<meta name="viewport" content="width=device-width, initial-scale=1"><title>'
    + escape(title) + '</title>' + head + '<link rel="stylesheet" href="' + relative + 'painel-owen.css"></head><body class="' + className + '">' + body + '</body></html>';
}

function openGraph({ slug, name, goal }) {
  const url = SITE + slug + '/';
  const image = SITE + slug + '/og.png';
  const title = name + ' · Plano de dezembro · Owen';
  const description = 'Plano de dezembro da Owen para ' + name + ': ' + goal;
  return '<meta name="description" content="' + escape(description) + '">'
    + '<meta property="og:type" content="website"><meta property="og:site_name" content="Owen"><meta property="og:locale" content="pt_BR">'
    + '<meta property="og:title" content="' + escape(title) + '">'
    + '<meta property="og:description" content="' + escape(description) + '">'
    + '<meta property="og:url" content="' + url + '">'
    + '<meta property="og:image" content="' + image + '">'
    + '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
    + '<meta property="og:image:alt" content="' + escape('Owen · plano de dezembro de ' + name) + '">'
    + '<meta name="twitter:card" content="summary_large_image">';
}

function renderPhone(data, snapshot) {
  const stats = kpis.map(([label, key]) => '<span><strong>' + value(snapshot, key) + '</strong> ' + label.toLowerCase() + '</span>').join('');
  const feed = (snapshot.posts ?? []).slice(0, 9).map(post =>
    '<article><span>' + escape(post.d) + ' · ' + escape(post.f) + '</span><strong>' + escape(post.t || 'Publicação') + '</strong></article>').join('');
  return html('Perfil de ' + data.name, '../', '', '<main class="phone"><div class="phone-top"><span>Instagram</span><span>@' + escape(data.slug)
    + '</span></div><div class="profile"><h1>' + escape(snapshot.nome || data.name) + '</h1><p>'
    + (snapshot.bio ?? []).map(escape).join('<br>') + '</p><div class="phone-stats">' + stats
    + '</div></div><div class="feed">' + feed + '</div></main>', 'phone-body');
}

function renderPage(data, snapshot) {
  const { slug, name, goal, diagnosis, metric, diagnosisDate, snapshotDate, calendar, materials = [] } = data;
  const profileUrl = 'https://www.instagram.com/' + encodeURIComponent(slug) + '/';
  const ctaText = data.cta || 'Oi, Owen! Vim pelo plano de dezembro de ' + name + '.';
  // 30.11 noite: o WhatsApp da Owen está restrito; o botão leva ao direct do @owenstrategy. 'canal: whatsapp' nos dados mantém o wa.me.
  const cta = data.canal === 'whatsapp'
    ? '<a class="cta" href="https://wa.me/' + WA + '?text=' + encode(ctaText) + '">Conversar com a Owen no WhatsApp</a>'
    : '<a class="cta" href="' + IG_DM + '">Responder à Owen no Instagram</a>';
  const sections = [['redes','Redes'], ['planejamento','Planejamento'], ['analise','Status e análise']];
  if (materials.length) sections.push(['materiais','Materiais']);
  const nav = sections.map(([id, label], index) => '<button type="button" role="tab" id="tab-' + id + '" aria-controls="' + id
    + '" aria-selected="' + (index === 0) + '" tabindex="' + (index === 0 ? 0 : -1) + '">' + label + '</button>').join('');
  const panel = (id, contents) => '<section class="panel" id="' + id + '" role="tabpanel" aria-labelledby="tab-' + id + '"' + (id === 'redes' ? '' : ' hidden') + '>' + contents + '</section>';
  const numbers = kpis.map(([label, key]) => '<div class="kpi"><strong>' + value(snapshot, key) + '</strong><span>' + label + '</span></div>').join('');
  const recent = (snapshot.posts ?? []).slice(0, 4).map(post => '<li><time>' + escape(post.d) + '</time><span>'
    + escape(post.t || 'Publicação') + '</span><span>' + (Number.isFinite(post.l) ? post.l + ' curtidas' : '—') + '</span></li>').join('');
  const ideas = calendar.map(({date: when, format, title, brief}) => '<details><summary><time datetime="' + when + '">' + date(when)
    + '</time><span class="format">' + escape(format) + '</span>' + escape(title) + '</summary><p>' + escape(brief) + '</p></details>').join('');
  const art = materials.map((item, index) => {
    const file = '../materiais/' + encodeURIComponent(item.file);
    return '<article class="card material"><h3>' + escape(item.name) + '</h3><figure><img src="' + file + '" alt="' + escape(item.alt)
      + '" width="1080" height="1350"></figure><p id="legenda-' + index + '">' + escape(item.caption) + '</p><div class="actions"><a download href="'
      + file + '">Baixar PNG</a><a href="' + escape(item.canva) + '">Abrir no Canva</a><button type="button" data-copy="legenda-' + index + '">Copiar legenda</button></div></article>';
  }).join('');
  return html(name + ' · Painel Owen', '../', openGraph(data),
    '<header class="top"><div class="top-inner"><div class="brand"><span>O</span>Painel Owen</div><nav role="tablist" aria-label="Seções do painel">' + nav + '</nav></div></header>'
    + '<main><header class="hero"><div><p class="period">30 nov – 31 dez 2026</p><h1>' + escape(name) + '</h1><p>' + escape(goal)
    + '</p>' + cta + '</div><div class="hero-side"><strong>Como medir</strong><p>' + escape(metric) + '</p></div></header>'
    + panel('redes','<div class="panel-intro"><h2>Redes</h2></div><div class="social"><iframe src="phone.html" title="Retrato do perfil público no Instagram"></iframe>'
    + '<div class="social-data"><article class="card"><div class="kpis">' + numbers + '</div><small class="source">Leitura pública em ' + date(snapshotDate)
    + '/2026 · <a href="' + profileUrl + '">Instagram @' + escape(slug) + '</a></small></article><article class="card"><h3>Publicações da amostra</h3><ul class="recent">' + recent
    + '</ul></article></div></div>')
    + panel('planejamento','<div class="panel-intro"><h2>Planejamento de dezembro</h2><p class="muted">Pautas propostas para revisão. Abra uma data para ver o briefing.</p></div><div class="calendar">' + ideas + '</div>')
    + panel('analise','<div class="panel-intro"><h2>Status e análise</h2></div><div class="cards"><article class="card"><h3>Próximo ajuste</h3><p>' + escape(diagnosis)
    + '</p><small class="source">Fonte · leitura e retorno Owen, ' + escape(diagnosisDate) + '</small></article><article class="card"><h3>Esteira do post</h3><p>Etapa atual · pauta proposta</p>'
    + '<ol><li>Validar pauta e canal com a equipe.</li><li>Produzir a peça e revisar a legenda.</li><li>Aprovar antes de agendar.</li><li>Registrar link e resultado após publicar.</li></ol></article></div>')
    + (art ? panel('materiais','<div class="panel-intro"><h2>Materiais</h2></div><div class="cards">' + art + '</div>') : '')
    + '</main><script src="../painel-owen.js" defer></script>');
}


const WEEKDAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const weekday = value => WEEKDAYS[new Date(value + 'T12:00:00Z').getUTCDay()];

// Layout v2: mobile primeiro, sem abas e sem parágrafo longo no topo.
function renderPageV2(data, snapshot) {
  const { slug, name, goal, tres, calendar, achados, medir, snapshotDate } = data;
  const profileUrl = 'https://www.instagram.com/' + encodeURIComponent(slug) + '/';
  const cta = '<a class="cta" href="' + IG_DM + '">Fale com a Owen no Instagram</a>';
  const three = tres.map((item, index) => '<li class="step"><span class="num" aria-hidden="true">' + (index + 1) + '</span><div><h3>' + escape(item.titulo)
    + '</h3><p>' + escape(item.linha) + '</p></div></li>').join('');
  const days = calendar.map(({date: when, format, title, brief, legenda}) => '<details><summary><span class="when"><time datetime="' + when + '">' + date(when)
    + '</time> ' + weekday(when) + '</span><span class="what">' + escape(title) + '</span><span class="format">' + escape(format) + '</span></summary><p>' + escape(brief) + '</p>'
    + (legenda ? '<p class="caption"><strong>Legenda sugerida</strong> ' + escape(legenda) + '</p>' : '') + '</details>').join('');
  const groups = achados.map(group => '<article class="card find"><h3>' + escape(group.titulo) + '</h3><ul>'
    + group.itens.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul></article>').join('');
  const numbers = kpis.map(([label, key]) => '<div class="kpi"><strong>' + value(snapshot, key) + '</strong><span>' + label + '</span></div>').join('');
  return html(name + ' · Owen', '../', openGraph(data),
    '<header class="top"><div class="top-inner"><div class="brand"><span>O</span>Owen</div></div></header>'
    + '<main class="v2"><header class="hero"><div><p class="period">Plano de dezembro</p><h1>' + escape(name) + '</h1><p class="lead">' + escape(goal)
    + '</p>' + cta + '</div></header>'
    + '<section class="block" id="tres"><h2>3 coisas para fazer em dezembro</h2><ol class="steps">' + three + '</ol></section>'
    + '<section class="block" id="calendario"><h2>Calendário de dezembro</h2><p class="muted">Toque numa data para ver o que postar.</p><div class="calendar">' + days + '</div></section>'
    + '<section class="block" id="achados"><h2>O que a gente viu</h2><div class="finds">' + groups + '</div><div class="card measure"><h3>Como medir</h3><p>' + escape(medir) + '</p></div>'
    + '<div class="card"><div class="kpis">' + numbers + '</div><small class="source">Leitura pública do Instagram em ' + date(snapshotDate)
    + '/2026 · <a href="' + profileUrl + '">@' + escape(slug) + '</a> · <a href="phone.html">ver o retrato do perfil</a></small></div></section>'
    + '<section class="block close" id="fecho"><h2>Ficou alguma dúvida?</h2><p>A gente ajuda com qualquer coisa de marketing e de estratégia de crescimento da sua empresa.</p>'
    + '<a class="cta" href="' + IG_DM + '">Fale com a Owen no Instagram</a></section></main>');
}

const pages = [];
for (const file of files) {
  if (!/^[\w.-]+\.json$/.test(file)) throw new Error('Nome de entrada inválido: ' + file);
  const data = await readJson(path.join(tools, 'dados', file));
  const v2 = data.layout === 'v2';
  if (data.slug + '.json' !== file || !/^[a-z0-9][a-z0-9_.-]+$/.test(data.slug)
      || (!v2 && (data.calendar?.at(0)?.date !== '2026-11-30' || data.calendar?.at(-1)?.date !== '2026-12-31'))
      || (v2 && (!/^2026-12-\d\d$/.test(data.calendar?.at(0)?.date) || data.calendar.at(-1).date > '2026-12-31'))
      || !data.calendar.every((item, index) => /^\d{4}-\d{2}-\d{2}$/.test(item.date)
          && (!index || item.date > data.calendar[index - 1].date) && item.format && item.title && item.brief)) {
    throw new Error('Rota ou calendário inválido em ' + file);
  }
  if (v2) {
    if (data.tres?.length !== 3 || !data.tres.every(item => item.titulo && item.linha) || !data.goal || data.goal.split(/\s+/).length > 13
        || !data.achados?.length || !data.medir) throw new Error('Dados v2 incompletos em ' + file);
  }
  const planText = [data.goal, data.diagnosis, data.metric, data.medir, ...(data.tres ?? []).flatMap(item => [item.titulo, item.linha]),
    ...(data.achados ?? []).flatMap(group => [group.titulo, ...group.itens]), ...data.calendar.flatMap(item => [item.title, item.brief, item.legenda])].join(' ');
  if (BLACK_FRIDAY.test(planText)) throw new Error('Pauta de Black Friday em ' + file);
  const snapshot = await readJson(path.join(tools, 'snapshots', data.slug + '-' + data.snapshotDate + '.json'));
  for (const item of data.materials ?? []) {
    if (!/^[a-z0-9-]+\.png$/.test(item.file) || !/^https:\/\/canva\.link\/[a-z0-9]+$/i.test(item.canva)) {
      throw new Error('Material inválido em ' + file);
    }
    await stat(path.join(repo, 'materiais', item.file));
  }
  pages.push({ data, page: (v2 ? renderPageV2 : renderPage)(data, snapshot), phone: renderPhone(data, snapshot) });
}

for (const { data, page, phone } of pages) {
  const target = path.join(output, data.slug);
  await mkdir(target, { recursive: true });
  await Promise.all([
    writeFile(path.join(target, 'index.html'), page),
    writeFile(path.join(target, 'phone.html'), phone)
  ]);
}
console.log(pages.length + ' painéis gerados em ' + output);
