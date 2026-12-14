// Data contoh untuk beranda. Nantinya diganti dengan data dari backend.
export const JENJANG = [
  { kode: 'D4', label: 'D4 - Sarjana Terapan' },
  { kode: 'S1', label: 'S1 - Strata 1' },
  { kode: 'PROF', label: 'Prof - Profesi' },
  { kode: 'S2', label: 'S2 - Strata 2' },
  { kode: 'S3', label: 'S3 - Strata 3' },
];

// [PERLU KONFIRMASI] daftar sistem kuliah yang sebenarnya
export const SISTEM_KULIAH = ['Reguler', 'Karyawan'];

// status: 'dibuka' | 'belum' | 'tutup'
export const PRODI = [
  { id: 1, jenjang: 'D4', nama: 'Perbankan dan Keuangan Digital (Sarjana Terapan)', sistem: ['Reguler'], status: 'belum', buka: '1 Februari 2027', tutup: null },
  { id: 2, jenjang: 'S1', nama: 'Ilmu Lingkungan', sistem: ['Reguler', 'Karyawan'], status: 'dibuka', buka: null, tutup: '31 Desember 2026' },
  { id: 3, jenjang: 'S1', nama: 'Sistem Informasi', sistem: ['Reguler'], status: 'dibuka', buka: null, tutup: '31 Desember 2026' },
  { id: 4, jenjang: 'S1', nama: 'Pendidikan Vokasional Desain Fashion', sistem: ['Reguler'], status: 'belum', buka: '1 Februari 2027', tutup: null },
  { id: 5, jenjang: 'S2', nama: 'Magister Manajemen', sistem: ['Reguler'], status: 'tutup', buka: null, tutup: null },
];

// tanggal dalam format ISO agar bisa diurutkan
export const BERITA = [
  { id: 1, slug: 'beasiswa-hafidz-2026', judul: "Pendaftaran Beasiswa Hafidz Al-Qur'an UIKA Bogor 2026/2027 Resmi Dibuka", tanggal: '2026-06-10', kategori: 'Informasi', gambar: null, aktif: true, beranda: true },
  { id: 2, slug: 'penerimaan-rpl-2026', judul: 'Penerimaan Mahasiswa Baru Jalur RPL TA 2026/2027', tanggal: '2026-03-10', kategori: 'Informasi', gambar: null, aktif: true, beranda: true },
  { id: 3, slug: 'penerimaan-uika-2026', judul: 'Penerimaan Mahasiswa Baru UIKA 2026', tanggal: '2026-03-09', kategori: 'Informasi', gambar: null, aktif: true, beranda: true },
  { id: 4, slug: 'talenta-2026', judul: 'Program Beasiswa Unggulan Talenta UIKA Bogor', tanggal: '2026-04-14', kategori: 'Informasi', gambar: null, aktif: false, beranda: true },
];