import type {
  FilterMaterial,
  FilterMaterialId,
  PollutionIndicator,
  QuizQuestion,
  RiverSample,
  SectionInfo,
  SimulationResult,
} from '../types';

export const HERO_PROBLEM_STATEMENT =
  'Air sungai di belakang sekolah keruh dan berbau. Bisakah kita membuat filter air dari bahan murah?';

export const SECTIONS: SectionInfo[] = [
  {
    id: 'misteri',
    order: '01',
    title: 'Misteri Air Keruh',
    subtitle: 'Selidiki sampel air sungai di belakang sekolah dan kenali indikator fisika, kimia, serta biologi pencemaran air.',
    stemFocus: 'Sains · Investigasi Pencemaran',
    durationLabel: '5 Menit',
    actionLabel: 'Selidiki Sampel',
  },
  {
    id: 'lapisan',
    order: '02',
    title: 'Kenali Lapisan Filter',
    subtitle: 'Bongkar cara kerja 5 bahan penyaring murah di sekitar kita dan bedakan filtrasi mekanis dengan adsorpsi.',
    stemFocus: 'Teknologi · Sifat Bahan',
    durationLabel: '5 Menit',
    actionLabel: 'Pelajari Bahan',
  },
  {
    id: 'rancang',
    order: '03',
    title: 'Rancang Filtermu',
    subtitle: 'Susun urutan lapisan botol filter dengan anggaran hemat, lalu uji aliran air sungai secara langsung di lab virtual.',
    stemFocus: 'Rekayasa & Matematika · Uji Purwarupa',
    durationLabel: '8 Menit',
    actionLabel: 'Buka Lab Filter',
  },
  {
    id: 'kuis',
    order: '04',
    title: 'Kuis Air Jernih',
    subtitle: 'Uji pemahamanmu tentang penyebab pencemaran air, prinsip kerja penyaringan, dan solusi ramah lingkungan.',
    stemFocus: 'Evaluasi · Refleksi STEM',
    durationLabel: '5 Menit',
    actionLabel: 'Kerjakan Kuis',
  },
];

