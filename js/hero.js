/* =========================================================
   hero.js — gerak halus pembuka halaman mengikuti kursor
   (foto latar, judul, dan cahaya di panel bergeser sedikit)
   Animasi masuk sendiri dijalankan oleh CSS (css/hero.css)
   ========================================================= */
function initHero() {
  const hero = document.querySelector('.hero');
  const panel = document.querySelector('.hero .panel');
  if (!hero || !panel) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  if (reduceMotion || !canHover) return;

  const root = document.body;
  let raf = null;
  let pending = null;

  const apply = () => {
    const { x, y, gx, gy } = pending;
    root.style.setProperty('--px', x.toFixed(3));
    root.style.setProperty('--py', y.toFixed(3));
    panel.style.setProperty('--gx', gx.toFixed(0) + 'px');
    panel.style.setProperty('--gy', gy.toFixed(0) + 'px');
    raf = null;
  };

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const h = hero.getBoundingClientRect();
    const p = panel.getBoundingClientRect();
    pending = {
      x: ((e.clientX - h.left) / h.width - 0.5) * 2,     // -1 .. 1
      y: ((e.clientY - h.top) / h.height - 0.5) * 2,
      gx: e.clientX - p.left,
      gy: e.clientY - p.top
    };
    if (!raf) raf = requestAnimationFrame(apply);
  });

  hero.addEventListener('pointerleave', () => {
    root.style.setProperty('--px', '0');
    root.style.setProperty('--py', '0');
  });
}

/* =========================================================
   Animated image collage (sisi kanan hero)
   Data gambar dari HERO_IMAGES (js/hero-data.js)
   ========================================================= */
const COLLAGE_SLOTS = [
  // l/t/w dalam % lebar wadah, ar = rasio bingkai, rot = kemiringan, depth = kekuatan geser kursor
  { l: 14, t: 6,  w: 50, ar: '4 / 5',   rot: -3, z: 2, depth: 14, dur: 7.5, acc: 'var(--cyan)'  },
  { l: 60, t: 0,  w: 36, ar: '1 / 1',   rot: 4,  z: 3, depth: 26, dur: 6.2, acc: 'var(--amber)' },
  { l: 66, t: 40, w: 32, ar: '4 / 5',   rot: -2, z: 4, depth: 20, dur: 8.1, acc: 'var(--white)' },
  { l: 0,  t: 58, w: 36, ar: '1 / 1',   rot: 3,  z: 3, depth: 30, dur: 6.8, acc: 'var(--amber)' },
  { l: 38, t: 70, w: 38, ar: '16 / 11', rot: -4, z: 5, depth: 18, dur: 7.2, acc: 'var(--cyan)'  }
];

function initHeroCollage(images) {
  const box = document.getElementById('heroCollage');
  if (!box) return;

  const pool = Array.isArray(images) ? images : [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const media = (item) => item && item.src
    ? `<img src="${item.src}" alt="${item.caption || ''}" draggable="false">`
    : `<span class="ph-empty"><i class="bi bi-image"></i></span>`;

  // 1. Render bingkai
  box.innerHTML = COLLAGE_SLOTS.map((s, i) => {
    const item = pool[i];
    return `
      <figure class="frame" style="--l:${s.l};--t:${s.t};--w:${s.w};--ar:${s.ar};--rot:${s.rot}deg;--z:${s.z};--depth:${s.depth};--dur:${s.dur}s;--acc:${s.acc};--i:${i}">
        <div class="frame-float">
          <div class="frame-card">
            <span class="ph is-on">${media(item)}</span>
            <span class="ph"></span>
            <figcaption class="frame-cap">${item && item.caption ? item.caption : 'Gambar project'}</figcaption>
          </div>
        </div>
      </figure>`;
  }).join('');

  const frames = Array.from(box.querySelectorAll('.frame'));

  // 2. Ganti gambar dengan crossfade
  function swap(frame, item) {
    const layers = frame.querySelectorAll('.ph');
    const current = frame.querySelector('.ph.is-on');
    const next = Array.from(layers).find(l => l !== current);
    next.innerHTML = media(item);
    frame.querySelector('.frame-cap').textContent = item.caption || 'Gambar project';
    requestAnimationFrame(() => {
      next.classList.add('is-on');
      current.classList.remove('is-on');
    });
  }

  // 3. Jika gambar lebih dari jumlah bingkai, bingkai bergantian secara berurutan
  if (!reduceMotion && pool.length > frames.length) {
    let cursor = frames.length;
    let slot = 0;
    setInterval(() => {
      if (document.hidden) return;
      swap(frames[slot % frames.length], pool[cursor % pool.length]);
      slot++;
      cursor++;
    }, 3800);
  }
}
