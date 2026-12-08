// Introducir la URL pública oficial de Cozy Match cuando esté disponible.
const GOOGLE_PLAY_URL = '';
if (/^https:\/\/play\.google\.com\/store\/apps\/details\?id=/.test(GOOGLE_PLAY_URL)) {
 const old = document.getElementById('play-status');
 const link = document.createElement('a');
 link.className=old.className; link.id=old.id; link.href=GOOGLE_PLAY_URL; link.innerHTML=old.innerHTML;
 const label=link.querySelector('small'); label.dataset.es='Disponible en'; label.dataset.en='Get it on'; label.textContent=label.dataset[document.documentElement.lang] || label.dataset.es;
 old.replaceWith(link);
 const status=document.querySelector('.game .eyebrow'); if(status){status.dataset.es='Disponible · Android';status.dataset.en='Available · Android';status.textContent=status.dataset[document.documentElement.lang]||status.dataset.es;}
}
