/* =========================================================
   extra.js — menampilkan daftar kegiatan di extra.html
   Data dari PAGE_DATA.activities (js/pages/extra.js).
   Harus dimuat SEBELUM js/page.js agar elemennya ikut beranimasi.
   ========================================================= */
function renderExtra(list) {
  const el = document.getElementById('exList');
  if (!el || !Array.isArray(list)) return;

  el.innerHTML = list.map((a, i) => {
    const num = String(i + 1).padStart(2, '0');

    const items = (a.items || []).map(t => `<li class="reveal">${t}</li>`).join('');
    const tools = (a.tools || []).map(t => `<li class="reveal">${t}</li>`).join('');
    const figs = (a.images || []).map(img => {
      const caption = img.caption || '';
      const media = img.src
        ? `<img src="${img.src}" alt="${caption}" loading="lazy">`
        : `<div class="pg-placeholder"><i class="bi bi-image"></i>Tempatkan gambar di sini</div>`;
      return `<figure class="pg-figure reveal">${media}<figcaption>${caption}</figcaption></figure>`;
    }).join('');

    return `
      <article class="ex-item">
        <header class="ex-head">
          <span class="ex-num reveal" aria-hidden="true">${num}</span>
          <h3 class="pg-h2 split ex-title">${a.title}</h3>
          <p class="ex-time reveal"><i class="bi bi-calendar3"></i>${a.time || ''}</p>
        </header>
        <div class="ex-body pg-body">
          <p class="ex-sum reveal">${a.summary || ''}</p>
          ${items ? `<div class="ex-block">
            <h4 class="ex-label reveal">${a.itemsLabel || 'Yang dikerjakan'}</h4>
            <ul class="pg-list">${items}</ul>
          </div>` : ''}
          ${tools ? `<ul class="pg-tools ex-tools">${tools}</ul>` : ''}
          ${figs ? `<div class="ex-figs">${figs}</div>` : ''}
        </div>
      </article>`;
  }).join('');
}

renderExtra(typeof PAGE_DATA !== 'undefined' ? PAGE_DATA.activities : []);