export const RIVER_SAMPLES: RiverSample[] = [
  {
    id: 'sampel-a',
    code: 'Sampel A',
    name: 'Air Permukaan Keruh & Berlumpur',
    location: 'Tepian sungai dekat saluran tanah hujan',
    waterColorHex: '#8C6D46',
    turbidityNtu: 185,
    ph: 7.3,
    dissolvedOxygenMgL: 4.1,
    odorLevel: 'Bau tanah & apek',
    statusLabel: 'Tercemar Berat',
    isPolluted: true,
    pollutantSource: 'Erosi tanah, serpihan daun membusuk, dan partikel lumpur padat tersuspensi.',
    particles: [
      {
        id: 'p-1',
        label: 'Partikel Lumpur Halus',
        category: 'Fisika',
        sizeLabel: '0,05 – 0,3 mm',
        description: 'Butiran tanah melayang yang memantulkan cahaya sehingga air tampak cokelat keruh.',
      },
      {
        id: 'p-2',
        label: 'Serpihan Daun & Ranting',
        category: 'Fisika',
        sizeLabel: '2 – 15 mm',
        description: 'Sisa tumbuhan yang ikut terbawa aliran air hujan dan menyumbat aliran kecil.',
      },
      {
        id: 'p-3',
        label: 'Mikroplastik & Serat',
        category: 'Fisika',
        sizeLabel: '0,5 – 2 mm',
        description: 'Pecahan plastik kemasan dari selokan sekolah yang tidak dapat terurai.',
      },
    ],
    scientificNote:
      'Tingkat kekeruhan 185 NTU jauh di atas batas aman air bersih (maksimal 5 NTU menurut standar air minum/bersih). Kekeruhan tinggi menghalangi cahaya matahari masuk ke dasar sungai.',
  },
  {
    id: 'sampel-b',
    code: 'Sampel B',
    name: 'Air Berbusa & Berbau Menyengat',
    location: 'Dekat pipa buangan cucian kantin sekolah',
    waterColorHex: '#7A7665',
    turbidityNtu: 120,
    ph: 8.9,
    dissolvedOxygenMgL: 3.2,
    odorLevel: 'Bau deterjen & menyengat',
    statusLabel: 'Tercemar Berat',
    isPolluted: true,
    pollutantSource: 'Limbah cair deterjen pencuci piring, sabun, dan sisa minyak goreng.',
    particles: [
      {
        id: 'p-4',
        label: 'Molekul Surfaktan Deterjen',
        category: 'Kimia',
        sizeLabel: 'Terlarut (Molekuler)',
        description: 'Zat kimia pembentuk busa yang menaikkan pH menjadi basa (8,9) dan merusak insang ikan.',
      },
      {
        id: 'p-5',
        label: 'Senyawa Penyebab Bau (VOC)',
        category: 'Kimia',
        sizeLabel: 'Terlarut (Molekuler)',
        description: 'Molekul terlarut yang lolos dari saringan pasir biasa sehingga butuh arang aktif untuk mengikatnya.',
      },
    ],
    scientificNote:
      'Air yang terlihat sedikit lebih bening belum tentu bersih. Senyawa kimia deterjen terlarut menaikkan pH ke angka basa (8,9) dan menghasilkan bau menyengat yang harus diserap secara kimiawi.',
  },
  {
    id: 'sampel-c',
    code: 'Sampel C',
    name: 'Air Gelap Rendah Oksigen',
    location: 'Cekungan air tenang di balik tumpukan sampah organik',
    waterColorHex: '#5B5642',
    turbidityNtu: 160,
    ph: 6.1,
    dissolvedOxygenMgL: 2.4,
    odorLevel: 'Bau busuk menyengat',
    statusLabel: 'Tercemar Berat',
    isPolluted: true,
    pollutantSource: 'Pembusukan sisa makanan dan sampah organik oleh mikroorganisme pengurai.',
    particles: [
      {
        id: 'p-6',
        label: 'Bakteri Pengurai & Koliform',
        category: 'Biologi',
        sizeLabel: '0,002 mm (Mikroskopis)',
        description: 'Bakteri berkembang biak pesat dan menghabiskan oksigen terlarut di dalam air.',
      },
      {
        id: 'p-7',
        label: 'Gas Hidrogen Sulfida (H2S)',
        category: 'Kimia',
        sizeLabel: 'Gas Terlarut',
        description: 'Gas hasil pembusukan tanpa oksigen yang menyebabkan bau busuk seperti telur rusak.',
      },
    ],
    scientificNote:
      'Kadar Oksigen Terlarut (DO) turun drastis hingga 2,4 mg/L. Kebanyakan ikan air tawar membutuhkan DO minimal 5 mg/L untuk bertahan hidup.',
  },
  {
    id: 'sampel-d',
    code: 'Pembanding',
    name: 'Air Jernih Standar Bersih',
    location: 'Target kualitas air hasil penyaringan',
    waterColorHex: '#BAE6FD',
    turbidityNtu: 3,
    ph: 7.0,
    dissolvedOxygenMgL: 6.8,
    odorLevel: 'Tidak berbau',
    statusLabel: 'Air Bersih Standar',
    isPolluted: false,
    pollutantSource: 'Bebas partikel tersuspensi dan senyawa berbau; aman untuk keperluan sanitasi & pencucian.',
    particles: [
      {
        id: 'p-8',
        label: 'Mineral Alami Terlarut',
        category: 'Kimia',
        sizeLabel: 'Ion Terlarut',
        description: 'Mineral sehat dalam batas wajar dengan pH netral (7,0) tanpa zat pencemar berbahaya.',
      },
    ],
    scientificNote:
      'Catatan penting IPA: Air hasil filter sederhana dari botol sangat baik untuk menjernihkan kekeruhan dan menghilangkan bau untuk keperluan non-konsumsi (menyiram tanaman atau mencuci alat). Untuk diminum, air tetap wajib direbus hingga mendidih 100 °C untuk membunuh kuman!',
  },
];

