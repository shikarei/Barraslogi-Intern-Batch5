/* =========================================================
   timeline.js — render timeline + animasi yang digerakkan scroll
   Data dibaca dari TIMELINE_DATA (js/timeline-data.js)

   - garis terisi mengikuti posisi scroll (halus, dengan easing)
   - kartu & penanda aktif saat garis melewatinya, dan menutup
     kembali saat user scroll ke atas (animasi dua arah)
   - judul section dipecah per kata dan muncul sesuai arah scroll
   ========================================================= */
function initTimeline(data) {
  const container = document.getElementById('timelineList');
  if (!container || !Array.isArray(data)) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Render item (--k = urutan muncul teks di dalam kartu)
  container.innerHTML = data.map((item, index) => {
    const side = index % 2 === 0 ? 'left' : 'right';
    const points = (item.points || [])
      .map((p, j) => `<li class="tl-t" style="--k:${3 + j}">${p}</li>`).join('');
    return `
      <div class="tl-item ${side}" data-accent="${item.accent}">
        <span class="tl-marker"><i class="bi ${item.icon}"></i></span>
        <div class="tl-card">
          <h3 class="tl-t" style="--k:0">${item.month}</h3>
          <div class="tl-phase tl-t" style="--k:1">${item.phase}</div>
          <p class="tl-t" style="--k:2">${item.description}</p>
          <ul>${points}</ul>
        </div>
      </div>`;
  }).join('');

  // 2. Garis progres + titik cahaya di ujungnya
  const progress = document.createElement('div');
  progress.id = 'tlProgress';
  const tip = document.createElement('div');
  tip.id = 'tlTip';
  container.prepend(progress, tip);

  const items = Array.from(container.querySelectorAll('.tl-item'));
  let current = 0;     // posisi garis yang sedang digambar (di-ease)
  let target = 0;      // posisi garis sesuai scroll
  let raf = null;

  function measure() {
    const rect = container.getBoundingClientRect();
    // garis "aktif" berada sekitar 55% tinggi layar
    target = Math.max(0, Math.min(container.offsetHeight, window.innerHeight * 0.55 - rect.top));
  }

  function render() {
    container.style.setProperty('--tl-p', current.toFixed(1) + 'px');
    tip.style.opacity = current > 2 && current < container.offsetHeight - 2 ? '1' : '0';
    items.forEach(item => {
      const markerCenter = item.offsetTop + 28;
      item.classList.toggle('is-visible', current >= markerCenter);
    });
  }

  function loop() {
    current += (target - current) * 0.14;
    if (Math.abs(target - current) < 0.4) current = target;
    render();
    raf = current !== target ? requestAnimationFrame(loop) : null;
  }

  function onScroll() {
    measure();
    if (!raf) raf = requestAnimationFrame(loop);
  }

  if (reduceMotion) {
    current = target = container.offsetHeight;
    render();
    tip.style.opacity = '0';
  } else {
    measure();
    current = target;
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }

  // 3. Judul section: dipecah per kata
  const title = document.querySelector('#timeline .tl-head h2');
  const subtitle = document.querySelector('#timeline .tl-head p');

  if (title) {
    const text = title.textContent.trim();
    title.setAttribute('aria-label', text);
    title.innerHTML = text.split(/\s+/).map((w, i) =>
      `<span class="w" aria-hidden="true"><span class="wi" style="--w:${i}">${w}</span></span>`
    ).join(' ');
  }

  const headEls = [title, subtitle].filter(Boolean);
  if (reduceMotion) {
    headEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  // Muncul sedikit di dalam layar; hilang (reset) setelah benar-benar keluar layar.
  // Arah datang berikutnya mengikuti sisi tempat elemen keluar -> animasi dua arah.
  const showObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: [0, 0.3, 0.6], rootMargin: '0px 0px -70px 0px' });

  const hideObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        entry.target.dataset.dir = entry.boundingClientRect.top < 0 ? 'top' : 'bottom';
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0 });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      headEls.forEach(el => { showObserver.observe(el); hideObserver.observe(el); });
    });
  });
}
