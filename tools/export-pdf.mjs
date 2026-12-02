/* =========================================================
   tools/export-pdf.mjs — ekspor SELURUH web menjadi satu PDF

   Hasil: Batch5-Internship-Barraslogi.pdf (di folder utama project)
   Urutan halaman: Home → SPPR → Banjir → Mining → Energi → Extra
   Tiap halaman web menjadi satu halaman PDF panjang (lebar 1440 px),
   jadi tampilannya sama seperti di layar, tanpa terpotong di tengah.

   Cara pakai (sekali pasang, lalu ulangi hanya perintah terakhir):
     cd tools
     npm install
     npm run export
   Butuh Node.js dan Google Chrome (atau Microsoft Edge) terpasang.
   ========================================================= */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { PDFDocument } from 'pdf-lib';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = ['index', 'sppr', 'flood', 'mining', 'energy', 'extra'];
const OUT = path.join(ROOT, 'Batch5-Internship-Barraslogi.pdf');
const WIDTH = 1440;      // lebar halaman PDF (px)
const VIEW_H = 900;      // tinggi layar acuan untuk satuan vh

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif',
  '.pdf': 'application/pdf'
};

/* Server statis kecil agar halaman dibuka persis seperti Live Server */
function startServer() {
  const server = http.createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (rel.endsWith('/')) rel += 'index.html';
      const file = path.join(ROOT, rel);
      if (!file.startsWith(ROOT)) throw new Error('forbidden');
      const data = await fs.readFile(file);
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404); res.end('Not found');
    }
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

/* CSS tambahan khusus saat ekspor */
const EXPORT_CSS = `
  html, body { overflow: visible !important; }
  body { position: relative; }
  body.page { transition: none !important; }
  /* Foto latar beranda: tidak lagi fixed; menggelap seperti saat scroll */
  .bg { position: absolute !important; inset: 0 0 auto 0 !important; height: ${VIEW_H}px !important;
        animation: none !important; translate: none !important; transform: scale(1.05) !important; }
  .bg-fade { position: absolute !important; inset: 0 !important; opacity: 1 !important;
        background: linear-gradient(to bottom, transparent 0, transparent ${VIEW_H * 0.25}px, #000 ${VIEW_H * 1.4}px) !important; }
  .pg-progress, .dl-pdf { display: none !important; }
  .pg-bar { position: absolute !important; }
  /* Tema warna per section (di web berganti saat scroll) */
  .pg-section, .pg-pager, .pg-footer { background: var(--pg-bg); color: var(--pg-text); }
  .pg-pager { box-shadow: 0 0 0 2000px var(--pg-bg); clip-path: inset(0 -2000px); }
  [data-theme="dark"]  { --pg-bg:#000; --pg-text:#fff; --pg-muted:rgba(255,255,255,.8); --pg-surface:rgba(255,255,255,.05); --pg-line:rgba(255,255,255,.16); --pg-accent:var(--page-accent); }
  [data-theme="navy"]  { --pg-bg:#002945; --pg-text:#fff; --pg-muted:rgba(255,255,255,.82); --pg-surface:rgba(255,255,255,.07); --pg-line:rgba(255,255,255,.18); --pg-accent:var(--page-accent); }
  [data-theme="light"] { --pg-bg:#b4c8db; --pg-text:#06223a; --pg-muted:rgba(6,34,58,.82); --pg-surface:rgba(255,255,255,.4); --pg-line:rgba(0,41,69,.22); --pg-accent:var(--page-accent-light); }
`;

async function launchBrowser() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try { return await chromium.launch(channel ? { channel } : {}); } catch { /* coba berikutnya */ }
  }
  throw new Error('Chrome atau Edge tidak ditemukan. Pasang Google Chrome lalu jalankan ulang.');
}

async function main() {
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await launchBrowser();
  const merged = await PDFDocument.create();

  for (const name of PAGES) {
    process.stdout.write(`• ${name}.html ... `);
    const ctx = await browser.newContext({ viewport: { width: WIDTH, height: VIEW_H } });
    const page = await ctx.newPage();

    // satuan vh/svh diganti piksel tetap (agar tidak ikut memanjang saat dicetak)
    await page.route(`${base}/**/*.css`, async route => {
      const resp = await route.fetch();
      const css = (await resp.text()).replace(/(-?\d*\.?\d+)\s?(?:s|d|l)?vh\b/g,
        (_, n) => `${(parseFloat(n) * VIEW_H / 100).toFixed(2)}px`);
      await route.fulfill({ response: resp, body: css });
    });

    // reduced-motion membuat semua animasi langsung berada di keadaan akhir
    await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });
    await page.goto(`${base}/${name}.html#export`, { waitUntil: 'networkidle' }); // hash: loading screen dilewati
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: EXPORT_CSS });

    // scroll sampai bawah agar gambar lazy-load dan observer terpicu
    await page.evaluate(async () => {
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(600);

    // garis timeline terisi penuh
    await page.evaluate(() => {
      const tl = document.getElementById('timelineList');
      if (tl) tl.style.setProperty('--tl-p', tl.offsetHeight + 'px');
    });
    await page.waitForTimeout(200);

    const height = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
    const pdf = await page.pdf({
      width: `${WIDTH}px`, height: `${height + 2}px`,
      printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 },
      pageRanges: '1'
    });
    const doc = await PDFDocument.load(pdf);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach(p => merged.addPage(p));
    await ctx.close();
    console.log(`OK (${height}px)`);
  }

  merged.setTitle('Batch 5 Internship – PT Barrakusuma Spatial Teknologi');
  await fs.writeFile(OUT, await merged.save());
  await browser.close();
  server.close();
  console.log(`\nSelesai: ${OUT}`);
}

main().catch(err => { console.error('\nGagal:', err.message); process.exit(1); });