export const POLLUTION_INDICATORS: PollutionIndicator[] = [
  {
    id: 'ind-fisika',
    category: 'Fisika',
    parameter: 'Kekeruhan, Warna & Bau',
    riverValue: '185 NTU · Cokelat · Menyengat',
    cleanStandard: '≤ 5 NTU · Bening · Tidak berbau',
    explanation: 'Diamati langsung dengan panca indra maupun alat pengukur kekeruhan (turbidimeter).',
  },
  {
    id: 'ind-kimia',
    category: 'Kimia',
    parameter: 'Derajat Keasaman (pH) & Oksigen Terlarut (DO)',
    riverValue: 'pH 8,9 (basa) · DO 2,4–4,1 mg/L',
    cleanStandard: 'pH 6,5–7,5 (netral) · DO ≥ 5,0 mg/L',
    explanation: 'Limbah deterjen menggeser pH menjadi basa, sementara limbah organik menurunkan oksigen terlarut.',
  },
  {
    id: 'ind-biologi',
    category: 'Biologi',
    parameter: 'Keberadaan Mikroorganisme & Bioindikator',
    riverValue: 'Bakteri pengurai tinggi · Tanpa ikan',
    cleanStandard: 'Bebas bakteri patogen · Ikan/serangga air hidup',
    explanation: 'Organisme hidup seperti ikan kecil atau capung air tidak mampu bertahan di air tercemar berat.',
  },
];

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'kerikil',
    name: 'Batu Kerikil Sungai',
    shortName: 'Kerikil',
    costRp: 1500,
    poreSizeLabel: '5 – 15 mm (Celah Besar)',
    poreRank: 1,
    mechanism: 'Filtrasi Mekanis',
    roleSummary: 'Penahan awal sampah kasar, daun, ranting, dan peredam tekanan air.',
    detailedExplanation:
      'Batu kerikil memiliki celah antarbutiran yang lebar. Ketika diletakkan di lapisan paling atas, kerikil menahan kotoran berukuran besar dan memecah derasnya curahan air agar lapisan pasir di bawahnya tidak teraduk.',
    trapsDescription: 'Menahan daun, ranting, serpihan plastik besar, dan gumpalan lumpur kasar.',
    colorHex: '#64748B',
    patternAccentHex: '#475569',
    turbidityReduction: 20,
    odorReduction: 0,
    flowImpact: 'Sangat lancar — menjaga saluran masuk tidak cepat mampat.',
  },
  {
    id: 'pasir_kasar',
    name: 'Pasir Kasar / Pasir Bangunan',
    shortName: 'Pasir Kasar',
    costRp: 1500,
    poreSizeLabel: '1 – 2 mm (Celah Sedang)',
    poreRank: 2,
    mechanism: 'Filtrasi Mekanis',
    roleSummary: 'Menyaring partikel padat berukuran sedang yang lolos dari sela kerikil.',
    detailedExplanation:
      'Butiran pasir kasar yang telah dicuci bersih membentuk ruang pori sedang. Lapisan ini menjadi jembatan bertahap antara kerikil besar dan pasir halus supaya pasir halus tidak turun ke celah bawah.',
    trapsDescription: 'Menyaring pasir halus pengotor, serpihan lumut, dan partikel tersuspensi sedang.',
    colorHex: '#D97706',
    patternAccentHex: '#B45309',
    turbidityReduction: 25,
    odorReduction: 5,
    flowImpact: 'Lancar — memperlambat aliran secukupnya agar penyaringan efektif.',
  },
  {
    id: 'pasir_halus',
    name: 'Pasir Halus / Pasir Silika',
    shortName: 'Pasir Halus',
    costRp: 2000,
    poreSizeLabel: '0,2 – 0,5 mm (Celah Rapat)',
    poreRank: 3,
    mechanism: 'Filtrasi Mekanis',
    roleSummary: 'Menjebak lumpur halus dan endapan koloid utama penyebab kekeruhan.',
    detailedExplanation:
      'Pasir halus memiliki celah pori sangat kecil sehingga mampu menyaring partikel tanah liat dan lumpur mikroskopis secara mekanis. Lapisan ini berperan besar mengubah warna air dari cokelat keruh menjadi bening.',
    trapsDescription: 'Menjebak lumpur halus, partikel tanah liat, dan kotoran penyebab kekeruhan tinggi.',
    colorHex: '#EAB308',
    patternAccentHex: '#CA8A04',
    turbidityReduction: 42,
    odorReduction: 10,
    flowImpact: 'Sedang — jika ditaruh di paling atas, cepat tersumbat oleh lumpur kasar!',
  },
  {
    id: 'arang_aktif',
    name: 'Arang Aktif (Batok Kelapa)',
    shortName: 'Arang Aktif',
    costRp: 3000,
    poreSizeLabel: 'Pori Mikroskopis (Adsorben)',
    poreRank: 4,
    mechanism: 'Adsorpsi Kimiawi',
    roleSummary: 'Menyerap bau menyengat, sisa deterjen, zat warna, dan senyawa kimia terlarut.',
    detailedExplanation:
      'Berbeda dari pasir yang hanya menyaring secara fisik, arang batok kelapa memiliki jutaan pori mikroskopis dengan luas permukaan sangat besar. Permukaan karbon aktif menarik dan mengikat molekul bau serta kimia terlarut melalui proses adsorpsi.',
    trapsDescription: 'Mengikat molekul bau busuk, sisa surfaktan deterjen, warna keruh terlarut, dan menstabilkan pH.',
    colorHex: '#1E293B',
    patternAccentHex: '#0F172A',
    turbidityReduction: 15,
    odorReduction: 80,
    flowImpact: 'Sedang — perlu dicuci bersih dan ditahan kapas agar serbuk hitam tidak ikut menetes.',
  },
  {
    id: 'kapas',
    name: 'Kapas / Sabut Kelapa & Kain Kasa',
    shortName: 'Kapas / Kasa',
    costRp: 1000,
    poreSizeLabel: '< 0,1 mm (Serat Sangat Rapat)',
    poreRank: 5,
    mechanism: 'Penahan Serat Halus',
    roleSummary: 'Penahan akhir di leher botol agar serbuk arang & pasir tidak ikut lolos.',
    detailedExplanation:
      'Jalinan serat kapas atau sabut kelapa berlapis kain kasa berada di mulut botol bagian paling bawah. Selain menahan seluruh media filter di atasnya agar tidak tumpah, serat rapatnya menyaring partikel mikro terakhir.',
    trapsDescription: 'Menahan butiran pasir, serbuk arang hitam, dan partikel halus tersisa.',
    colorHex: '#F1F5F9',
    patternAccentHex: '#CBD5E1',
    turbidityReduction: 12,
    odorReduction: 5,
    flowImpact: 'Lancar di dasar, tetapi sangat mudah mampat bila diletakkan di lapisan paling atas.',
  },
];

