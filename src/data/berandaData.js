// src/data/berandaData.js
export const JENJANG_OPTIONS = [
  { value: 'D4', label: 'D4 - Sarjana Terapan' },
  { value: 'S1', label: 'S1 - Strata 1' },
  { value: 'PROF', label: 'Prof - Profesi' },
  { value: 'S2', label: 'S2 - Strata 2' },
  { value: 'S3', label: 'S3 - Strata 3' },
];

// Opsi sistem kuliah belum ada di screenshot, nilai ini placeholder.
export const SISTEM_OPTIONS = [
  { value: 'reguler', label: 'Reguler' },
  { value: 'kelas_karyawan', label: 'Kelas Karyawan' },
  { value: 'daring', label: 'Daring' },
];

// Data sementara. Ganti dengan panggilan API setelah backend siap.
export const BERANDA_DATA = {
  prodi: [
    { id: 'd4-perbankan-keuangan-digital', nama: 'Perbankan Dan Keuangan Digital', jenjang: 'D4', jalurDibuka: false },
    { id: 's1-informatika', nama: 'Informatika', jenjang: 'S1', jalurDibuka: true },
    { id: 's1-manajemen', nama: 'Manajemen', jenjang: 'S1', jalurDibuka: true },
    { id: 's2-manajemen', nama: 'Magister Manajemen', jenjang: 'S2', jalurDibuka: false },
  ],
  berita: [
    {
      id: 'beasiswa-hafidz',
      judul: "Pendaftaran Beasiswa Hafidz Al-Qur'an UIKA Bogor 2026/2027",
      tanggal: '2026-06-10',
      kategori: 'Informasi',
      gambar: '/images/berita-1.jpg',
      alt: 'Poster pendaftaran beasiswa hafidz',
      href: '/informasi/beasiswa-hafidz',
    },
    {
      id: 'rpl-2026',
      judul: 'Penerimaan Mahasiswa Baru Jalur RPL TA 2026/2027',
      tanggal: '2026-03-10',
      kategori: 'Informasi',
      gambar: '/images/berita-2.jpg',
      alt: 'Poster penerimaan mahasiswa jalur RPL',
      href: '/informasi/rpl-2026',
    },
    {
      id: 'pmb-2026',
      judul: 'Penerimaan Mahasiswa Baru UIKA 2026',
      tanggal: '2026-03-09',
      kategori: 'Informasi',
      gambar: '/images/berita-3.jpg',
      alt: 'Poster penerimaan mahasiswa baru 2026',
      href: '/informasi/pmb-2026',
    },
  ],
  langkah: [
    { judul: 'Pilih Jalur Pendaftaran', deskripsi: 'Tentukan jalur masuk sesuai pilihan dan ketentuan kampus.' },
    { judul: 'Isi Formulir Pendaftaran', deskripsi: 'Lengkapi data diri pada formulir secara benar.' },
    { judul: 'Bayar Biaya Pendaftaran', deskripsi: 'Lakukan pembayaran sesuai petunjuk yang tersedia.' },
    { judul: 'Unggah Berkas & Ikuti Seleksi', deskripsi: 'Kirim dokumen dan ikuti tahapan seleksi sesuai jadwal.' },
  ],
};