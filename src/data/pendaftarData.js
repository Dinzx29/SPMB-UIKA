// Data generator Pendaftar SPMB UIKA agar jumlah per periode & status selaras 1:1 dengan StatCard di Dashboard

const FIRST_NAMES = [
  'Ahmad', 'Muhammad', 'Siti', 'Nurul', 'Rizki', 'Putri', 'Dewi', 'Fajar', 'Arief', 'Dian',
  'Hendra', 'Nadia', 'Bayu', 'Intan', 'Dimas', 'Rina', 'Bagus', 'Yulia', 'Ilham', 'Rahma',
  'Galih', 'Lestari', 'Reza', 'Annisa', 'Farhan', 'Fitria', 'Wahyu', 'Shinta', 'Bima', 'Aulia',
  'Yoga', 'Kartika', 'Fikri', 'Salma', 'Dani', 'Citra', 'Andi', 'Nabila', 'Teguh', 'Wulan',
  'Agung', 'Salsa', 'Rama', 'Kurnia', 'Irwan', 'Zahra', 'Taufik', 'Melati', 'Ardi', 'Syifa',
];

const LAST_NAMES = [
  'Pratama', 'Fauzan', 'Hidayah', 'Sari', 'Saputra', 'Kurniawan', 'Utami', 'Ramadhan', 'Nugroho', 'Wijayanti',
  'Gunawan', 'Safitri', 'Santoso', 'Permata', 'Rahman', 'Handayani', 'Maulana', 'Lestari', 'Hakim', 'Astuti',
  'Hidayat', 'Mulyani', 'Setiawan', 'Rahmawati', 'Purnama', 'Kusuma', 'Irawan', 'Anggraini', 'Aditia', 'Oktavia',
  'Komalasari', 'Firmansyah', 'Nasution', 'Lubis', 'Siregar', 'Hasibuan', 'Sulaiman', 'Harahap', 'Mansur', 'Fadillah',
];

const AVATAR_COLORS = [
  'bg-stone-700',
  'bg-emerald-800',
  'bg-teal-800',
  'bg-rose-800',
  'bg-blue-900',
  'bg-indigo-800',
  'bg-sky-800',
  'bg-amber-800',
  'bg-slate-700',
];

const UIKA_PRODI_LIST = [
  'S1 - Manajemen',
  'S1 - Akuntansi',
  'S1 - Bisnis Digital',
  'S1 - Perdagangan Internasional',
  'S1 - Ilmu Hukum',
  'S1 - Teknik Informatika',
  'S1 - Sistem Informasi',
  'S1 - Teknik Sipil',
  'S1 - Teknik Mesin',
  'S1 - Teknik Elektro',
  'S1 - Ilmu Lingkungan',
  'S1 - Rekayasa Pertanian Dan Biosistem',
  'S1 - Pendidikan Agama Islam',
  'S1 - Ekonomi Syariah',
  'S1 - Komunikasi Dan Penyiaran Islam',
  'S1 - Hukum Keluarga Islam',
  'S1 - Bimbingan Dan Konseling Pendidikan Islam',
  'S1 - Manajemen Haji Dan Umroh',
  'S1 - Pendidikan Guru Madrasah Ibtidaiyah',
  "S1 - Ilmu Al-Qur'an Dan Tafsir",
  'Prof - Pendidikan Profesi Guru',
  'S1 - Pendidikan Bahasa Inggris',
  'S1 - Teknologi Pendidikan',
  'S1 - Pendidikan Masyarakat',
  'S1 - Pendidikan Vokasional Desain Fashion',
  'S1 - Pendidikan Matematika',
  'S1 - Kesehatan Masyarakat',
  'S1 - Gizi',
  'S2 - Manajemen (S2)',
  'S2 - Ekonomi Syariah (S2)',
  'S2 - Pendidikan Agama Islam (S2)',
  'S2 - Teknologi Pendidikan (S2)',
  'S2 - Komunikasi Dan Penyiaran Islam (S2)',
  'S2 - Hukum Bisnis (2)',
  'S3 - Ekonomi Syariah (S3)',
  'S3 - Pendidikan Agama Islam (S3)',
];

const JALUR_DESCRIPTIONS = [
  { label: 'SELEKSI MANDIRI - Reguler', gelombang: 'Gelombang 1' },
  { label: 'SELEKSI MANDIRI - Reguler', gelombang: 'Gelombang 2' },
  { label: 'PPG (Guru Tertentu) - Reguler', gelombang: 'Gelombang 1' },
  { label: 'BEASISWA KIP - Reguler', gelombang: 'Gelombang 1' },
  { label: 'SELEKSI MANDIRI - Karyawan', gelombang: 'Gelombang 2' },
  { label: 'Jalur Prestasi - Reguler', gelombang: 'Gelombang 1' },
  { label: 'PASCASARJANA (S2) - Karyawan', gelombang: 'Gelombang 1' },
  { label: 'RPL PEROLEHAN SKS - Karyawan', gelombang: 'Gelombang 3' },
];

const FEATURED_2026_GENAP = [
  {
    id: '20262-feat-1',
    inisial: 'AH',
    warna: 'bg-sky-700',
    isFoto: true,
    nama: 'ADITHIA HERMAWAN',
    kode: '410120001',
    jalur: '2026 Genap - Gelombang 1',
    ketJalur: 'PASCASARJANA (S2) - Reguler',
    prodi: [
      'S2 - Teknologi Pendidikan (S2)',
      'S2 - Manajemen (S2)',
      'S2 - Pendidikan Agama Islam (S2)',
    ],
    status: ['Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Belum Diterima Prodi'],
    email: 'adithiahermawan2025@gmail.com',
    telepon: '08388400876',
    bucket: 'sudahFinalisasiBelumLulus',
  },
  {
    id: '20262-feat-2',
    inisial: 'MI',
    warna: 'bg-stone-600',
    isFoto: false,
    nama: 'MISWANTO',
    kode: '262110730003',
    jalur: '2026 Genap - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS - Karyawan',
    prodi: ['S1 - Ilmu Hukum'],
    status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    email: 'miswanfaiqsentrum@gmail.com',
    telepon: '08587797198',
    bucket: 'belumFinalisasi',
  },
  {
    id: '20262-feat-3',
    inisial: 'TE',
    warna: 'bg-stone-600',
    isFoto: false,
    nama: 'TESTING',
    kode: '262110710002',
    jalur: '2026 Genap - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS - Reguler',
    prodi: ['S1 - Ekonomi Syariah'],
    status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    email: 'divadinullah@gmail.com',
    telepon: '0895404937200',
    bucket: 'belumFinalisasi',
  },
];