export const MATERIAL_MAP: Record<FilterMaterialId, FilterMaterial> = FILTER_MATERIALS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<FilterMaterialId, FilterMaterial>
);

export const RECOMMENDED_ORDER: FilterMaterialId[] = [
  'kerikil',
  'pasir_kasar',
  'pasir_halus',
  'arang_aktif',
  'kapas',
];

export function evaluateFilterDesign(slots: Array<FilterMaterialId | null>): SimulationResult {
  const filled = slots
    .map((id, idx) => (id ? { id, slotIndex: idx, mat: MATERIAL_MAP[id] } : null))
    .filter((item): item is { id: FilterMaterialId; slotIndex: number; mat: FilterMaterial } => item !== null);

  if (filled.length === 0) {
    return {
      turbidityNtu: 185,
      clarityPercent: 0,
      odorScore: 95,
      odorLabel: 'Menyengat & bau lumpur',
      ph: 8.9,
      flowRateLabel: 'Lancar',
      totalCostRp: 0,
      waterColorHex: '#8C6D46',
      isSuccess: false,
      headline: 'Botol Filter Masih Kosong',
      engineeringFeedback: [
        'Belum ada media penyaring di dalam botol sehingga air sungai langsung lolos tanpa tersaring.',
        'Tambahkan lapisan bahan dari atas ke bawah dimulai dari ukuran pori besar ke kecil.',
      ],
      layerLogs: [],
    };
  }

  const totalCostRp = filled.reduce((sum, item) => sum + item.mat.costRp, 0);
  const uniqueIds = new Set(filled.map((item) => item.id));

  // Initial polluted river baseline
  let turbidity = 185;
  let odor = 95;
  let ph = 8.9;
  const feedback: string[] = [];
  const layerLogs: SimulationResult['layerLogs'] = [];

  // Track graded order penalty / clogging
  let isCloggedTop = false;
  const topMaterial = filled[0].mat;
  if (topMaterial.id === 'kapas' || topMaterial.id === 'pasir_halus') {
    isCloggedTop = true;
    feedback.push(
      `Lapisan teratas berupa ${topMaterial.shortName} berpori terlalu rapat. Lumpur kasar langsung menyumbat permukaan atas sehingga aliran sangat lambat.`
    );
  }

  // Check monotonic ordering (poreRank should generally increase from top to bottom)
  let orderInversions = 0;
  for (let i = 0; i < filled.length - 1; i++) {
    if (filled[i].mat.poreRank > filled[i + 1].mat.poreRank) {
      orderInversions++;
    }
  }

  const bottomMaterial = filled[filled.length - 1].mat;
  const hasKapasAtBottom = bottomMaterial.id === 'kapas';
  const hasArangAboveKapas = filled.some(
    (item, i) => item.id === 'arang_aktif' && i < filled.length - 1 && bottomMaterial.id === 'kapas'
  );

  // Compute layer-by-layer filtration effects
  const seenBonus = new Set<FilterMaterialId>();
  for (const item of filled) {
    const isDuplicate = seenBonus.has(item.id);
    seenBonus.add(item.id);
    const effectiveness = isDuplicate ? 0.35 : 1;

    let layerTurbidityDrop = item.mat.turbidityReduction * effectiveness;
    // If order is badly inverted, efficiency drops slightly
    if (orderInversions > 1) {
      layerTurbidityDrop *= 0.8;
    }

    turbidity = Math.max(2, turbidity - layerTurbidityDrop * 1.65);
    odor = Math.max(4, odor - item.mat.odorReduction * effectiveness);

    if (item.id === 'arang_aktif') {
      ph = 7.1;
    } else if (item.id === 'pasir_halus' && ph > 8.2) {
      ph = 8.3;
    }

    let effectNote = item.mat.trapsDescription;
    if (isDuplicate) {
      effectNote = `Lapisan ganda ${item.mat.shortName}: membantu sedikit, tetapi lebih baik gunakan jenis bahan berbeda agar fungsi lengkap.`;
    }
    layerLogs.push({
      slotIndex: item.slotIndex,
      materialName: item.mat.shortName,
      effectNote,
    });
  }

  // Check if charcoal dust leaks when charcoal is present without cotton/fine layer below it
  const arangIndex = filled.findIndex((item) => item.id === 'arang_aktif');
  const kapasIndex = filled.findIndex((item) => item.id === 'kapas');
  const charcoalLeaks = arangIndex !== -1 && (kapasIndex === -1 || kapasIndex < arangIndex);

  if (charcoalLeaks) {
    turbidity = Math.max(turbidity, 38);
    feedback.push(
      'Serbuk Arang Aktif ikut terbawa ke gelas penampung karena tidak ada lapisan Kapas/Kasa di bawahnya!'
    );
  }

  if (!hasKapasAtBottom && bottomMaterial.id !== 'pasir_halus') {
    turbidity = Math.max(turbidity, 45);
    feedback.push(
      'Bagian paling bawah (leher botol) sebaiknya ditutup Kapas/Kain Kasa agar pasir dan arang tidak bocor ke air hasil.'
    );
  }

  if (!uniqueIds.has('arang_aktif')) {
    feedback.push(
      'Air masih berbau deterjen dan pH tetap basa karena rancangan belum memiliki Arang Aktif untuk proses adsorpsi kimiawi.'
    );
  }

  if (!uniqueIds.has('pasir_halus')) {
    feedback.push(
      'Kekeruhan belum turun maksimal karena belum ada Pasir Halus yang menjebak partikel lumpur mikro.'
    );
  }

  if (!uniqueIds.has('kerikil')) {
    feedback.push(
      'Tambahkan Batu Kerikil di lapisan teratas untuk menahan sampah kasar dan memecah tekanan air.'
    );
  }

  if (orderInversions > 0 && !isCloggedTop) {
    feedback.push(
      'Urutan pori bahan belum bertingkat sempurna (besar ke kecil). Susun dari Kerikil → Pasir Kasar → Pasir Halus → Arang Aktif → Kapas.'
    );
  }

  const finalTurbidity = Math.round(turbidity);
  const finalOdor = Math.round(odor);
  const clarityPercent = Math.max(0, Math.min(99, Math.round(((185 - finalTurbidity) / 183) * 100)));

  let flowRateLabel: SimulationResult['flowRateLabel'] = 'Lancar';
  if (isCloggedTop || orderInversions >= 2) {
    flowRateLabel = 'Lambat / Tersumbat';
  } else if (filled.length >= 4 && !uniqueIds.has('kerikil')) {
    flowRateLabel = 'Sedang';
  }

  let odorLabel = 'Bau menyengat';
  if (finalOdor <= 15) {
    odorLabel = 'Tidak berbau';
  } else if (finalOdor <= 45) {
    odorLabel = 'Sedikit berbau';
  } else if (finalOdor <= 75) {
    odorLabel = 'Masih berbau deterjen';
  }

  // Water color interpolation
  let waterColorHex = '#8C6D46';
  if (charcoalLeaks) {
    waterColorHex = '#475569';
  } else if (finalTurbidity <= 8) {
    waterColorHex = '#BAE6FD';
  } else if (finalTurbidity <= 30) {
    waterColorHex = '#D4D8C8';
  } else if (finalTurbidity <= 75) {
    waterColorHex = '#B5A888';
  }

  const isSuccess =
    finalTurbidity <= 8 &&
    finalOdor <= 15 &&
    !charcoalLeaks &&
    !isCloggedTop &&
    orderInversions === 0 &&
    hasArangAboveKapas &&
    totalCostRp <= 10000;

  let headline = 'Filter Perlu Disempurnakan';
  if (isSuccess) {
    headline = 'Berhasil! Air Jernih, Tidak Berbau & Hemat Biaya';
    feedback.unshift(
      'Susunan bertingkat dari pori besar ke kecil bekerja optimal: kotoran kasar hingga lumpur halus tersaring secara mekanis, lalu arang aktif mengadsorpsi bau deterjen.'
    );
  } else if (finalTurbidity <= 15 && finalOdor <= 20 && orderInversions <= 1 && !charcoalLeaks) {
    headline = 'Hasil Cukup Baik, Sedikit Lagi Optimal';
  }

  return {
    turbidityNtu: finalTurbidity,
    clarityPercent,
    odorScore: finalOdor,
    odorLabel,
    ph,
    flowRateLabel,
    totalCostRp,
    waterColorHex,
    isSuccess,
    headline,
    engineeringFeedback: feedback,
    layerLogs,
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Indikator Pencemaran Air',
    question:
      'Siswa mengamati air sungai di belakang sekolah berwarna cokelat, keruh (185 NTU), dan berbau busuk. Pengamatan tersebut termasuk indikator pencemaran air secara...',
    options: [
      'Fisika (warna, bau, dan kekeruhan)',
      'Biologi (keberadaan ikan dan plankton)',
      'Kimia (hanya kadar oksigen terlarut)',
      'Geologi (jenis batuan dasar sungai)',
    ],
    correctIndex: 0,
    explanation:
      'Warna, bau, rasa, suhu, dan tingkat kekeruhan adalah indikator fisika pencemaran air karena dapat diamati secara fisik.',
  },
  {
    id: 2,
    topic: 'Dampak Limbah Deterjen',
    question:
      'Sampel air di dekat saluran cucian kantin berbusa putih dan memiliki pH 8,9. Apa dampak utama limbah deterjen tersebut bagi ekosistem sungai?',
    options: [
      'Menambah kadar oksigen terlarut bagi ikan',
      'Menjadikan air terlalu basa dan menghalangi masuknya oksigen serta cahaya',
      'Mengubah pH air menjadi sangat asam (pH < 3)',
      'Menyuburkan terumbu karang di sungai air tawar',
    ],
    correctIndex: 1,
    explanation:
      'Deterjen bersifat basa (pH > 7) dan membentuk lapisan busa di permukaan air yang menghalangi difusi oksigen dan cahaya matahari, sehingga membahayakan biota air.',
  },
  {
    id: 3,
    topic: 'Prinsip Kerja Arang Aktif',
    question:
      'Mengapa lapisan pasir halus saja tidak cukup untuk menghilangkan bau menyengat pada air sungai tercemar deterjen, sehingga perlu ditambahkan arang aktif?',
    options: [
      'Arang aktif melarutkan lumpur menjadi gas',
      'Arang aktif memiliki pori mikroskopis yang mengikat molekul bau secara adsorpsi kimiawi',
      'Arang aktif memperbesar ukuran pori filter agar air mengalir lebih deras',
      'Arang aktif berfungsi membunuh seluruh bakteri melalui pemanasan',
    ],
    correctIndex: 1,
    explanation:
      'Pasir hanya menyaring partikel padat secara mekanis. Molekul bau dan zat kimia terlarut berukuran terlalu kecil sehingga harus diikat di permukaan pori mikroskopis arang aktif (adsorpsi).',
  },
  {
    id: 4,
    topic: 'Urutan Lapisan Filter',
    question:
      'Dalam merancang filter botol bekas, mengapa batu kerikil diletakkan di lapisan paling atas, sedangkan kapas dan pasir halus berada di bagian lebih bawah?',
    options: [
      'Agar batu kerikil tidak tenggelam ke dalam gelas penampung',
      'Supaya kotoran kasar tertahan lebih dulu sehingga lapisan berpori rapat tidak cepat tersumbat',
      'Karena batu kerikil lebih ringan daripada kapas',
      'Agar bau deterjen langsung terserap oleh batu kerikil di permukaan',
    ],
    correctIndex: 1,
    explanation:
      'Prinsip filtrasi bertingkat menyusun media dari pori besar ke kecil. Jika kapas atau pasir halus ditaruh paling atas, lumpur kasar langsung menutup pori sehingga filter mampat.',
  },
  {
    id: 5,
    topic: 'Fungsi Lapisan Dasar',
    question:
      'Seorang siswa menyusun urutan (atas ke bawah): Kerikil → Pasir Kasar → Pasir Halus → Arang Aktif tanpa kapas/kain kasa di leher botol. Masalah apa yang terjadi?',
    options: [
      'Air menjadi berwarna biru terang',
      'Serbuk arang aktif dan butiran pasir lolos terbawa ke wadah penampung',
      'pH air turun drastis menjadi asam',
      'Batu kerikil mengapung ke luar botol',
    ],
    correctIndex: 1,
    explanation:
      'Kapas atau kain kasa di dasar leher botol berfungsi sebagai penahan akhir agar media berbutir halus seperti pasir dan serbuk arang tidak bocor ke air hasil.',
  },
  {
    id: 6,
    topic: 'Indikator Biologi',
    question:
      'Pada sampel air dekat tumpukan sampah organik, kadar oksigen terlarut (DO) turun hingga 2,4 mg/L. Apa penyebab utama penurunan oksigen tersebut?',
    options: [
      'Ikan sungai bernapas lebih lambat saat air dingin',
      'Bakteri pengurai menggunakan banyak oksigen terlarut saat menguraikan sampah organik',
      'Batu sungai menyerap oksigen dari permukaan air',
      'Cahaya matahari mengubah oksigen menjadi lumpur',
    ],
    correctIndex: 1,
    explanation:
      'Pembusukan limbah organik memicu ledakan populasi bakteri pengurai yang mengonsumsi oksigen terlarut dalam jumlah besar sehingga organisme air lain kekurangan oksigen.',
  },
  {
    id: 7,
    topic: 'Keamanan Air Hasil Filtrasi',
    question:
      'Setelah disaring dengan filter botol sederhana, air sungai menjadi jernih (3 NTU) dan tidak berbau. Apakah air tersebut sudah boleh langsung diminum?',
    options: [
      'Sudah boleh, karena jernih berarti bebas kuman',
      'Belum boleh langsung diminum karena bakteri/virus mikroskopis tetap bisa lolos; air harus direbus mendidih terlebih dahulu',
      'Sudah boleh jika ditambahkan pewarna makanan',
      'Tidak bisa digunakan sama sekali bahkan untuk menyiram tanaman',
    ],
    correctIndex: 1,
    explanation:
      'Filter botol sederhana efektif menyaring kekeruhan dan menyerap bau sehingga layak untuk sanitasi/menyiram tanaman, namun mikroorganisme patogen berukuran sangat kecil masih dapat lolos dan hanya mati jika direbus hingga mendidih.',
  },
  {
    id: 8,
    topic: 'Analisis Biaya STEM',
    question:
      'Jika harga bahan per botol adalah Kerikil Rp 1.500, Pasir Kasar Rp 1.500, Pasir Halus Rp 2.000, Arang Aktif Rp 3.000, dan Kapas Rp 1.000, berapakah total biaya 1 unit filter lengkap?',
    options: ['Rp 7.500', 'Rp 8.000', 'Rp 9.000', 'Rp 11.000'],
    correctIndex: 2,
    explanation:
      'Total biaya = Rp 1.500 + Rp 1.500 + Rp 2.000 + Rp 3.000 + Rp 1.000 = Rp 9.000 (memenuhi target bahan murah ≤ Rp 10.000 menggunakan botol bekas).',
  },
];
