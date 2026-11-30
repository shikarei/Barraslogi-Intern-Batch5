/* =========================================================
   project-data.js — ISI KARTU PROJECT (edit di sini)

   accent : 'cyan' | 'amber' | 'white'
   icon   : nama ikon Bootstrap Icons (https://icons.getbootstrap.com)
   tags   : label kecil di bagian bawah kartu
   href   : halaman detail yang dibuka tombol panah
   Isi disesuaikan dengan logbook dan draft laporan.
   ========================================================= */
const PROJECT_DATA = [
  {
    accent: 'cyan',
    icon: 'bi-cpu',
    title: 'Digitasi Sample Training Data GeoAI SPPR',
    href: 'sppr.html',
    description: 'Digitasi sampel tutupan lahan 11 kelas di Kabupaten Subang sebagai data training model GeoAI.',
    tags: ['GeoAI', '11 kelas', 'Subang']
  },

/*
  {
    accent: 'amber',
    icon: 'bi-water',
    title: 'Analisis Ruas Jalur Kritis Terhadap Gangguan Banjir',
    href: 'flood.html',
    description: 'Menentukan ruas jalan paling kritis di Kecamatan Bojonegoro dari struktur jaringan jalan dan genangan banjir.',
    tags: ['Betweenness centrality', 'Sentinel-1 SAR', 'Bojonegoro']
  },
*/

  {
    accent: 'amber',
    icon: 'bi-globe-europe-africa',
    title: 'Dashboard Mining Detection and Protected Areas',
    href: 'mining.html',
    description: 'Irisan titik deteksi tambang dan kawasan lindung di 13 negara Afrika Barat dan Cekungan Kongo.',
    tags: ['Dashboard', 'Deteksi tambang', 'Kawasan lindung']
  },
  {
    accent: 'cyan',
    icon: 'bi-lightning-charge-fill',
    title: 'Dashboard Persebaran Fasilitas Energi Baru Terbarukan',
    href: 'energy.html',
    description: 'Persebaran pembangkit EBT dan infrastruktur ketenagalistrikan di Indonesia.',
    tags: ['Dashboard', 'EBT', 'Indonesia']
  },
  {
    accent: 'amber',
    icon: 'bi-collection-fill',
    title: 'Kegiatan Pendukung Lainnya',
    href: 'extra.html',
    description: 'Kegiatan pelengkap: pengolahan citra, Project KAI, KALA Enterprise, dan training dari divisi lain.',
    tags: ['']
  }
];

/* Kartu yang berada di tengah saat halaman pertama dibuka (0 = kartu pertama) */
const PROJECT_START = 2;
