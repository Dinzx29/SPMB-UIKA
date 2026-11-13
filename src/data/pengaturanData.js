// DATA MASTER PENGATURAN SPMB UNIVERSITAS IBN KHALDUN BOGOR

export const PERIODE_PENDAFTARAN_DATA = [
  {
    id: 1,
    kode: '20261',
    nama: '2026/2027 Ganjil',
    tahun: '2026/2027',
    semester: 'Ganjil',
    tglBuka: '01 Januari 2026',
    tglTutup: '31 Agustus 2026',
    status: 'Aktif',
    jumlahPendaftar: 1420
  },
  {
    id: 2,
    kode: '20252',
    nama: '2025/2026 Genap',
    tahun: '2025/2026',
    semester: 'Genap',
    tglBuka: '01 Oktober 2025',
    tglTutup: '28 Februari 2026',
    status: 'Aktif',
    jumlahPendaftar: 485
  },
  {
    id: 3,
    kode: '20251',
    nama: '2025/2026 Ganjil',
    tahun: '2025/2026',
    semester: 'Ganjil',
    tglBuka: '01 Januari 2025',
    tglTutup: '31 Agustus 2025',
    status: 'Tutup',
    jumlahPendaftar: 1890
  },
  {
    id: 4,
    kode: '20242',
    nama: '2024/2025 Genap',
    tahun: '2024/2025',
    semester: 'Genap',
    tglBuka: '01 Oktober 2024',
    tglTutup: '28 Februari 2025',
    status: 'Tutup',
    jumlahPendaftar: 512
  }
];

export const PROGRAM_STUDI_PENGATURAN_DATA = [
  {
    id: 1,
    kode: '74201',
    nama: 'S1 - Ilmu Hukum',
    fakultas: 'Fakultas Hukum',
    jenjang: 'S1',
    akreditasi: 'Unggul',
    dayaTampung: 150,
    statusBuka: true
  },
  {
    id: 2,
    kode: '61201',
    nama: 'S1 - Manajemen',
    fakultas: 'Fakultas Ekonomi dan Bisnis',
    jenjang: 'S1',
    akreditasi: 'Baik Sekali',
    dayaTampung: 200,
    statusBuka: true
  },
  {
    id: 3,
    kode: '55201',
    nama: 'S1 - Teknik Informatika',
    fakultas: 'Fakultas Teknik dan Sains',
    jenjang: 'S1',
    akreditasi: 'Baik Sekali',
    dayaTampung: 180,
    statusBuka: true
  },
  {
    id: 4,
    kode: '86208',
    nama: 'S1 - Pendidikan Agama Islam',
    fakultas: 'Fakultas Agama Islam',
    jenjang: 'S1',
    akreditasi: 'Unggul',
    dayaTampung: 160,
    statusBuka: true
  },
  {
    id: 5,
    kode: '86108',
    nama: 'S2 - Pendidikan Agama Islam',
    fakultas: 'Sekolah Pascasarjana',
    jenjang: 'S2',
    akreditasi: 'Unggul',
    dayaTampung: 80,
    statusBuka: true
  },
  {
    id: 6,
    kode: '60101',
    nama: 'S2 - Ekonomi Syariah',
    fakultas: 'Sekolah Pascasarjana',
    jenjang: 'S2',
    akreditasi: 'Unggul',
    dayaTampung: 60,
    statusBuka: true
  }
];

export const SELEKSI_PENDAFTARAN_DATA = [
  {
    id: 1,
    kode: 'SEL-REG',
    nama: 'Seleksi Jalur Reguler (CBT)',
    kategori: 'Ujian Tulis Mandiri',
    metode: 'Computer Based Test',
    biaya: 'Rp 350.000',
    status: 'Aktif'
  },
  {
    id: 2,
    kode: 'SEL-RPL',
    nama: 'Seleksi Rekognisi Pembelajaran Lampau (RPL)',
    kategori: 'Portofolio & Asesmen CPMK',
    metode: 'Wawancara & Portofolio',
    biaya: 'Rp 500.000',
    status: 'Aktif'
  },
  {
    id: 3,
    kode: 'SEL-PRES',
    nama: 'Seleksi Jalur Prestasi Akademik & Non-Akademik',
    kategori: 'Penelusuran Minat & Bakat',
    metode: 'Verifikasi Sertifikat & Rapor',
    biaya: 'Rp 250.000',
    status: 'Aktif'
  },
  {
    id: 4,
    kode: 'SEL-KIP',
    nama: 'Seleksi Beasiswa KIP Kuliah',
    kategori: 'Afirmasi / Beasiswa',
    metode: 'Wawancara & Survei Faktual',
    biaya: 'Gratis',
    status: 'Aktif'
  }
];

