/* Tıkır: hareket katmanı
   Kaydırmaya bağlı cihaz açılışı, kelime kelime yanan cümleler, sabit cihazlı anlatım,
   sayaçlar, imleci izleyen ışık ve 3D eğim. Hareket azaltma tercihine uyar. */
(() => {
 const html = document.documentElement;
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
 const $$ = (s, r = document) => [...r.querySelectorAll(s)];
 const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
 html.classList.add('mo');

 /* ---- kelime kelime yanan cümleler ---- */
 const stmts = $$('.stmt p').map(p => {
  p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="wd">${w}</span>`).join(' ');
  return { el: p, w: $$('.wd', p), lit: -1 };
 });

 /* ---- sabit cihazlı anlatım ---- */
 const shows = $$('.show').map(s => ({ el: s, steps: $$('.ss', s), mac: $$('.show-mac canvas', s), ph: $$('.show-ph canvas', s), bar: s.querySelector('.show-bar i'), cur: -1 }));

 /* ---- sayfa başı cihazı ---- */
 const heroes = $$('.phead .devs');

 function setShow(s, i) {
  if (s.cur === i) return; s.cur = i;
  s.steps.forEach((x, j) => x.classList.toggle('on', j === i));
  const mk = s.steps[i].dataset.m, pk = s.steps[i].dataset.p;
  s.mac.forEach(c => c.classList.toggle('on', c.dataset.k === mk));
  s.ph.forEach(c => c.classList.toggle('on', c.dataset.k === pk));
 }

 let ticking = false;
 function frame() {
  ticking = false;
  const vh = innerHeight;
  if (!reduce) heroes.forEach(d => {
   const r = d.getBoundingClientRect();
   if (r.bottom < 0 || r.top > vh) return;
   const p = cl(scrollY / (vh * .5));
   d.style.setProperty('--hp', p.toFixed(4));
  });
  stmts.forEach(s => {
   const r = s.el.getBoundingClientRect();
   if (r.bottom < -vh || r.top > vh * 2) return;
   const p = reduce ? 1 : cl((vh * .82 - r.top) / (r.height + vh * .32));
   const lit = Math.round(p * s.w.length);
   if (lit === s.lit) return; s.lit = lit;
   s.w.forEach((w, i) => w.classList.toggle('on', i < lit));
  });
  let dark = false;
  shows.forEach(s => { const r = s.el.getBoundingClientRect(); if (r.top < 52 && r.bottom > 52) dark = true });
  html.classList.toggle('ondark', dark);
  shows.forEach(s => {
   const r = s.el.getBoundingClientRect();
   if (r.bottom < 0 || r.top > vh) return;
   let best = 0, bd = 1e9;
   s.steps.forEach((x, i) => { const q = x.getBoundingClientRect(); const d = Math.abs(q.top + q.height / 2 - vh / 2); if (d < bd) { bd = d; best = i } });
   setShow(s, best);
   if (s.bar) s.bar.style.transform = `scaleY(${cl((vh / 2 - r.top) / r.height).toFixed(4)})`;
  });
 }
 const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame) } };
 addEventListener('scroll', req, { passive: true });
 addEventListener('resize', req);
 shows.forEach(s => setShow(s, 0));
 frame();

 /* ---- sayaçlar ---- */
 const nums = $$('.fact b[data-n]');
 if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
   if (!e.isIntersecting) return; io.unobserve(e.target);
   const el = e.target, n = +el.dataset.n, t0 = performance.now(), D = 1600;
   const step = t => { const k = cl((t - t0) / D), v = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(n * v); if (k < 1) requestAnimationFrame(step) };
   requestAnimationFrame(step);
  }), { threshold: .6 });
  nums.forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.textContent = '0'; io.observe(el) } });
 }

 /* ---- imleci izleyen ışık ve eğim ---- */
 if (fine && !reduce) {
  const sel = '.tiles>div,.big a,.acard,.gc,.fact';
  document.addEventListener('pointermove', e => {
   const t = e.target.closest && e.target.closest(sel); if (!t) return;
   const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
   t.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); t.style.setProperty('--my', (y * 100).toFixed(1) + '%');
   if (t.classList.contains('tl')) { t.style.setProperty('--rx', ((x - .5) * 6).toFixed(2) + 'deg'); t.style.setProperty('--ry', ((.5 - y) * 6).toFixed(2) + 'deg') }
  }, { passive: true });
  document.addEventListener('pointerout', e => {
   const t = e.target.closest && e.target.closest(sel); if (!t || t.contains(e.relatedTarget)) return;
   t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg');
  });
  /* eğim, görünme animasyonu bittikten sonra açılır; böylece sıralı giriş bozulmaz */
  const mo = new MutationObserver(ms => ms.forEach(m => { const t = m.target; if (t.classList.contains('in') && !t.classList.contains('tl')) setTimeout(() => t.classList.add('tl'), 1300) }));
  $$('.tiles>div,.acard,.big a').forEach(t => { if (t.classList.contains('in')) t.classList.add('tl'); else mo.observe(t, { attributes: true, attributeFilter: ['class'] }) });
 }
})();
