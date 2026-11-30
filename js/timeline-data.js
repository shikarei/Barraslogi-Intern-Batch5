/* =========================================================
   timeline-data.js — ISI TIMELINE (sumber: logbook magang)

   accent : 'cyan' | 'amber' | 'white'
   icon   : nama ikon Bootstrap Icons (https://icons.getbootstrap.com)
   ========================================================= */
const TIMELINE_DATA = [
  {
    accent: 'cyan',
    icon: 'bi-compass',
    month: 'September',
    phase: '',
    description: '',
    points: [
      'Onboarding & pengenalan lingkup kerja instansi',
      'Perancangan mini project',
      'Pengolahan citra StriX',
      'Pengambilan data citra Google Sstellite & Sentinel-2 DR3',
      'SPPR: digitasi sample awal GeoAI',
      'Project KAI: export POI dan rute aset',
      'Eksplorasi KALA Enterprise'
    ]
  },
  {
    accent: 'amber',
    icon: 'bi-bullseye',
    month: 'Oktober',
    phase: '',
    description: '',
    points: [
      'SPPR: digitasi sample training model GeoAI (105 box)',
      'Mini Project: skema pengolahan dan cleaning data (script Python)',
    ]
  },
  {
    accent: 'cyan',
    icon: 'bi-flag-fill',
    month: 'November',
    phase: '',
    description: '',
    points: [
      'SPPR: digitasi sample training model GeoAI pada citra & FU',
      'Dashboard tematik: Africa Mining Area & Renewable Energy Indonesia',
      'Mini Project: pengolahan data',
      'GeoAI SPPR: conversion data hasil training, merge, & inference model',
      'Training CER: tools & website design',
      'Training developer: machine learning python',
    ]
  }
];
