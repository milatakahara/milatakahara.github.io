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
/* Stickers de strass: poucos, no topo e em algumas fotos */
{
  const cola = (onde, tipo, o) => {
    if (!onde) return;
    const im = document.createElement('img');
    im.src = 'img/stickers/' + tipo + '.webp';
    im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.loading = 'lazy'; im.decoding = 'async';
    im.className = 'stk' + (o.cls ? ' ' + o.cls : '');
    for (const k of ['x', 'y', 's', 'r', 'xm', 'ym']) if (o[k] != null) im.style.setProperty('--' + k, o[k]);
    onde.append(im);
  };
  // Topo
  const topo = document.querySelector('.hero, .sub');
  if (topo) {
    const sub = topo.classList.contains('sub');
    cola(topo, 'estrela-dourada', { x: sub ? '60%' : '52%', y: sub ? '12%' : '12%', s: '78px', r: '-10deg', cls: 'flutua', xm: '80%', ym: '4%' });
    cola(topo, 'pedra-rosa', { x: sub ? '66%' : '58%', y: sub ? '22%' : '22%', s: '46px', cls: 'flutua so-desk' });
    cola(topo, 'estrela-azul', { x: '93%', y: sub ? '10%' : '8%', s: '64px', r: '14deg', cls: 'flutua' + (sub ? ' so-desk' : ''), xm: '86%', ym: '36%' });
    cola(topo, 'pedra-verde', { x: '88%', y: sub ? '20%' : '18%', s: '40px', cls: 'flutua so-desk' });
    cola(topo, 'pedra-roxa', { x: sub ? '96%' : '64%', y: sub ? '70%' : '56%', s: '52px', cls: 'flutua so-desk' });
  }
  // Mosaico de fotos (início)
  const mos = document.querySelector('.mos');
  cola(mos, 'estrela-rosa', { x: '29%', y: '-5%', s: '84px', r: '-8deg' });
  cola(mos, 'pedra-lilas', { x: '35%', y: '1%', s: '40px' });
  cola(mos, 'estrela-vermelha', { x: '76%', y: '78%', s: '78px', r: '12deg' });
  // Fotos da página Sobre
  const duo = document.querySelector('.duo');
  cola(duo, 'estrela-dourada', { x: '-2%', y: '-4%', s: '84px', r: '-12deg' });
  cola(duo, 'pedra-azul', { x: '4%', y: '2%', s: '42px' });
  cola(duo, 'estrela-rosa', { x: '93%', y: '90%', s: '72px', r: '10deg' });
  // Marcas: uma pedrinha a cada 4 cards
  const pedras = ['estrela-rosa', 'pedra-laranja', 'estrela-azul', 'pedra-rosa2', 'estrela-dourada'];
  document.querySelectorAll('.pf li').forEach((li, i) => { if (i % 4 === 0) cola(li, pedras[(i / 4) % pedras.length], { s: '58px', r: (i % 8 ? 12 : -10) + 'deg' }); });
}
