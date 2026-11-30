/* =========================================================
   js/pages/flood.js — ISI DINAMIS halaman "Analisis Ruas Jalur Kritis Terhadap Gangguan Banjir"

   stats : angka ringkas  -> { value: 2, suffix: '', label: '...' }
   steps : tahapan pengerjaan, tampil berurutan dengan nomor
   tools : label data / tools / metode
   Teks lain (latar belakang, tujuan, hasil, kesimpulan) ada di flood.html
   ========================================================= */
const PAGE_DATA = {
  "stats": [
    {
      "value": 2,
      "suffix": "",
      "label": "Kejadian banjir (22 Jan dan 1 Mar 2025)"
    },
    {
      "value": 3084,
      "suffix": "",
      "label": "Ruas jalan (230,4 km)"
    },
    {
      "value": 130,
      "suffix": "",
      "label": "Kandidat ruas kritis"
    },
    {
      "value": 54,
      "suffix": "",
      "label": "Pasangan rute disimulasikan"
    }
  ],
  "steps": [
    {
      "title": "Perencanaan",
      "text": "Studi literatur, landasan teori, rumusan masalah, dan metode (1–4 September)."
    },
    {
      "title": "Data dan tools",
      "text": "Jupyter dan library Python (10 Sep), data jalan dan banjir (11 Sep), genangan dari GEE (18 Sep)."
    },
    {
      "title": "Pembersihan data",
      "text": "Cleaning batas administrasi dan jaringan jalan dengan Python (14 Oktober)."
    },
    {
      "title": "Kepentingan ruas",
      "text": "Graf 2.475 simpul dan 6.056 sisi, lalu betweenness centrality (9 November)."
    },
    {
      "title": "Keterdampakan banjir",
      "text": "Reprojection dan intersection genangan, rata-rata persentase genangan per ruas, persentil 75: 771 ruas jadi 130 kandidat (9–10 November)."
    },
    {
      "title": "Simulasi dan peringkat",
      "text": "Dijkstra 18 asal × 3 tujuan (54 pasangan), identifikasi ruas pemutus, peringkat akhir (11 November)."
    }
  ],
  "tools": [
    "Sentinel-1 SAR",
    "Google Earth Engine",
    "Python · NetworkX",
    "Betweenness centrality",
    "Dijkstra",
    "Kecamatan Bojonegoro"
  ]
};
