/* =========================================================
   page.js — logika bersama halaman detail project
   Membaca PAGE_DATA dari js/pages/<nama>.js:
     { stats: [...], steps: [...], tools: [...] }

   Fitur:
   1. render angka ringkas, tahapan, dan tools
   2. judul section dipecah per kata (animasi menyelinap naik)
   3. animasi masuk/keluar teks saat scroll, ke bawah MAUPUN ke atas
   4. tema warna berganti halus: hitam -> navy (#002945) -> putih
   5. progress baca & count-up angka
   ========================================================= */
function initPage(data) {
  data = data || {};
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 1. Render konten dinamis ----------
  const statsEl = document.getElementById('pgStats');
  if (statsEl) {
    const stats = data.stats || [];
    if (stats.length === 0) {
      statsEl.closest('section').hidden = true;
    } else {
      statsEl.innerHTML = stats.map(s => `
        <div class="pg-stat reveal">
          <div class="pg-stat-num" data-count="${s.value}" data-suffix="${s.suffix || ''}">0${s.suffix || ''}</div>
          <div class="pg-stat-label">${s.label}</div>
        </div>`).join('');
    }
  }

  const stepsEl = document.getElementById('pgSteps');
  if (stepsEl) {
    stepsEl.innerHTML = (data.steps || []).map((s, i) => `
      <li class="pg-step reveal">
        <span class="pg-step-num">${i + 1}</span>
        <div>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </div>
      </li>`).join('');
  }

  const toolsEl = document.getElementById('pgTools');
  if (toolsEl) {
    toolsEl.innerHTML = (data.tools || []).map(t => `<li class="reveal">${t}</li>`).join('');
  }

  // ---------- 2. Judul section dipecah per kata ----------
  document.querySelectorAll('.split').forEach(el => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map((w, i) =>
      `<span class="w" aria-hidden="true"><span class="wi" style="--w:${i}">${w}</span></span>`
    ).join(' ');
  });

  // Urutan tampil (stagger) antar elemen bersaudara
  document.querySelectorAll('.pg-body, .pg-figures, .pg-pager, .pg-stats, .pg-steps, .pg-tools, .pg-list, .ex-figs, .ex-head')
    .forEach(group => {
      let n = 0;
      Array.from(group.children).forEach(child => {
        if (child.classList.contains('reveal')) child.style.setProperty('--i', n++);
      });
    });

  // Urutan animasi hero
  document.querySelectorAll('.pg-hero-inner > *').forEach((el, i) => el.style.setProperty('--d', i));

  // ---------- 3. Count-up angka ----------
  function countUp(el) {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    cancelAnimationFrame(el._raf);
    if (reduceMotion) { el.textContent = target.toLocaleString('id-ID') + suffix; return; }
    const duration = 1300;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('id-ID') + suffix;
      if (p < 1) el._raf = requestAnimationFrame(tick);
    };
    el._raf = requestAnimationFrame(tick);
  }
  function resetCount(el) {
    cancelAnimationFrame(el._raf);
    el.textContent = '0' + (el.dataset.suffix || '');
  }

  // ---------- 4. Animasi teks: masuk & keluar, dua arah ----------
  const targets = Array.from(document.querySelectorAll('.reveal, .split'));

  const show = (el) => {
    el.classList.add('is-visible');
    el.querySelectorAll('[data-count]').forEach(countUp);
  };
  const hide = (el, exitedAbove) => {
    // arah datang berikutnya: kalau keluar lewat atas, ia akan masuk lagi dari atas
    el.dataset.dir = exitedAbove ? 'top' : 'bottom';
    el.classList.remove('is-visible');
    el.querySelectorAll('[data-count]').forEach(resetCount);
  };

  if (reduceMotion) {
    targets.forEach(show);
  } else {
    // Muncul: sedikit di dalam layar agar animasinya terlihat
    const showObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) show(entry.target);
      });
    }, { threshold: [0, 0.2, 0.5], rootMargin: '0px 0px -80px 0px' });

    // Hilang: baru saat benar-benar keluar layar (reset tidak terlihat)
    const hideObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) hide(entry.target, entry.boundingClientRect.top < 0);
      });
    }, { threshold: 0 });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        targets.forEach(el => { showObserver.observe(el); hideObserver.observe(el); });
      });
    });
  }

  // ---------- 5. Tema warna mengikuti section di tengah layar ----------
  const themeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) body.dataset.theme = entry.target.dataset.theme;
    });
  }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
  document.querySelectorAll('header[data-theme], section[data-theme], nav[data-theme], footer[data-theme]')
    .forEach(el => themeObserver.observe(el));

  // ---------- 6. Kartu navigasi: miring 3D + sorotan mengikuti kursor ----------
  if (!reduceMotion) {
    document.querySelectorAll('.pg-nav').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        card.style.setProperty('--tiltX', ((0.5 - py) * 7).toFixed(2) + 'deg');
        card.style.setProperty('--tiltY', ((px - 0.5) * 9).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tiltX', '0deg');
        card.style.setProperty('--tiltY', '0deg');
      });
    });
  }

  // ---------- 7. Progress baca ----------
  const bar = document.getElementById('pgProgress');
  if (bar) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
}

initPage(typeof PAGE_DATA !== 'undefined' ? PAGE_DATA : {});
