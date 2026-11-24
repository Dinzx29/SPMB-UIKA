// DATA MASTER & STRUKTUR MENU MODUL REFERENSI SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { baseSekolahData } from './sekolahData';
import { baseWilayahData } from './wilayahData';
import { basePerguruanTinggiData, baseProdiAsalData } from './perguruanTinggiData';

export const REFERENSI_MENU_GROUPS = [
  {
    key: 'pendaftaran',
    label: 'Pendaftaran',
    heading: 'PENDAFTARAN',
    items: [
      { label: 'Gelombang', to: '/admin/referensi/pendaftaran/gelombang' },
      { label: 'Jalur Pendaftaran', to: '/admin/referensi/pendaftaran/jalur-pendaftaran' },
      { label: 'Sistem Kuliah', to: '/admin/referensi/pendaftaran/sistem-kuliah' },
      { label: 'Jenis Program', to: '/admin/referensi/pendaftaran/jenis-program' },
      { label: 'Jenis Pendaftaran', to: '/admin/referensi/pendaftaran/jenis-pendaftaran' },
    ],
  },
  {
    key: 'berita',
    label: 'Berita',
    heading: 'BERITA',
    items: [
      { label: 'Pengumuman & Informasi', to: '/admin/referensi/berita/pengumuman' },
      { label: 'Tautan (Link)', to: '/admin/referensi/berita/tautan' },
      { label: 'Broadcast', to: '/admin/referensi/berita/broadcast' },
    ],
  },
  {
    key: 'seleksi',
    label: 'Seleksi',
    heading: 'SELEKSI',
    items: [
      { label: 'Jenis Seleksi', to: '/admin/referensi/seleksi/jenis-seleksi' },
      { label: 'Komposisi Seleksi', to: '/admin/referensi/seleksi/komposisi-seleksi' },
      { label: 'Jenis Syarat', to: '/admin/referensi/seleksi/jenis-syarat' },
      { label: 'Syarat Seleksi', to: '/admin/referensi/seleksi/syarat' },
      { label: 'Mata Pelajaran', to: '/admin/referensi/seleksi/mata-pelajaran' },
      { label: 'Penilaian Rapor', to: '/admin/referensi/seleksi/penilaian-rapor' },
    ],
  },
  {
    key: 'pendidikan',
    label: 'Pendidikan',
    heading: 'PENDIDIKAN',
    items: [
      { label: 'Jenis Institusi', to: '/admin/referensi/pendidikan/jenis-institusi' },
      { label: 'Sekolah', to: '/admin/referensi/pendidikan/sekolah' },
      { label: 'Perguruan Tinggi', to: '/admin/referensi/pendidikan/perguruan-tinggi' },
      { label: 'Prodi Perguruan Tinggi', to: '/admin/referensi/pendidikan/prodi-perguruan-tinggi' },
    ],
  },
  {
    key: 'wilayah',
    label: 'Wilayah',
    heading: 'WILAYAH',
    items: [
      { label: 'Negara', to: '/admin/referensi/wilayah/negara' },
      { label: 'Provinsi', to: '/admin/referensi/wilayah/provinsi' },
      { label: 'Kota / Kabupaten', to: '/admin/referensi/wilayah/kota' },
      { label: 'Kecamatan', to: '/admin/referensi/wilayah/kecamatan' },
    ],
  },
  {
    key: 'biodata',
    label: 'Biodata',
    heading: 'BIODATA',
    items: [
      { label: 'Agama', to: '/admin/referensi/biodata/agama' },
      { label: 'Pekerjaan', to: '/admin/referensi/biodata/pekerjaan' },
      { label: 'Penghasilan', to: '/admin/referensi/biodata/penghasilan' },
      { label: 'Jas Almamater', to: '/admin/referensi/biodata/jas-almamater' },
    ],
  },
  {
    key: 'pelengkap',
    label: 'Pelengkap',
    heading: 'PELENGKAP',
    items: [
      { label: 'Ruang', to: '/admin/referensi/pelengkap/ruang' },
      { label: 'Rekomendasi', to: '/admin/referensi/pelengkap/rekomendasi' },
      { label: 'Pertanyaan Kuesioner', to: '/admin/referensi/pelengkap/pertanyaan-kuesioner' },
      { label: 'Referensi Website', to: '/admin/referensi/pelengkap/referensi-website' },
      { label: 'Setting Aplikasi', to: '/admin/referensi/pelengkap/setting-aplikasi' },
    ],
  },
];

export const INITIAL_GELOMBANG_LIST = [
  { id: 'gel-1', kode: '1', nama: 'Gelombang 1' },
  { id: 'gel-2', kode: '2', nama: 'Gelombang 2' },
  { id: 'gel-3', kode: '3', nama: 'Gelombang 3' },
  { id: 'gel-4', kode: '4', nama: 'KIP A' },
  { id: 'gel-5', kode: '5', nama: 'KIP B' },
  { id: 'gel-6', kode: '6', nama: 'KIP C' },
];

export const GELOMBANG_STORAGE_KEY = 'spmb_uika_referensi_gelombang_v1';
export const GELOMBANG_UPDATED_EVENT = 'spmb-referensi-gelombang-updated';

