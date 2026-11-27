const buttons = [...document.querySelectorAll('[data-tab]')];
function openTab(request) {
 const selected = request === 'analise' ? 'analise' : 'redes';
 buttons.forEach(button => {
  const active = button.dataset.tab === selected;
  button.setAttribute('aria-pressed', active);
  document.getElementById(button.dataset.tab).hidden = !active;
 });
}
buttons.forEach(button => button.addEventListener('click', () => {
 openTab(button.dataset.tab);
 try { history.replaceState(null, '', '#' + button.dataset.tab); } catch {}
}));
openTab(location.hash.slice(1));
