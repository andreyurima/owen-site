const ALLOWED_BRANDS = ['sysmap', 'triggo'];
const ALLOWED_NETWORKS = ['instagram', 'linkedin'];
const initialParts = location.hash.slice(1).split('-');
let brand = ALLOWED_BRANDS.includes(initialParts[0]) ? initialParts[0] : 'sysmap';
let network = ALLOWED_NETWORKS.includes(initialParts[1]) ? initialParts[1] : 'instagram';
const frame = document.getElementById('channel');
function changeSelection() {
 document.querySelectorAll('[data-brand]').forEach(button => button.setAttribute('aria-pressed', button.dataset.brand === brand));
 document.querySelectorAll('[data-network]').forEach(button => button.setAttribute('aria-pressed', button.dataset.network === network));
 frame.src = (network === 'instagram' ? 'phone' : 'linkedin') + '.html#' + brand;
 frame.title = 'Prévia do ' + (network === 'instagram' ? 'Instagram' : 'LinkedIn') + ' · ' + (brand === 'sysmap' ? 'SysMap' : 'TriggoLabs');
 history.replaceState(null, '', '#' + brand + '-' + network);
}
document.querySelectorAll('[data-brand]').forEach(button => button.addEventListener('click', () => { brand = button.dataset.brand; changeSelection(); }));
document.querySelectorAll('[data-network]').forEach(button => button.addEventListener('click', () => { network = button.dataset.network; changeSelection(); }));
addEventListener('message', event => {
 if (event.source !== frame.contentWindow || event.data?.kind !== 'channel-height') return;
 if (!Number.isFinite(event.data.height) || event.data.height < 100 || event.data.height > 15000) return;
 frame.style.height = event.data.height + 'px';
});
addEventListener('message', event => {
 if (event.source === frame.contentWindow && event.data?.kind === 'post-opened') updateDialogPosition();
});
function updateDialogPosition() {
 const rect = frame.getBoundingClientRect();
 frame.contentWindow.postMessage({kind:'dialog-position', top:Math.max(0,-rect.top), height:window.innerHeight - Math.max(0,rect.top)}, '*');
}
addEventListener('scroll', updateDialogPosition, {passive:true});
addEventListener('message', event => {
 if (event.source === frame.contentWindow && event.data?.kind === 'reveal-post') frame.scrollIntoView({block:'start'});
});
changeSelection();
