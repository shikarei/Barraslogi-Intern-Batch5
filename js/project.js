/* =========================================================
   project.js — kartu Project mode coverflow:
   - kartu terpilih di tengah (besar), lainnya di kiri/kanan sesuai urutan
   - hover (dengan jeda singkat), klik, swipe, keyboard, dan dots
   - animasi pembuka, cahaya mengikuti kursor, parallax foto latar
   Data dibaca dari PROJECT_DATA (js/project-data.js)
   ========================================================= */
function initProject(data, startIndex = 0) {
  const section = document.getElementById('project');
  const stage = document.getElementById('projectStage');
  const dotsWrap = document.getElementById('projectDots');
  const head = document.getElementById('pjHead');
  if (!section || !stage || !Array.isArray(data) || data.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER_DWELL = 140;   // ms kursor harus diam di kartu sebelum dipilih
  const HOVER_LOCK = 520;    // ms jeda setelah slide agar tidak terpilih berantai

  let active = Math.min(Math.max(startIndex, 0), data.length - 1);
  let hoverTimer = null;
  let pendingIndex = null;
  let lockUntil = 0;

  // 1. Render kartu
  stage.innerHTML = data.map((item, index) => {
    const tags = (item.tags || []).map(t => `<li>${t}</li>`).join('');
    return `
      <article class="pj-card" data-index="${index}" data-accent="${item.accent}"
               style="--i:${index}" tabindex="0">
        <span class="pj-icon"><i class="bi ${item.icon}"></i></span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="pj-foot">
          <ul class="pj-tags">${tags}</ul>
          ${item.href ? `<a class="pj-go" href="${item.href}" title="Lihat detail"
              aria-label="Buka halaman: ${item.title}"><i class="bi bi-arrow-right"></i></a>` : ''}
        </div>
      </article>`;
  }).join('');
  const cards = Array.from(stage.querySelectorAll('.pj-card'));

  // 2. Render dots
  if (dotsWrap) {
    dotsWrap.innerHTML = data.map((item, index) =>
      `<button class="pj-dot" type="button" data-index="${index}" data-accent="${item.accent}"
               aria-label="Project ${index + 1}: ${item.title}"></button>`
    ).join('');
  }
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.pj-dot')) : [];

  // 3. Terapkan posisi: data-pos = selisih index kartu terhadap kartu aktif
  function applyLayout() {
    cards.forEach((card, i) => {
      card.dataset.pos = String(i - active);
      card.setAttribute('aria-current', i === active ? 'true' : 'false');
      // Tombol panah hanya bisa difokus (keyboard) pada kartu yang sedang terpilih
      const go = card.querySelector('.pj-go');
      if (go) go.tabIndex = i === active ? 0 : -1;
    });
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', i === active ? 'true' : 'false');
    });
  }

  function setActive(index, { lock = false } = {}) {
    const next = Math.min(Math.max(index, 0), data.length - 1);
    if (next === active) return;
    active = next;
    if (lock) lockUntil = performance.now() + HOVER_LOCK;
    applyLayout();
  }

  applyLayout();

  // 4. Hover (mouse): pilih kartu setelah kursor singgah sebentar.
  //    Jeda ini mencegah kartu "lompat-lompat" saat kursor hanya melintas.
  function clearHover() {
    clearTimeout(hoverTimer);
    hoverTimer = null;
    pendingIndex = null;
  }

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;

    const card = e.target.closest('.pj-card');
    if (!card) { clearHover(); return; }

    const i = Number(card.dataset.index);
    if (i === active) { clearHover(); return; }
    if (performance.now() < lockUntil) return;
    if (pendingIndex === i) return;

    clearHover();
    pendingIndex = i;
    hoverTimer = setTimeout(() => {
      pendingIndex = null;
      setActive(i, { lock: true });
    }, HOVER_DWELL);
  });
  stage.addEventListener('pointerleave', clearHover);

  // 5. Klik kartu / dots, keyboard, swipe (sentuh)
  stage.addEventListener('click', (e) => {
    const card = e.target.closest('.pj-card');
    if (card) setActive(Number(card.dataset.index), { lock: true });
  });
  dots.forEach(dot => dot.addEventListener('click', () => {
    setActive(Number(dot.dataset.index), { lock: true });
  }));

  stage.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = active + (e.key === 'ArrowRight' ? 1 : -1);
    setActive(next, { lock: true });
    const target = cards[Math.min(Math.max(next, 0), cards.length - 1)];
    if (target) target.focus({ preventScroll: true });
  });
  stage.addEventListener('focusin', (e) => {
    const card = e.target.closest('.pj-card');
    if (card) setActive(Number(card.dataset.index), { lock: true });
  });

  let swipeStartX = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') swipeStartX = e.clientX;
  });
  stage.addEventListener('pointerup', (e) => {
    if (swipeStartX === null) return;
    const dx = e.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(dx) > 45) setActive(active + (dx < 0 ? 1 : -1), { lock: true });
  });
  stage.addEventListener('pointercancel', () => { swipeStartX = null; });

  // 6. Cahaya lembut mengikuti kursor
  cards.forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const scale = r.width / card.offsetWidth || 1;
      card.style.setProperty('--mx', ((e.clientX - r.left) / scale) + 'px');
      card.style.setProperty('--my', ((e.clientY - r.top) / scale) + 'px');
    });
  });

  // 7. Animasi masuk: judul naik, kartu menyebar dari tengah
  const revealStage = () => {
    stage.classList.add('is-ready');
    if (!reduceMotion) {
      stage.classList.add('is-intro');
      setTimeout(() => stage.classList.remove('is-intro'), 1700);
    }
  };

  if (reduceMotion) stage.classList.add('is-ready');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (entry.target === head) head.classList.add('is-visible');
      if (entry.target === stage) revealStage();
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (head) observer.observe(head);
      if (!reduceMotion) observer.observe(stage);
    });
  });

  // 8. Parallax halus pada foto latar
  if (reduceMotion) return;
  const bg = section.querySelector('.project-bg');
  if (!bg) return;

  let ticking = false;
  const updateParallax = () => {
    const rect = section.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const limit = rect.height * 0.1;
      const shift = Math.max(-limit, Math.min(limit, rect.top * -0.12));
      bg.style.setProperty('--py', shift.toFixed(1) + 'px');
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateParallax);
  updateParallax();
}
