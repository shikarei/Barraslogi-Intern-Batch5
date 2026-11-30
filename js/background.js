/* =========================================================
   background.js — foto latar makin gelap saat scroll
   ========================================================= */
function initBackgroundFade() {
  const fade = document.getElementById('bgFade');
  if (!fade) return;

  const update = () => {
    const start = window.innerHeight * 0.25;
    const end = window.innerHeight * 1.4;
    const p = (window.scrollY - start) / (end - start);
    fade.style.opacity = Math.min(1, Math.max(0, p));
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
