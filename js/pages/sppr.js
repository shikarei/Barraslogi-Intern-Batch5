/* =========================================================
   js/pages/sppr.js — ISI DINAMIS halaman "Pengambilan Sample Training Data GeoAI SPPR"

   stats : angka ringkas  -> { value: 2, suffix: '', label: '...' }
   steps : tahapan pengerjaan, tampil berurutan dengan nomor
   tools : label data / tools / metode
   Teks lain (latar belakang, tujuan, hasil, kesimpulan) ada di sppr.html
   ========================================================= */
const PAGE_DATA = {
  "stats": [
    {
      "value": 11,
      "suffix": "",
      "label": "Kelas tutupan lahan"
    },
    {
      "value": 105,
      "suffix": "",
      "label": "Kotak mosaik 250 × 250 m"
    },
    {
      "value": 25,
      "suffix": "",
      "label": "Kotak foto udara"
    },
    {
      "value": 50,
      "suffix": " cm",
      "label": "Resolusi mosaik"
    }
  ],
  "steps": [
    {
      "title": "Digitasi sampel awal",
      "text": "Digitasi citra Desa Wanareja (8–9 September)."
    },
    {
      "title": "Digitasi bounding box 1.277 × 1.277 m",
      "text": "Citra mosaik 50 cm Kab. Subang (29 September–9 Oktober)."
    },
    {
      "title": "Digitasi bounding box 250 × 250 m",
      "text": "Citra mosaik 50 cm - AOI Kab. Subang - Total 105 Bounding Box - Fokus Water, Grassland, Cropland (15 Oktober–3 November)."
    },
    {
      "title": "Digitasi pada Foto udara",
      "text": "FU Karanganyar Cigadung (Box 1–15) & FU Tambakmekar (Box 16–25) - Fokus Cropland & Building (12–23 November)."
    },
    {
      "title": "Conversion & Merge",
      "text": "Konversi hasil training model dari SuperMap & lalu merge dataset melalui script Python (24 November)."
    },
    {
      "title": "Inference Model",
      "text": "Inference hasil training model pada area baru dengan plugin GeoAI QGIS (24 November)."
    }
  ],
  "tools": [
    "SuperMap",
    "Python",
    "QGIS · plugin GeoAI",
    "Mosaik 50 cm dan foto udara",
    "11 kelas tutupan lahan"
  ]
};
