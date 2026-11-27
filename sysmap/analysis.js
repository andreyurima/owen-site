const number = value => value.toLocaleString('pt-BR');
const titleOf = network => network === 'linkedin' ? 'LinkedIn' : 'Instagram';
const kpis = document.getElementById('kpis');
kpis.innerHTML = metrics.map(([brand,network]) => {
 const org = profiles[brand];
 const item = org[network];
 return `<article class="panel kpi" data-brand="${brand}"><h3>${org.label} <span>· ${titleOf(network)}</span></h3><strong>${number(item.followers)}</strong><span class="muted">seguidores</span><p>${item.posts == null ? 'Total de publicações indisponível' : number(item.posts) + ' publicações'}<br><small>${item.note} · ${item.date}</small></p><a href="${item.link}" target="_blank" rel="noopener">Perfil público ↗</a></article>`;
}).join('');
document.getElementById('audience').innerHTML = ['instagram','linkedin'].map(network => {
 const total = Object.values(profiles).reduce((sum,brand)=>sum+brand[network].followers,0);
 return `<div class="audience-set"><h4>${titleOf(network)}</h4><div class="stack" aria-hidden="true">${Object.entries(profiles).map(([key,brand]) => `<span data-brand="${key}" style="width:${brand[network].followers / total * 100}%"></span>`).join('')}</div><div class="legend">${Object.entries(profiles).map(([key,brand]) => `<span data-brand="${key}"><b>${brand.label}</b> ${number(brand[network].followers)}</span>`).join('')}</div></div>`;
}).join('');
document.getElementById('engagement').innerHTML = Object.entries(evidence).map(([brand,rows]) => `
 <div class="engagement-group" data-brand="${brand}"><h4>${profiles[brand].label}</h4>${rows.map(([label,count])=>`<div class="bar-row"><span>${label}</span><div class="track" aria-hidden="true"><span style="width:${count/129*100}%"></span></div><b>${count}</b></div>`).join('')}</div>`).join('');
document.getElementById('targets').innerHTML = metrics.map(([brand,network,low,high]) => {
 const base = profiles[brand][network].followers;
 const calc = percent => number(Math.round(base * (1+percent/100)));
 return `<div><h3>${profiles[brand].label} · ${titleOf(network)}</h3><strong>${calc(low)}–${calc(high)}</strong><span class="badge">estimativa</span><small>${number(base)} × (1 + ${low}% a ${high}%)</small></div>`;
}).join('');
const select = document.getElementById('pipeline-select');
select.innerHTML = plan.map(item => `<option value="${item.id}">${shortDate(item.date)} · ${profiles[item.brand].label} · Post ${item.id}</option>`).join('');
function renderPipeline() {
 const item = plan.find(entry=>entry.id===Number(select.value));
 document.getElementById('pipeline-title').textContent = item.title;
 document.getElementById('pipeline-steps').innerHTML = item.steps.map(([label,date]) => `<div><span>${label}</span><time datetime="${date}">${shortDate(date)}</time></div>`).join('');
}
select.addEventListener('change',renderPipeline);
renderPipeline();
document.getElementById('calendar').innerHTML = [['Dezembro 2026','2026-12'],['Janeiro 2027','2027-01']].map(([month,iso])=>`
 <article class="panel month"><h3>${month}</h3><ul>${plan.filter(item=>item.date.startsWith(iso)).map(item=>`<li><button type="button" data-plan="${item.id}"><time datetime="${item.date}">${shortDate(item.date)}</time><span><strong>${item.title}</strong><small>${profiles[item.brand].label} · ${item.instagram} / ${item.linkedin}</small></span><span aria-hidden="true">↘</span></button></li>`).join('')}</ul></article>`).join('');
document.querySelectorAll('[data-plan]').forEach(button=>button.addEventListener('click',()=>{
 select.value = button.dataset.plan;
 renderPipeline();
 document.getElementById('esteira').scrollIntoView({block:'start'});
 select.focus({preventScroll:true});
}));
