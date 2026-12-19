/* İçerik koruması: sağ tık, sürükleme, seçim, kopyalama ve kaydetme kısayollarını caydırır.
   Arama motorları sayfanın HTML'ini okuduğu için SEO etkilenmez. */
(() => {
  const L = (document.documentElement.lang || 'tr').slice(0, 2);
  const MSG = {
    tr: 'Bu sayfanın içeriği korunmaktadır.', en: 'This content is protected.', de: 'Dieser Inhalt ist geschützt.',
    ru: 'Содержимое защищено.', ar: 'هذا المحتوى محمي.'
  }[L] || 'This content is protected.';
  const editable = t => t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]');
  let tip, tm;
  const say = () => {
    if (!tip) { tip = document.createElement('div'); tip.className = 'guard-tip'; tip.setAttribute('role', 'status'); document.body.appendChild(tip); }
    tip.textContent = MSG; tip.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => tip.classList.remove('on'), 2200);
  };
  document.addEventListener('contextmenu', e => { if (!editable(e.target)) { e.preventDefault(); say(); } });
  document.addEventListener('dragstart', e => { if (!editable(e.target)) e.preventDefault(); });
  document.addEventListener('selectstart', e => { if (!editable(e.target)) e.preventDefault(); });
  const cp = e => {
    if (editable(e.target)) return;
    e.preventDefault();
    if (e.clipboardData) e.clipboardData.setData('text/plain', '© ' + new Date().getFullYear() + ' Tıkır · ' + location.href);
    say();
  };
  document.addEventListener('copy', cp); document.addEventListener('cut', cp);
  document.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase(), m = e.ctrlKey || e.metaKey;
    if (editable(e.target) && !(m && (k === 's' || k === 'u' || k === 'p'))) return;
    if (k === 'f12' || (m && ['s', 'u', 'p', 'c', 'x', 'a'].includes(k)) || (m && e.shiftKey && ['i', 'j', 'c'].includes(k)) || (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(k))) {
      e.preventDefault(); say();
    }
  }, true);
})();