export const getGelombangList = () => {
  if (typeof window === 'undefined') return INITIAL_GELOMBANG_LIST;
  try {
    const raw = window.localStorage.getItem(GELOMBANG_STORAGE_KEY);
    if (!raw) return INITIAL_GELOMBANG_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_GELOMBANG_LIST;
};

export const saveGelombangList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GELOMBANG_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(GELOMBANG_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getGelombangOptions = (prefix = null) => {
  const names = getGelombangList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const JENIS_PENDAFTARAN_GROUP_OPTIONS = [
  'Peserta Didik Baru',
  'Pascasarjana',
  'RPL Transfer SKS',
  'RPL Perolehan SKS',
  'Pindahan',
  'Alih Jenjang',
  'Lintas Jalur',
];

export const INITIAL_JALUR_PENDAFTARAN_LIST = [
  { id: 'jp-1', kode: '1', nama: 'SBMPTN', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-3', kode: '3', nama: 'Seleksi Mandiri PTN', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-4', kode: '4', nama: 'Seleksi Mandiri PTS', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-5', kode: '5', nama: 'Ujian Masuk Bersama PTN (UMB-PT)', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-6', kode: '6', nama: 'Program Internasional', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-7', kode: '7', nama: 'Program Ekstensi', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-8', kode: '8', nama: 'Program Kerjasama Perusahaan/Institusi/Pemerintah', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-9', kode: '9', nama: 'Seleksi Nasional Berdasarkan Tes (SNBT)', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-10', kode: '10', nama: 'Jalur (S3) Mandiri', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-11', kode: '11', nama: 'Jalur (S3) Mahasiswa Asing', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-12', kode: '12', nama: 'Program Magister (S2)', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-13', kode: '13', nama: 'SELEKSI MANDIRI', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-14', kode: '14', nama: 'BEASISWA KIP', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-15', kode: '15', nama: 'Jalur Prestasi', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-16', kode: '16', nama: 'PPG (Guru Tertentu)', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-17', kode: '17', nama: 'Jalur Afirmasi 1', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-18', kode: '18', nama: 'Jalur Tahfidz', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-19', kode: '19', nama: 'Jalur Kerjasama', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-20', kode: '20', nama: 'DISABILITAS', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-21', kode: '21', nama: 'Beasiswa Orang Tua Asuh', jenisPendaftaran: 'Peserta Didik Baru', keterangan: '' },
  { id: 'jp-22', kode: '22', nama: 'PASCASARJANA (S2)', jenisPendaftaran: 'Pascasarjana', keterangan: '' },
  { id: 'jp-23', kode: '23', nama: 'PASCASARJANA (S3)', jenisPendaftaran: 'Pascasarjana', keterangan: '' },
  { id: 'jp-24', kode: '24', nama: 'RPL Transfer SKS', jenisPendaftaran: 'RPL Transfer SKS', keterangan: '' },
  { id: 'jp-25', kode: '25', nama: 'RPL PEROLEHAN SKS', jenisPendaftaran: 'RPL Perolehan SKS', keterangan: '' },
];

export const JALUR_STORAGE_KEY = 'spmb_uika_referensi_jalur_v1';
export const JALUR_UPDATED_EVENT = 'spmb-referensi-jalur-updated';

export const getJalurList = () => {
  if (typeof window === 'undefined') return INITIAL_JALUR_PENDAFTARAN_LIST;
  try {
    const raw = window.localStorage.getItem(JALUR_STORAGE_KEY);
    if (!raw) return INITIAL_JALUR_PENDAFTARAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JALUR_PENDAFTARAN_LIST;
};

export const saveJalurList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JALUR_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JALUR_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJalurOptions = (prefix = null) => {
  const names = getJalurList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_SISTEM_KULIAH_LIST = [
  { id: 'sk-1', kode: '1', nama: 'Reguler', keterangan: '' },
  { id: 'sk-2', kode: '2', nama: 'Reguler Sore', keterangan: '' },
  { id: 'sk-3', kode: '3', nama: 'Karyawan', keterangan: '' },
  { id: 'sk-4', kode: '4', nama: 'Karyawan RPL YAPE', keterangan: 'Kelas Kerjasama' },
];

export const SISTEM_KULIAH_STORAGE_KEY = 'spmb_uika_referensi_sistem_kuliah_v1';
export const SISTEM_KULIAH_UPDATED_EVENT = 'spmb-referensi-sistem-kuliah-updated';

export const getSistemKuliahList = () => {
  if (typeof window === 'undefined') return INITIAL_SISTEM_KULIAH_LIST;
  try {
    const raw = window.localStorage.getItem(SISTEM_KULIAH_STORAGE_KEY);
    if (!raw) return INITIAL_SISTEM_KULIAH_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_SISTEM_KULIAH_LIST;
};

export const saveSistemKuliahList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SISTEM_KULIAH_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(SISTEM_KULIAH_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getSistemKuliahOptions = (prefix = null) => {
  const names = getSistemKuliahList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_JENIS_PROGRAM_LIST = [
  { id: 'jprog-1', kode: 'IPA', nama: 'Sarjana', ipc: false },
  { id: 'jprog-2', kode: 'IPC', nama: 'Doktoral', ipc: false },
  { id: 'jprog-3', kode: 'IPS', nama: 'Magister', ipc: false },
  { id: 'jprog-4', kode: 'RPL', nama: 'Rekognisi Pembelajaran Lampau', ipc: false },
];

export const JENIS_PROGRAM_STORAGE_KEY = 'spmb_uika_referensi_jenis_program_v1';
export const JENIS_PROGRAM_UPDATED_EVENT = 'spmb-referensi-jenis-program-updated';

export const getJenisProgramList = () => {
  if (typeof window === 'undefined') return INITIAL_JENIS_PROGRAM_LIST;
  try {
    const raw = window.localStorage.getItem(JENIS_PROGRAM_STORAGE_KEY);
    if (!raw) return INITIAL_JENIS_PROGRAM_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JENIS_PROGRAM_LIST;
};

export const saveJenisProgramList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JENIS_PROGRAM_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JENIS_PROGRAM_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJenisProgramOptions = (prefix = null) => {
  const names = getJenisProgramList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_JENIS_PENDAFTARAN_LIST = [
  { id: 'jpd-0', kode: '0', nama: 'Peserta Didik Baru', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-1', kode: '1', nama: 'Pindahan', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-2', kode: '2', nama: 'Alih Jenjang', tanggalAwal: '', tanggalAkhir: '31 Jul 2022' },
  { id: 'jpd-3', kode: '3', nama: 'Lintas Jalur', tanggalAwal: '', tanggalAkhir: '31 Jul 2022' },
  { id: 'jpd-4', kode: '4', nama: 'RPL Perolehan SKS', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-5', kode: '5', nama: 'Naik Kelas', tanggalAwal: '', tanggalAkhir: '31 Des 2023' },
  { id: 'jpd-6', kode: '6', nama: 'Akselerasi', tanggalAwal: '', tanggalAkhir: '31 Des 2023' },
  { id: 'jpd-7', kode: '7', nama: 'Mengulang', tanggalAwal: '', tanggalAkhir: '31 Des 2023' },
  { id: 'jpd-8', kode: '8', nama: 'Lanjutan Semester', tanggalAwal: '', tanggalAkhir: '31 Des 2023' },
  { id: 'jpd-9', kode: '9', nama: 'Pindahan Alih Bentuk', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-10', kode: '10', nama: 'Putus Sekolah', tanggalAwal: '', tanggalAkhir: '31 Des 2023' },
  { id: 'jpd-11', kode: '11', nama: 'Kelas Ekstensi', tanggalAwal: '', tanggalAkhir: '31 Des 2023' },
  { id: 'jpd-12', kode: '12', nama: 'Pendidikan Non Gelar (Course)', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-13', kode: '13', nama: 'FAST TRACK', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-14', kode: '14', nama: 'RPL Transfer SKS', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-15', kode: '15', nama: 'PPG PGP/PLPG', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-16', kode: '16', nama: 'PPG Non PGP/PLPG', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-17', kode: '17', nama: 'Join Degree', tanggalAwal: '', tanggalAkhir: '' },
  { id: 'jpd-18', kode: '18', nama: 'Double Degree', tanggalAwal: '', tanggalAkhir: '' },
];

export const JENIS_PENDAFTARAN_STORAGE_KEY = 'spmb_uika_referensi_jenis_pendaftaran_v1';
export const JENIS_PENDAFTARAN_UPDATED_EVENT = 'spmb-referensi-jenis-pendaftaran-updated';

export const getJenisPendaftaranList = () => {
  if (typeof window === 'undefined') return INITIAL_JENIS_PENDAFTARAN_LIST;
  try {
    const raw = window.localStorage.getItem(JENIS_PENDAFTARAN_STORAGE_KEY);
    if (!raw) return INITIAL_JENIS_PENDAFTARAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JENIS_PENDAFTARAN_LIST;
};

export const saveJenisPendaftaranList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JENIS_PENDAFTARAN_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JENIS_PENDAFTARAN_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJenisPendaftaranOptions = (prefix = null) => {
  const names = getJenisPendaftaranList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_PENGUMUMAN_LIST = [
  {
    id: 'peng-1',
    judul: "Pendaftaran Beasiswa Hafidz Al-Qur'an UIKA Bogor 2026/2027 Resmi Dibuka",
    jenis: 'Informasi',
    tanggal: '10 Jun 2026,',
    waktu: '08:55:49',
    diposting: 'Aulia Rahman Syah, S.Kom.',
    tampilBeranda: true,
    tampilPendaftaran: true,
    aktif: true,
    isi: "Informasi resmi pembukaan pendaftaran Beasiswa Hafidz Al-Qur'an Universitas Ibn Khaldun Bogor Tahun Akademik 2026/2027 bagi calon mahasiswa baru.",
  },
  {
    id: 'peng-2',
    judul: 'PROGRAM BEASISWA UNGGULAN TALENTA UIKABOGOR',
    jenis: 'Informasi',
    tanggal: '14 Apr 2026,',
    waktu: '10:22:46',
    diposting: 'Aulia Rahman Syah, S.Kom.',
    tampilBeranda: true,
    tampilPendaftaran: true,
    aktif: false,
    isi: 'Program Beasiswa Unggulan Talenta UIKA Bogor ditujukan bagi lulusan berprestasi di bidang akademik, olahraga, seni, dan organisasi.',
  },
  {
    id: 'peng-3',
    judul: 'Jalur Khusus Penyandang Disabilitas',
    jenis: 'Informasi',
    tanggal: '10 Mar 2026,',
    waktu: '14:43:10',
    diposting: 'Aulia Rahman Syah, S.Kom.',
    tampilBeranda: false,
    tampilPendaftaran: true,
    aktif: true,
    isi: 'Universitas Ibn Khaldun Bogor membuka Jalur Khusus Penyandang Disabilitas dengan pendampingan layanan seleksi inklusif.',
  },
  {
    id: 'peng-4',
    judul: 'Penerimaan Mahasiswa Baru Jalur RPL TA 2026/2027',
    jenis: 'Informasi',
    tanggal: '10 Mar 2026,',
    waktu: '13:38:50',
    diposting: 'Aulia Rahman Syah, S.Kom.',
    tampilBeranda: true,
    tampilPendaftaran: false,
    aktif: true,
    isi: 'Informasi pendaftaran Rekognisi Pembelajaran Lampau (RPL) Transfer SKS dan Perolehan SKS Tahun Akademik 2026/2027.',
  },
  {
    id: 'peng-5',
    judul: 'Penerimaan Mahasiswa Baru UIKA 2026',
    jenis: 'Informasi',
    tanggal: '9 Mar 2026,',
    waktu: '09:24:40',
    diposting: 'Aulia Rahman Syah, S.Kom.',
    tampilBeranda: true,
    tampilPendaftaran: false,
    aktif: true,
    isi: 'Panduan lengkap jadwal, jalur, dan persyaratan Penerimaan Mahasiswa Baru Universitas Ibn Khaldun Bogor Tahun 2026.',
  },
  {
    id: 'peng-6',
    judul: 'Informasi Mahasiswa Baru',
    jenis: 'Informasi',
    tanggal: '7 Jan 2025,',
    waktu: '08:31:40',
    diposting: 'Mohammad Muchlis, S.Pd.I., M.Pd.',
    tampilBeranda: false,
    tampilPendaftaran: true,
    aktif: true,
    isi: 'Informasi alur registrasi ulang, pembayaran UKT, dan orientasi akademik bagi mahasiswa baru Universitas Ibn Khaldun Bogor.',
  },
];

export const PENGUMUMAN_STORAGE_KEY = 'spmb_uika_referensi_pengumuman_v1';

export const getPengumumanList = () => {
  if (typeof window === 'undefined') return INITIAL_PENGUMUMAN_LIST;
  try {
    const raw = window.localStorage.getItem(PENGUMUMAN_STORAGE_KEY);
    if (!raw) return INITIAL_PENGUMUMAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PENGUMUMAN_LIST;
};

export const savePengumumanList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PENGUMUMAN_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const INITIAL_TAUTAN_LIST = [
  { id: 'link-1', nama: 'Website UIKA', url: 'uika-bogor.ac.id/', urutan: '1' },
  { id: 'link-2', nama: 'Youtube Channel', url: 'https://www.youtube.com/@UIKA-TV', urutan: '2' },
];

export const TAUTAN_STORAGE_KEY = 'spmb_uika_referensi_tautan_v1';

export const getTautanList = () => {
  if (typeof window === 'undefined') return INITIAL_TAUTAN_LIST;
  try {
    const raw = window.localStorage.getItem(TAUTAN_STORAGE_KEY);
    if (!raw) return INITIAL_TAUTAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_TAUTAN_LIST;
};

export const saveTautanList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TAUTAN_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const INITIAL_BROADCAST_LIST = [];
export const BROADCAST_STORAGE_KEY = 'spmb_uika_referensi_broadcast_v1';

export const getBroadcastList = () => {
  if (typeof window === 'undefined') return INITIAL_BROADCAST_LIST;
  try {
    const raw = window.localStorage.getItem(BROADCAST_STORAGE_KEY);
    if (!raw) return INITIAL_BROADCAST_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_BROADCAST_LIST;
};

export const saveBroadcastList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BROADCAST_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const INITIAL_JENIS_SELEKSI_LIST = [
  {
    id: '15',
    kode: 'JHFZ02',
    nama: "Hafalan (Penguasaan Hafalan Al-Qur'an 30 Juz)",
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '14',
    kode: 'JHFZ01',
    nama: "Kelancaran (Keterampilan dalam Membaca Al-Qur'an)",
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '3',
    kode: 'KB',
    nama: 'Kemampuan Bahasa',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '4',
    kode: 'RAPOR',
    nama: 'Nilai Rapor Semester 1-5',
    kelulusan: 'Nilai',
    wajibMengikuti: false,
    wajibLulus: false,
    menggunakanRuangan: false,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '16',
    kode: 'JHFZ03',
    nama: "Pemahaman Al-Qur'an",
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '6',
    kode: 'TALENTA2',
    nama: 'Portofolio',
    kelulusan: 'Langsung',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '7',
    kode: 'PT',
    nama: 'Proposal Tesis',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '8',
    kode: 'HAFIDZ',
    nama: 'Seleksi Hafidz',
    kelulusan: 'Langsung',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: false,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '9',
    kode: 'KIP',
    nama: 'Seleksi KIP',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: false,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '17',
    kode: 'JHFZ04',
    nama: 'Sertifikat Hafidz',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '11',
    kode: 'TBS',
    nama: 'Tes Bidang Studi Prediktif',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '12',
    kode: 'CBT',
    nama: 'Tes Potensi Akademik',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: true,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '13',
    kode: 'TALENTA',
    nama: 'Wawancara',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '18',
    kode: 'HAFIDZ1',
    nama: 'Wawancara',
    kelulusan: 'Langsung',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
  {
    id: '19',
    kode: 'WK',
    nama: 'Wawasan Keagamaan',
    kelulusan: 'Nilai',
    wajibMengikuti: true,
    wajibLulus: false,
    menggunakanRuangan: true,
    bebasTes: false,
    cbt: false,
    uploadBerkas: false,
    keterangan: '',
    dayaTampung: '',
    jenisAkun: '',
  },
];

export const JENIS_SELEKSI_STORAGE_KEY = 'spmb_uika_referensi_jenis_seleksi_v1';
export const JENIS_SELEKSI_UPDATED_EVENT = 'spmb-referensi-jenis-seleksi-updated';

export const getJenisSeleksiList = () => {
  if (typeof window === 'undefined') return INITIAL_JENIS_SELEKSI_LIST;
  try {
    const raw = window.localStorage.getItem(JENIS_SELEKSI_STORAGE_KEY);
    if (!raw) return INITIAL_JENIS_SELEKSI_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JENIS_SELEKSI_LIST;
};

export const saveJenisSeleksiList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JENIS_SELEKSI_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JENIS_SELEKSI_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJenisSeleksiOptions = (prefix = null) => {
  const names = Array.from(
    new Set(
      getJenisSeleksiList()
        .map((item) => item?.nama)
        .filter(Boolean)
    )
  );
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_KOMPOSISI_SELEKSI_LIST = [
  { id: 'komp-01', kode: '01', nama: 'Tes Keagamaan' },
  { id: 'komp-02', kode: '02', nama: 'Tes Kemampuan Dasar' },
  { id: 'komp-03', kode: '03', nama: 'Tes Potensi Akademik' },
  { id: 'komp-04', kode: '04', nama: 'Tes Bidang Studi Prediktif' },
  { id: 'komp-05', kode: '05', nama: 'Sertifikat Hafidz' },
  { id: 'komp-06', kode: '06', nama: 'Hafalan Al-Quran' },
  { id: 'komp-08', kode: '08', nama: 'Tafsir' },
  { id: 'komp-09', kode: '09', nama: 'Wawancara' },
  { id: 'komp-10', kode: '10', nama: 'Kartu KIP/KKS/SKTM' },
  { id: 'komp-11', kode: '11', nama: 'Akun KIP' },
  { id: 'komp-12', kode: '12', nama: 'Verifikasi dengan Orang Tua' },
  { id: 'komp-hfz01', kode: 'HFZ01', nama: "Bacaan Al-Qur'an/Tajwid" },
  { id: 'komp-hfz02', kode: 'HFZ02', nama: "Bacaan Al-Qur'an/Tartil" },
  { id: 'komp-hfz03', kode: 'HFZ03', nama: "Hafalan Al-Qur'an Juz 1 - 30" },
  { id: 'komp-hfz04', kode: 'HFZ04', nama: "Pemahaman Al-Qur'an" },
];

export const KOMPOSISI_SELEKSI_STORAGE_KEY = 'spmb_uika_referensi_komposisi_seleksi_v1';
export const KOMPOSISI_SELEKSI_UPDATED_EVENT = 'spmb-referensi-komposisi-seleksi-updated';

export const getKomposisiSeleksiList = () => {
  if (typeof window === 'undefined') return INITIAL_KOMPOSISI_SELEKSI_LIST;
  try {
    const raw = window.localStorage.getItem(KOMPOSISI_SELEKSI_STORAGE_KEY);
    if (!raw) return INITIAL_KOMPOSISI_SELEKSI_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_KOMPOSISI_SELEKSI_LIST;
};

export const saveKomposisiSeleksiList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KOMPOSISI_SELEKSI_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(KOMPOSISI_SELEKSI_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getKomposisiSeleksiOptions = (prefix = null) => {
  const names = getKomposisiSeleksiList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_JENIS_SYARAT_LIST = [
  { id: 'jsy-adm', kode: 'ADM', nama: 'Administrasi', kelompok: [] },
  { id: 'jsy-bm', kode: 'BM', nama: 'Bidik Misi', kelompok: [] },
  { id: 'jsy-dfu', kode: 'DFU', nama: 'Daftar Ulang', kelompok: [] },
  {
    id: 'jsy-prt',
    kode: 'PRT',
    nama: 'Portofolio RPL',
    kelompok: ['Pendidikan', 'Pengalaman Kerja', 'Sertifikat'],
  },
  { id: 'jsy-ukt', kode: 'UKT', nama: 'Uang Kuliah Tunggal', kelompok: [] },
];

export const JENIS_SYARAT_STORAGE_KEY = 'spmb_uika_referensi_jenis_syarat_v1';
export const JENIS_SYARAT_UPDATED_EVENT = 'spmb-referensi-jenis-syarat-updated';

export const getJenisSyaratList = () => {
  if (typeof window === 'undefined') return INITIAL_JENIS_SYARAT_LIST;
  try {
    const raw = window.localStorage.getItem(JENIS_SYARAT_STORAGE_KEY);
    if (!raw) return INITIAL_JENIS_SYARAT_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JENIS_SYARAT_LIST;
};

export const saveJenisSyaratList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JENIS_SYARAT_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JENIS_SYARAT_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJenisSyaratOptions = (prefix = null) => {
  const names = getJenisSyaratList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const getKelompokSyaratOptions = (prefix = null) => {
  const list = getJenisSyaratList();
  const collected = [];
  list.forEach((item) => {
    if (Array.isArray(item?.kelompok)) {
      item.kelompok.forEach((k) => {
        const trimmed = String(k || '').trim();
        if (trimmed && !collected.includes(trimmed)) {
          collected.push(trimmed);
        }
      });
    }
  });
  const base = collected.length > 0 ? collected : ['Pendidikan', 'Pengalaman Kerja', 'Sertifikat'];
  return prefix ? [prefix, ...base] : base;
};

export const SYARAT_TIPE_OPTIONS = ['-- Semua Tipe Syarat --', 'Upload Berkas', 'Link'];

export const INITIAL_SYARAT_LIST = [
  // Halaman 1 (persis SIAKAD ms_syarat hal 1)
  {
    id: '55',
    kode: 'FORMDIKTI',
    nama: 'Biodata Mahasiswa (sesuai format PD DIKTI)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '2',
    kode: '',
    nama: 'Bukti Pembayaran Pajak Bumi Bangunan (PBB)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '3',
    kode: 'BP03',
    nama: 'Bukti pengalaman organisasi, bisnis, atau kegiatan lainnya',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '4',
    kode: 'BW04',
    nama: 'Curriculum Vitae (CV)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '5',
    kode: 'BW06',
    nama: 'Essay/Personal Statement (300-500 kata)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '6',
    kode: '',
    nama: 'Formulir Pendaftaran (Bidikmisi)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '7',
    kode: '',
    nama: 'Formulir Pendaftaran Ulang',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '8',
    kode: '',
    nama: 'Fotocopy Bukti Prestasi (jika ada)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '9',
    kode: 'FCIJAZAH',
    nama: 'Fotocopy Ijazah Sudah Di Legalisir',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '10',
    kode: '',
    nama: 'Fotocopy Kartu Bantuan Sosial (jika ada)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-10-1', nama: 'Kartu Program Keluarga Harapan (PKH)', poin: 0 },
      { id: 'pil-10-2', nama: 'Kartu Perlindungan Sosial (KPS)', poin: 0 },
      { id: 'pil-10-3', nama: 'Kartu Indonesia Pintar (KIP)', poin: 0 },
      { id: 'pil-10-4', nama: 'Kartu Keluarga Sejahtera (KKS)', poin: 0 },
      { id: 'pil-10-5', nama: 'Kartu Bantuan Sosial Lainnya', poin: 0 },
    ],
  },

  // Halaman 2 (persis SIAKAD ms_syarat hal 2)
  {
    id: '11',
    kode: '',
    nama: 'Fotocopy Rekening Pembayaran Listrik Bulan Terakhir',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '12',
    kode: '',
    nama: 'Foto Pendaftar Bidikmisi bersama Orang Tua/Wali',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '13',
    kode: '',
    nama: 'Foto Ruang Tamu',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '14',
    kode: '',
    nama: 'Foto Rumah Tampak Depan Seutuhnya',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '15',
    kode: 'IJAZAH',
    nama: 'Ijazah atau Fotocopy Ijazah yang telah dilegalisir',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '16',
    kode: 'ADMS101',
    nama: 'Ijazah/Surat Keterangan Lulus/Rapor Semester 1 (satu) s.d 5 (lima) yang dilegalisir',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '17',
    kode: 'KIP01',
    nama: 'Kartu Indonesia Pintar (KIP)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '18',
    kode: 'KIP',
    nama: 'Kartu Indonesia Pintar (KIP) / Kartu Keluarga Sejahtera (KKS) / Surat Keterangan Tidak Mampu (SKTM)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '19',
    kode: 'KK',
    nama: 'Kartu Keluarga',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '20',
    kode: 'KIP03',
    nama: 'Kartu Peserta KIP Kuliah',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },

  // Halaman 3 (persis SIAKAD ms_syarat hal 3)
  {
    id: '21',
    kode: '',
    nama: 'Kepemilikan Tempat Tinggal (Bidikmisi)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-21-1', nama: '1. Sendiri', poin: 0 },
      { id: 'pil-21-2', nama: '2. Sewa Tahunan', poin: 0 },
      { id: 'pil-21-3', nama: '3. Sewa Bulanan', poin: 0 },
      { id: 'pil-21-4', nama: '4. Menumpang', poin: 0 },
      { id: 'pil-21-5', nama: '5. Tidak Memiliki', poin: 0 },
      { id: 'pil-21-6', nama: '6. Menumpang dan Tidak Memiliki', poin: 0 },
    ],
  },
  {
    id: '22',
    kode: 'KTP',
    nama: 'KTP',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '23',
    kode: 'BP04',
    nama: 'Link media sosial (Instagram, TikTok, YouTube, dll)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '24',
    kode: '',
    nama: 'Luas Bangunan (Bidikmisi)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-24-1', nama: '1. > 200 m2', poin: 0 },
      { id: 'pil-24-2', nama: '2. 100 - 200 m2', poin: 0 },
      { id: 'pil-24-3', nama: '3. 50 - 99 m2', poin: 0 },
      { id: 'pil-24-4', nama: '4. < 25 - 50 m2', poin: 0 },
      { id: 'pil-24-5', nama: '5. < 25 m2', poin: 0 },
    ],
  },
  {
    id: '25',
    kode: '',
    nama: 'Luas Tanah (Bidikmisi)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-25-1', nama: '1. > 200 m2', poin: 0 },
      { id: 'pil-25-2', nama: '2. 100 - 200 m2', poin: 0 },
      { id: 'pil-25-3', nama: '3. 50 - 99 m2', poin: 0 },
      { id: 'pil-25-4', nama: '4. < 25 - 50 m2', poin: 0 },
      { id: 'pil-25-5', nama: '5. < 25 m2', poin: 0 },
    ],
  },
  {
    id: '26',
    kode: '',
    nama: 'Mandi Cuci Kakus (Bidikmisi)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-26-1', nama: '1. Kepemilikan Sendiri Di Dalam', poin: 0 },
      { id: 'pil-26-2', nama: '2. Kepemilikan Sendiri Di Luar', poin: 0 },
      { id: 'pil-26-3', nama: '3. Berbagai Pakai', poin: 0 },
      { id: 'pil-26-4', nama: '4. Kemasan', poin: 0 },
      { id: 'pil-26-5', nama: '5. Sumur/Sungai/Mata Air/Gunung', poin: 0 },
    ],
  },
  {
    id: '27',
    kode: 'PI',
    nama: 'Pakta Integritas',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '28',
    kode: 'FOTO',
    nama: 'Pasfoto Formal Warna Terbaru (Tidak Selfie)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '29',
    kode: '',
    nama: 'Pas Foto (ukuran maksimal 100 KB dengan format file JPG)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '30',
    kode: 'CV',
    nama: 'Pengalaman Kerja',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: 'Pengalaman Kerja',
    poin: 50,
    fileTemplate: '',
    pilihanSyarat: [{ id: 'pil-30-1', nama: 'CV', poin: 50 }],
  },

  // Halaman 4 (tambahan data RPL Pendidikan, Sertifikat, & Tipe Link agar semua filter aktif)
  {
    id: '31',
    kode: 'RPL01',
    nama: 'Ijazah & Transkrip Nilai Pendidikan Sebelumnya (RPL)',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: 'Pendidikan',
    poin: 40,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-31-1', nama: 'Transkrip Nilai Asli / Legalisir', poin: 40 },
    ],
  },
  {
    id: '32',
    kode: 'RPL02',
    nama: 'Sertifikat Kompetensi / Pelatihan Kerja',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: 'Sertifikat',
    poin: 30,
    fileTemplate: '',
    pilihanSyarat: [
      { id: 'pil-32-1', nama: 'Sertifikat BNSP / Profesi', poin: 30 },
      { id: 'pil-32-2', nama: 'Sertifikat Pelatihan / Workshop', poin: 20 },
    ],
  },
  {
    id: '33',
    kode: 'RPL03',
    nama: 'Tautan Portofolio Daring / Sertifikat Digital',
    tipeSyarat: 'Link',
    kelompokSyarat: 'Sertifikat',
    poin: 25,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '34',
    kode: 'HFZ01',
    nama: "Sertifikat / Syahadah Hafidz Al-Qur'an",
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: 'Sertifikat',
    poin: 50,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '35',
    kode: 'SKP',
    nama: 'Surat Keterangan Penghasilan Orang Tua / Slip Gaji',
    tipeSyarat: 'Upload Berkas',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
  {
    id: '36',
    kode: 'LINK01',
    nama: 'Link Video Perkenalan & Motivasi Pendaftar',
    tipeSyarat: 'Link',
    kelompokSyarat: '',
    poin: 0,
    fileTemplate: '',
    pilihanSyarat: [],
  },
];

export const SYARAT_STORAGE_KEY = 'spmb_uika_referensi_syarat_v1';
export const SYARAT_UPDATED_EVENT = 'spmb-referensi-syarat-updated';

export const getSyaratList = () => {
  if (typeof window === 'undefined') return INITIAL_SYARAT_LIST;
  try {
    const raw = window.localStorage.getItem(SYARAT_STORAGE_KEY);
    if (!raw) return INITIAL_SYARAT_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_SYARAT_LIST;
};

export const saveSyaratList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SYARAT_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(SYARAT_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getSyaratOptions = (prefix = null) => {
  const names = getSyaratList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_MATA_PELAJARAN_LIST = [
  { id: 'mapel-1', nama: 'Antropologi', minLulus: '' },
  { id: 'mapel-2', nama: 'Bahasa Arab', minLulus: '' },
  { id: 'mapel-3', nama: 'Bahasa Daerah', minLulus: '' },
  { id: 'mapel-4', nama: 'Bahasa Indonesia', minLulus: '' },
  { id: 'mapel-5', nama: 'Bahasa Inggris', minLulus: '' },
  { id: 'mapel-6', nama: 'Bahasa Jepang', minLulus: '' },
  { id: 'mapel-7', nama: 'Bahasa Mandarin', minLulus: '' },
  { id: 'mapel-8', nama: 'Biologi', minLulus: '' },
  { id: 'mapel-9', nama: 'Ekonomi', minLulus: '' },
  { id: 'mapel-10', nama: 'Fisika', minLulus: '' },
  { id: 'mapel-11', nama: 'Geografi', minLulus: '' },
  { id: 'mapel-12', nama: 'Kimia', minLulus: '' },
  { id: 'mapel-13', nama: 'Matematika', minLulus: '' },
  { id: 'mapel-14', nama: 'Muatan Lokal', minLulus: '' },
  { id: 'mapel-15', nama: 'Pendidikan Agama', minLulus: '' },
  { id: 'mapel-16', nama: 'Pendidikan Jasmani', minLulus: '' },
  { id: 'mapel-17', nama: 'Pendidikan Kewarganegaraan', minLulus: '' },
  { id: 'mapel-18', nama: 'Sejarah', minLulus: '' },
  { id: 'mapel-19', nama: 'Seni dan Prakarya', minLulus: '' },
  { id: 'mapel-20', nama: 'Sosiologi', minLulus: '' },
];

export const MATA_PELAJARAN_STORAGE_KEY = 'spmb_uika_referensi_mata_pelajaran_v1';
export const MATA_PELAJARAN_UPDATED_EVENT = 'spmb-referensi-mata-pelajaran-updated';

export const getMataPelajaranList = () => {
  if (typeof window === 'undefined') return INITIAL_MATA_PELAJARAN_LIST;
  try {
    const raw = window.localStorage.getItem(MATA_PELAJARAN_STORAGE_KEY);
    if (!raw) return INITIAL_MATA_PELAJARAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_MATA_PELAJARAN_LIST;
};

export const saveMataPelajaranList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MATA_PELAJARAN_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(MATA_PELAJARAN_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getMataPelajaranOptions = (prefix = null) => {
  const names = getMataPelajaranList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const PENILAIAN_RAPOR_JENIS_OPTIONS = [
  'Akreditasi Sekolah',
  'Daerah Asal Sekolah',
  'Prestasi',
  'Nilai Rata-rata',
];

export const PENILAIAN_RAPOR_DEFAULT_KETERANGAN = {
  'Akreditasi Sekolah': 'A = 100 B = 50 C = 25',
  'Daerah Asal Sekolah': '3T (DTPK) = 100\nNon DTPK = 50',
  Prestasi: 'Internasional = 100\nNasional = 80\nRegional = 60\nProvinsi = 40\nKabupaten/Kota = 20',
  'Nilai Rata-rata': 'Range Nilai 0 - 100',
};

export const INITIAL_PENILAIAN_RAPOR_LIST = [
  {
    id: 'pen-akr',
    kode: 'AKR',
    nama: 'Akreditasi Sekolah',
    penilaian: 'Akreditasi Sekolah',
    mataPelajaran: '',
    keterangan: 'A = 100 B = 50 C = 25',
  },
  {
    id: 'pen-kd',
    kode: 'KD',
    nama: 'Kriteria Daerah Asal Sekolah',
    penilaian: 'Daerah Asal Sekolah',
    mataPelajaran: '',
    keterangan: '3T (DTPK) = 100\nNon DTPK = 50',
  },
  {
    id: 'pen-prt',
    kode: 'PRT',
    nama: 'Prestasi Non Akademik',
    penilaian: 'Prestasi',
    mataPelajaran: '',
    keterangan:
      'Internasional = 100\nNasional = 80\nRegional = 60\nProvinsi = 40\nKabupaten/Kota = 20',
  },
  {
    id: 'pen-rbind',
    kode: 'RBIND',
    nama: 'Rerata Nilai Bahasa Indonesia',
    penilaian: 'Nilai Rata-rata',
    mataPelajaran: 'Bahasa Indonesia',
    keterangan: 'Range Nilai 0 - 100',
  },
  {
    id: 'pen-rbing',
    kode: 'RBING',
    nama: 'Rerata Nilai Bahasa Inggris',
    penilaian: 'Nilai Rata-rata',
    mataPelajaran: 'Bahasa Inggris',
    keterangan: 'Range Nilai 0 - 100',
  },
  {
    id: 'pen-rmtk',
    kode: 'RMTK',
    nama: 'Rerata Nilai Matematika',
    penilaian: 'Nilai Rata-rata',
    mataPelajaran: 'Matematika',
    keterangan: 'Range Nilai 0 - 100',
  },
  {
    id: 'pen-rm',
    kode: 'RM',
    nama: 'Rerata Nilai Raport Semester 1 - 5',
    penilaian: 'Nilai Rata-rata',
    mataPelajaran: '',
    keterangan: 'Range Nilai 0 - 100',
  },
];

export const PENILAIAN_RAPOR_STORAGE_KEY = 'spmb_uika_referensi_penilaian_rapor_v1';
export const PENILAIAN_RAPOR_UPDATED_EVENT = 'spmb-referensi-penilaian-rapor-updated';

export const getPenilaianRaporList = () => {
  if (typeof window === 'undefined') return INITIAL_PENILAIAN_RAPOR_LIST;
  try {
    const raw = window.localStorage.getItem(PENILAIAN_RAPOR_STORAGE_KEY);
    if (!raw) return INITIAL_PENILAIAN_RAPOR_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PENILAIAN_RAPOR_LIST;
};

export const savePenilaianRaporList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PENILAIAN_RAPOR_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(PENILAIAN_RAPOR_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getPenilaianRaporOptions = (prefix = null) => {
  const names = getPenilaianRaporList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const JENJANG_PENDIDIKAN_OPTIONS = [
  'Diploma 1',
  'Diploma 2',
  'Diploma 3',
  'Sarjana Terapan',
  'S3 Terapan',
  'S2 Terapan',
  'Strata 1',
  'Strata 2',
  'Strata 3',
  'Profesi',
  'SMA / Sederajat',
  'SMP / Sederajat',
];

const PT_JENJANG_LIST = [
  'Diploma 1',
  'Diploma 2',
  'Diploma 3',
  'Sarjana Terapan',
  'S3 Terapan',
  'S2 Terapan',
  'Strata 1',
  'Strata 2',
  'Strata 3',
  'Profesi',
];

const PT_INSTITUSI_NAMES = ['Akademi', 'Institut', 'Politeknik', 'Sekolah Tinggi', 'Universitas'];

export const INITIAL_JENIS_INSTITUSI_LIST = [
  ...PT_JENJANG_LIST.flatMap((jenjang, jIdx) =>
    PT_INSTITUSI_NAMES.map((nama, nIdx) => ({
      id: `jins-pt-${jIdx + 1}-${nIdx + 1}`,
      jenjang,
      nama,
    }))
  ),
  { id: 'jins-sma-1', jenjang: 'SMA / Sederajat', nama: 'MA' },
  { id: 'jins-sma-2', jenjang: 'SMA / Sederajat', nama: 'MAK' },
  { id: 'jins-sma-3', jenjang: 'SMA / Sederajat', nama: 'Paket C' },
  { id: 'jins-sma-4', jenjang: 'SMA / Sederajat', nama: 'SMA' },
  { id: 'jins-sma-5', jenjang: 'SMA / Sederajat', nama: 'SMK' },
  { id: 'jins-smp-1', jenjang: 'SMP / Sederajat', nama: 'MTs' },
  { id: 'jins-smp-2', jenjang: 'SMP / Sederajat', nama: 'Paket B' },
  { id: 'jins-smp-3', jenjang: 'SMP / Sederajat', nama: 'SMP' },
];

export const JENIS_INSTITUSI_STORAGE_KEY = 'spmb_uika_referensi_jenis_institusi_v1';
export const JENIS_INSTITUSI_UPDATED_EVENT = 'spmb-referensi-jenis-institusi-updated';

export const getJenisInstitusiList = () => {
  if (typeof window === 'undefined') return INITIAL_JENIS_INSTITUSI_LIST;
  try {
    const raw = window.localStorage.getItem(JENIS_INSTITUSI_STORAGE_KEY);
    if (!raw) return INITIAL_JENIS_INSTITUSI_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JENIS_INSTITUSI_LIST;
};

export const saveJenisInstitusiList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JENIS_INSTITUSI_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JENIS_INSTITUSI_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJenisInstitusiOptions = (prefix = null, jenjang = null) => {
  const list = getJenisInstitusiList();
  const filtered = jenjang ? list.filter((item) => item?.jenjang === jenjang) : list;
  const names = Array.from(new Set(filtered.map((item) => item?.nama).filter(Boolean)));
  return prefix ? [prefix, ...names] : names;
};

// Map Kota/Kabupaten -> Provinsi dari dataset wilayahData.js
const CITY_TO_PROVINCE = new Map();
const PROVINCE_TO_CITIES = new Map();

baseWilayahData.forEach((w) => {
  const city = (w?.name || '').trim().toUpperCase();
  const prov = (w?.province || '').trim().toUpperCase();
  if (city && prov) {
    if (!CITY_TO_PROVINCE.has(city)) CITY_TO_PROVINCE.set(city, prov);
    if (!PROVINCE_TO_CITIES.has(prov)) PROVINCE_TO_CITIES.set(prov, new Set());
    PROVINCE_TO_CITIES.get(prov).add(city);
  }
});

export const WILAYAH_PROVINSI_LIST = Array.from(PROVINCE_TO_CITIES.keys()).sort((a, b) =>
  a.localeCompare(b)
);

const normalizeProvinsiKey = (provinsi = '') => {
  const up = provinsi.trim().toUpperCase();
  if (up === 'KEP. BANGKA BELITUNG') return 'KEPULAUAN BANGKA BELITUNG';
  if (up === 'KEP. RIAU') return 'KEPULAUAN RIAU';
  return up;
};

const toDisplayProvinsi = (provinsi = '') => {
  const up = provinsi.trim().toUpperCase();
  if (up === 'KEPULAUAN BANGKA BELITUNG') return 'KEP. BANGKA BELITUNG';
  if (up === 'KEPULAUAN RIAU') return 'KEP. RIAU';
  return up;
};

export const SEKOLAH_AKREDITASI_OPTIONS = ['A', 'B', 'C', 'Belum Terakreditasi'];

const inferJenisSekolah = (nama = '') => {
  const up = nama.toUpperCase();
  if (up.startsWith('SMK')) return 'SMK';
  if (up.startsWith('MAN') || up.startsWith('MAS') || up.startsWith('MA ')) return 'MA';
  if (up.startsWith('SMA')) return 'SMA';
  if (up.startsWith('SMP')) return 'SMP';
  if (up.startsWith('MTS')) return 'MTs';
  return 'SMA';
};

const PROVINCE_NPSN_PREFIX = {
  'JAWA BARAT': '202',
  'DKI JAKARTA': '201',
  BANTEN: '206',
  'JAWA TENGAH': '203',
  'JAWA TIMUR': '205',
  'SUMATERA UTARA': '102',
  'SUMATERA SELATAN': '106',
  ACEH: '101',
  RIAU: '104',
};

const toTitleCase = (str = '') =>
  str
    .toLowerCase()
    .split(' ')
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ''))
    .join(' ');

export const INITIAL_SEKOLAH_LIST = baseSekolahData.map((row, idx) => {
  const kota = (row.city || 'KABUPATEN BOGOR').toUpperCase();
  const provinsi = CITY_TO_PROVINCE.get(kota) || 'JAWA BARAT';
  const prefix = PROVINCE_NPSN_PREFIX[provinsi] || '202';
  const npsn = `${prefix}${String(10101 + idx * 17).padStart(5, '0')}`;
  const jenisSekolah = inferJenisSekolah(row.name);
  const akreditasi = idx < 120 ? 'A' : idx % 5 === 0 ? 'B' : 'A';
  const cityLabel = toTitleCase(kota);

  return {
    id: npsn,
    npsn,
    nama: row.name,
    jenisSekolah,
    akreditasi,
    kota,
    provinsi,
    alamat: `Jl. Pendidikan No. ${10 + (idx % 90)}, ${cityLabel}`,
    rt: `0${1 + (idx % 9)}`,
    rw: `0${1 + (idx % 6)}`,
    kodePos: provinsi === 'JAWA BARAT' ? `16${String(110 + (idx % 850)).padStart(3, '0')}` : '',
    telepon: idx < 60 ? `(0251) 83${String(1000 + idx * 13).slice(0, 4)}` : '',
    email: '',
    website: '',
  };
});

export const SEKOLAH_STORAGE_KEY = 'spmb_uika_referensi_sekolah_v1';
export const SEKOLAH_UPDATED_EVENT = 'spmb-referensi-sekolah-updated';

export const getSekolahList = () => {
  if (typeof window === 'undefined') return INITIAL_SEKOLAH_LIST;
  try {
    const raw = window.localStorage.getItem(SEKOLAH_STORAGE_KEY);
    if (!raw) return INITIAL_SEKOLAH_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_SEKOLAH_LIST;
};

export const saveSekolahList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SEKOLAH_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(SEKOLAH_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getSekolahOptions = (prefix = null) => {
  const names = getSekolahList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

const FEATURED_PERGURUAN_TINGGI = [
  {
    id: '001001',
    kode: '001001',
    nama: 'Universitas Gadjah Mada',
    alamat: 'Bulaksumur',
    noTelp: '0274-6492599',
    pmb: false,
  },
  {
    id: '001002',
    kode: '001002',
    nama: 'Universitas Indonesia',
    alamat: 'Jalan Salemba Raya 4',
    noTelp: '021-7270020',
    pmb: false,
  },
  {
    id: '001003',
    kode: '001003',
    nama: 'Universitas Sumatera Utara',
    alamat: 'Jalan Dr T Mansur No 9 Padang Bulan',
    noTelp: '061-8214033, 8214210',
    pmb: false,
  },
  {
    id: '001004',
    kode: '001004',
    nama: 'Universitas Airlangga',
    alamat: 'Kampus C Mulyorejo',
    noTelp: '031-5914042,5914043',
    pmb: false,
  },
  {
    id: '001005',
    kode: '001005',
    nama: 'Universitas Hasanuddin',
    alamat: 'Jl Perintis Kemerdekaan Km 10 Tamalanrea',
    noTelp: '0411-586200',
    pmb: false,
  },
  {
    id: '001006',
    kode: '001006',
    nama: 'Universitas Andalas',
    alamat: 'Kampus Universitas Andalas Limau Manis',
    noTelp: '0751-71181',
    pmb: false,
  },
  {
    id: '001007',
    kode: '001007',
    nama: 'Universitas Padjadjaran',
    alamat: 'Jalan Raya Bandung Sumedang KM 21 Jatinangor',
    noTelp: '022-84288888',
    pmb: false,
  },
  {
    id: '001008',
    kode: '001008',
    nama: 'Universitas Diponegoro',
    alamat: 'Jl Prof H Soedarto, SH Kampus Tembalang',
    noTelp: '(024) 7460012',
    pmb: false,
  },
  {
    id: '001009',
    kode: '001009',
    nama: 'Universitas Sriwijaya',
    alamat: 'Jl Raya Palembang Prabumulih Km. 32 Inderalaya Ogan Komering Ilir',
    noTelp: '0711-580169',
    pmb: false,
  },
  {
    id: '001010',
    kode: '001010',
    nama: 'Universitas Lambung Mangkurat',
    alamat: 'Jalan Brigjen H Hasan Basri',
    noTelp: '0511306694',
    pmb: false,
  },
];

const KNOWN_PT_DETAILS = {
  'Universitas Ibn Khaldun Bogor': {
    kode: '041001',
    alamat: 'Jl. K.H. Sholeh Iskandar Km. 2, Kedung Badak, Kota Bogor',
    noTelp: '0251-8356884',
    pmb: true,
  },
  'Universitas Pakuan': {
    kode: '041004',
    alamat: 'Jl. Pakuan PO Box 452, Tegallega, Kota Bogor',
    noTelp: '0251-8312206',
    pmb: false,
  },
  'Universitas Indraprasta PGRI': {
    kode: '031049',
    alamat: 'Jl. Nangka Raya No. 58 C, Tanjung Barat, Jakarta Selatan',
    noTelp: '021-7818718',
    pmb: false,
  },
  'Institut Pertanian Bogor': {
    kode: '002003',
    alamat: 'Jl. Raya Dramaga, Kampus IPB Dramaga, Bogor',
    noTelp: '0251-8622642',
    pmb: false,
  },
  'Universitas Terbuka': {
    kode: '001031',
    alamat: 'Jl. Cabe Raya, Pondok Cabe, Pamulang, Tangerang Selatan',
    noTelp: '021-7490941',
    pmb: false,
  },
  'Universitas Djuanda': {
    kode: '041019',
    alamat: 'Jl. Tol Ciawi No. 1, Ciawi, Kabupaten Bogor',
    noTelp: '0251-8240773',
    pmb: false,
  },
  'Universitas Nusa Bangsa': {
    kode: '041021',
    alamat: 'Jl. KH. Sholeh Iskandar Km. 4, Cimanggu, Kota Bogor',
    noTelp: '0251-7535605',
    pmb: false,
  },
};

const FEATURED_PT_NAME_SET = new Set(
  FEATURED_PERGURUAN_TINGGI.map((item) => item.nama.toLowerCase())
);

export const INITIAL_PERGURUAN_TINGGI_LIST = [
  ...FEATURED_PERGURUAN_TINGGI,
  ...basePerguruanTinggiData
    .filter((row) => !FEATURED_PT_NAME_SET.has((row.name || '').toLowerCase()))
    .map((row, idx) => {
      const known = KNOWN_PT_DETAILS[row.name];
      const kode = known?.kode || `04${String(1011 + idx).padStart(4, '0')}`;
      return {
        id: kode,
        kode,
        nama: row.name,
        alamat: known?.alamat || `Kampus Utama ${row.name}`,
        noTelp: known?.noTelp || `0251-${String(8310000 + idx * 37).slice(0, 7)}`,
        pmb: Boolean(known?.pmb),
      };
    }),
];

export const PERGURUAN_TINGGI_STORAGE_KEY = 'spmb_uika_referensi_perguruan_tinggi_v1';
export const PERGURUAN_TINGGI_UPDATED_EVENT = 'spmb-referensi-perguruan-tinggi-updated';

export const getPerguruanTinggiList = () => {
  if (typeof window === 'undefined') return INITIAL_PERGURUAN_TINGGI_LIST;
  try {
    const raw = window.localStorage.getItem(PERGURUAN_TINGGI_STORAGE_KEY);
    if (!raw) return INITIAL_PERGURUAN_TINGGI_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PERGURUAN_TINGGI_LIST;
};

export const savePerguruanTinggiList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PERGURUAN_TINGGI_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(PERGURUAN_TINGGI_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getPerguruanTinggiOptions = (prefix = null) => {
  const names = getPerguruanTinggiList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const PRODI_PT_JENJANG_OPTIONS = [
  'Diploma 1',
  'Diploma 2',
  'Diploma 3',
  'Sarjana Terapan',
  'S2 Terapan',
  'S3 Terapan',
  'Strata 1',
  'Strata 2',
  'Strata 3',
  'Profesi',
];

const LEVEL_PREFIX_TO_JENJANG = {
  D1: 'Diploma 1',
  D2: 'Diploma 2',
  D3: 'Diploma 3',
  D4: 'Sarjana Terapan',
  S1: 'Strata 1',
  S2: 'Strata 2',
  S3: 'Strata 3',
};

const parseProdiNameAndJenjang = (rawName = '') => {
  const parts = rawName.split(' - ');
  if (parts.length >= 2) {
    const jenjang = LEVEL_PREFIX_TO_JENJANG[parts[0].trim().toUpperCase()] || 'Strata 1';
    return { jenjang, nama: parts.slice(1).join(' - ').trim() };
  }
  return { jenjang: 'Strata 1', nama: rawName.trim() };
};

const SEEDED_PT_PRODI_MAP = [
  {
    ptId: '041001',
    ptNama: 'Universitas Ibn Khaldun Bogor',
    alamat: 'Jl. K.H. Sholeh Iskandar Km. 2, Kota Bogor',
    noTelp: '0251-8356884',
    count: 22,
    offset: 0,
  },
  {
    ptId: '001001',
    ptNama: 'Universitas Gadjah Mada',
    alamat: 'Bulaksumur, Yogyakarta',
    noTelp: '0274-6492599',
    count: 10,
    offset: 10,
  },
  {
    ptId: '001002',
    ptNama: 'Universitas Indonesia',
    alamat: 'Jalan Salemba Raya 4, Jakarta',
    noTelp: '021-7270020',
    count: 10,
    offset: 20,
  },
  {
    ptId: '041004',
    ptNama: 'Universitas Pakuan',
    alamat: 'Jl. Pakuan PO Box 452, Kota Bogor',
    noTelp: '0251-8312206',
    count: 10,
    offset: 30,
  },
  {
    ptId: '002003',
    ptNama: 'Institut Pertanian Bogor',
    alamat: 'Kampus IPB Dramaga, Bogor',
    noTelp: '0251-8622642',
    count: 8,
    offset: 40,
  },
  {
    ptId: '031049',
    ptNama: 'Universitas Indraprasta PGRI',
    alamat: 'Jl. Nangka Raya No. 58 C, Jakarta Selatan',
    noTelp: '021-7818718',
    count: 8,
    offset: 48,
  },
  {
    ptId: '001007',
    ptNama: 'Universitas Padjadjaran',
    alamat: 'Jl. Raya Bandung Sumedang KM 21, Jatinangor',
    noTelp: '022-84288888',
    count: 8,
    offset: 56,
  },
];

export const INITIAL_PRODI_PT_LIST = SEEDED_PT_PRODI_MAP.flatMap((pt, ptIdx) =>
  baseProdiAsalData.slice(pt.offset, pt.offset + pt.count).map((row, idx) => {
    const parsed = parseProdiNameAndJenjang(row.name);
    const kode = `${pt.ptId.slice(-3)}${String(101 + idx).slice(-2)}`;
    return {
      id: `prodipt-${ptIdx + 1}-${idx + 1}`,
      ptId: pt.ptId,
      ptNama: pt.ptNama,
      kode,
      nama: parsed.nama,
      jenjang: parsed.jenjang,
      alamat: pt.alamat,
      noTelp: pt.noTelp,
    };
  })
);

export const PRODI_PT_STORAGE_KEY = 'spmb_uika_referensi_prodi_pt_v1';
export const PRODI_PT_UPDATED_EVENT = 'spmb-referensi-prodi-pt-updated';

export const getProdiPtList = () => {
  if (typeof window === 'undefined') return INITIAL_PRODI_PT_LIST;
  try {
    const raw = window.localStorage.getItem(PRODI_PT_STORAGE_KEY);
    if (!raw) return INITIAL_PRODI_PT_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PRODI_PT_LIST;
};

export const saveProdiPtList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PRODI_PT_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(PRODI_PT_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getProdiPtOptions = (prefix = null, ptId = null) => {
  const list = getProdiPtList();
  const filtered = ptId ? list.filter((item) => item?.ptId === ptId) : list;
  const names = Array.from(new Set(filtered.map((item) => item?.nama).filter(Boolean)));
  return prefix ? [prefix, ...names] : names;
};

const RAW_NEGARA_PAIRS = [
  ['AFG', 'Afganistan'],
  ['ZAF', 'Afrika Selatan'],
  ['CAF', 'Afrika Tengah, Republik'],
  ['ALA', 'Åland, Kepulauan'],
  ['ALB', 'Albania'],
  ['DZA', 'Aljazair'],
  ['USA', 'Amerika Serikat'],
  ['AND', 'Andorra'],
  ['AGO', 'Angola'],
  ['AIA', 'Anguilla'],
  ['ATA', 'Antarktika'],
  ['ATG', 'Antigua dan Barbuda'],
  ['ANT', 'Antillen Belanda'],
  ['SAU', 'Arab Saudi'],
  ['ARG', 'Argentina'],
  ['ARM', 'Armenia'],
  ['ABW', 'Aruba'],
  ['AUS', 'Australia'],
  ['AUT', 'Austria'],
  ['AZE', 'Azerbaijan'],
  ['BHS', 'Bahama'],
  ['BHR', 'Bahrain'],
  ['BGD', 'Bangladesh'],
  ['BRB', 'Barbados'],
  ['NLD', 'Belanda'],
  ['BLR', 'Belarus'],
  ['BEL', 'Belgia'],
  ['BLZ', 'Belize'],
  ['BEN', 'Benin'],
  ['BMU', 'Bermuda'],
  ['BTN', 'Bhutan'],
  ['BOL', 'Bolivia'],
  ['BIH', 'Bosnia dan Herzegovina'],
  ['BWA', 'Botswana'],
  ['BRA', 'Brasil'],
  ['BRN', 'Brunei Darussalam'],
  ['BGR', 'Bulgaria'],
  ['BFA', 'Burkina Faso'],
  ['BDI', 'Burundi'],
  ['CZE', 'Ceko'],
  ['CHL', 'Chili'],
  ['CHN', 'China'],
  ['DNK', 'Denmark'],
  ['DJI', 'Djibouti'],
  ['DMA', 'Dominika'],
  ['ECU', 'Ekuador'],
  ['SLV', 'El Salvador'],
  ['ERI', 'Eritrea'],
  ['EST', 'Estonia'],
  ['ETH', 'Etiopia'],
  ['FJI', 'Fiji'],
  ['PHL', 'Filipina'],
  ['FIN', 'Finlandia'],
  ['GAB', 'Gabon'],
  ['GMB', 'Gambia'],
  ['GEO', 'Georgia'],
  ['GHA', 'Ghana'],
  ['GIB', 'Gibraltar'],
  ['GRD', 'Grenada'],
  ['GRL', 'Greenland'],
  ['GLP', 'Guadeloupe'],
  ['GUM', 'Guam'],
  ['GTM', 'Guatemala'],
  ['GGY', 'Guernsey'],
  ['GIN', 'Guinea'],
  ['GNB', 'Guinea-Bissau'],
  ['GUY', 'Guyana'],
  ['HTI', 'Haiti'],
  ['HND', 'Honduras'],
  ['HKG', 'Hong Kong'],
  ['HUN', 'Hongaria'],
  ['IND', 'India'],
  ['IDN', 'Indonesia'],
  ['GBR', 'Inggris'],
  ['IRQ', 'Irak'],
  ['IRN', 'Iran'],
  ['IRL', 'Irlandia'],
  ['ISL', 'Islandia'],
  ['ISR', 'Israel'],
  ['ITA', 'Italia'],
  ['JAM', 'Jamaika'],
  ['JPN', 'Jepang'],
  ['DEU', 'Jerman'],
  ['KHM', 'Kamboja'],
  ['CMR', 'Kamerun'],
  ['CAN', 'Kanada'],
  ['KAZ', 'Kazakhstan'],
  ['KEN', 'Kenya'],
  ['KGZ', 'Kirgizstan'],
  ['COL', 'Kolombia'],
  ['COM', 'Komoro'],
  ['KOR', 'Korsel'],
  ['ATF', 'Kutub Selatan'],
  ['KWT', 'Kuwait'],
  ['LAO', 'Laos'],
  ['LVA', 'Latvia'],
  ['LBN', 'Lebanon'],
  ['LSO', 'Lesotho'],
  ['LBR', 'Liberia'],
  ['LBY', 'Libya'],
  ['LIE', 'Liechtenstein'],
  ['LTU', 'Lituania'],
  ['LUX', 'Luksemburg'],
  ['MDG', 'Madagaskar'],
  ['MAC', 'Makau'],
  ['MKD', 'Makedonia'],
  ['MDV', 'Maladewa'],
  ['MWI', 'Malawi'],
  ['MYS', 'Malaysia'],
  ['MLI', 'Mali'],
  ['MLT', 'Malta'],
  ['MAR', 'Maroko'],
  ['MEX', 'Meksiko'],
  ['EGY', 'Mesir'],
  ['FSM', 'Mikronesia'],
  ['MDA', 'Moldova'],
  ['MCO', 'Monako'],
  ['MNG', 'Mongolia'],
  ['MNE', 'Montenegro'],
  ['MOZ', 'Mozambik'],
  ['MMR', 'Myanmar'],
  ['NAM', 'Namibia'],
  ['NRU', 'Nauru'],
  ['NPL', 'Nepal'],
  ['NER', 'Niger'],
  ['NGA', 'Nigeria'],
  ['NIC', 'Nikaragua'],
  ['NOR', 'Norwegia'],
  ['OMN', 'Oman'],
  ['PAK', 'Pakistan'],
  ['PLW', 'Palau'],
  ['PSE', 'Palestina'],
  ['PAN', 'Panama'],
  ['PNG', 'Papua Nugini'],
  ['PRY', 'Paraguay'],
  ['FRA', 'Perancis'],
  ['PER', 'Peru'],
  ['POL', 'Polandia'],
  ['PRT', 'Portugal'],
  ['PRI', 'Puerto Riko'],
  ['QAT', 'Qatar'],
  ['ROU', 'Rumania'],
  ['RUS', 'Rusia'],
  ['RWA', 'Rwanda'],
  ['NZL', 'Selandia Baru'],
  ['SEN', 'Senegal'],
  ['SRB', 'Serbia'],
  ['SGP', 'Singapura'],
  ['CYP', 'Siprus'],
  ['SVN', 'Slovenia'],
  ['SVK', 'Slowakia'],
  ['SOM', 'Somalia'],
  ['ESP', 'Spanyol'],
  ['LKA', 'Sri Lanka'],
  ['SDN', 'Sudan'],
  ['SYR', 'Suriah'],
  ['SUR', 'Suriname'],
  ['SWE', 'Swedia'],
  ['CHE', 'Swiss'],
  ['TWN', 'Taiwan'],
  ['TJK', 'Tajikistan'],
  ['CPV', 'Tanjung Verde'],
  ['TZA', 'Tanzania'],
  ['THA', 'Thailand'],
  ['TLS', 'Timor Leste'],
  ['TGO', 'Togo'],
  ['TON', 'Tonga'],
  ['TTO', 'Trinidad dan Tobago'],
  ['TUN', 'Tunisia'],
  ['TUR', 'Turki'],
  ['TKM', 'Turkmenistan'],
  ['UGA', 'Uganda'],
  ['UKR', 'Ukraina'],
  ['ARE', 'Uni Emirat Arab'],
  ['URY', 'Uruguay'],
  ['UZB', 'Uzbekistan'],
  ['VUT', 'Vanuatu'],
  ['VAT', 'Vatikan'],
  ['VEN', 'Venezuela'],
  ['VNM', 'Vietnam'],
  ['YEM', 'Yaman'],
  ['JOR', 'Yordania'],
  ['GRC', 'Yunani'],
  ['ZMB', 'Zambia'],
  ['ZWE', 'Zimbabwe'],
];

export const INITIAL_NEGARA_LIST = RAW_NEGARA_PAIRS.map(([kode, nama]) => ({
  id: `neg-${kode.toLowerCase()}`,
  kode,
  nama,
}));

export const NEGARA_STORAGE_KEY = 'spmb_uika_referensi_negara_v1';
export const NEGARA_UPDATED_EVENT = 'spmb-referensi-negara-updated';

export const getNegaraList = () => {
  if (typeof window === 'undefined') return INITIAL_NEGARA_LIST;
  try {
    const raw = window.localStorage.getItem(NEGARA_STORAGE_KEY);
    if (!raw) return INITIAL_NEGARA_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_NEGARA_LIST;
};

export const saveNegaraList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(NEGARA_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(NEGARA_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getNegaraOptions = (prefix = null, prioritizeIndonesia = false) => {
  const names = getNegaraList()
    .map((item) => item?.nama)
    .filter(Boolean);
  const ordered = prioritizeIndonesia && names.includes('Indonesia')
    ? ['Indonesia', ...names.filter((n) => n !== 'Indonesia')]
    : names;
  return prefix ? [prefix, ...ordered] : ordered;
};

const RAW_PROVINSI_PAIRS = [
  ['11', 'ACEH'],
  ['12', 'SUMATERA UTARA'],
  ['13', 'SUMATERA BARAT'],
  ['14', 'RIAU'],
  ['15', 'JAMBI'],
  ['16', 'SUMATERA SELATAN'],
  ['17', 'BENGKULU'],
  ['18', 'LAMPUNG'],
  ['19', 'KEP. BANGKA BELITUNG'],
  ['21', 'KEP. RIAU'],
  ['31', 'DKI JAKARTA'],
  ['32', 'JAWA BARAT'],
  ['33', 'JAWA TENGAH'],
  ['34', 'DI YOGYAKARTA'],
  ['35', 'JAWA TIMUR'],
  ['36', 'BANTEN'],
  ['51', 'BALI'],
  ['52', 'NUSA TENGGARA BARAT'],
  ['53', 'NUSA TENGGARA TIMUR'],
  ['61', 'KALIMANTAN BARAT'],
  ['62', 'KALIMANTAN TENGAH'],
  ['63', 'KALIMANTAN SELATAN'],
  ['64', 'KALIMANTAN TIMUR'],
  ['65', 'KALIMANTAN UTARA'],
  ['71', 'SULAWESI UTARA'],
  ['72', 'SULAWESI TENGAH'],
  ['73', 'SULAWESI SELATAN'],
  ['74', 'SULAWESI TENGGARA'],
  ['75', 'GORONTALO'],
  ['76', 'SULAWESI BARAT'],
  ['81', 'MALUKU'],
  ['82', 'MALUKU UTARA'],
  ['91', 'PAPUA BARAT'],
  ['92', 'PAPUA BARAT DAYA'],
  ['94', 'PAPUA'],
];

export const INITIAL_PROVINSI_LIST = RAW_PROVINSI_PAIRS.map(([kode, nama]) => ({
  id: `prov-${kode}`,
  kode,
  nama,
}));

export const PROVINSI_STORAGE_KEY = 'spmb_uika_referensi_provinsi_v1';
export const PROVINSI_UPDATED_EVENT = 'spmb-referensi-provinsi-updated';

export const getProvinsiList = () => {
  if (typeof window === 'undefined') return INITIAL_PROVINSI_LIST;
  try {
    const raw = window.localStorage.getItem(PROVINSI_STORAGE_KEY);
    if (!raw) return INITIAL_PROVINSI_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PROVINSI_LIST;
};

export const saveProvinsiList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROVINSI_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(PROVINSI_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getProvinsiOptions = (prefix = '-- Semua Provinsi --') => {
  const names = getProvinsiList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

const PROVINSI_TO_BPS_CODE = new Map(
  RAW_PROVINSI_PAIRS.map(([kode, nama]) => [normalizeProvinsiKey(nama), kode])
);

const FEATURED_ACEH_KOTA = [
  {
    id: 'kota-1107',
    kode: '1107',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH BARAT',
    latitude: '4.4422520500000005',
    longitude: '96.19298304718677',
    dtpk: false,
  },
  {
    id: 'kota-1112',
    kode: '1112',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH BARAT DAYA',
    latitude: '3.8335897',
    longitude: '96.85161542787151',
    dtpk: false,
  },
  {
    id: 'kota-1108',
    kode: '1108',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH BESAR',
    latitude: '5.3542491000000005',
    longitude: '95.49615075465553',
    dtpk: false,
  },
  {
    id: 'kota-1116',
    kode: '1116',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH JAYA',
    latitude: '4.811484399999999',
    longitude: '95.70019149086998',
    dtpk: false,
  },
  {
    id: 'kota-1103',
    kode: '1103',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH SELATAN',
    latitude: '3.0679790000000002',
    longitude: '97.4687714679478',
    dtpk: false,
  },
  {
    id: 'kota-1102',
    kode: '1102',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH SINGKIL',
    latitude: '2.37587935',
    longitude: '97.92442948748499',
    dtpk: false,
  },
  {
    id: 'kota-1114',
    kode: '1114',
    provinsi: 'ACEH',
    nama: 'KABUPATEN ACEH TAMIANG',
    latitude: '4.2122624500000001',
    longitude: '97.91471113604223',
    dtpk: false,
  },
];

const buildInitialKotaList = () => {
  const result = [...FEATURED_ACEH_KOTA];
  const seen = new Set(
    FEATURED_ACEH_KOTA.map((k) => `${normalizeProvinsiKey(k.provinsi)}|${k.nama.toUpperCase()}`)
  );
  const perProvSeq = new Map();

  baseWilayahData.forEach((w) => {
    const nama = (w?.name || '').trim().toUpperCase();
    const rawProv = (w?.province || '').trim().toUpperCase();
    if (!nama || !rawProv) return;
    const normProv = normalizeProvinsiKey(rawProv);
    const key = `${normProv}|${nama}`;
    if (seen.has(key)) return;
    seen.add(key);

    const provCode = PROVINSI_TO_BPS_CODE.get(normProv) || '32';
    const isKota = nama.startsWith('KOTA ');
    const seqKey = `${provCode}-${isKota ? 'K' : 'B'}`;
    const nextNum = (perProvSeq.get(seqKey) || (isKota ? 71 : 1)) + 1;
    perProvSeq.set(seqKey, nextNum);

    const kode = `${provCode}${String(nextNum).padStart(2, '0')}`;
    result.push({
      id: `kota-${kode}-${result.length}`,
      kode,
      provinsi: toDisplayProvinsi(rawProv),
      nama,
      latitude: w.lat !== undefined && w.lat !== null ? String(w.lat) : '',
      longitude: w.lon !== undefined && w.lon !== null ? String(w.lon) : '',
      dtpk: false,
    });
  });

  return result.sort((a, b) => {
    const provCmp = a.provinsi.localeCompare(b.provinsi);
    if (provCmp !== 0) return provCmp;
    return a.nama.localeCompare(b.nama);
  });
};

export const INITIAL_KOTA_LIST = buildInitialKotaList();
export const KOTA_STORAGE_KEY = 'spmb_uika_referensi_kota_v1';
export const KOTA_UPDATED_EVENT = 'spmb-referensi-kota-updated';

export const getKotaList = () => {
  if (typeof window === 'undefined') return INITIAL_KOTA_LIST;
  try {
    const raw = window.localStorage.getItem(KOTA_STORAGE_KEY);
    if (!raw) return INITIAL_KOTA_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_KOTA_LIST;
};

export const saveKotaList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KOTA_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(KOTA_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getKotaByProvinsi = (provinsi, prefix = '-- Semua Kota / Kabupaten --') => {
  if (!provinsi || provinsi === '-- Semua Provinsi --') {
    return prefix ? [prefix] : [];
  }
  const targetKey = normalizeProvinsiKey(provinsi);
  const names = Array.from(
    new Set(
      getKotaList()
        .filter((item) => normalizeProvinsiKey(item?.provinsi || '') === targetKey)
        .map((item) => item?.nama)
        .filter(Boolean)
    )
  ).sort((a, b) => a.localeCompare(b));
  return prefix ? [prefix, ...names] : names;
};

const FEATURED_ACEH_BARAT_KECAMATAN = [
  { id: 'kec-1107050', kode: '1107050', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'JOHAN PAHLAWAN' },
  { id: 'kec-1107060', kode: '1107060', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'SAMATIGA' },
  { id: 'kec-1107061', kode: '1107061', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'BUBON' },
  { id: 'kec-1107062', kode: '1107062', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'ARONGAN LAMBALEK' },
  { id: 'kec-1107070', kode: '1107070', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'WOYLA' },
  { id: 'kec-1107071', kode: '1107071', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'WOYLA BARAT' },
  { id: 'kec-1107072', kode: '1107072', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'WOYLA TIMUR' },
  { id: 'kec-1107080', kode: '1107080', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'KAWAY XVI' },
  { id: 'kec-1107081', kode: '1107081', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'MEUREUBO' },
  { id: 'kec-1107082', kode: '1107082', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'PANTE CEUREUMEN' },
  { id: 'kec-1107083', kode: '1107083', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'PANTON REU' },
  { id: 'kec-1107090', kode: '1107090', provinsi: 'ACEH', kota: 'KABUPATEN ACEH BARAT', nama: 'SUNGAI MAS' },
];

const SEEDED_KECAMATAN_GROUPS = [
  {
    provinsi: 'ACEH',
    kota: 'KOTA BANDA ACEH',
    baseCode: '1171',
    items: ['BAITURRAHMAN', 'KUTA ALAM', 'MEURAXA', 'SYIAH KUALA', 'ULEE KARENG'],
  },
  {
    provinsi: 'ACEH',
    kota: 'KABUPATEN ACEH BESAR',
    baseCode: '1108',
    items: ['DARUL IMARAH', 'INGIN JAYA', 'KUTA MALAKA', 'MONTASIK', 'BAITUSSALAM'],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KOTA BOGOR',
    baseCode: '3271',
    items: ['BOGOR SELATAN', 'BOGOR TIMUR', 'BOGOR UTARA', 'BOGOR TENGAH', 'BOGOR BARAT', 'TANAH SAREAL'],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KABUPATEN BOGOR',
    baseCode: '3201',
    items: [
      'CIBINONG', 'BOJONGGEDE', 'TAJURHALANG', 'KEMANG', 'PARUNG', 'DRAMAGA', 'CIAMPEA',
      'CIBUNGBULANG', 'LEUWILIANG', 'CIOMAS', 'SUKARAJA', 'CITEUREUP', 'GUNUNG PUTRI',
      'CILEUNGSI', 'CIAWI', 'MEGAMENDUNG', 'CISARUA', 'JONGGOL', 'CISAAT', 'CIMANGGIS', 'SITU GEDE',
    ],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KOTA DEPOK',
    baseCode: '3276',
    items: ['BEJI', 'CIMANGGIS', 'PANCORAN MAS', 'SUKMAJAYA', 'SAWANGAN', 'LIMO', 'TAPOS', 'CINERE', 'CILODONG', 'BOJONGSARI', 'CIPAYUNG'],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KOTA BANDUNG',
    baseCode: '3273',
    items: ['BANDUNG WETAN', 'COBLONG', 'SUMUR BANDUNG', 'CICENDO', 'ANTAPANI', 'BUAHBATU'],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KABUPATEN SUKABUMI',
    baseCode: '3202',
    items: ['CICURUG', 'CIBADAK', 'PARUNGKUDA', 'CISAAT', 'PELABUHANRATU'],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KABUPATEN CIANJUR',
    baseCode: '3203',
    items: ['CIANJUR', 'CIPANAS', 'PACET', 'CIRANJANG', 'KARANGTENGAH'],
  },
  {
    provinsi: 'JAWA BARAT',
    kota: 'KOTA BEKASI',
    baseCode: '3275',
    items: ['BEKASI BARAT', 'BEKASI TIMUR', 'BEKASI SELATAN', 'BEKASI UTARA', 'JATIASIH'],
  },
  {
    provinsi: 'DKI JAKARTA',
    kota: 'KOTA JAKARTA SELATAN',
    baseCode: '3171',
    items: ['CILANDAK', 'KEBAYORAN BARU', 'KEBAYORAN LAMA', 'MAMPANG PRAPATAN', 'SETIABUDI'],
  },
  {
    provinsi: 'DKI JAKARTA',
    kota: 'KOTA JAKARTA BARAT',
    baseCode: '3174',
    items: ['GROGOL PETAMBURAN', 'KEBON JERUK', 'PALMERAH', 'TAMAN SARI'],
  },
  {
    provinsi: 'DKI JAKARTA',
    kota: 'KOTA JAKARTA PUSAT',
    baseCode: '3173',
    items: ['CEMPAKA PUTIH', 'GAMBIR', 'MENTENG', 'TANAH ABANG'],
  },
  {
    provinsi: 'DKI JAKARTA',
    kota: 'KOTA JAKARTA TIMUR',
    baseCode: '3172',
    items: ['CAKUNG', 'DUREN SAWIT', 'JATINEGARA', 'KRAMAT JATI', 'MATRAMAN'],
  },
  {
    provinsi: 'BANTEN',
    kota: 'KOTA TANGERANG SELATAN',
    baseCode: '3674',
    items: ['CIPUTAT', 'CIPUTAT TIMUR', 'PAMULANG', 'PONDOK AREN', 'SERPONG', 'SETU'],
  },
  {
    provinsi: 'BANTEN',
    kota: 'KOTA TANGERANG',
    baseCode: '3671',
    items: ['CILEDUG', 'KARAWACI', 'CIPONDOH', 'PINANG'],
  },
  {
    provinsi: 'JAWA TENGAH',
    kota: 'KOTA SEMARANG',
    baseCode: '3374',
    items: ['BANYUMANIK', 'CANDISARI', 'GAJAHMUNGKUR', 'PEDURUNGAN'],
  },
  {
    provinsi: 'JAWA TENGAH',
    kota: 'KOTA SURAKARTA',
    baseCode: '3372',
    items: ['BANJARSARI', 'JEBRES', 'LAWYAN', 'PASAR KLIWON'],
  },
  {
    provinsi: 'JAWA TIMUR',
    kota: 'KOTA SURABAYA',
    baseCode: '3578',
    items: ['GUBENG', 'WONOKROMO', 'TEGALSARI', 'GENTENG'],
  },
  {
    provinsi: 'JAWA TIMUR',
    kota: 'KOTA MALANG',
    baseCode: '3573',
    items: ['KLOJEN', 'LOWOKWARU', 'SUKUN', 'BLIMBING'],
  },
  {
    provinsi: 'SUMATERA UTARA',
    kota: 'KOTA MEDAN',
    baseCode: '1275',
    items: ['MEDAN KOTA', 'MEDAN BARAT', 'MEDAN JOHOR', 'MEDAN TIMUR', 'MEDAN HELVETIA'],
  },
];

export const INITIAL_KECAMATAN_LIST = [
  ...FEATURED_ACEH_BARAT_KECAMATAN,
  ...SEEDED_KECAMATAN_GROUPS.flatMap((group) =>
    group.items.map((nama, idx) => {
      const kode = `${group.baseCode}${String((idx + 1) * 10).padStart(3, '0')}`;
      return {
        id: `kec-${kode}`,
        kode,
        provinsi: group.provinsi,
        kota: group.kota,
        nama,
      };
    })
  ),
];

export const KECAMATAN_STORAGE_KEY = 'spmb_uika_referensi_kecamatan_v1';
export const KECAMATAN_UPDATED_EVENT = 'spmb-referensi-kecamatan-updated';

export const getKecamatanList = () => {
  if (typeof window === 'undefined') return INITIAL_KECAMATAN_LIST;
  try {
    const raw = window.localStorage.getItem(KECAMATAN_STORAGE_KEY);
    if (!raw) return INITIAL_KECAMATAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_KECAMATAN_LIST;
};

export const saveKecamatanList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KECAMATAN_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(KECAMATAN_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getKecamatanByKota = (provinsi, kota, prefix = null) => {
  if (!provinsi || !kota) return prefix ? [prefix] : [];
  const provKey = normalizeProvinsiKey(provinsi);
  const kotaKey = kota.trim().toUpperCase();
  const names = Array.from(
    new Set(
      getKecamatanList()
        .filter(
          (item) =>
            normalizeProvinsiKey(item?.provinsi || '') === provKey &&
            (item?.kota || '').trim().toUpperCase() === kotaKey
        )
        .map((item) => item?.nama)
        .filter(Boolean)
    )
  );
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_AGAMA_LIST = [
  { id: 'agm-1', kode: '1', nama: 'Islam' },
  { id: 'agm-2', kode: '2', nama: 'Kristen Protestan' },
  { id: 'agm-3', kode: '3', nama: 'Kristen Katolik' },
  { id: 'agm-4', kode: '4', nama: 'Hindu' },
  { id: 'agm-5', kode: '5', nama: 'Budha' },
  { id: 'agm-6', kode: '6', nama: 'Konghucu' },
  { id: 'agm-7', kode: '7', nama: 'Lain-lain' },
];

export const AGAMA_STORAGE_KEY = 'spmb_uika_referensi_agama_v1';
export const AGAMA_UPDATED_EVENT = 'spmb-referensi-agama-updated';

export const getAgamaList = () => {
  if (typeof window === 'undefined') return INITIAL_AGAMA_LIST;
  try {
    const raw = window.localStorage.getItem(AGAMA_STORAGE_KEY);
    if (!raw) return INITIAL_AGAMA_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_AGAMA_LIST;
};

export const saveAgamaList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AGAMA_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(AGAMA_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getAgamaOptions = (prefix = null) => {
  const names = getAgamaList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_PEKERJAAN_LIST = [
  { id: 'pek-0', kode: '0', nama: 'Tidak Bekerja' },
  { id: 'pek-1', kode: '1', nama: 'Bekerja' },
  { id: 'pek-2', kode: '2', nama: 'Ibu Rumah Tangga' },
  { id: 'pek-3', kode: '3', nama: 'Belum Bekerja' },
  { id: 'pek-4', kode: '4', nama: 'PNS' },
  { id: 'pek-5', kode: '5', nama: 'BUMN' },
  { id: 'pek-6', kode: '6', nama: 'Pelajar' },
  { id: 'pek-7', kode: '7', nama: 'Wiraswasta' },
  { id: 'pek-8', kode: '8', nama: 'Guru' },
  { id: 'pek-9', kode: '9', nama: 'Dosen' },
  { id: 'pek-10', kode: '10', nama: 'Petani' },
  { id: 'pek-11', kode: '11', nama: 'Nelayan' },
  { id: 'pek-12', kode: '12', nama: 'Pedagang' },
  { id: 'pek-13', kode: '13', nama: 'TNI' },
  { id: 'pek-14', kode: '14', nama: 'POLRI' },
  { id: 'pek-15', kode: '15', nama: 'Buruh Harian Lepas' },
  { id: 'pek-16', kode: '16', nama: 'Supir' },
  { id: 'pek-17', kode: '17', nama: 'Pensiunan' },
  { id: 'pek-18', kode: '18', nama: 'PNS (Tugas Belajar)' },
  { id: 'pek-19', kode: '19', nama: 'Peneliti' },
  { id: 'pek-20', kode: '20', nama: 'Magang' },
  { id: 'pek-21', kode: '21', nama: 'Tenaga Pengajar / Instruktur / Fasilitator' },
  { id: 'pek-22', kode: '22', nama: 'Pimpinan / Manajerial' },
  { id: 'pek-23', kode: '23', nama: 'Karyawan' },
];

export const PEKERJAAN_STORAGE_KEY = 'spmb_uika_referensi_pekerjaan_v1';
export const PEKERJAAN_UPDATED_EVENT = 'spmb-referensi-pekerjaan-updated';

export const getPekerjaanList = () => {
  if (typeof window === 'undefined') return INITIAL_PEKERJAAN_LIST;
  try {
    const raw = window.localStorage.getItem(PEKERJAAN_STORAGE_KEY);
    if (!raw) return INITIAL_PEKERJAAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PEKERJAAN_LIST;
};

export const savePekerjaanList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PEKERJAAN_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(PEKERJAAN_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getPekerjaanOptions = (prefix = null) => {
  const names = getPekerjaanList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_PENGHASILAN_LIST = [
  { id: 'png-1', kode: '1', nama: 'Kurang dari/ Sama dengan 1.000.000', poinKip: 0 },
  { id: 'png-2', kode: '2', nama: '1.000.001 - 2.000.000', poinKip: 1 },
  { id: 'png-3', kode: '3', nama: '2.000.001 - 4.000.000', poinKip: 2 },
  { id: 'png-4', kode: '4', nama: '4.000.001 - 6.000.000', poinKip: 3 },
  { id: 'png-5', kode: '5', nama: 'Lebih dari 6.000.000', poinKip: 4 },
];

export const PENGHASILAN_STORAGE_KEY = 'spmb_uika_referensi_penghasilan_v1';
export const PENGHASILAN_UPDATED_EVENT = 'spmb-referensi-penghasilan-updated';

export const getPenghasilanList = () => {
  if (typeof window === 'undefined') return INITIAL_PENGHASILAN_LIST;
  try {
    const raw = window.localStorage.getItem(PENGHASILAN_STORAGE_KEY);
    if (!raw) return INITIAL_PENGHASILAN_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_PENGHASILAN_LIST;
};

export const savePenghasilanList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PENGHASILAN_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(PENGHASILAN_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getPenghasilanOptions = (prefix = null) => {
  const names = getPenghasilanList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_JAS_ALMAMATER_LIST = [
  { id: 'jas-s', kode: 'S', nama: 'S' },
  { id: 'jas-m', kode: 'M', nama: 'M' },
  { id: 'jas-l', kode: 'L', nama: 'L' },
  { id: 'jas-xl', kode: 'XL', nama: 'XL' },
  { id: 'jas-xxl', kode: 'XXL', nama: 'XXL' },
  { id: 'jas-l3', kode: 'L3', nama: 'L3' },
  { id: 'jas-l4', kode: 'L4', nama: 'L4' },
  { id: 'jas-l5', kode: 'L5', nama: 'L5' },
  { id: 'jas-l6', kode: 'L6', nama: 'L6' },
];

export const JAS_ALMAMATER_STORAGE_KEY = 'spmb_uika_referensi_jas_almamater_v1';
export const JAS_ALMAMATER_UPDATED_EVENT = 'spmb-referensi-jas-almamater-updated';

export const getJasAlmamaterList = () => {
  if (typeof window === 'undefined') return INITIAL_JAS_ALMAMATER_LIST;
  try {
    const raw = window.localStorage.getItem(JAS_ALMAMATER_STORAGE_KEY);
    if (!raw) return INITIAL_JAS_ALMAMATER_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_JAS_ALMAMATER_LIST;
};

export const saveJasAlmamaterList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(JAS_ALMAMATER_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(JAS_ALMAMATER_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getJasAlmamaterOptions = (prefix = null) => {
  const names = getJasAlmamaterList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_RUANG_LIST = Array.from({ length: 15 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `ruang-${num}`,
    kode: num,
    nama: `Ruang ${num}`,
    dayaTampung: 20,
  };
});

export const RUANG_STORAGE_KEY = 'spmb_uika_referensi_ruang_v1';
export const RUANG_UPDATED_EVENT = 'spmb-referensi-ruang-updated';

export const getRuangList = () => {
  if (typeof window === 'undefined') return INITIAL_RUANG_LIST;
  try {
    const raw = window.localStorage.getItem(RUANG_STORAGE_KEY);
    if (!raw) return INITIAL_RUANG_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_RUANG_LIST;
};

export const saveRuangList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RUANG_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(RUANG_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getRuangOptions = (prefix = null) => {
  const names = getRuangList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_REKOMENDASI_LIST = [
  {
    id: '4',
    nama: 'Neneng Amaliah',
    kodeReferral: 'UR002',
    nik: '3211075408880005',
    nimNip: '',
    nomorHp: '087711330014',
    sekolah: 'SMKN 3 BOGOR',
    sekolahLabel: '20220275 - SMKN 3 BOGOR',
    namaBank: 'BRI',
    atasNamaRekening: 'Neneng Amaliah',
    nomorRekening: '80101051667532',
    ktp: 'KTP - neneng amaliah.jpg',
    keterangan: 'Guru BK SMKN 3 Bogor',
  },
  {
    id: '5',
    nama: 'Akmal Rahmattullah Nugraha',
    kodeReferral: 'UR003',
    nik: '3271051204990001',
    nimNip: '',
    nomorHp: '0883835572912',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BSI',
    atasNamaRekening: 'Akmal Rahmattullah Nugraha',
    nomorRekening: '7129045122',
    ktp: '',
    keterangan: 'Alumni UIKA Bogor',
  },
  {
    id: '6',
    nama: 'BADRU JADID',
    kodeReferral: 'UR004',
    nik: '3201021807960003',
    nimNip: '',
    nomorHp: '085691836668',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BRI',
    atasNamaRekening: 'Badru Jadid',
    nomorRekening: '038901024451508',
    ktp: '',
    keterangan: 'Mitra Promosi PMB',
  },
  {
    id: '7',
    nama: 'Farhanul Hakim',
    kodeReferral: 'UR005',
    nik: '3271062209980004',
    nimNip: '',
    nomorHp: '082125932938',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BNI',
    atasNamaRekening: 'Farhanul Hakim',
    nomorRekening: '0892341120',
    ktp: '',
    keterangan: '',
  },
  {
    id: '8',
    nama: 'Muhammad Rizqie Permana',
    kodeReferral: 'UR006',
    nik: '3271041505000002',
    nimNip: '',
    nomorHp: '081282764817',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BCA',
    atasNamaRekening: 'Muhammad Rizqie Permana',
    nomorRekening: '5720891433',
    ktp: '',
    keterangan: '',
  },
  {
    id: '9',
    nama: 'Haidar Askaril Akbar',
    kodeReferral: 'UR007',
    nik: '3201040911010006',
    nimNip: '',
    nomorHp: '0895322475996',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BSI',
    atasNamaRekening: 'Haidar Askaril Akbar',
    nomorRekening: '7155029841',
    ktp: '',
    keterangan: '',
  },
  {
    id: '10',
    nama: 'Chantika Nadya Setiyadi',
    kodeReferral: 'UR009',
    nik: '3271036403020001',
    nimNip: '',
    nomorHp: '089637722952',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'Mandiri',
    atasNamaRekening: 'Chantika Nadya Setiyadi',
    nomorRekening: '1330019283746',
    ktp: '',
    keterangan: '',
  },
  {
    id: '11',
    nama: 'Muhammad Sudrajat',
    kodeReferral: 'UR008',
    nik: '3201011408970002',
    nimNip: '',
    nomorHp: '083843521959',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BRI',
    atasNamaRekening: 'Muhammad Sudrajat',
    nomorRekening: '001201077219504',
    ktp: '',
    keterangan: '',
  },
  {
    id: '12',
    nama: 'Saqdiyah Naila Sani',
    kodeReferral: 'UR010',
    nik: '3271015810010003',
    nimNip: '',
    nomorHp: '082164601293',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BSI',
    atasNamaRekening: 'Saqdiyah Naila Sani',
    nomorRekening: '7190234811',
    ktp: '',
    keterangan: '',
  },
  {
    id: '13',
    nama: 'AFIFAH AZ ZAHRA',
    kodeReferral: 'UR011',
    nik: '3201055106020005',
    nimNip: '',
    nomorHp: '089614290212',
    sekolah: '',
    sekolahLabel: '',
    namaBank: 'BNI',
    atasNamaRekening: 'Afifah Az Zahra',
    nomorRekening: '1128749033',
    ktp: '',
    keterangan: '',
  },
  {
    id: '14',
    nama: 'Rahmat Hidayat, S.Pd.',
    kodeReferral: 'UR012',
    nik: '3201031102850002',
    nimNip: '198502112010011004',
    nomorHp: '081311442290',
    sekolah: 'SMAN 1 CIBINONG',
    sekolahLabel: '20210407 - SMAN 1 CIBINONG',
    namaBank: 'BRI',
    atasNamaRekening: 'Rahmat Hidayat',
    nomorRekening: '053801004421501',
    ktp: '',
    keterangan: 'Guru BK SMAN 1 Cibinong',
  },
  {
    id: '15',
    nama: 'Siti Nurhaliza, M.Pd.',
    kodeReferral: 'UR013',
    nik: '3271024805890001',
    nimNip: '198905082014022003',
    nomorHp: '081288904512',
    sekolah: 'MAN 1 KOTA BOGOR',
    sekolahLabel: '20210220 - MAN 1 KOTA BOGOR',
    namaBank: 'BSI',
    atasNamaRekening: 'Siti Nurhaliza',
    nomorRekening: '7099123456',
    ktp: '',
    keterangan: 'Guru BK MAN 1 Kota Bogor',
  },
];

export const REKOMENDASI_STORAGE_KEY = 'spmb_uika_referensi_rekomendasi_v1';
export const REKOMENDASI_UPDATED_EVENT = 'spmb-referensi-rekomendasi-updated';

export const getRekomendasiList = () => {
  if (typeof window === 'undefined') return INITIAL_REKOMENDASI_LIST;
  try {
    const raw = window.localStorage.getItem(REKOMENDASI_STORAGE_KEY);
    if (!raw) return INITIAL_REKOMENDASI_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_REKOMENDASI_LIST;
};

export const saveRekomendasiList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REKOMENDASI_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(REKOMENDASI_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getRekomendasiOptions = (prefix = null) => {
  const names = getRekomendasiList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const KUESIONER_JENIS_OPTIONS = ['Single Answer', 'Multiple Answer', 'Open Question'];

export const INITIAL_KUESIONER_LIST = [
  {
    id: '01',
    kode: '01',
    nama: 'Bagaimana cara anda Mendaftar ?',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-01-1', kode: '1', nama: 'Online', poin: '' },
      { id: 'jaw-01-2', kode: '2', nama: 'Offline', poin: '' },
    ],
  },
  {
    id: '02',
    kode: '02',
    nama: 'Melalui Jalur apa anda Mendaftar?',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-02-1', kode: '1', nama: 'Jalur Reguler', poin: '' },
      { id: 'jaw-02-2', kode: '2', nama: 'Jalur Prestasi', poin: '' },
      { id: 'jaw-02-3', kode: '3', nama: 'Jalur Beasiswa / KIP Kuliah', poin: '' },
      { id: 'jaw-02-4', kode: '4', nama: 'Jalur Transfer / RPL', poin: '' },
    ],
  },
  {
    id: '03',
    kode: '03',
    nama: 'Pilih Gelombang Masuk',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-03-1', kode: '1', nama: 'Gelombang 1', poin: '' },
      { id: 'jaw-03-2', kode: '2', nama: 'Gelombang 2', poin: '' },
      { id: 'jaw-03-3', kode: '3', nama: 'Gelombang 3', poin: '' },
    ],
  },
  {
    id: '04',
    kode: '04',
    nama: 'Pilih Kelas Kuliah',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-04-1', kode: '1', nama: 'Reguler Pagi', poin: '' },
      { id: 'jaw-04-2', kode: '2', nama: 'Reguler Sore / Karyawan', poin: '' },
    ],
  },
  {
    id: '05',
    kode: '05',
    nama: 'Tahun Lulus',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-05-1', kode: '1', nama: '2026', poin: '' },
      { id: 'jaw-05-2', kode: '2', nama: '2025', poin: '' },
      { id: 'jaw-05-3', kode: '3', nama: '2024', poin: '' },
      { id: 'jaw-05-4', kode: '4', nama: 'Sebelum 2024', poin: '' },
    ],
  },
  {
    id: '06',
    kode: '06',
    nama: 'Jenis Kelamin',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-06-1', kode: '1', nama: 'Laki-laki', poin: '' },
      { id: 'jaw-06-2', kode: '2', nama: 'Perempuan', poin: '' },
    ],
  },
  {
    id: '07',
    kode: '07',
    nama: 'Berapa Usia anda saat ini ?',
    jenis: 'Open Question',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [],
  },
  {
    id: '08',
    kode: '08',
    nama: 'Agama',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-08-1', kode: '1', nama: 'Islam', poin: '' },
      { id: 'jaw-08-2', kode: '2', nama: 'Kristen', poin: '' },
      { id: 'jaw-08-3', kode: '3', nama: 'Katolik', poin: '' },
      { id: 'jaw-08-4', kode: '4', nama: 'Hindu', poin: '' },
      { id: 'jaw-08-5', kode: '5', nama: 'Buddha', poin: '' },
      { id: 'jaw-08-6', kode: '6', nama: 'Konghucu', poin: '' },
    ],
  },
  {
    id: '09',
    kode: '09',
    nama: 'Fakultas',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-09-1', kode: '1', nama: 'Fakultas Keguruan dan Ilmu Pendidikan', poin: '' },
      { id: 'jaw-09-2', kode: '2', nama: 'Fakultas Hukum', poin: '' },
      { id: 'jaw-09-3', kode: '3', nama: 'Fakultas Ekonomi dan Bisnis', poin: '' },
      { id: 'jaw-09-4', kode: '4', nama: 'Fakultas Agama Islam', poin: '' },
      { id: 'jaw-09-5', kode: '5', nama: 'Fakultas Teknik dan Sains', poin: '' },
      { id: 'jaw-09-6', kode: '6', nama: 'Fakultas Ilmu Kesehatan', poin: '' },
      { id: 'jaw-09-7', kode: '7', nama: 'Sekolah Pascasarjana', poin: '' },
    ],
  },
  {
    id: '10',
    kode: '10',
    nama: 'Asal Daerah (Kepulauan)',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-10-1', kode: '1', nama: 'Jawa', poin: '' },
      { id: 'jaw-10-2', kode: '2', nama: 'Sumatera', poin: '' },
      { id: 'jaw-10-3', kode: '3', nama: 'Kalimantan', poin: '' },
      { id: 'jaw-10-4', kode: '4', nama: 'Sulawesi', poin: '' },
      { id: 'jaw-10-5', kode: '5', nama: 'Bali & Nusa Tenggara', poin: '' },
      { id: 'jaw-10-6', kode: '6', nama: 'Maluku & Papua', poin: '' },
    ],
  },
  {
    id: '16',
    kode: '16',
    nama: 'Sumber Informasi',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: true,
    jawaban: [
      { id: 'jaw-16-1', kode: '1', nama: 'Website Resmi UIKA', poin: '' },
      { id: 'jaw-16-2', kode: '2', nama: 'Instagram / TikTok / Media Sosial', poin: '' },
      { id: 'jaw-16-3', kode: '3', nama: 'Guru BK / Sekolah', poin: '' },
      { id: 'jaw-16-4', kode: '4', nama: 'Keluarga / Teman / Alumni', poin: '' },
      { id: 'jaw-16-5', kode: '5', nama: 'Spanduk / Brosur / Pameran Pendidikan', poin: '' },
    ],
  },
  {
    id: '11',
    kode: '11',
    nama: 'Melalui media sosial atau kegiatan apa Anda pertama kali mengetahui informasi tentang Penerimaan Mahasiswa Baru (PMB) Universitas Ibn Khaldun Bogor?',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-11-1', kode: '1', nama: 'Instagram', poin: '' },
      { id: 'jaw-11-2', kode: '2', nama: 'TikTok', poin: '' },
      { id: 'jaw-11-3', kode: '3', nama: 'YouTube', poin: '' },
      { id: 'jaw-11-4', kode: '4', nama: 'Facebook', poin: '' },
      { id: 'jaw-11-5', kode: '5', nama: 'Sosialisasi ke Sekolah / Edufair', poin: '' },
    ],
  },
  {
    id: '12',
    kode: '12',
    nama: 'Siapa yang paling berpengaruh dalam keputusan Anda untuk mendaftar ke Universitas Ibn Khaldun Bogor',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-12-1', kode: '1', nama: 'Diri Sendiri', poin: '' },
      { id: 'jaw-12-2', kode: '2', nama: 'Orang Tua / Keluarga', poin: '' },
      { id: 'jaw-12-3', kode: '3', nama: 'Guru BK / Sekolah', poin: '' },
      { id: 'jaw-12-4', kode: '4', nama: 'Teman / Alumni UIKA', poin: '' },
    ],
  },
  {
    id: '13',
    kode: '13',
    nama: 'Bagaimana tingkat kepuasan Anda terhadap layanan PMB Universitas Ibn Khaldun Bogor melalui WhatsApp',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-13-1', kode: '1', nama: 'Sangat Puas', poin: '' },
      { id: 'jaw-13-2', kode: '2', nama: 'Puas', poin: '' },
      { id: 'jaw-13-3', kode: '3', nama: 'Cukup Puas', poin: '' },
      { id: 'jaw-13-4', kode: '4', nama: 'Kurang Puas', poin: '' },
    ],
  },
  {
    id: '14',
    kode: '14',
    nama: 'Apakah Anda juga mendaftar di Perguruan Tinggi Swasta lain?',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-14-1', kode: '1', nama: 'Ya', poin: '' },
      { id: 'jaw-14-2', kode: '2', nama: 'Tidak', poin: '' },
    ],
  },
  {
    id: '15',
    kode: '15',
    nama: 'Bagaimana tingkat kepuasan Anda terhadap penggunaan Aplikasi PMB Universitas Ibn Khaldun Bogor',
    jenis: 'Multiple Answer',
    wajib: true,
    poin: '',
    isDefault: false,
    jawaban: [
      { id: 'jaw-15-1', kode: '1', nama: 'Sangat Puas', poin: '' },
      { id: 'jaw-15-2', kode: '2', nama: 'Puas', poin: '' },
      { id: 'jaw-15-3', kode: '3', nama: 'Cukup Puas', poin: '' },
      { id: 'jaw-15-4', kode: '4', nama: 'Kurang Puas', poin: '' },
    ],
  },
];

export const KUESIONER_STORAGE_KEY = 'spmb_uika_referensi_kuesioner_v1';
export const KUESIONER_UPDATED_EVENT = 'spmb-referensi-kuesioner-updated';

export const getKuesionerList = () => {
  if (typeof window === 'undefined') return INITIAL_KUESIONER_LIST;
  try {
    const raw = window.localStorage.getItem(KUESIONER_STORAGE_KEY);
    if (!raw) return INITIAL_KUESIONER_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_KUESIONER_LIST;
};

export const saveKuesionerList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KUESIONER_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(KUESIONER_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getKuesionerOptions = (prefix = null) => {
  const names = getKuesionerList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_REFERENSI_WEBSITE_LIST = [
  {
    id: 'refweb-1',
    kode: 'maukuliah',
    nama: 'Maukuliah',
    url: 'maukuliah.id',
  },
  {
    id: 'refweb-2',
    kode: 'Radar Bogor',
    nama: 'Radar2026',
    url: 'https://radarbogor.jawapos.com/',
  },
  {
    id: 'refweb-3',
    kode: 'siakad_v2',
    nama: 'Siakad V2',
    url: '',
  },
];

export const REFERENSI_WEBSITE_STORAGE_KEY = 'spmb_uika_referensi_website_v1';
export const REFERENSI_WEBSITE_UPDATED_EVENT = 'spmb-referensi-website-updated';

export const getReferensiWebsiteList = () => {
  if (typeof window === 'undefined') return INITIAL_REFERENSI_WEBSITE_LIST;
  try {
    const raw = window.localStorage.getItem(REFERENSI_WEBSITE_STORAGE_KEY);
    if (!raw) return INITIAL_REFERENSI_WEBSITE_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_REFERENSI_WEBSITE_LIST;
};

export const saveReferensiWebsiteList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REFERENSI_WEBSITE_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(REFERENSI_WEBSITE_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getReferensiWebsiteOptions = (prefix = null) => {
  const names = getReferensiWebsiteList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};

export const INITIAL_DOKUMEN_RPL_LIST = [
  { id: 'rpldoc-1', kode: 'IJZ', nama: 'Ijazah', isDefault: true },
  { id: 'rpldoc-2', kode: 'SLB', nama: 'Silabus', isDefault: true },
  { id: 'rpldoc-3', kode: 'TRK', nama: 'Transkrip', isDefault: true },
];

export const DOKUMEN_RPL_STORAGE_KEY = 'spmb_uika_referensi_dokumen_rpl_v1';
export const DOKUMEN_RPL_UPDATED_EVENT = 'spmb-referensi-dokumen-rpl-updated';

export const getDokumenRplList = () => {
  if (typeof window === 'undefined') return INITIAL_DOKUMEN_RPL_LIST;
  try {
    const raw = window.localStorage.getItem(DOKUMEN_RPL_STORAGE_KEY);
    if (!raw) return INITIAL_DOKUMEN_RPL_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_DOKUMEN_RPL_LIST;
};

export const saveDokumenRplList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DOKUMEN_RPL_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(DOKUMEN_RPL_UPDATED_EVENT));
  } catch {
    // Abaikan error storage penuh/private mode
  }
};

export const getDokumenRplOptions = (prefix = null) => {
  const names = getDokumenRplList()
    .map((item) => item?.nama)
    .filter(Boolean);
  return prefix ? [prefix, ...names] : names;
};












