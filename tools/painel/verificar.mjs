// Checagem dos painéis gerados. Uso: node tools/painel/verificar.mjs
// Falha (exit 1) se alguma página não cumprir: noindex, og:*, og.png 1200x630, 1 botão no hero (direct ig.me da Owen,
// ou wa.me/55 com o número do site quando os dados têm canal: whatsapp),
// datas 30/11 a 31/12, nenhuma pauta de Black Friday e links internos existentes.
// Páginas com "layout": "v2" (30.11 noite) também exigem: topo curto (frase de até 13 palavras), "3 coisas para fazer em dezembro"
// com 3 cartões, calendário só de dezembro, fecho com o mesmo botão e nenhum script.
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://andreyurima.github.io/owen-site/';
const errors = [];
const fail = (page, message) => errors.push(page + ': ' + message);
const exists = async file => stat(file).then(() => true, () => false);

const siteHome = await readFile(path.join(repo, 'index.html'), 'utf8');
const siteNumbers = [...new Set([...siteHome.matchAll(/wa\.me\/(\d+)/g)].map(match => match[1]))];
if (siteNumbers.length !== 1) throw new Error('index.html da raiz deve ter um único número wa.me; achei: ' + siteNumbers.join(', '));
const WA = siteNumbers[0];
if (!/^55\d{10,11}$/.test(WA)) throw new Error('Número do site sem 55 ou fora do formato: ' + WA);

const slugs = (await readdir(path.join(repo, 'tools', 'painel', 'dados'))).filter(name => name.endsWith('.json')).map(name => name.slice(0, -5)).sort();
const report = [];

