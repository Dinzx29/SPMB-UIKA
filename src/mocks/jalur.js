const PERSYARATAN_MANDIRI = [
  "Ijazah atau Fotocopy Ijazah yang telah dilegalisir",
  "Transkrip nilai SMA/SMK/MA",
  "Kartu Keluarga",
  "KTP",
  "Pasfoto Formal Warna Terbaru (Tidak Selfie)",
];

const JADWAL_MANDIRI = [
  { tanggal: "20 Nov 2026", seleksi: "Tes Tulis", prodi: "Semua Program Studi" },
  { tanggal: "27 Nov 2026", seleksi: "Wawancara", prodi: "Semua Program Studi" },
];



const PERSYARATAN_RPL = [
  "Portopolio RPL",
  "Pengalaman Kerja",
  "Sertifikat pendukung",
  "Ijazah atau Fotocopy Ijazah yang telah dilegalisir",
  "Kartu Keluarga",
  "KTP",
  "Pasfoto Formal Warna Terbaru (Tidak Selfie)",
  "Sertifikat Pendukung RPL",
];

const JADWAL_SELEKSI = [
  { tanggal: "", seleksi: "Wawancara", prodi: "Semua Program Studi" },
];

export const JALUR = [

  {
    id: 5,
    nama: "Jalur Mandiri (S1)",
    jenjang: "S1",
    jumlahPilihan: 3,
    prodiId: 2,
    sistem: "Reguler",
    gelombang: "Gelombang 1",
    periode: "2026 Genap",
    status: "dibuka",
    mulai: "1 Okt 2026",
    selesai: "29 Desember 2026",
    biaya: 500000,
    persyaratan: PERSYARATAN_MANDIRI,
    jadwalSeleksi: JADWAL_MANDIRI,
  },

  {
    id: 1,
    nama: "Jalur RPL (S1) - RPL PEROLEHAN SKS Gelombang 1",
    jenjang: "S1",
    prodiId: 2,
    sistem: "Reguler",
    gelombang: "Gelombang 1",
    periode: "2026 Genap",
    status: "dibuka",
    mulai: "12 Okt 2026",
    selesai: "31 Des 2026",
    biaya: 500000,
    persyaratan: PERSYARATAN_RPL,
    jadwalSeleksi: JADWAL_SELEKSI,
  },
  {
    id: 2,
    nama: "Jalur RPL (S1) - RPL PEROLEHAN SKS Gelombang 1",
    jenjang: "S1",
    prodiId: 2,
    sistem: "Karyawan",
    gelombang: "Gelombang 1",
    periode: "2026 Genap",
    status: "dibuka",
    mulai: "12 Okt 2026",
    selesai: "31 Des 2026",
    biaya: 500000,
    persyaratan: PERSYARATAN_RPL,
    jadwalSeleksi: JADWAL_SELEKSI,
  },
  {
    id: 3,
    nama: "Jalur RPL (S1) - RPL Transfer SKS Gelombang 1",
    jenjang: "S1",
    prodiId: 2,
    sistem: "Reguler",
    gelombang: "Gelombang 1",
    periode: "2026 Genap",
    status: "dibuka",
    mulai: "12 Okt 2026",
    selesai: "31 Des 2026",
    biaya: 500000,
    persyaratan: PERSYARATAN_RPL,
    jadwalSeleksi: JADWAL_SELEKSI,
  },
  {
    id: 4,
    nama: "Jalur RPL (S1) - RPL Transfer SKS Gelombang 1",
    jenjang: "S1",
    prodiId: 2,
    sistem: "Karyawan",
    gelombang: "Gelombang 1",
    periode: "2026 Genap",
    status: "dibuka",
    mulai: "12 Okt 2026",
    selesai: "31 Des 2026",
    biaya: 500000,
    persyaratan: PERSYARATAN_RPL,
    jadwalSeleksi: JADWAL_SELEKSI,
  },
];