{
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
for (const c of document.querySelectorAll('.car')) {
  const ant = document.querySelector('[data-p=' + c.id + ']'), prox = document.querySelector('[data-n=' + c.id + ']');
  const passo = d => { const a = c.children; c.scrollBy({ left: d * (a[1].offsetLeft - a[0].offsetLeft), behavior: calmo.matches ? 'auto' : 'smooth' }); };
  const ver = () => { ant.disabled = c.scrollLeft < 8; prox.disabled = c.scrollLeft + c.clientWidth > c.scrollWidth - 8; };
  ant.onclick = () => passo(-1); prox.onclick = () => passo(1);
  c.addEventListener('scroll', ver, { passive: true }); addEventListener('resize', ver); ver();
}
const faixas = document.querySelectorAll('.fx ul');
const anda = () => { for (const f of faixas) f.style.transform = calmo.matches ? '' : 'translateX(' + (-60 - scrollY * .18 % 700) + 'px)'; };
addEventListener('scroll', anda, { passive: true }); anda();
const menu = document.querySelector('.mn');
menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
}

/* Galeria: enquanto uma foto não existir na pasta, mostra um bloco colorido */
for (const im of document.querySelectorAll('.gal img')) {
  const falta = () => { const li = im.parentElement; if (!li) return; li.className = 'no'; li.innerHTML = '<svg viewBox="-56 -56 112 112" aria-hidden="true"><polygon points="-3.4,-44.2 12.5,-20.2 37.4,-15.0 24.4,5.1 27.5,40.0 1.7,25.1 -24.1,40.6 -19.2,9.0 -49.3,-11.0 -15.8,-18.4" fill="#fff9ee" stroke="#17120f" stroke-width="5" stroke-linejoin="round"/></svg><span>Foto em breve</span>'; };
  if (im.complete && !im.naturalWidth) falta(); else im.addEventListener('error', falta);
}
/* Contato: abre o e-mail da pessoa com a mensagem pronta */
const form = document.querySelector('form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form), er = form.querySelector('.er');
  if (!d.get('nome').trim() || !d.get('msg').trim()) { er.textContent = 'Faltou o nome ou a mensagem.'; form.querySelector(d.get('nome').trim() ? '#msg' : '#nome').focus(); return; }
  er.textContent = 'Abrindo seu e-mail. Falta só apertar enviar por lá.';
  const corpo = d.get('msg') + '\n\n' + d.get('nome') + (d.get('marca') ? '\n' + d.get('marca') : '');
  location.href = 'mailto:hello.milatakahara@gmail.com?subject=' + encodeURIComponent(d.get('assunto') + ' - ' + d.get('nome')) + '&body=' + encodeURIComponent(corpo);
});