export const SYARAT_SELEKSI_DATA = [
  {
    id: 1,
    jalur: 'Jalur Reguler (CBT)',
    dokumen: 'Ijazah / Surat Keterangan Lulus (SKL)',
    wajib: true,
    tipeFile: 'PDF (Max 2MB)'
  },
  {
    id: 2,
    jalur: 'Jalur Reguler (CBT)',
    dokumen: 'Kartu Keluarga & KTP / NIK',
    wajib: true,
    tipeFile: 'JPG/PNG/PDF (Max 1MB)'
  },
  {
    id: 3,
    jalur: 'Rekognisi Pembelajaran Lampau (RPL)',
    dokumen: 'Portofolio Pengalaman Kerja / CV Lengkap',
    wajib: true,
    tipeFile: 'PDF (Max 5MB)'
  },
  {
    id: 4,
    jalur: 'Rekognisi Pembelajaran Lampau (RPL)',
    dokumen: 'Transkrip Nilai / Sertifikat Pelatihan BNSP',
    wajib: true,
    tipeFile: 'PDF (Max 5MB)'
  },
  {
    id: 5,
    jalur: 'Jalur Prestasi',
    dokumen: 'Sertifikat Kejuaraan / Hafalan Al-Quran',
    wajib: true,
    tipeFile: 'PDF (Max 3MB)'
  }
];

export const JADWAL_SELEKSI_DATA = [
  {
    id: 1,
    gelombang: 'Gelombang 1',
    jalur: 'Semua Jalur',
    tglMulai: '02 Januari 2026',
    tglSelesai: '30 April 2026',
    tglUjian: '03 Mei 2026',
    tglPengumuman: '08 Mei 2026',
    status: 'Berlangsung'
  },
  {
    id: 2,
    gelombang: 'Gelombang 2',
    jalur: 'Semua Jalur',
    tglMulai: '01 Mei 2026',
    tglSelesai: '30 Juni 2026',
    tglUjian: '04 Juli 2026',
    tglPengumuman: '09 Juli 2026',
    status: 'Akan Datang'
  },
  {
    id: 3,
    gelombang: 'Gelombang 3',
    jalur: 'Semua Jalur',
    tglMulai: '01 Juli 2026',
    tglSelesai: '25 Agustus 2026',
    tglUjian: '28 Agustus 2026',
    tglPengumuman: '31 Agustus 2026',
    status: 'Akan Datang'
  }
];

export const UKT_DATA = [
  {
    id: 1,
    prodi: 'S1 - Ilmu Hukum',
    kelompok: 'Kelompok 1 (Reguler)',
    biayaSemester: 'Rp 5.250.000',
    gedung: 'Rp 4.500.000',
    keterangan: 'Termasuk praktikum peradilan semu'
  },
  {
    id: 2,
    prodi: 'S1 - Manajemen',
    kelompok: 'Kelompok 1 (Reguler)',
    biayaSemester: 'Rp 5.500.000',
    gedung: 'Rp 4.500.000',
    keterangan: 'Termasuk sertifikasi kompetensi'
  },
  {
    id: 3,
    prodi: 'S1 - Teknik Informatika',
    kelompok: 'Kelompok 1 (Reguler)',
    biayaSemester: 'Rp 5.850.000',
    gedung: 'Rp 5.000.000',
    keterangan: 'Termasuk praktikum lab komputer & cloud'
  },
  {
    id: 4,
    prodi: 'S1 - Pendidikan Agama Islam',
    kelompok: 'Kelompok 1 (Reguler)',
    biayaSemester: 'Rp 4.750.000',
    gedung: 'Rp 4.000.000',
    keterangan: 'Subsidi yayasan'
  },
  {
    id: 5,
    prodi: 'S2 - Pendidikan Agama Islam',
    kelompok: 'Pascasarjana',
    biayaSemester: 'Rp 7.500.000',
    gedung: 'Rp 3.500.000',
    keterangan: 'Kelas Sabtu - Minggu'
  }
];

export const PENGATURAN_PMB_DATA = {
  namaInstansi: 'Universitas Ibn Khaldun Bogor',
  namaSistem: 'SIM Penerimaan Mahasiswa Baru (SPMB UIKA)',
  tahunAkademikAktif: '2026/2027 Ganjil',
  kuotaTotalPmb: 3500,
  emailKonfirmasi: 'spmb@uika-bogor.ac.id',
  kontakAdminWa: '085810582733',
  maksimalPilihanProdi: 2,
  autoGenerateNIM: true,
  izinkanRegistrasiOnline: true,
  sistemPaymentGateway: 'Virtual Account Bank Muamalat & BSI'
};

