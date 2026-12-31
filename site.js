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
/* Stickers: espalha os adesivos pelo topo, pelas bordas das seções e pelas fotos */
{
  const tipos = ['pedra-coracao', 'gatinho', 'arco-iris', 'pedra-estrela', 'morango', 'ursinho', 'estrela-holo', 'pedra-flor', 'borboleta', 'coelhinho', 'pedra-gota', 'cupcake', 'perola', 'unicornio', 'trevo', 'estrela-cromada', 'florzinha', 'pedra-redonda', 'coracao'];
  let n = [...location.pathname].reduce((a, c) => a + c.charCodeAt(0), 0) % tipos.length;
  const prox = () => tipos[n++ % tipos.length];
  const cola = (onde, opc = {}) => {
    if (!onde) return;
    const im = document.createElement('img');
    im.src = 'img/stickers/' + (opc.tipo || prox()) + '.svg';
    im.alt = ''; im.setAttribute('aria-hidden', 'true'); im.loading = 'lazy'; im.decoding = 'async';
    im.className = 'stk' + (opc.cls ? ' ' + opc.cls : '');
    for (const k of ['x', 'y', 's', 'r', 'xm', 'ym']) if (opc[k] != null) im.style.setProperty('--' + k, opc[k]);
    onde.append(im);
    return im;
  };
  // Topo de cada página
  const topo = document.querySelector('.hero, .sub');
  if (topo) {
    const sub = topo.classList.contains('sub');
    cola(topo, { tipo: 'pedra-coracao', x: sub ? '58%' : '50%', y: sub ? '14%' : '10%', s: '120px', r: '-12deg', cls: 'flutua', xm: '80%', ym: sub ? '6%' : '3%' });
    cola(topo, { tipo: 'gatinho', x: sub ? '84%' : '86%', y: sub ? '4%' : '6%', s: '135px', r: '8deg', cls: 'flutua so-desk' });
    cola(topo, { tipo: 'estrela-holo', x: sub ? '93%' : '95%', y: sub ? '56%' : '40%', s: '91px', r: '14deg', cls: 'flutua' + (sub ? ' so-desk' : ''), xm: '84%', ym: sub ? '62%' : '36%' });
    cola(topo, { tipo: 'arco-iris', x: sub ? '62%' : '58%', y: sub ? '66%' : '52%', s: '125px', r: '-6deg', cls: 'flutua so-desk' });
    cola(topo, { tipo: 'pedra-gota', x: sub ? '46%' : '-2%', y: sub ? '76%' : '4%', s: '70px', r: '-18deg', cls: 'flutua', xm: sub ? '6%' : '80%', ym: sub ? '88%' : '74%' });
  }
  // Bordas das seções: um de cada lado, alternando em cima e embaixo
  document.querySelectorAll('main > .s').forEach((s, i) => {
    cola(s, { cls: i % 2 ? 'dir' : '', r: (i % 2 ? 12 : -10) + 'deg', s: '112px' });
    cola(s, { cls: (i % 2 ? '' : 'dir') + ' baixo so-desk', r: (i % 2 ? -8 : 10) + 'deg', s: '96px' });
  });
  // Fotos e cards
  document.querySelectorAll('.pic').forEach(p => {
    cola(p, { x: '84%', y: '-5%', s: '125px', r: '10deg' });
    cola(p, { x: '-4%', y: '82%', s: '107px', r: '-12deg' });
  });
  document.querySelectorAll('.mos').forEach(m => {
    cola(m, { x: '30%', y: '-4%', s: '109px', r: '-10deg' });
    cola(m, { x: '72%', y: '76%', s: '104px', r: '12deg' });
  });
  document.querySelectorAll('.duo').forEach(d => {
    cola(d, { x: '-3%', y: '-5%', s: '114px', r: '-12deg' });
    cola(d, { x: '92%', y: '88%', s: '104px', r: '10deg' });
  });
  document.querySelectorAll('.gal').forEach(g => {
    [...g.children].forEach((li, i) => { if (i % 3 === 1) { li.classList.add('tem-stk'); cola(li, { r: (i % 2 ? 10 : -10) + 'deg', s: '101px' }); } });
  });
  document.querySelectorAll('.pf li').forEach((li, i) => { if (i % 3 === 0) cola(li, { r: (i % 2 ? 10 : -8) + 'deg' }); });
  document.querySelectorAll('.th article').forEach((a, i) => cola(a, { r: (i % 2 ? 10 : -8) + 'deg' }));
}
