/* =========================================================
   download.js — menu pilihan ukuran PDF (High / Medium / Low)
   - klik tombol untuk buka/tutup, klik di luar atau Esc untuk menutup
   - ukuran file ditampilkan otomatis bila web dijalankan lewat
     server (Live Server / GitHub Pages / Vercel)
   Nama file PDF diatur di index.html (href) dan tools/export-pdf.mjs
   ========================================================= */
(function () {
  const wrap = document.getElementById('dlWrap');
  const btn = document.getElementById('dlBtn');
  if (!wrap || !btn) return;

  const setOpen = (open) => {
    wrap.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!wrap.classList.contains('is-open'));
  });
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrap.classList.contains('is-open')) { setOpen(false); btn.focus(); }
  });
  wrap.querySelectorAll('.dl-menu a').forEach(a => a.addEventListener('click', () => setTimeout(() => setOpen(false), 150)));

  // Tampilkan ukuran file (hanya jika web dibuka lewat http/https)
  if (location.protocol.startsWith('http')) {
    wrap.querySelectorAll('.dl-menu a').forEach(async (a) => {
      const out = a.querySelector('[data-size]');
      try {
        const res = await fetch(a.getAttribute('href'), { method: 'HEAD' });
        const len = Number(res.headers.get('content-length'));
        if (res.ok && len) out.textContent = (len / 1048576).toFixed(1).replace('.', ',') + ' MB';
      } catch (_) { /* abaikan: ukuran tidak ditampilkan */ }
    });
  }
})();
