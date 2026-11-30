/* =========================================================
   js/pages/mining.js — ISI DINAMIS halaman "Dashboard Mining Detection and Protected Areas"

   stats : angka ringkas  -> { value: 2, suffix: '', label: '...' }
   steps : tahapan pengerjaan, tampil berurutan dengan nomor
   tools : label data / tools / metode
   Teks lain (latar belakang, tujuan, hasil, kesimpulan) ada di mining.html
   ========================================================= */
const PAGE_DATA = {
  "stats": [
    {
      "value": 13,
      "suffix": "",
      "label": "Negara"
    },
    {
      "value": 124838,
      "suffix": "",
      "label": "Titik deteksi valid"
    },
    {
      "value": 2047,
      "suffix": "",
      "label": "Poligon kawasan lindung (WDPA)"
    },
    {
      "value": 191,
      "suffix": "",
      "label": "Kawasan lindung bertitik deteksi"
    }
  ],
  "steps": [
    { "title": "Pengumpulan data", "text": "Titik deteksi Africa Mining Watch, kawasan lindung WDPA, dan batas administrasi 13 negara (4 November)." },
    { "title": "Cleaning data", "text": "Cek baris, kolom, duplikat, dan nilai kosong; koordinat tidak valid dibuang. Hasil: 124.838 titik valid (EPSG:4326)." },
    { "title": "Penyiapan kawasan lindung", "text": "Shapefile digabung, CRS disamakan, geometri diperbaiki, lalu di-dissolve per SITE_ID. Hasil: 2.047 poligon." },
    { "title": "Point-in-polygon", "text": "Spatial join titik dengan poligon. Hasil: 11.223 relasi, 191 kawasan." },
    { "title": "Statistik", "text": "Agregasi per negara, area administratif, kategori IUCN, dan kawasan lindung; layer diekspor ke GeoPackage." },
    { "title": "Penyusunan dashboard", "text": "Peta utama, pie chart IUCN dan tipe designation, indikator luas, serta bar chart top 10 wilayah dan kawasan lindung (5 November)." }
  ],
  "tools": ["Python · GeoPandas", "Africa Mining Watch", "WDPA (Protected Planet)", "GeoPackage", "KALA Enterprise"]
};
