# Batch 5 Internship — PT Barrakusuma Spatial Teknologi

Website satu halaman (single page). Buka `index.html` di browser, atau pakai
ekstensi **Live Server** di VS Code.

## Struktur

```
batch5-internship/
├── index.html            # halaman utama (hero + timeline + project)
├── sppr.html             # detail Project 1
├── flood.html            # detail Project 2
├── mining.html           # detail Project 3
├── energy.html           # detail Project 4
├── extra.html            # Kegiatan Pendukung Lainnya (kegiatan kecil 1–2 hari)
├── css/
│   ├── base.css          # warna, font, reset, foto latar
│   ├── hero.css          # pembuka halaman: panel, navigasi, judul, animasi masuk
│   ├── collage.css       # animated image collage di sisi kanan hero
│   ├── timeline.css      # tampilan & animasi timeline
│   ├── project.css       # section Project (foto kota, kartu glass coverflow)
│   ├── page.css          # template bersama halaman detail
│   └── pages/            # warna aksen & foto hero tiap halaman detail
├── js/
│   ├── timeline-data.js  # ISI timeline (edit di sini)
│   ├── project-data.js   # ISI kartu Project (edit di sini)
│   ├── hero-data.js      # ISI gambar collage hero (edit di sini)
│   ├── hero.js           # gerak hero mengikuti kursor + collage
│   ├── background.js     # latar menggelap saat scroll
│   ├── timeline.js       # render timeline + animasi scroll
│   ├── project.js        # kartu Project: hover/klik/swipe, animasi, parallax
│   ├── page.js           # logika bersama halaman detail
│   ├── extra.js          # menampilkan daftar kegiatan di extra.html
│   ├── pages/            # isi dinamis (tahapan, tools, angka) tiap halaman
│   └── main.js           # menjalankan semua modul
└── assets/img/           # taruh foto latar di sini
```

## Yang sering diedit

- **Gambar collage di hero** → `js/hero-data.js` (isi `src`; lebih dari 5 gambar = bingkai bergantian)
- **Isi timeline** → `js/timeline-data.js`
- **Isi kartu Project** → `js/project-data.js` (kartu yang di tengah saat awal: `PROJECT_START`)
- **Isi halaman detail** → teks di `sppr.html` dst., tahapan/tools/angka di `js/pages/*.js`, warna & foto hero di `css/pages/*.css`
- **Kegiatan kecil di extra.html** → `js/pages/extra.js` (tambah objek di `activities`; isi `src` gambar untuk bukti/hasil)
- **Tujuan tombol panah kartu** → `href` di `js/project-data.js`
- **Foto latar Project** → `--project-bg-image` di `css/base.css`
- **Foto latar** → `--bg-image` di `css/base.css` (mis. `url("../assets/img/gedung.jpg")`)
- **Warna** → variabel di bagian `:root` pada `css/base.css`
- **Menu navigasi** → `<nav>` di `index.html`

## Menambah section baru

1. Tambah `<section id="nama">` di `index.html` (sebelum tag `<script>`).
2. Buat `css/nama.css` dan daftarkan di `<head>` setelah `timeline.css`.
3. Kalau perlu logika, buat `js/nama.js` (fungsi `initNama()`), daftarkan
   sebelum `main.js`, lalu panggil di `main.js`.

Script sengaja ditulis tanpa ES module supaya tetap jalan saat file dibuka
langsung (double-click) tanpa server.

## Halaman detail project

- Tema warna berganti otomatis saat scroll: hitam (hero, Latar belakang, Tujuan, Ringkasan)
  -> navy `#002945` (Tahapan pengerjaan, Data dan tools) -> biru keabu-abuan `#B4C8DB` (Hasil, Kesimpulan, navigasi, footer).
  Tema tiap section diatur lewat atribut `data-theme="dark|navy|light"` pada tag `<section>`.
- Warna tema ada di `css/page.css` (blok `body.page[data-theme=...]`).
- Aksen warna per halaman: `--page-accent` (latar gelap) dan `--page-accent-light` (latar putih)
  di `css/pages/<nama>.css`.
- Animasi teks memakai class `reveal` (elemen biasa) dan `split` (judul per kata).
  Beri class `reveal` pada elemen baru agar ikut beranimasi.