for (const slug of slugs) {
  const index = await readFile(path.join(repo, slug, 'index.html'), 'utf8');
  const phone = await readFile(path.join(repo, slug, 'phone.html'), 'utf8');
  const robots = '<meta name="robots" content="noindex, nofollow">';
  if (!index.includes(robots)) fail(slug + '/index.html', 'sem noindex, nofollow');
  if (!phone.includes(robots)) fail(slug + '/phone.html', 'sem noindex, nofollow');

  const meta = property => index.match(new RegExp('<meta property="' + property + '" content="([^"]*)">'))?.[1];
  for (const property of ['og:title', 'og:description', 'og:url', 'og:image']) if (!meta(property)) fail(slug, 'falta ' + property);
  if (meta('og:url') !== SITE + slug + '/') fail(slug, 'og:url inesperado: ' + meta('og:url'));
  if (meta('og:image') !== SITE + slug + '/og.png') fail(slug, 'og:image inesperado: ' + meta('og:image'));
  if (!/<meta name="twitter:card" content="summary_large_image">/.test(index)) fail(slug, 'sem twitter:card');

  const ogFile = path.join(repo, slug, 'og.png');
  let size = '—';
  if (!(await exists(ogFile))) fail(slug, 'og.png não existe');
  else {
    const head = await readFile(ogFile);
    const ok = head.subarray(1, 4).toString() === 'PNG';
    const width = head.readUInt32BE(16), height = head.readUInt32BE(20);
    size = width + 'x' + height;
    if (!ok || width !== 1200 || height !== 630) fail(slug, 'og.png não é PNG 1200x630 (' + size + ')');
  }

  const dados = JSON.parse((await readFile(path.join(repo, 'tools', 'painel', 'dados', slug + '.json'), 'utf8')).replace(/^﻿/, ''));
  const waLinks = [...index.matchAll(/href="https:\/\/wa\.me\/(\d+)\?text=([^"]+)"/g)];
  const v2 = dados.layout === 'v2';
  const heroHtml = index.match(/<header class="hero">[\s\S]*?<\/header>/)?.[0] ?? '';
  const igLinks = [...heroHtml.matchAll(/<a class="cta" href="https:\/\/ig\.me\/m\/owenstrategy">/g)];
  if (dados.canal === 'whatsapp') {
    if (waLinks.length !== 1) fail(slug, 'esperava 1 botão wa.me no hero, achei ' + waLinks.length);
  } else {
    if (igLinks.length !== 1) fail(slug, 'esperava 1 botão ig.me/m/owenstrategy no hero, achei ' + igLinks.length);
    if (waLinks.length) fail(slug, 'botão de WhatsApp numa página que usa o Instagram');
  }
  for (const [, number, text] of waLinks) {
    if (number !== WA) fail(slug, 'número ' + number + ' difere do site (' + WA + ')');
    if (!decodeURIComponent(text).trim()) fail(slug, 'texto do WhatsApp vazio');
  }
  if (!/class="cta"/.test(heroHtml)) fail(slug, 'botão não está no hero');
  if (v2) {
    const lead = heroHtml.match(/<p class="lead">([^<]*)<\/p>/)?.[1] ?? '';
    if (!lead || lead.split(/\s+/).length > 13) fail(slug, 'frase do topo vazia ou com mais de 13 palavras: ' + lead);
    if (!/Fale com a Owen no Instagram<\/a>/.test(heroHtml)) fail(slug, 'botão do hero sem o texto "Fale com a Owen no Instagram"');
    if ((heroHtml.match(/<p/g) ?? []).length > 2) fail(slug, 'parágrafos demais no topo');
    if (!index.includes('<h2>3 coisas para fazer em dezembro</h2>')) fail(slug, 'falta "3 coisas para fazer em dezembro"');
    if ((index.match(/<li class="step">/g) ?? []).length !== 3) fail(slug, 'esperava 3 cartões em "3 coisas"');
    if (!/<section class="block close"[\s\S]*Ficou alguma dúvida\?[\s\S]*marketing e de estratégia de crescimento da sua empresa\.[\s\S]*owenstrategy">Fale com a Owen no Instagram<\/a>/.test(index)) fail(slug, 'fecho incompleto');
    if ((index.match(/href="https:\/\/ig\.me\/m\/owenstrategy"/g) ?? []).length !== 2) fail(slug, 'esperava 2 botões ig.me (hero e fecho)');
    if (/<script/.test(index)) fail(slug, 'página v2 não deve ter script');
  }
  // Só links (href) contam: o texto da página pode citar o wa.me do próprio prospect (ex.: link da bio sem o 55).
  if ([...index.matchAll(/href="https:\/\/wa\.me\/(\d+)/g)].some(match => match[1] !== WA)) fail(slug, 'há outro link wa.me na página');

  const dates = [...index.matchAll(/<time datetime="(\d{4}-\d{2}-\d{2})">/g)].map(match => match[1]);
  if (v2) {
    if (!dates.length || dates.some(day => day < '2026-12-01' || day > '2026-12-31')) fail(slug, 'v2: calendário deve ficar em dezembro: ' + dates.join(','));
  } else if (dates[0] !== '2026-11-30' || dates.at(-1) !== '2026-12-31' || dates.some(date => date < '2026-11-30' || date > '2026-12-31')) fail(slug, 'datas fora de 30/11 a 31/12: ' + dates.join(','));

  // A pauta, o diagnóstico e o hero não podem falar de Black Friday. O espelho do perfil (phone.html e
  // "Publicações da amostra") mostra posts antigos do próprio prospect e pode citar a campanha dele.
  const planned = index.replace(/<ul class="recent">[\s\S]*?<\/ul>/, '').replace(/<iframe[^>]*><\/iframe>/, '');
  if (/black\s*friday|\bBF\b/i.test(planned.replace(/<[^>]+>/g, ' '))) fail(slug, 'pauta com Black Friday');

  let links = 0;
  for (const [file, content] of [['index.html', index], ['phone.html', phone]]) {
    for (const [, attr, url] of content.matchAll(/\b(href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:|#)/.test(url)) continue;
      links += 1;
      const target = path.resolve(repo, slug, decodeURIComponent(url.split(/[?#]/)[0]));
      if (!target.startsWith(repo) || !(await exists(target))) fail(slug + '/' + file, 'link interno quebrado: ' + url);
    }
  }
  for (const [, url] of index.matchAll(/\bhref="(https?:[^"]+)"/g)) {
    if (!/^https:\/\/(wa\.me\/|ig\.me\/m\/owenstrategy$|www\.instagram\.com\/|canva\.link\/)/.test(url)) fail(slug, 'link externo inesperado: ' + url);
  }
  report.push([slug, size, dates.length, links].join(' | '));
}

console.log('Número do site (index.html da raiz): +' + WA);
console.log('slug | og.png | datas | links internos'); console.log(report.join('\n'));
if (errors.length) { console.error('\nFALHAS (' + errors.length + '):\n' + errors.join('\n')); process.exit(1); }
console.log('\nOK: ' + slugs.length + ' páginas conferidas, 0 falhas.');
