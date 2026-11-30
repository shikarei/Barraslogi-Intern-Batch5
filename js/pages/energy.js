/* =========================================================
   js/pages/energy.js — ISI DINAMIS halaman "Dashboard Persebaran Fasilitas Energi Baru Terbarukan"

   stats : angka ringkas  -> { value: 2, suffix: '', label: '...' }
   steps : tahapan pengerjaan, tampil berurutan dengan nomor
   tools : label data / tools / metode
   Teks lain (latar belakang, tujuan, hasil, kesimpulan) ada di energy.html
   ========================================================= */
const PAGE_DATA = {
  "stats": [
    {
      "value": 643,
      "suffix": "",
      "label": "Record pembangkit"
    },
    {
      "value": 368,
      "suffix": "",
      "label": "Pembangkit EBT"
    },
    {
      "value": 1081,
      "suffix": "",
      "label": "Gardu induk"
    },
    {
      "value": 4141,
      "suffix": "",
      "label": "Saluran transmisi"
    }
  ],
  "steps": [
    { "title": "Pengumpulan data", "text": "CSV pembangkit, gardu induk, dan transmisi dari Indonesia Power Map, plus batas 38 provinsi (4 November)." },
    { "title": "Cleaning data", "text": "Koordinat divalidasi pada rentang Indonesia, ID duplikat dihapus, teks dirapikan." },
    { "title": "Pembentukan geometri", "text": "Pembangkit dan gardu menjadi titik, transmisi menjadi garis (EPSG:4326); spatial join ke provinsi dan pulau." },
    { "title": "Klasifikasi pembangkit", "text": "EBT (surya, hidro, panas bumi, angin, bioenergi), non-EBT, dan BESS. Hasil: 368 EBT, 225 non-EBT, 48 perlu verifikasi." },
    { "title": "Statistik", "text": "Jumlah dan kapasitas per provinsi, pulau, dan kategori energi; layer diekspor ke GeoPackage lalu Shapefile." },
    { "title": "Penyusunan dashboard", "text": "Peta utama, indikator jumlah dan kapasitas, pie chart komposisi EBT, serta bar chart kapasitas per pulau (6 November)." }
  ],
  "tools": ["Python · GeoPandas", "Indonesia Power Map", "GeoPackage dan Shapefile", "Batas 38 provinsi", "KALA Enterprise"]
};
