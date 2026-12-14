// DATA MASTER PENGATURAN SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { basePendaftarList } from './pendaftarData.js';

const computeFunnelFromPendaftar = (periode, gelombang, jalurKetPrefix, sistemKuliah) => {
  const targetJalur = `${periode} - ${gelombang}`.toLowerCase();
  const targetPrefix = jalurKetPrefix.toLowerCase();
  const targetSistem = sistemKuliah.toLowerCase();

  const matches = basePendaftarList.filter((item) => {
    if ((item.jalur || '').toLowerCase() !== targetJalur) return false;
    const ket = (item.ketJalur || '').toLowerCase();
    return ket.includes(targetPrefix) && ket.includes(targetSistem);
  });

  const peminat = matches.length;
  const pendaftar = matches.filter((m) => (m.filterStatuses || []).includes('Akun Aktif (Pendaftar)')).length;
  const lulus = matches.filter((m) => (m.filterStatuses || []).includes('Lulus')).length;
  const daftarUlang = matches.filter((m) => (m.filterStatuses || []).includes('Sudah Daftar Ulang')).length;
  const mahasiswa = matches.filter((m) => (m.filterStatuses || []).includes('Sudah Memiliki NIM')).length;

  return { peminat, pendaftar, lulus, daftarUlang, mahasiswa };
};