const FEATURED_2025_GANJIL = [
  {
    id: '20251-feat-1',
    inisial: 'UB',
    warna: 'bg-stone-700',
    isFoto: false,
    nama: 'UBAIDILLAH',
    kode: '4112560008',
    jalur: '2025 Ganjil - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
    prodi: ['S2 - Pendidikan Agama Islam (S2)'],
    status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    email: 'ud659454@gmail.com',
    telepon: '085810582733',
    bucket: 'belumFinalisasi',
  },
  {
    id: '20251-feat-2',
    inisial: 'RK',
    warna: 'bg-emerald-800',
    isFoto: false,
    nama: 'RICKA KRISNAWATI',
    kode: '4112560007',
    jalur: '2025 Ganjil - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
    prodi: ['S2 - Ekonomi Syariah (S2)'],
    status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    email: 'rickakrisnawati42@gmail.com',
    telepon: '081380576099',
    bucket: 'belumFinalisasi',
  },
  {
    id: '20251-feat-3',
    inisial: 'AS',
    warna: 'bg-teal-800',
    isFoto: false,
    nama: 'AHMAD SOGI',
    kode: '4112560006',
    jalur: '2025 Ganjil - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
    prodi: ['S2 - Pendidikan Agama Islam (S2)'],
    status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    email: 'ahmadsogi58@gmail.com',
    telepon: '085959516263',
    bucket: 'belumFinalisasi',
  },
  {
    id: '20251-feat-4',
    inisial: '',
    warna: '',
    isFoto: true,
    nama: 'AENUL YAKIN',
    kode: '4112560005',
    jalur: '2025 Ganjil - Gelombang 1',
    ketJalur: 'PASCASARJANA (S2) - Karyawan',
    prodi: ['S2 - Manajemen (S2)', 'S2 - Ekonomi Syariah (S2)', 'S2 - Teknologi Pendidikan (S2)'],
    status: ['Lulus', 'Sudah Daftar Ulang', 'Belum Memiliki NIM'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Lulus', 'Sudah Daftar Ulang', 'Belum Memiliki NIM'],
    email: 'intanbariyah@gmail.com',
    telepon: '081382058641',
    bucket: 'sudahDaftarUlang',
  },
  {
    id: '20251-feat-5',
    inisial: 'DD',
    warna: 'bg-rose-800',
    isFoto: false,
    nama: 'DIORA DICKY FAURILIO',
    kode: '4112560004',
    jalur: '2025 Ganjil - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
    prodi: ['S2 - Pendidikan Agama Islam (S2)'],
    status: ['Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Belum Diterima Prodi'],
    email: 'dioradiodf@gmail.com',
    telepon: '081931710836',
    bucket: 'sudahFinalisasiBelumLulus',
  },
  {
    id: '20251-feat-6',
    inisial: 'AI',
    warna: 'bg-blue-900',
    isFoto: false,
    nama: 'ASEP IRVAN SOPANDI',
    kode: '4112560003',
    jalur: '2025 Ganjil - Gelombang 1',
    ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
    prodi: ['S2 - Teknologi Pendidikan (S2)'],
    status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    email: 'afessirfan@gmail.com',
    telepon: '085794077317',
    bucket: 'belumFinalisasi',
  },
];

const FEATURED_2026_GANJIL = [
  // Akun Aktif (Pendaftar) — 3 baris teratas sesuai screenshot SIAKAD
  {
    id: '20261-act-1',
    inisial: 'SI',
    warna: 'bg-[#5d2a42]',
    isFoto: true,
    nama: 'SUCI ISTRIANA',
    kode: '4112530093',
    jalur: '2026 Ganjil - Gelombang 1',
    ketJalur: 'PASCASARJANA (S3) - Karyawan - JALUR PASCASARJANA (S3)',
    prodi: ['S3 - Pendidikan Agama Islam (S3)', 'S3 - Ekonomi Syariah (S3)'],
    status: ['Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Belum Diterima Prodi'],
    email: 'hammadismailhaniyya@gmail.com',
    telepon: '085171141611',
    bucket: 'sudahFinalisasiBelumLulus',
  },
  {
    id: '20261-act-2',
    inisial: 'FA',
    warna: 'bg-rose-700',
    isFoto: true,
    nama: 'FAISAL AMRI',
    kode: '4112530092',
    jalur: '2026 Ganjil - Gelombang 1',
    ketJalur: 'PASCASARJANA (S3) - Karyawan',
    prodi: ['S3 - Ekonomi Syariah (S3)', 'S3 - Pendidikan Agama Islam (S3)'],
    status: ['Belum Diterima Prodi'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Belum Diterima Prodi'],
    email: 'dsn.faisalamri@gmail.com',
    telepon: '087771136947',
    bucket: 'sudahFinalisasiBelumLulus',
  },
  {
    id: '20261-act-3',
    inisial: 'KZ',
    warna: 'bg-red-800',
    isFoto: true,
    nama: 'KAMARUL ZAMAN',
    kode: '4112530090',
    jalur: '2026 Ganjil - Gelombang 1',
    ketJalur: 'PASCASARJANA (S3) - Karyawan',
    prodi: ['S3 - Ekonomi Syariah (S3)', 'S3 - Pendidikan Agama Islam (S3)'],
    status: ['Lulus', 'Sudah Daftar Ulang', 'Sudah Memiliki NIM'],
    filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Lulus', 'Sudah Daftar Ulang', 'Sudah Memiliki NIM'],
    email: 'zkamarul93@gmail.com',
    telepon: '081384316790',
    bucket: 'sudahDaftarUlang',
  },
  // Akun Belum Aktif (Peminat) — 6 baris teratas sesuai screenshot SIAKAD
  {
    id: '20261-feat-1',
    inisial: 'DA',
    warna: 'bg-[#2a2748]',
    isFoto: false,
    nama: 'DIVIA AMANDA RAMADHANI',
    kode: '4111260084',
    jalur: '2026 Ganjil - Gelombang 3',
    ketJalur: 'RPL PEROLEHAN SKS - Karyawan',
    prodi: ['S1 - Ilmu Hukum'],
    status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Belum Aktif (Peminat)'],
    email: 'diviaamanda24@icloud.com',
    telepon: '085283431474',
    bucket: 'akunBelumAktif',
  },
  {
    id: '20261-feat-2',
    inisial: 'DA',
    warna: 'bg-[#124559]',
    isFoto: false,
    nama: 'DIA AISYAH NURUL FADILLAH',
    kode: '4111260045',
    jalur: '2026 Ganjil - Gelombang 3',
    ketJalur: 'RPL Transfer SKS - Reguler',
    prodi: ["S1 - Ilmu Al-Qur'an dan Tafsir"],
    status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Belum Aktif (Peminat)'],
    email: 'aisaisyahh28@gmail.com',
    telepon: '085151809972',
    bucket: 'akunBelumAktif',
  },
  {
    id: '20261-feat-3',
    inisial: 'AA',
    warna: 'bg-neutral-900',
    isFoto: false,
    nama: 'AAAAA AAAA AAAA',
    kode: '4111260033',
    jalur: '2026 Ganjil - Gelombang 2',
    ketJalur: 'RPL Transfer SKS - Karyawan',
    prodi: ['S1 - Akuntansi'],
    status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Belum Aktif (Peminat)'],
    email: 'Aaaa@gmail.co.id',
    telepon: '081234876543',
    bucket: 'akunBelumAktif',
  },
  {
    id: '20261-feat-4',
    inisial: 'RW',
    warna: 'bg-[#2d6a4f]',
    isFoto: false,
    nama: 'Reza Wirianto',
    kode: '4111260031',
    jalur: '2026 Ganjil - Gelombang 2',
    ketJalur: 'RPL Transfer SKS - Karyawan',
    prodi: ['S1 - Manajemen'],
    status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Belum Aktif (Peminat)'],
    email: 'rezawirianto71@gmail.com',
    telepon: '085832240357',
    bucket: 'akunBelumAktif',
  },
  {
    id: '20261-feat-5',
    inisial: 'DP',
    warna: 'bg-[#1b6b63]',
    isFoto: false,
    nama: 'DENI PRASETYO',
    kode: '4111260023',
    jalur: '2026 Ganjil - Gelombang 1',
    ketJalur: 'RPL Transfer SKS - Karyawan',
    prodi: ['S1 - Teknik Elektro'],
    status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Belum Aktif (Peminat)'],
    email: 'deniprasetyo228@gmail.com',
    telepon: '085218334048',
    bucket: 'akunBelumAktif',
  },
  {
    id: '20261-feat-6',
    inisial: 'NA',
    warna: 'bg-neutral-900',
    isFoto: false,
    nama: 'NADIA',
    kode: '4111260021',
    jalur: '2026 Ganjil - Gelombang 1',
    ketJalur: 'RPL Transfer SKS - Karyawan',
    prodi: ['S1 - Ilmu Hukum'],
    status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    filterStatuses: ['Akun Belum Aktif (Peminat)'],
    email: 'nadiabelitung1234@gmail.com',
    telepon: '085924653025',
    bucket: 'akunBelumAktif',
  },
];

// Konfigurasi per periode agar total Akun Aktif, Akun Belum Aktif, Finalisasi, Lulus, Daftar Ulang 100% cocok dengan StatCard Dashboard
const PERIOD_CONFIGS = [
  { periode: '2026 Ganjil', code: '261', peminat: 2991, pendaftar: 2797, finalisasi: 2493, lulus: 2364, daftarUlang: 2157, featured: FEATURED_2026_GANJIL },
  { periode: '2026 Genap', code: '262', peminat: 2602, pendaftar: 2433, finalisasi: 2169, lulus: 2057, daftarUlang: 1877, featured: FEATURED_2026_GENAP },
  { periode: '2025 Ganjil', code: '251', peminat: 3709, pendaftar: 3468, finalisasi: 3091, lulus: 2931, daftarUlang: 2675, featured: FEATURED_2025_GANJIL },
  { periode: '2025 Genap', code: '252', peminat: 3227, pendaftar: 3017, finalisasi: 2689, lulus: 2550, daftarUlang: 2327, featured: [] },
  { periode: '2024 Ganjil', code: '241', peminat: 3350, pendaftar: 3133, finalisasi: 2792, lulus: 2648, daftarUlang: 2416, featured: [] },
  { periode: '2024 Genap', code: '242', peminat: 2915, pendaftar: 2726, finalisasi: 2429, lulus: 2304, daftarUlang: 2102, featured: [] },
];

const generatePeriodPendaftar = (cfg) => {
  const { periode, code, peminat, pendaftar, finalisasi, lulus, daftarUlang, featured } = cfg;

  const akunAktif = Math.round(peminat * 0.92);
  const akunBelumAktif = peminat - akunAktif;
  const sudahDaftarUlang = Math.round(daftarUlang * 0.94);
  const belumDaftarUlang = daftarUlang - sudahDaftarUlang;
  const lulusTanpaDaftarUlang = Math.max(0, lulus - daftarUlang);
  const sudahFinalisasiBelumLulus = Math.max(0, finalisasi - lulus);
  const totalBelumFinalisasi = Math.max(0, pendaftar - finalisasi);
  const belumFinalisasiAktif = Math.max(0, akunAktif - finalisasi);
  const belumFinalisasiInactive = Math.max(0, totalBelumFinalisasi - belumFinalisasiAktif);
  const pureInactive = Math.max(0, akunBelumAktif - belumFinalisasiInactive);

  const featuredBuckets = {
    sudahDaftarUlang: 0,
    belumDaftarUlang: 0,
    lulusTanpaDaftarUlang: 0,
    sudahFinalisasiBelumLulus: 0,
    belumFinalisasi: 0,
    aktifTanpaBerkas: 0,
    akunBelumAktif: 0,
  };
  featured.forEach((f) => {
    if (f.bucket && featuredBuckets[f.bucket] !== undefined) {
      featuredBuckets[f.bucket] += 1;
    }
  });

  // Susun daftar status bucket yang jumlahnya persis sama dengan StatCard Dashboard
  const bucketSpecs = [
    {
      key: 'sudahDaftarUlang',
      count: Math.max(0, sudahDaftarUlang - featuredBuckets.sudahDaftarUlang),
      status: ['Lulus', 'Sudah Daftar Ulang', 'Sudah Memiliki NIM'],
      filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Lulus', 'Sudah Daftar Ulang', 'Sudah Memiliki NIM'],
    },
    {
      key: 'belumDaftarUlang',
      count: Math.max(0, belumDaftarUlang - featuredBuckets.belumDaftarUlang),
      status: ['Lulus', 'Belum Daftar Ulang'],
      filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Lulus', 'Belum Daftar Ulang', 'Belum Memiliki NIM'],
    },
    {
      key: 'lulusTanpaDaftarUlang',
      count: Math.max(0, lulusTanpaDaftarUlang - featuredBuckets.lulusTanpaDaftarUlang),
      status: ['Lulus'],
      filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Lulus', 'Belum Memiliki NIM'],
    },
    {
      key: 'sudahFinalisasiBelumLulus',
      count: Math.max(0, sudahFinalisasiBelumLulus - featuredBuckets.sudahFinalisasiBelumLulus),
      status: ['Sudah Finalisasi', 'Belum Diterima Prodi'],
      filterStatuses: ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', 'Belum Diterima Prodi'],
    },
    {
      key: 'belumFinalisasi',
      count: Math.max(0, belumFinalisasiAktif - featuredBuckets.belumFinalisasi),
      status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
      filterStatuses: ['Akun Aktif (Pendaftar)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
    },
    {
      key: 'akunBelumAktif',
      count: belumFinalisasiInactive,
      status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
      filterStatuses: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi'],
    },
    {
      key: 'akunBelumAktif',
      count: Math.max(0, pureInactive - featuredBuckets.akunBelumAktif),
      status: ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi', 'Belum Diterima Prodi'],
      filterStatuses: ['Akun Belum Aktif (Peminat)'],
    },
  ];

  const featuredActive = featured.filter((f) => f.bucket !== 'akunBelumAktif');
  const featuredInactive = featured.filter((f) => f.bucket === 'akunBelumAktif');

  // Mulai dengan entri featured aktif di posisi paling atas
  const list = featuredActive.map((f) => ({ ...f }));
  let seq = 1;

  // Buat generator tercampur untuk bagian aktif agar halaman 1 beragam (tidak semua Lulus berturut-turut)
  const remainingActivePool = [];
  bucketSpecs
    .filter((b) => b.key !== 'akunBelumAktif')
    .forEach((b) => {
      for (let i = 0; i < b.count; i += 1) {
        remainingActivePool.push(b);
      }
    });

  // Interleave deterministik sehingga setiap bucket terwakili merata di halaman-halaman awal
  const stepJump = 17;
  const visited = new Uint8Array(remainingActivePool.length);
  const orderedActiveSpecs = [];
  for (let start = 0; start < stepJump; start += 1) {
    for (let idx = start; idx < remainingActivePool.length; idx += stepJump) {
      if (!visited[idx]) {
        visited[idx] = 1;
        orderedActiveSpecs.push(remainingActivePool[idx]);
      }
    }
  }

  const orderedInactiveSpecs = [];
  const inactiveSpecs = bucketSpecs.filter((b) => b.key === 'akunBelumAktif');
  inactiveSpecs.forEach((inactiveSpec) => {
    for (let i = 0; i < inactiveSpec.count; i += 1) {
      orderedInactiveSpecs.push(inactiveSpec);
    }
  });

  const buildGeneratedEntry = (spec, idx) => {
    const fn = FIRST_NAMES[(idx * 7 + Number(code)) % FIRST_NAMES.length];
    const ln = LAST_NAMES[(idx * 11 + Number(code) * 3) % LAST_NAMES.length];
    const fullName = `${fn} ${ln}`.toUpperCase();
    const inisial = `${fn[0]}${ln[0]}`.toUpperCase();
    const prodiPrimary = UIKA_PRODI_LIST[(idx * 5 + Number(code)) % UIKA_PRODI_LIST.length];
    const prodiSecondary = UIKA_PRODI_LIST[(idx * 5 + Number(code) + 1) % UIKA_PRODI_LIST.length];
    const prodiThird = UIKA_PRODI_LIST[(idx * 5 + Number(code) + 2) % UIKA_PRODI_LIST.length];
    const jalurInfo = JALUR_DESCRIPTIONS[(idx * 3 + Number(code)) % JALUR_DESCRIPTIONS.length];

    const numStr = String(seq).padStart(5, '0');
    const kode = `${code}110${numStr}`;
    const emailSlug = `${fn.toLowerCase()}.${ln.toLowerCase()}${numStr.slice(-3)}`.replace(/\s+/g, '');
    const phoneSuffix = String(10000000 + ((idx * 7919 + Number(code) * 131) % 89999999));

    seq += 1;
    return {
      id: `${code}-gen-${seq - 1}`,
      inisial,
      warna: AVATAR_COLORS[idx % AVATAR_COLORS.length],
      isFoto: idx % 14 === 0,
      nama: fullName,
      kode,
      jalur: `${periode} - ${jalurInfo.gelombang}`,
      ketJalur: jalurInfo.label,
      prodi: idx % 12 === 0 ? [prodiPrimary, prodiSecondary, prodiThird] : idx % 4 === 0 ? [prodiPrimary, prodiSecondary] : [prodiPrimary],
      status: spec.status,
      filterStatuses: spec.filterStatuses,
      email: `${emailSlug}@gmail.com`,
      telepon: `0812${phoneSuffix}`,
    };
  };

  orderedActiveSpecs.forEach((spec, idx) => {
    list.push(buildGeneratedEntry(spec, idx));
  });

  featuredInactive.forEach((f) => {
    list.push({ ...f });
  });

  orderedInactiveSpecs.forEach((spec, idx) => {
    list.push(buildGeneratedEntry(spec, idx + orderedActiveSpecs.length));
  });

  return list;
};

const INDO_MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const PLACE_BIRTH_LIST = ['BOGOR', 'JAKARTA', 'DEPOK', 'SUKABUMI', 'BEKASI', 'BANDUNG', 'TANGERANG', 'MEDAN', 'PALEMBANG'];
const SUKU_LIST = ['Sunda', 'Jawa', 'Betawi', 'Minang', 'Batak', 'Melayu'];
const DOMISILI_CITIES = [
  { prov: 'JAWA BARAT', kota: 'KOTA BOGOR', kec: 'TANAH SAREAL', kel: 'KEDUNG BADAK', pos: '16164' },
  { prov: 'JAWA BARAT', kota: 'KABUPATEN BOGOR', kec: 'CIBINONG', kel: 'PAKARANGAN', pos: '16914' },
  { prov: 'DKI JAKARTA', kota: 'KOTA JAKARTA SELATAN', kec: 'CILANDAK', kel: 'CILANDAK BARAT', pos: '12430' },
  { prov: 'JAWA BARAT', kota: 'KOTA DEPOK', kec: 'BEJI', kel: 'BEJI TIMUR', pos: '16422' },
];
const PEKERJAAN_LIST = ['Guru', 'Wiraswasta', 'Karyawan', 'PNS', 'Dosen', 'Bekerja', 'Tenaga Pengajar / Instruktur / Fasilitator'];

const FEATURED_DETAIL_OVERRIDES = {
  '4112530093': {
    tempatLahir: 'JAKARTA',
    tanggalLahir: '1988-11-16',
    jenisKelamin: 'P',
    agama: 'Islam',
    suku: 'Jawa',
    jenisProgramDisplay: 'Doktoral',
    jenisProgram: 'Pascasarjana',
    tanggalDaftarRaw: '2026-04-25',
    tanggalDaftarLabel: '25 April 2026, 15:12:10',
    tanggalAktivasi: '25 April 2026, 15:19:02',
    noUjian: '4112530006',
    nik: '3674045611880002',
    nisn: '0123456789',
    npsn: '20102568',
    alamat: 'Jl. KH. Sholeh Iskandar KM. 2, Kedung Badak',
    pekerjaan: 'Dosen',
    instansiPekerjaan: 'Universitas Ibn Khaldun Bogor',
    pendidikanKampus: 'UIN Syarif Hidayatullah Jakarta (S2)',
    jurusanAsal: 'Pendidikan Agama Islam',
    tahunLulusAsal: '2016',
    nilaiAsal: '3.78',
  },
};

const formatDateIndo = (isoDate) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${d} ${INDO_MONTHS[(m - 1) % 12]} ${y}`;
};

const hashSeed = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

const deriveIdentityFields = (item) => {
  const h = hashSeed(`${item.kode}|${item.nama}`);
  const override = FEATURED_DETAIL_OVERRIDES[item.kode] || {};
  const statuses = item.filterStatuses || item.status || [];
  const isAktif = statuses.includes('Akun Aktif (Pendaftar)');
  const hasNim = statuses.includes('Sudah Memiliki NIM');
  const regYearMatch = (item.jalur || '').match(/\d{4}/);
  const regYear = regYearMatch ? regYearMatch[0] : '2026';

  const nik = item.nik || override.nik || `32710${String(10000000000 + (h % 89999999999))}`.slice(0, 16);
  const nisn = item.nisn || override.nisn || `00${String(10000000 + (h % 89999999))}`.slice(0, 10);
  const nim = item.nim !== undefined ? item.nim : (hasNim ? `${regYear.slice(-2)}110${String(item.kode || '').slice(-5)}` : '');
  const noUjian = item.noUjian !== undefined ? item.noUjian : (isAktif ? override.noUjian || `${String(item.kode || '').slice(0, 6)}${String(1000 + (h % 8999))}` : '');

  return { h, override, regYear, nik, nisn, nim, noUjian };
};

export const basePendaftarList = PERIOD_CONFIGS.flatMap(generatePeriodPendaftar).map((item) => {
  const { nik, nisn, nim, noUjian } = deriveIdentityFields(item);
  return { ...item, nik, nisn, nim, noUjian };
});

export const buildPendaftarDetail = (item) => {
  if (!item) return null;
  const { h, override, regYear, nik, nisn, nim, noUjian } = deriveIdentityFields(item);

  const statuses = item.filterStatuses || item.status || [];
  const isAktif = statuses.includes('Akun Aktif (Pendaftar)');
  const isFinal = statuses.includes('Sudah Finalisasi');
  const isLulus = statuses.includes('Lulus');
  const isDaftarUlang = statuses.includes('Sudah Daftar Ulang');
  const isKip = (item.ketJalur || '').toLowerCase().includes('kip');

  const firstProdi = item.prodi?.[0] || '';
  const isRplProgram =
    Boolean(item.tipeRpl) ||
    (item.ketJalur || '').toUpperCase().includes('RPL') ||
    (item.jalur || '').toUpperCase().includes('RPL');

  const jenisProgramDisplay =
    override.jenisProgramDisplay ||
    (isRplProgram
      ? 'Rekognisi Pembelajaran Lampau'
      : firstProdi.startsWith('S3')
        ? 'Doktoral'
        : firstProdi.startsWith('S2')
          ? 'Magister'
          : firstProdi.startsWith('Prof')
            ? 'Profesi'
            : 'Sarjana');

  const jenisProgram =
    override.jenisProgram ||
    (isRplProgram
      ? 'Rekognisi Pembelajaran Lampau'
      : firstProdi.startsWith('S3') || firstProdi.startsWith('S2')
        ? 'Pascasarjana'
        : (item.ketJalur || '').includes('Karyawan')
          ? 'Karyawan'
          : 'Reguler');

  const femaleHints = ['SUCI', 'SITI', 'NURUL', 'PUTRI', 'DEWI', 'NADIA', 'INTAN', 'RINA', 'YULIA', 'RAHMA', 'ANNISA', 'FITRIA', 'SHINTA', 'AULIA', 'KARTIKA', 'SALMA', 'CITRA', 'NABILA', 'WULAN', 'SALSA', 'ZAHRA', 'MELATI', 'SYIFA', 'DIVIA', 'DIA', 'AISYAH', 'RICKA'];
  const firstWord = (item.nama || '').trim().split(/\s+/)[0].toUpperCase();
  const inferredGender = item.jenisKelamin || override.jenisKelamin || (femaleHints.includes(firstWord) ? 'P' : h % 2 === 0 ? 'L' : 'P');

  const birthYear = firstProdi.startsWith('S3') || firstProdi.startsWith('S2')
    ? 1984 + (h % 14)
    : 2005 + (h % 4);
  const birthMonth = String(1 + (h % 12)).padStart(2, '0');
  const birthDay = String(1 + ((h >> 3) % 28)).padStart(2, '0');
  const tanggalLahir = override.tanggalLahir || `${birthYear}-${birthMonth}-${birthDay}`;

  const regMonth = String(1 + (h % 6)).padStart(2, '0');
  const regDay = String(1 + ((h >> 2) % 25)).padStart(2, '0');
  const tanggalDaftarRaw = override.tanggalDaftarRaw || `${regYear}-${regMonth}-${regDay}`;
  const tanggalDaftarLabel =
    override.tanggalDaftarLabel ||
    `${formatDateIndo(tanggalDaftarRaw)}, ${String(9 + (h % 8)).padStart(2, '0')}:${String(10 + (h % 45)).padStart(2, '0')}:${String(10 + ((h >> 4) % 45)).padStart(2, '0')}`;

  const tanggalAktivasi = isAktif
    ? override.tanggalAktivasi ||
      `${formatDateIndo(tanggalDaftarRaw)}, ${String(9 + (h % 8)).padStart(2, '0')}:${String(16 + (h % 40)).padStart(2, '0')}:${String(12 + ((h >> 5) % 45)).padStart(2, '0')}`
    : '';

  const dom = DOMISILI_CITIES[h % DOMISILI_CITIES.length];
  const periodeMatch = (item.jalur || '').match(/^\d{4}\s+(?:Ganjil|Genap)/i);
  const periodeShort = periodeMatch ? periodeMatch[0] : '2026 Ganjil';
  const jalurParts = (item.jalur || '').split(' - ').map((s) => s.trim()).filter(Boolean);
  const gelombang = item.gelombang || jalurParts[1] || 'Gelombang 1';
  const ketParts = (item.ketJalur || '').split(' - ').map((s) => s.trim()).filter(Boolean);
  const jalurPendaftaran = item.jalurPendaftaran || ketParts[0] || 'SELEKSI MANDIRI';
  const sistemKuliah = item.sistemKuliah || ketParts[1] || 'Reguler';
  const periodeFull = `${item.jalur}${item.ketJalur ? ` - ${item.ketJalur}` : ''}`;

  const PRODI_RPL_COURSES = {
    'S1 - Ilmu Hukum': {
      totalSks: 144,
      semesters: [
        {
          semester: 'Semester 1',
          courses: [
            { kode: 'HKM101', nama: 'Pengantar Ilmu Hukum', sks: 3, jenis: 'Wajib' },
            { kode: 'HKM102', nama: 'Pengantar Hukum Indonesia', sks: 3, jenis: 'Wajib' },
            { kode: 'HKM103', nama: 'Ilmu Negara', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK101', nama: 'Pendidikan Agama Islam', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK107', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
          ],
        },
        {
          semester: 'Semester 2',
          courses: [
            { kode: 'HKM104', nama: 'Hukum Perdata', sks: 3, jenis: 'Wajib' },
            { kode: 'HKM105', nama: 'Hukum Pidana', sks: 3, jenis: 'Wajib' },
            { kode: 'HKM106', nama: 'Hukum Tata Negara', sks: 3, jenis: 'Wajib' },
            { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          ],
        },
      ],
    },
    'S1 - Ekonomi Syariah': {
      totalSks: 144,
      semesters: [
        {
          semester: 'Semester 1',
          courses: [
            { kode: 'EKS101', nama: 'Pengantar Ekonomi Mikro Islam', sks: 3, jenis: 'Wajib' },
            { kode: 'EKS102', nama: 'Pengantar Akuntansi Syariah', sks: 3, jenis: 'Wajib' },
            { kode: 'EKS103', nama: 'Fiqh Muamalah I', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK101', nama: 'Pendidikan Agama Islam', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK107', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
          ],
        },
        {
          semester: 'Semester 2',
          courses: [
            { kode: 'EKS104', nama: 'Pengantar Ekonomi Makro Islam', sks: 3, jenis: 'Wajib' },
            { kode: 'EKS105', nama: 'Matematika Ekonomi', sks: 3, jenis: 'Wajib' },
            { kode: 'EKS106', nama: 'Ushul Fiqh Ekonomi', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          ],
        },
      ],
    },
    'S1 - Manajemen': {
      totalSks: 144,
      semesters: [
        {
          semester: 'Semester 1',
          courses: [
            { kode: 'MNJ101', nama: 'Pengantar Manajemen', sks: 3, jenis: 'Wajib' },
            { kode: 'MNJ102', nama: 'Pengantar Bisnis', sks: 3, jenis: 'Wajib' },
            { kode: 'MNJ103', nama: 'Pengantar Akuntansi I', sks: 3, jenis: 'Wajib' },
            { kode: 'UIK107', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
          ],
        },
        {
          semester: 'Semester 2',
          courses: [
            { kode: 'MNJ104', nama: 'Manajemen Sumber Daya Manusia', sks: 3, jenis: 'Wajib' },
            { kode: 'MNJ105', nama: 'Manajemen Pemasaran', sks: 3, jenis: 'Wajib' },
            { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          ],
        },
      ],
    },
    'S1 - Teknik Informatika': {
      totalSks: 144,
      semesters: [
        {
          semester: 'Semester 1',
          courses: [
            { kode: 'TIF101', nama: 'Algoritma dan Pemrograman Dasar', sks: 3, jenis: 'Wajib' },
            { kode: 'TIF102', nama: 'Praktikum Algoritma dan Pemrograman', sks: 1, jenis: 'Wajib' },
            { kode: 'TIF103', nama: 'Matematika Diskrit', sks: 3, jenis: 'Wajib' },
            { kode: 'TIF104', nama: 'Sistem Digital', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK107', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
          ],
        },
        {
          semester: 'Semester 2',
          courses: [
            { kode: 'TIF105', nama: 'Struktur Data dan Algoritma', sks: 3, jenis: 'Wajib' },
            { kode: 'TIF106', nama: 'Basis Data Dasar', sks: 3, jenis: 'Wajib' },
            { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          ],
        },
      ],
    },
    'S1 - Pendidikan Agama Islam': {
      totalSks: 144,
      semesters: [
        {
          semester: 'Semester 1',
          courses: [
            { kode: 'PAI101', nama: 'Ilmu Pendidikan Islam', sks: 3, jenis: 'Wajib' },
            { kode: 'PAI102', nama: 'Ulumul Qur\'an', sks: 2, jenis: 'Wajib' },
            { kode: 'PAI103', nama: 'Ulumul Hadits', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK107', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
          ],
        },
        {
          semester: 'Semester 2',
          courses: [
            { kode: 'PAI104', nama: 'Fiqh Ibadah dan Muamalah', sks: 3, jenis: 'Wajib' },
            { kode: 'PAI105', nama: 'Psikologi Pendidikan Islam', sks: 2, jenis: 'Wajib' },
            { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          ],
        },
      ],
    },
    'S1 - Teknik Mesin': {
      totalSks: 144,
      semesters: [
        {
          semester: 'Semester 1',
          courses: [
            { kode: 'TMS101', nama: 'Fisika Dasar', sks: 2, jenis: 'Wajib' },
            { kode: 'TMS102', nama: 'Praktikum Fisika Dasar', sks: 1, jenis: 'Wajib' },
            { kode: 'TMS103', nama: 'Kalkulus I', sks: 3, jenis: 'Wajib' },
            { kode: 'TMS104', nama: 'Gambar Teknik', sks: 2, jenis: 'Wajib' },
            { kode: 'TMS105', nama: 'Material Teknik', sks: 2, jenis: 'Wajib' },
          ],
        },
        {
          semester: 'Semester 2',
          courses: [
            { kode: 'TMS106', nama: 'Kalkulus II', sks: 3, jenis: 'Wajib' },
            { kode: 'TMS107', nama: 'Statika Struktur', sks: 3, jenis: 'Wajib' },
            { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          ],
        },
      ],
    },
  };

  const defaultProdiRpl = {
    totalSks: firstProdi.startsWith('S3') ? 42 : firstProdi.startsWith('S2') ? 36 : 144,
    semesters: [
      {
        semester: 'Semester 1',
        courses: [
          { kode: 'UIK101', nama: 'Pendidikan Agama Islam', sks: 2, jenis: 'Wajib' },
          { kode: 'UIK107', nama: 'Bahasa Indonesia', sks: 2, jenis: 'Wajib' },
          { kode: 'UIK108', nama: 'Bahasa Inggris Akademik', sks: 2, jenis: 'Wajib' },
        ],
      },
      {
        semester: 'Semester 2',
        courses: [
          { kode: 'UIK106', nama: 'Pendidikan Kewarganegaraan', sks: 2, jenis: 'Wajib' },
          { kode: 'UIK109', nama: 'Pendidikan Pancasila', sks: 2, jenis: 'Wajib' },
        ],
      },
    ],
  };

  const prodiRplTemplate = PRODI_RPL_COURSES[firstProdi] || defaultProdiRpl;
  const rplSemesters = prodiRplTemplate.semesters.map((sem, semIdx) => ({
    semester: sem.semester,
    courses: sem.courses.map((mk, mkIdx) => {
      const diajukan = isFinal && semIdx === 0 && mkIdx < 2;
      return {
        ...mk,
        diajukan,
        diakui: false,
        nilai: '-',
        buktiPortofolio: diajukan ? `Portofolio_${mk.kode}_${item.kode}.pdf` : '',
        status: diajukan ? 'Menunggu Verifikasi' : '-',
      };
    }),
  }));
  const sksDiajukan = rplSemesters.reduce(
    (sum, s) => sum + s.courses.filter((c) => c.diajukan).reduce((cSum, c) => cSum + c.sks, 0),
    0
  );
  const sksDiakui = 0;

  return {
    sourceItem: item,
    periodeShort,
    periodeFull,
    gelombang,
    jalurPendaftaran,
    sistemKuliah,
    tanggalDaftarLabel,
    tanggalLahirLabel: formatDateIndo(tanggalLahir),
    jenisProgramDisplay,
    formData: {
      kodePendaftar: item.kode || '',
      periode: periodeShort,
      nama: item.nama || '',
      tempatLahir: override.tempatLahir || PLACE_BIRTH_LIST[h % PLACE_BIRTH_LIST.length],
      tanggalLahir,
      jenisKelamin: inferredGender,
      agama: item.agama !== undefined ? item.agama : (override.agama || 'Islam'),
      suku: item.suku !== undefined ? item.suku : (override.suku || SUKU_LIST[h % SUKU_LIST.length]),
      jenisProgram,
      tanggalDaftar: tanggalDaftarRaw,
      tanggalAktivasi,
      aktif: isAktif,
      finalisasiData: isFinal,
      daftarOnline: item.daftarOnline !== undefined ? item.daftarOnline : true,
      generateTagihan: isAktif,
      kipKuliah: isKip,
      umumkanKelulusan: isLulus,
      nim,
      noUjian,
      pemberiRekomendasi: h % 5 === 0 ? 'Alumni' : '',
      sumberPendaftar: isAktif ? 'Portal PMB' : '',
      kebutuhanKhusus: 'Tidak',
      idDataSebelumnya: '',
      nik,
      noPaspor: '',
      noKk: `32710${String(20000000000 + ((h * 3) % 79999999999))}`.slice(0, 16),
      email: item.email || '',
      telepon: item.telepon || '',
      tinggiBadan: String(155 + (h % 22)),
      noHp: item.telepon || '',
      nisn,
      npsn: override.npsn || `202${String(10000 + (h % 89999))}`,
      beratBadan: String(48 + (h % 28)),
      ukuranJas: ['S', 'M', 'L', 'XL'][h % 4],
      negara: 'Indonesia',
      provinsi: dom.prov,
      kota: dom.kota,
      kecamatan: dom.kec,
      kelurahan: dom.kel,
      dusun: '-',
      alamat: override.alamat || `Jl. Raya ${dom.kec.charAt(0) + dom.kec.slice(1).toLowerCase()} No. ${10 + (h % 85)}`,
      rt: String(1 + (h % 12)).padStart(3, '0'),
      rw: String(1 + ((h >> 2) % 9)).padStart(3, '0'),
      kodePos: dom.pos,
      pernahPesantren: h % 3 === 0,
      namaPesantren: h % 3 === 0 ? 'Pondok Pesantren Daarul Uluum Bogor' : '',
      berapaTahun: h % 3 === 0 ? '3 Tahun' : '',
      alamatPesantren: h % 3 === 0 ? 'Bogor, Jawa Barat' : '',
      pekerjaan: override.pekerjaan || (firstProdi.startsWith('S3') || firstProdi.startsWith('S2') ? PEKERJAAN_LIST[h % PEKERJAAN_LIST.length] : 'Pelajar'),
      instansiPekerjaan: override.instansiPekerjaan || (firstProdi.startsWith('S3') || firstProdi.startsWith('S2') ? 'Instansi / Sekolah Mitra Bogor' : '-'),
    },
    prodiChoices: item.prodi || [],
    keluarga: {
      ayahNama: `${FIRST_NAMES[(h + 3) % FIRST_NAMES.length]} ${LAST_NAMES[(h + 5) % LAST_NAMES.length]}`,
      ayahNik: `32710${String(30000000000 + ((h * 7) % 69999999999))}`.slice(0, 16),
      ayahPekerjaan: PEKERJAAN_LIST[(h + 1) % PEKERJAAN_LIST.length],
      ibuNama: `Siti ${LAST_NAMES[(h + 9) % LAST_NAMES.length]}`,
      ibuNik: `32710${String(40000000000 + ((h * 11) % 59999999999))}`.slice(0, 16),
      ibuPekerjaan: h % 2 === 0 ? 'Ibu Rumah Tangga' : 'Guru',
    },
    pendidikan: {
      jenjang: firstProdi.startsWith('S3') ? 'S2 / Magister' : firstProdi.startsWith('S2') ? 'S1 / Sarjana' : 'SMA / Sederajat',
      asalInstitusi: override.pendidikanKampus || (firstProdi.startsWith('S3') || firstProdi.startsWith('S2') ? 'Universitas Ibn Khaldun Bogor' : 'SMAN 1 CIBINONG'),
      jurusan: override.jurusanAsal || (firstProdi.startsWith('S3') || firstProdi.startsWith('S2') ? 'Pendidikan Islam' : 'IPA / IPS'),
      tahunLulus: override.tahunLulusAsal || String(Number(birthYear) + 18),
      nilai: override.nilaiAsal || (firstProdi.startsWith('S3') || firstProdi.startsWith('S2') ? '3.65' : '86.50'),
    },
    rplMataKuliah: {
      sksDiajukan,
      sksDiakui,
      sksHarusDitempuh: Math.max(0, prodiRplTemplate.totalSks - sksDiakui),
      asesor: statuses.includes('Menunggu Asesor')
        ? '1. Dr. H. Ahmad Fauzi, M.Kom.'
        : '1. Belum ada asesor ditugaskan.',
      semesters: rplSemesters,
    },
    keuangan: [
      {
        kodeTagihan: `INV-${regYear}-${String(item.kode || '').slice(-5)}`,
        jenis: 'Biaya Pendaftaran Formulir PMB',
        nominal: firstProdi.startsWith('S3') ? 'Rp 750.000' : firstProdi.startsWith('S2') ? 'Rp 500.000' : 'Rp 300.000',
        status: isAktif ? 'Lunas' : 'Belum Bayar',
      },
      ...(isDaftarUlang
        ? [
            {
              kodeTagihan: `INV-${regYear}-DU-${String(item.kode || '').slice(-4)}`,
              jenis: 'Biaya Daftar Ulang / UKT Awal',
              nominal: 'Rp 3.500.000',
              status: 'Lunas',
            },
          ]
        : []),
    ],
    seleksi: [
      { tahap: 'Verifikasi Berkas Administrasi', jadwal: formatDateIndo(tanggalDaftarRaw), nilai: isLulus ? '88.00' : isFinal ? 'Terjadwal' : 'Menunggu Finalisasi', status: isLulus ? 'Lulus' : isFinal ? 'Proses' : 'Belum Selesai' },
      { tahap: 'Tes Potensi Akademik & Wawancara', jadwal: formatDateIndo(tanggalDaftarRaw), nilai: isLulus ? '85.50' : '-', status: isLulus ? 'Lulus' : 'Belum Diuji' },
    ],
  };
};
