/* =========================================================
   loader.js — layar pembuka: huruf muncul, penghitung 0–100%,
   lalu garis melebar dan tirai terbuka menampilkan hero.

   Edit di bawah:
   MIN_TIME : durasi minimal tampil (ms)
   MAX_TIME : batas paling lama jika memuat lambat (ms)
   Loader otomatis dilewati jika URL punya hash (mis. index.html#project).
   ========================================================= */
(function () {
  const MIN_TIME = 5000;
  const MAX_TIME = 7000;

  const root = document.documentElement;
  const loader = document.getElementById('loader');
  if (!loader || !root.classList.contains('is-loading')) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = loader.querySelector('.ld-num');
  const bar = loader.querySelector('.ld-bar i');

  // Pecah kata utama menjadi huruf bertopeng
  const word = loader.querySelector('.ld-word');
  const text = word.getAttribute('aria-label') || word.textContent.trim();
  word.innerHTML = Array.from(text).map((ch, n) =>
    `<span class="ld-l" aria-hidden="true"><i style="--n:${n}">${ch}</i></span>`).join('');

  let pageReady = false;
  let fontsReady = false;
  const markReady = () => { if (pageReady && fontsReady) { /* progres boleh sampai 100% */ } };
  if (document.readyState === 'complete') pageReady = true;
  else window.addEventListener('load', () => { pageReady = true; markReady(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fontsReady = true; markReady(); });
  else fontsReady = true;

  const start = performance.now();
  let shown = 0;
  let finished = false;

  const ease = t => 1 - Math.pow(1 - t, 3);

  function frame(now) {
    if (finished) return;
    const elapsed = now - start;
    let target = ease(Math.min(1, elapsed / MIN_TIME));
    // Sebelum halaman & font siap, progres ditahan di 92%
    if (!(pageReady && fontsReady) && elapsed < MAX_TIME) target = Math.min(target, 0.92);

    shown += (target - shown) * 0.12;
    if (target - shown < 0.0015) shown = target;

    const pct = Math.round(shown * 100);
    count.textContent = String(pct).padStart(3, '0');
    bar.style.setProperty('--p', shown.toFixed(4));

    if (shown >= 1) { finish(); return; }
    requestAnimationFrame(frame);
  }

  function finish() {
    finished = true;
    count.textContent = '100';
    bar.style.setProperty('--p', 1);
    const t = reduce ? 0.35 : 1;

    setTimeout(() => loader.classList.add('is-done'), 1000 * t);          // teks memudar, garis melebar
    setTimeout(() => {
      loader.classList.add('is-open');                                   // tirai membuka
      root.classList.remove('is-loading');                               // hero mulai beranimasi
      // Tirai masih menutupi layar sesaat; scroll dikunci sampai selesai
      root.style.overflow = 'hidden';
    }, 1800 * t);
    setTimeout(() => {
      root.style.overflow = '';
      loader.remove();
    }, 3150 * t);
  }

  requestAnimationFrame(frame);
})();