// Data Periode 2026 Genap Persis Sesuai SIAKAD UIKA & Dashboard 2026 Genap (10 Peminat, 3 Pendaftar)
const PERIODE_2026_GENAP = [
  {
    id: '20262-1',
    kode: '20262-RPL-TR-REG',
    namaPeriode: 'Jalur RPL (S1)',
    periode: '2026 Genap',
    gelombang: 'Gelombang 1',
    jalur: 'RPL Transfer SKS',
    sistemKuliah: 'Reguler',
    waktuPelaksanaan: '12 Okt - 31 Des 2026',
    pendaftaranDibuka: true,
    bayar: true,
    status: 'Aktif',
    funnel: { peminat: 0, pendaftar: 0, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  },
  {
    id: '20262-2',
    kode: '20262-RPL-TR-KAR',
    namaPeriode: 'Jalur RPL (S1)',
    periode: '2026 Genap',
    gelombang: 'Gelombang 1',
    jalur: 'RPL Transfer SKS',
    sistemKuliah: 'Karyawan',
    waktuPelaksanaan: '12 Okt - 31 Des 2026',
    pendaftaranDibuka: true,
    bayar: true,
    status: 'Aktif',
    funnel: { peminat: 1, pendaftar: 0, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  },
  {
    id: '20262-3',
    kode: '20262-RPL-PR-REG',
    namaPeriode: 'Jalur RPL (S1)',
    periode: '2026 Genap',
    gelombang: 'Gelombang 1',
    jalur: 'RPL PEROLEHAN SKS',
    sistemKuliah: 'Reguler',
    waktuPelaksanaan: '12 Okt - 31 Des 2026',
    pendaftaranDibuka: true,
    bayar: true,
    status: 'Aktif',
    funnel: { peminat: 3, pendaftar: 1, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  },
  {
    id: '20262-4',
    kode: '20262-RPL-PR-KAR',
    namaPeriode: 'Jalur RPL (S1)',
    periode: '2026 Genap',
    gelombang: 'Gelombang 1',
    jalur: 'RPL PEROLEHAN SKS',
    sistemKuliah: 'Karyawan',
    waktuPelaksanaan: '12 Okt - 31 Des 2026',
    pendaftaranDibuka: true,
    bayar: true,
    status: 'Aktif',
    funnel: { peminat: 3, pendaftar: 1, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  },
  {
    id: '20262-5',
    kode: '20262-S2-REG',
    namaPeriode: 'JALUR PASCASARJANA (S2)',
    periode: '2026 Genap',
    gelombang: 'Gelombang 1',
    jalur: 'PASCASARJANA (S2)',
    sistemKuliah: 'Reguler',
    waktuPelaksanaan: '2 Nov 2026 - 18 Mar 2027',
    pendaftaranDibuka: true,
    bayar: true,
    status: 'Aktif',
    funnel: { peminat: 2, pendaftar: 1, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  },
  {
    id: '20262-6',
    kode: '20262-S3-REG',
    namaPeriode: 'JALUR PASCASARJANA (S3)',
    periode: '2026 Genap',
    gelombang: 'Gelombang 1',
    jalur: 'PASCASARJANA (S3)',
    sistemKuliah: 'Reguler',
    waktuPelaksanaan: '2 Nov 2026 - 18 Mar 2027',
    pendaftaranDibuka: true,
    bayar: true,
    status: 'Aktif',
    funnel: { peminat: 1, pendaftar: 0, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  },
];

const HISTORICAL_TEMPLATES = [
  { namaPeriode: 'SELEKSI MANDIRI (S1)', gelombang: 'Gelombang 1', jalur: 'SELEKSI MANDIRI', sistemKuliah: 'Reguler', jadwalSuffix: 'Jan - Mar' },
  { namaPeriode: 'SELEKSI MANDIRI (S1)', gelombang: 'Gelombang 2', jalur: 'SELEKSI MANDIRI', sistemKuliah: 'Reguler', jadwalSuffix: 'Apr - Jun' },
  { namaPeriode: 'SELEKSI MANDIRI (Karyawan)', gelombang: 'Gelombang 2', jalur: 'SELEKSI MANDIRI', sistemKuliah: 'Karyawan', jadwalSuffix: 'Apr - Jul' },
  { namaPeriode: 'BEASISWA KIP', gelombang: 'Gelombang 1', jalur: 'BEASISWA KIP', sistemKuliah: 'Reguler', jadwalSuffix: 'Feb - Mei' },
  { namaPeriode: 'Jalur Prestasi', gelombang: 'Gelombang 1', jalur: 'Jalur Prestasi', sistemKuliah: 'Reguler', jadwalSuffix: 'Jan - Apr' },
  { namaPeriode: 'PPG (Guru Tertentu)', gelombang: 'Gelombang 1', jalur: 'PPG (Guru Tertentu)', sistemKuliah: 'Reguler', jadwalSuffix: 'Mar - Jun' },
  { namaPeriode: 'JALUR PASCASARJANA (S2)', gelombang: 'Gelombang 1', jalur: 'PASCASARJANA (S2)', sistemKuliah: 'Karyawan', jadwalSuffix: 'Feb - Agu' },
  { namaPeriode: 'JALUR PASCASARJANA (S3)', gelombang: 'Gelombang 1', jalur: 'PASCASARJANA (S3)', sistemKuliah: 'Karyawan', jadwalSuffix: 'Feb - Agu' },
  { namaPeriode: 'Jalur RPL (Perolehan SKS)', gelombang: 'Gelombang 3', jalur: 'RPL PEROLEHAN SKS', sistemKuliah: 'Karyawan', jadwalSuffix: 'Jun - Agu' },
  { namaPeriode: 'Jalur RPL (Transfer SKS)', gelombang: 'Gelombang 3', jalur: 'RPL Transfer SKS', sistemKuliah: 'Reguler', jadwalSuffix: 'Jun - Agu' },
  { namaPeriode: 'Jalur RPL (Transfer SKS)', gelombang: 'Gelombang 1', jalur: 'RPL Transfer SKS', sistemKuliah: 'Karyawan', jadwalSuffix: 'Jan - Mar' },
  { namaPeriode: 'Jalur RPL (Transfer SKS)', gelombang: 'Gelombang 2', jalur: 'RPL Transfer SKS', sistemKuliah: 'Karyawan', jadwalSuffix: 'Apr - Jun' },
];

const HISTORICAL_PERIODS = [
  { periode: '2026 Ganjil', year: '2026', active: true, open: true },
  { periode: '2025 Ganjil', year: '2025', active: false, open: false },
  { periode: '2025 Genap', year: '2025', active: false, open: false },
  { periode: '2024 Ganjil', year: '2024', active: false, open: false },
  { periode: '2024 Genap', year: '2024', active: false, open: false },
];

const HISTORICAL_PERIODE_ROWS = HISTORICAL_PERIODS.flatMap(({ periode, year, active, open }) =>
  HISTORICAL_TEMPLATES.map((tpl, idx) => {
    const funnel = computeFunnelFromPendaftar(periode, tpl.gelombang, tpl.jalur, tpl.sistemKuliah);
    return {
      id: `${periode.replace(/\s+/g, '-')}-${idx + 1}`,
      kode: `${year}-${idx + 1}`,
      namaPeriode: tpl.namaPeriode,
      periode,
      gelombang: tpl.gelombang,
      jalur: tpl.jalur,
      sistemKuliah: tpl.sistemKuliah,
      waktuPelaksanaan: `${tpl.jadwalSuffix} ${year}`,
      pendaftaranDibuka: open,
      bayar: tpl.jalur !== 'BEASISWA KIP',
      status: active ? 'Aktif' : 'Kadaluarsa',
      funnel,
    };
  }).filter((row) => row.funnel.peminat > 0 || periode === '2026 Ganjil')
);

export const PERIODE_PENDAFTARAN_DATA = [
  ...PERIODE_2026_GENAP,
  ...HISTORICAL_PERIODE_ROWS,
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

