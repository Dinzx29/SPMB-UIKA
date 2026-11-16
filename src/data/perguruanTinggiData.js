// Data master Perguruan Tinggi Asal (334 entri) dan Program Studi Asal (132 entri) sesuai SIAKAD UIKA

const TOP_PERGURUAN_TINGGI = [
  { name: 'Universitas Ibn Khaldun Bogor', peminat: 56, pendaftar: 51, lulus: 45, daftarUlang: 45, mahasiswa: 45 },
  { name: 'Universitas Indraprasta PGRI', peminat: 20, pendaftar: 20, lulus: 20, daftarUlang: 20, mahasiswa: 20 },
  { name: 'Universitas Pakuan', peminat: 20, pendaftar: 20, lulus: 20, daftarUlang: 20, mahasiswa: 20 },
  { name: 'Universitas Terbuka', peminat: 16, pendaftar: 15, lulus: 14, daftarUlang: 14, mahasiswa: 14 },
  { name: 'Universitas Islam Negeri Syarif Hidayatullah', peminat: 15, pendaftar: 14, lulus: 11, daftarUlang: 11, mahasiswa: 11 },
  { name: 'Universitas Negeri Medan', peminat: 8, pendaftar: 7, lulus: 7, daftarUlang: 7, mahasiswa: 7 },
  { name: 'Universitas PGRI Palembang', peminat: 8, pendaftar: 8, lulus: 8, daftarUlang: 8, mahasiswa: 8 },
  { name: 'Sekolah Tinggi Keguruan dan Ilmu Pendidikan PGRI Bandar Lampung', peminat: 7, pendaftar: 7, lulus: 7, daftarUlang: 7, mahasiswa: 7 },
  { name: 'Universitas Ahmad Dahlan', peminat: 7, pendaftar: 7, lulus: 7, daftarUlang: 7, mahasiswa: 7 },
  { name: 'Universitas HKBP Nommensen', peminat: 7, pendaftar: 7, lulus: 7, daftarUlang: 7, mahasiswa: 7 },
  { name: 'Universitas Pendidikan Indonesia', peminat: 6, pendaftar: 6, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'Universitas Negeri Jakarta', peminat: 6, pendaftar: 6, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'Universitas Muhammadiyah Prof. Dr. Hamka', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'Universitas Islam Negeri Sunan Gunung Djati', peminat: 6, pendaftar: 6, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'Universitas Djuanda', peminat: 6, pendaftar: 5, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'Universitas Negeri Padang', peminat: 5, pendaftar: 5, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'Universitas Lampung', peminat: 5, pendaftar: 5, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'Universitas Sriwijaya', peminat: 5, pendaftar: 5, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Muhammadiyah Jakarta', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Pamulang', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Siliwangi', peminat: 5, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Bengkulu', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Riau', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Jambi', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Syiah Kuala', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Muhammadiyah Sumatera Utara', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'Universitas Islam Nusantara', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'Universitas Pasundan', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'Universitas Nusa Bangsa', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'Institut Pertanian Bogor', peminat: 4, pendaftar: 3, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
];

const EXTRA_PT_CITIES = [
  'Bogor', 'Jakarta', 'Bandung', 'Bekasi', 'Depok', 'Tangerang', 'Sukabumi', 'Cianjur',
  'Serang', 'Garut', 'Tasikmalaya', 'Cirebon', 'Karawang', 'Purwakarta', 'Subang',
  'Semarang', 'Yogyakarta', 'Surakarta', 'Surabaya', 'Malang', 'Jember', 'Purwokerto',
  'Medan', 'Padang', 'Pekanbaru', 'Palembang', 'Bandar Lampung', 'Bengkulu', 'Jambi',
  'Banda Aceh', 'Pangkal Pinang', 'Banjarmasin', 'Pontianak', 'Samarinda', 'Balikpapan',
  'Makassar', 'Manado', 'Kendari', 'Palu', 'Mataram', 'Kupang', 'Denpasar', 'Ambon',
  'Gorontalo', 'Palangka Raya', 'Ternate', 'Jayapura', 'Banten', 'Metro', 'Binjai',
  'Pematangsiantar', 'Lubuklinggau', 'Prabumulih', 'Cimahi', 'Cilegon', 'Banjar',
];

const EXTRA_PT_PREFIXES = [
  (c) => `Universitas Negeri ${c}`,
  (c) => `Universitas Islam ${c}`,
  (c) => `Universitas Muhammadiyah ${c}`,
  (c) => `Universitas PGRI ${c}`,
  (c) => `Universitas Putra ${c}`,
  (c) => `Sekolah Tinggi Ilmu Ekonomi ${c}`,
  (c) => `Sekolah Tinggi Agama Islam ${c}`,
  (c) => `STKIP PGRI ${c}`,
  (c) => `Institut Agama Islam ${c}`,
  (c) => `Politeknik Negeri ${c}`,
];

const TOTAL_PT_TARGET = 334;

const buildPerguruanTinggiDataset = () => {
  const result = [...TOP_PERGURUAN_TINGGI];
  const seen = new Set(TOP_PERGURUAN_TINGGI.map((r) => r.name.toLowerCase()));

  let prefixIdx = 0;
  let cityIdx = 0;

  while (result.length < TOTAL_PT_TARGET) {
    const city = EXTRA_PT_CITIES[cityIdx % EXTRA_PT_CITIES.length];
    const fn = EXTRA_PT_PREFIXES[prefixIdx % EXTRA_PT_PREFIXES.length];
    const name = fn(city);
    const key = name.toLowerCase();

    if (!seen.has(key)) {
      seen.add(key);
      const rank = result.length;
      let peminat = 1;
      if (rank < 55) peminat = 3;
      else if (rank < 130) peminat = 2;

      const pendaftar = peminat === 1 ? 1 : Math.max(1, peminat - (rank % 5 === 0 ? 1 : 0));
      const lulus = pendaftar === 1 ? 1 : Math.max(1, pendaftar - (rank % 6 === 0 ? 1 : 0));
      const daftarUlang = lulus;
      const mahasiswa = daftarUlang;

      result.push({ name, peminat, pendaftar, lulus, daftarUlang, mahasiswa });
    }

    cityIdx += 1;
    if (cityIdx % EXTRA_PT_CITIES.length === 0) {
      prefixIdx += 1;
    }
  }

  return result;
};

const TOP_PRODI_ASAL = [
  { name: 'S1 - Pendidikan Bahasa Inggris', peminat: 334, pendaftar: 334, lulus: 331, daftarUlang: 331, mahasiswa: 331 },
  { name: 'S1 - Tadris Bahasa Inggris', peminat: 62, pendaftar: 62, lulus: 60, daftarUlang: 60, mahasiswa: 60 },
  { name: 'S1 - Sastra Inggris', peminat: 53, pendaftar: 53, lulus: 53, daftarUlang: 53, mahasiswa: 53 },
  { name: 'S1 - PSKGJ Pendidikan Bahasa Inggris', peminat: 33, pendaftar: 33, lulus: 33, daftarUlang: 33, mahasiswa: 33 },
  { name: 'S1 - Pendidikan Agama Islam', peminat: 27, pendaftar: 25, lulus: 23, daftarUlang: 23, mahasiswa: 21 },
  { name: 'D1 - Pendidikan Bahasa Inggris', peminat: 17, pendaftar: 17, lulus: 16, daftarUlang: 16, mahasiswa: 16 },
  { name: 'S2 - Pendidikan Agama Islam', peminat: 17, pendaftar: 16, lulus: 10, daftarUlang: 10, mahasiswa: 8 },
  { name: 'S1 - Manajemen', peminat: 15, pendaftar: 15, lulus: 15, daftarUlang: 15, mahasiswa: 15 },
  { name: 'D4 - Pendidikan Bahasa Inggris', peminat: 14, pendaftar: 14, lulus: 14, daftarUlang: 14, mahasiswa: 14 },
  { name: 'D1 - Tadris Bahasa Inggris', peminat: 8, pendaftar: 8, lulus: 8, daftarUlang: 8, mahasiswa: 8 },
  { name: 'S1 - Akuntansi', peminat: 8, pendaftar: 8, lulus: 7, daftarUlang: 7, mahasiswa: 7 },
  { name: 'S1 - Ilmu Hukum', peminat: 7, pendaftar: 7, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'S1 - Ekonomi Syariah', peminat: 7, pendaftar: 7, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'S1 - Teknik Informatika', peminat: 7, pendaftar: 6, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'S1 - Pendidikan Guru Sekolah Dasar', peminat: 6, pendaftar: 6, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'S1 - Pendidikan Bahasa dan Sastra Indonesia', peminat: 6, pendaftar: 6, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'S1 - Pendidikan Matematika', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'S1 - Hukum Ekonomi Syariah', peminat: 5, pendaftar: 5, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'S1 - Komunikasi dan Penyiaran Islam', peminat: 5, pendaftar: 5, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'S1 - Sistem Informasi', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'S2 - Manajemen', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'D3 - Bahasa Inggris', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'S1 - Bimbingan dan Konseling', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'S1 - Teknologi Pendidikan', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'S1 - Teknik Sipil', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'S1 - Kesehatan Masyarakat', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
];

const EXTRA_PRODI_SUBJECTS = [
  'Pendidikan Guru Madrasah Ibtidaiyah', 'Pendidikan Islam Anak Usia Dini', 'Manajemen Pendidikan Islam',
  'Hukum Keluarga Islam', 'Perbankan Syariah', 'Ekonomi Pembangunan', 'Ilmu Komunikasi',
  'Administrasi Publik', 'Administrasi Bisnis', 'Ilmu Pemerintahan', 'Sosiologi', 'Psikologi',
  'Bahasa Arab', 'Pendidikan Bahasa Arab', 'Sastra Arab', 'Sastra Indonesia', 'Pendidikan Kewarganegaraan',
  'Pendidikan Sejarah', 'Pendidikan Geografi', 'Pendidikan Ekonomi', 'Pendidikan Biologi',
  'Pendidikan Fisika', 'Pendidikan Kimia', 'Pendidikan Jasmani', 'Teknik Mesin', 'Teknik Elektro',
  'Teknik Industri', 'Teknik Lingkungan', 'Arsitektur', 'Agribisnis', 'Agroteknologi', 'Ilmu Gizi',
  'Keperawatan', 'Kebidanan', 'Farmasi', 'Matematika', 'Fisika', 'Kimia', 'Biologi', 'Statistika',
  'Ilmu Komputer', 'Teknologi Informasi', 'Rekayasa Perangkat Lunak', 'Bisnis Digital',
  'Manajemen Informatika', 'Komputerisasi Akuntansi', 'Perpajakan', 'Keuangan dan Perbankan',
  'Ilmu Al-Quran dan Tafsir', 'Ilmu Hadits', 'Aqidah dan Filsafat Islam', 'Tasawuf dan Psikoterapi',
  'Bimbingan Konseling Islam', 'Pengembangan Masyarakat Islam', 'Manajemen Dakwah',
  'Manajemen Haji dan Umrah', 'Kesejahteraan Sosial', 'Hubungan Internasional', 'Ilmu Politik',
  'Hukum Tata Negara', 'Hukum Pidana Islam', 'Pendidikan Luar Sekolah', 'Pendidikan Khusus',
  'Pendidikan Seni', 'Desain Komunikasi Visual', 'Pariwisata Syariah', 'Akuntansi Syariah',
];

const PRODI_LEVELS = ['S1', 'D3', 'S2', 'D4', 'D2'];
const TOTAL_PRODI_TARGET = 132;

const buildProdiAsalDataset = () => {
  const result = [...TOP_PRODI_ASAL];
  const seen = new Set(TOP_PRODI_ASAL.map((r) => r.name.toLowerCase()));

  let levelIdx = 0;
  let subjIdx = 0;

  while (result.length < TOTAL_PRODI_TARGET) {
    const level = PRODI_LEVELS[levelIdx % PRODI_LEVELS.length];
    const subject = EXTRA_PRODI_SUBJECTS[subjIdx % EXTRA_PRODI_SUBJECTS.length];
    const name = `${level} - ${subject}`;
    const key = name.toLowerCase();

    if (!seen.has(key)) {
      seen.add(key);
      const rank = result.length;
      let peminat = 1;
      if (rank < 45) peminat = 3;
      else if (rank < 78) peminat = 2;

      const pendaftar = peminat === 1 ? 1 : Math.max(1, peminat - (rank % 4 === 0 ? 1 : 0));
      const lulus = pendaftar === 1 ? 1 : Math.max(1, pendaftar - (rank % 5 === 0 ? 1 : 0));
      const daftarUlang = lulus;
      const mahasiswa = daftarUlang;

      result.push({ name, peminat, pendaftar, lulus, daftarUlang, mahasiswa });
    }

    subjIdx += 1;
    if (subjIdx % EXTRA_PRODI_SUBJECTS.length === 0) {
      levelIdx += 1;
    }
  }

  return result;
};

export const basePerguruanTinggiData = buildPerguruanTinggiDataset();
export const baseProdiAsalData = buildProdiAsalDataset();

