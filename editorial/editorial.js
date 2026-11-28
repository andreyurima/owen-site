(() => {
  'use strict';

  const data = JSON.parse(document.querySelector('#editorial-data').textContent);
  const root = document.querySelector('#app');
  const nav = document.querySelector('#nav');
  const notice = document.querySelector('#notice');
  const stages = { preparar: 'A preparar', pronta: 'Pronta para postar', publicada: 'Publicada' };
  const routes = { materiais: 'Artes', plano: 'Planejamento', redes: 'Redes sociais', analise: 'Status e análise' };
  if (!data.artes.length) delete routes.materiais;
  const defaultRoute = data.artes.length ? 'materiais' : 'plano';
  const storageKey = `owen-editorial:${data.slug}:v1`;
  const dayFormat = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  function saoPauloDay() {
    const parts = dayFormat.formatToParts(new Date());
    const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    return `${date.year}-${date.month}-${date.day}`;
  }
  let today = saoPauloDay();

  function load() {
    try { return JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; }
    catch { return {}; }
  }

  const local = load();
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const validDay = date => /^\d{4}-\d{2}-\d{2}$/.test(date ?? '');
  const dateLabel = date => validDay(date) ? date.split('-').reverse().join('/') : '';
  const link = (href, title) => `<a href="${escape(href)}">${escape(title)}</a>`;

  function copyButton(text) {
    return `<button type="button" data-copy="${escape(text)}">Copiar legenda</button>`;
  }

  function renderArt() {
    return `<h2>Artes prontas para postar</h2>
      <p class="panel-intro">Escolha uma peça, baixe a imagem e copie a legenda para o Instagram.</p>
      <div class="grid">${data.artes.map(art => {
        const download = art.png ? 'Baixar PNG (1080 × 1350)' : 'Baixar prévia (400 × 500)';
        return `<article class="card art" id="arte-${escape(art.id)}">
          <img src="${escape(art.preview)}" width="400" height="500" alt="${escape(art.alt)}">
          <div class="inside"><h3>${escape(art.titulo)}</h3>
            <details><summary>Ver legenda</summary><p class="caption">${escape(art.legenda)}</p></details>
            <div class="row">${copyButton(art.legenda)}
              <a class="button secondary" href="${escape(art.png || art.preview)}" download>${download}</a>
              ${art.modelo ? `<a href="${escape(art.modelo)}">Fazer uma cópia no Canva</a>` : ''}
            </div></div></article>`;
      }).join('')}</div>`;
  }

  function stateOf(pauta) {
    const entry = local[pauta.id] || {};
    const status = Object.hasOwn(stages, entry.status) ? entry.status : (pauta.status || 'preparar');
    const date = validDay(entry.date) ? entry.date : (entry.date === '' ? '' : pauta.data || '');
    return { status, date };
  }

  function card(pauta) {
    const { status, date } = stateOf(pauta);
    const schedule = date ? dateLabel(date) : 'Sem data';
    return `<details class="card item" id="pauta-${escape(pauta.id)}">
      <summary><strong>${escape(pauta.titulo)}</strong> <span class="meta">${escape(pauta.formato)}</span>
      <span class="status">${escape(schedule)} · ${stages[status]}</span></summary>
      <p>${escape(pauta.orientacao)}</p><p class="caption">${escape(pauta.legenda)}</p>
      <div class="row">${copyButton(pauta.legenda)}${pauta.arte ? '<a href="#materiais">Ver artes</a>' : ''}</div>
      <div class="inputs">
        <label>Data escolhida <input type="date" data-key="${escape(pauta.id)}" data-field="date" value="${escape(date)}"></label>
        <label>Etapa <select data-key="${escape(pauta.id)}" data-field="status">${Object.entries(stages).map(([key, name]) =>
          `<option value="${key}"${key === status ? ' selected' : ''}>${name}</option>`).join('')}</select></label>
      </div>
      <p class="meta"><strong>Como medir.</strong> ${escape(pauta.metrica)}</p>
      <p class="meta"><strong>Antes de postar.</strong> ${escape(pauta.validar)}</p></details>`;
  }

  function archive() {
    return `<details class="card past"><summary>${escape(data.arquivo.rotulo)}</summary>
      <p>${escape(data.arquivo.aviso)}</p>${data.arquivo.pautas.map(pauta =>
        `<details><summary>${escape(pauta.d)} · ${escape(pauta.t)} <span class="meta">${escape(pauta.f)}</span></summary>
        <p>${escape(pauta.mostrar)}</p><p class="caption">${escape(pauta.leg)}</p></details>`).join('')}
      <details><summary>Contagens da campanha</summary><p class="meta">Os registros ficam neste navegador.</p>
        <table class="audit"><thead><tr><th scope="col">Dia</th><th scope="col">Contatos</th><th scope="col">Fechados</th></tr></thead>
        <tbody>${data.arquivo.dias.map((date, index) => `<tr><th scope="row">${date}</th>${Object.entries({ c: 'Contatos', f: 'Fechados' }).map(([prefix, label]) => {
          const key = `owen-${data.slug}-${prefix}${index}`;
          let previous = '';
          try { previous = localStorage.getItem(key) || ''; } catch {}
          return `<td><input class="count" inputmode="numeric" aria-label="${label} em ${date}" data-archive-key="${escape(key)}" value="${escape(previous)}"></td>`;
        }).join('')}</tr>`).join('')}</tbody></table></details></details>`;
  }

  let filter = 'todas';
  function renderPlan() {
    today = saoPauloDay();
    const planned = [];
    const backlog = [];
    const past = [];
    data.pautas.forEach(pauta => {
      const { status, date } = stateOf(pauta);
      if (filter !== 'todas' && status !== filter) return;
      if (status === 'publicada' || (date && date < today)) past.push(pauta);
      else if (date) planned.push(pauta);
      else backlog.push(pauta);
    });
    planned.sort((a, b) => stateOf(a).date.localeCompare(stateOf(b).date));
    const list = items => `<div class="planner">${items.map(card).join('')}</div>`;
    return `<h2>Planejamento</h2><p class="panel-intro">Abra a pauta para ver a ideia e a legenda. As datas e etapas que você escolher ficam neste navegador.</p>
      <div class="plan-tools"><strong>Calendário a partir de ${dateLabel(today)}</strong><label>Etapa <select id="filter">
      ${Object.entries({ todas: 'Todas', ...stages }).map(([key, label]) => `<option value="${key}"${key === filter ? ' selected' : ''}>${label}</option>`).join('')}
      </select></label></div>
      ${planned.length ? list(planned) : '<p class="empty">Nenhuma pauta futura com data escolhida nesta seleção.</p>'}
      <h3 class="note">Próximas pautas sem data</h3>${backlog.length ? list(backlog) : '<p class="empty">Nenhuma pauta sem data nesta seleção.</p>'}
      ${past.length ? `<details class="card past"><summary>Pautas publicadas ou com data anterior</summary>${list(past)}</details>` : ''}
      ${archive()}`;
  }

  function renderNetworks() {
    const posts = data.redes.posts.slice(0, 6);
    return `<h2>Redes sociais</h2><p class="panel-intro">A amostra é uma leitura pública de ${dateLabel(data.redes.leitura)}. As curtidas são da data da coleta.</p>
      <div class="split"><section class="card"><h3>Instagram</h3><p>${link(data.redes.instagram, `@${data.slug}`)}</p>
        <ul>${data.redes.funciona.map(item => `<li>${escape(item)}</li>`).join('')}</ul></section>
      <section class="card"><h3>Publicações observadas</h3><ul>${posts.map(post =>
        `<li>${escape(post.d)} · ${escape(post.t)}${Number.isFinite(post.l) ? ` (${post.l} curtidas)` : ''}</li>`).join('')}</ul></section></div>`;
  }

  function renderAnalysis() {
    return `<h2>Status e análise</h2><p class="panel-intro">Diagnóstico revisto em ${dateLabel(data.revisadoEm)}.</p>
      ${data.contatos?.length ? `<section class="card"><h3>Caminhos de contato</h3><table class="audit"><tbody>${data.contatos.map(item =>
        `<tr><th scope="row">${escape(item.canal)}</th><td>${escape(item.nota)}${item.url ? ` ${link(item.url, 'Abrir destino')}` : ''}</td></tr>`).join('')}</tbody></table></section>` : ''}
      <div class="grid note">${data.pautas.map(pauta => `<article class="card"><h3>${escape(pauta.titulo)}</h3>
        <p><strong>Como medir.</strong> ${escape(pauta.metrica)}</p><p><strong>Confirmar.</strong> ${escape(pauta.validar)}</p>
        <p><a href="#plano/${encodeURIComponent(pauta.id)}">Abrir pauta</a></p></article>`).join('')}</div>
      <h3 class="note">Fontes</h3><ul class="source-list">${data.evidencias.map(item => `<li>${link(item.url, item.titulo)}</li>`).join('')}</ul>`;
  }

  const views = { materiais: renderArt, plano: renderPlan, redes: renderNetworks, analise: renderAnalysis };
  function render() {
    const [target, entry] = location.hash.slice(1).split('/');
    const route = Object.hasOwn(routes, target) ? target : defaultRoute;
    nav.innerHTML = Object.entries(routes).map(([key, label]) =>
      `<a href="#${key}"${key === route ? ' aria-current="page"' : ''}>${label}</a>`).join('');
    root.innerHTML = views[route]();
    if (route !== 'plano' || !entry) return;
    const detail = document.getElementById(`pauta-${entry}`);
    if (!detail) return;
    const collection = detail.parentElement.closest('details');
    if (collection) collection.open = true;
    detail.open = true;
    detail.querySelector('summary').focus();
  }

  window.addEventListener('hashchange', () => {
    filter = 'todas';
    notice.textContent = '';
    render();
  });
  document.addEventListener('visibilitychange', () => {
    const showsPlan = location.hash.startsWith('#plano') || (!location.hash && defaultRoute === 'plano');
    if (!document.hidden && showsPlan && saoPauloDay() !== today) render();
  });
  root.addEventListener('input', event => {
    const { archiveKey } = event.target.dataset;
    if (!archiveKey) return;
    try { localStorage.setItem(archiveKey, event.target.value); } catch {}
  });
  root.addEventListener('change', event => {
    const field = event.target;
    if (field.id === 'filter') {
      filter = field.value;
      render();
      document.querySelector('#filter').focus();
    } else if (field.dataset.key) {
      const { key, field: prop } = field.dataset;
      local[key] = { ...local[key], [prop]: field.value };
      try {
        localStorage.setItem(storageKey, JSON.stringify(local));
        notice.textContent = 'Planejamento atualizado neste navegador.';
      } catch { notice.textContent = 'Alteração aplicada nesta sessão. O navegador não salvou a mudança.'; }
      render();
      const card = document.getElementById(`pauta-${key}`);
      if (card) {
        const collection = card.parentElement.closest('details');
        if (collection) collection.open = true;
        card.open = true;
        card.querySelector(`[data-field="${prop}"]`).focus();
      }
    }
  });
  root.addEventListener('click', async event => {
    const button = event.target.closest('button[data-copy]');
    if (!button) return;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Legenda copiada';
      notice.textContent = 'Legenda copiada.';
    } catch {
      const detail = button.closest('.card').querySelector('.caption');
      const collapsed = detail.closest('details');
      if (collapsed) collapsed.open = true;
      const range = document.createRange();
      range.selectNodeContents(detail);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notice.textContent = 'Legenda selecionada. Use o comando de copiar do seu aparelho.';
    }
  });
  render();
})();
