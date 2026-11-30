/* =========================================================
   js/pages/extra.js — ISI halaman "Kegiatan Pendukung Lainnya"

   stats      : angka ringkas di bagian atas
   activities : daftar kegiatan, tiap kegiatan berisi:
     title       judul kegiatan
     time        waktu / durasi (teks bebas)
     summary     1–2 kalimat penjelasan singkat
     itemsLabel  judul daftar poin ("Yang dikerjakan", dst.)
     items       poin-poin yang dikerjakan
     tools       label software / data / metode
     images      gambar bukti atau hasil kegiatan:
                 isi src dengan path gambar, mis. 'assets/img/extra-1a.jpg'
                 (kalau src kosong, tampil kotak placeholder)
   Tambah kegiatan baru = tambah satu objek lagi di activities.
   ========================================================= */
const PAGE_DATA = {
  "stats": [
    {
      "value": 7,
      "suffix": "",
      "label": "Kegiatan pelengkap"
    }
  ],
  "activities": [
    {
      "title": "Pengolahan Citra SAR StriX",
      "time": "7 September",
      "summary": "Pra-pengolahan citra SAR StriX agar siap dianalisis.",
      "itemsLabel": "Yang dikerjakan",
      "items": [
        "Konversi Gamma0 ke desibel (dB)",
        "Penyesuaian rentang nilai",
        "Resampling resolusi spasial: 5 m menjadi 2,2 m"
      ],
      "tools": [
        "StriX-4 · VV",
        "GeoTIFF · EPSG:32751"
      ],
      "images": [
        { "src": "assets/img/strix1.png", "caption": "Citra sebelum pengolahan" },
        { "src": "assets/img/strix3.png", "caption": "Citra setelah konversi dan resampling" }
      ]
    },
    {
      "title": "Pengambilan Citra Google Satellite",
      "time": "14–15 September",
      "summary": "Citra Google Satellite diambil lewat SAS Planet.",
      "itemsLabel": "Yang dikerjakan",
      "items": [
        "Instalasi SAS Planet",
        "Pengambilan citra zoom 16 dan zoom 19"
      ],
      "tools": [
        "SAS Planet",
        "Google Satellite"
      ],
      "images": [
        { "src": "assets/img/sas1.png", "caption": "Proses pengunduhan di SAS Planet" },
        { "src": "assets/img/sas2.png", "caption": "Hasil citra Google Satellite" }
      ]
    },
    {
      "title": "Pengambilan Citra Sentinel-2 DR3",
      "time": "16–17 September",
      "summary": "Citra Sentinel-2 DR3 diambil dari Copernicus Browser melalui script.",
      "itemsLabel": "Yang dikerjakan",
      "items": [
        "Akses Copernicus Browser",
        "Pengambilan citra & enhance resolusi dengan script"
      ],
      "tools": [
        "Copernicus Browser",
        "Sentinel-2 DR3"
      ],
      "images": [
        { "src": "assets/img/s2dr31.png", "caption": "Proses pengambilan data" },
        { "src": "assets/img/s2dr32.png", "caption": "Hasil citra Sentinel-2 DR3" }
      ]
    },
    {
      "title": "Project KAI: Rute POI ke Titik Aset",
      "time": "21–22 September",
      "summary": "Menyiapkan POI dari OSM dan menyambungkannya ke titik aset KAI lewat jaringan jalan.",
      "itemsLabel": "Yang dikerjakan",
      "items": [
        "Ekspor POI (Commercial, Education, Public, Healthcare) dan Roads dari OSM Export Tool",
        "Pembersihan data POI dengan Python",
        "Penyambungan titik aset dan POI berdasarkan jaringan jalan"
      ],
      "tools": [
        "OSM Export Tool",
        "Python",
        "Jaringan jalan"
      ],
      "images": [
        { "src": "assets/img/kai1.png", "caption": "Hasil ekspor POI dan jalan dari OSM" },
        { "src": "assets/img/kai2.png", "caption": "Rute aset ke POI" }
      ]
    },
    {
      "title": "Eksplorasi dan Dokumentasi KALA Enterprise",
      "time": "23–28 September",
      "summary": "Mempelajari platform dashboard KALA Enterprise dan mendokumentasikan fitur konfigurasinya.",
      "itemsLabel": "Yang dikerjakan",
      "items": [
        "Container Configuration (Filter dan Tab)",
        "Layer Style (Filter dan List)",
        "Filter Configuration (Map)",
        "Interaction Configuration (Chart)"
      ],
      "tools": [
        "KALA Enterprise",
        "Dashboard"
      ],
      "images": [
        { "src": "assets/img/kala1.png", "caption": "Contoh konfigurasi dashboard" }
      ]
    },
    {
      "title": "Pengambilan Data Bahaya Bencana InaRISK",
      "time": "September",
      "summary": "Data bahaya bencana diambil dari InaRISK Portal sebagai data pendukung.",
      "itemsLabel": "Jenis bahaya",
      "items": [
        "Kebakaran hutan dan lahan",
        "Tsunami",
        "Letusan gunung api",
        "Tanah longsor",
        "Gempa bumi",
        "Banjir"
      ],
      "tools": [
        "InaRISK Portal"
      ],
      "images": [
        { "src": "assets/img/inarisk1.png", "caption": "Proses pengambilan data" },
        { "src": "assets/img/inarisk2.png", "caption": "Hasil data bahaya bencana" }
      ]
    },
    {
      "title": "Training dari Tim Kreatif dan Tim Developer",
      "time": "26 November",
      "summary": "Pembekalan dari Creative & External Relation Manager dan tim developer.",
      "itemsLabel": "Materi",
      "items": [
        "Tools dan website untuk desain",
        "Machine learning dengan Python"
      ],
      "tools": [
        "Training",
        "Machine learning"
      ],
      "images": [
        { "src": "assets/img/cer1.png", "caption": "Training dari Creative & External Relation Manager" },
        { "src": "assets/img/dev1.png", "caption": "Training dari tim Developer" }
      ]
    }
  ]
};
