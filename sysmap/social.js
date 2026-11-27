const channel = document.getElementById('channel-content');
const network = channel.dataset.network;
const dialog = document.getElementById('post-dialog');
const detail = document.getElementById('post-detail');
const fmt = number => number == null ? '—' : number.toLocaleString('pt-BR');
let lastTrigger;
function render() {
 const brandId = location.hash === '#triggo' ? 'triggo' : 'sysmap';
 const brand = profiles[brandId];
 const profile = brand[network];
 const items = plan.filter(post => post.brand === brandId);
 const format = post => network === 'instagram' ? post.instagram : post.linkedin;
 channel.dataset.brand = brandId;
 channel.innerHTML = `
 <section class="social-grid">
  <div class="device" aria-label="Perfil no celular"><div class="device-screen">
   <div class="device-head"><span>${network === 'instagram' ? 'Instagram' : 'LinkedIn'}</span><span class="device-handle">${profile.handle}</span></div>
   <div class="profile-cover"><img class="symbol" src="avatar-${brandId}.jpg" alt=""></div>
   <div class="profile-info"><h2>${brand.name}</h2><p>${profile.bio}</p>
   <div class="stats"><div><strong>${fmt(profile.followers)}</strong><span>seguidores</span></div><div><strong>${fmt(profile.posts)}</strong><span>publicações</span></div>${profile.following == null ? '' : `<div><strong>${fmt(profile.following)}</strong><span>seguindo</span></div>`}</div>
   ${profile.bioLink ? `<a class="bio-link" href="${profile.bioLink}" target="_blank" rel="noopener">${new URL(profile.bioLink).hostname} ↗</a>` : ""}<small>${profile.note} · ${profile.date}</small><a class="profile-link" href="${profile.link}" target="_blank" rel="noopener">Abrir perfil público ↗</a></div>
   <p class="device-label">Prévia editorial</p>
   <div class="device-feed">${items.map(post => `<button class="tile theme-${post.id%3}" data-post="${post.id}" aria-label="Abrir ${post.title}"><span>${format(post)}</span><strong>${post.title}</strong></button>`).join('')}</div>
  </div></div>
  <section class="pieces"><p class="overline">${brand.name.toUpperCase()} / ${network.toUpperCase()}</p><h2>Posts propostos</h2><p class="muted">Abra uma peça para ver roteiro e legenda.</p>
   <div class="post-list">${items.map(post => `<button class="post-card" data-post="${post.id}"><span class="post-art theme-${post.id%3}" aria-hidden="true"><i></i><b>${brand.mark}</b></span><span class="post-copy"><small>${format(post)} <span>·</span> ${post.pillar}</small><strong>${post.title}</strong></span><span class="arrow" aria-hidden="true">↗</span></button>`).join('')}</div>
  </section>
 </section>`;
 channel.querySelectorAll('[data-post]').forEach(button => button.addEventListener('click', () => {
  const post = items.find(item => item.id === Number(button.dataset.post));
  lastTrigger = button;
  const scriptLabel = network === 'linkedin' ? 'Pontos para a publicação' : 'Roteiro';
  const caption = network === 'linkedin' ? post.caption + ' ' + post.question : post.caption + ' ' + (brandId === 'sysmap' ? '#SysMap #IAAplicada' : '#TriggoLabs #ExperiênciaDoCliente');
  detail.innerHTML = `<header class="dialog-head"><p class="overline">${brand.name} · ${format(post)}</p><button type="button" class="close" aria-label="Fechar post" autofocus>×</button></header><h2 id="dialog-title">${post.title}</h2><h3>${scriptLabel}</h3><ol>${post.script.map(line => '<li>'+line+'</li>').join('')}</ol><h3>Legenda</h3><p class="caption">${caption}</p>`;
  detail.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.showModal();
  window.parent.postMessage({kind:'post-opened'}, '*');
 }));
}
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => lastTrigger?.focus({preventScroll:true}));
function reportHeight() {
 window.parent.postMessage({kind:'channel-height',height:Math.ceil(channel.getBoundingClientRect().height)}, '*');
}
addEventListener('hashchange', render);
render();
new ResizeObserver(reportHeight).observe(channel);
addEventListener('message', event => {
 if (event.source !== parent || event.data?.kind !== 'dialog-position') return;
 const {top,height} = event.data;
 if (!Number.isFinite(top) || !Number.isFinite(height)) return;
 if (height < 330 && dialog.open) {
  const visibleHeight = Math.max(330, height);
  if (top === 0 && height < 330) window.parent.postMessage({kind:'reveal-post'}, '*');
  dialog.style.maxHeight = visibleHeight - 20 + 'px';
 } else {
  dialog.style.maxHeight = Math.max(200,height - 24) + 'px';
 }
 dialog.style.top = top + Math.max(8,(height - dialog.offsetHeight)/2) + 'px';
});
