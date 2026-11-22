// DATA MASTER & GENERATOR MODUL KELULUSAN SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { basePendaftarList } from './pendaftarData.js';
import {
  SELEKSI_JALUR_OPTIONS,
  SELEKSI_GELOMBANG_OPTIONS,
  SELEKSI_SISTEM_KULIAH_OPTIONS,
  SELEKSI_PRODI_DITERIMA_TREE,
  getPeriodeOptions,
} from './seleksiData.js';

export const KELULUSAN_JALUR_OPTIONS = SELEKSI_JALUR_OPTIONS;
export const KELULUSAN_GELOMBANG_OPTIONS = SELEKSI_GELOMBANG_OPTIONS;
export const KELULUSAN_SISTEM_KULIAH_OPTIONS = SELEKSI_SISTEM_KULIAH_OPTIONS;
export const getKelulusanPeriodeOptions = getPeriodeOptions;

export const KELULUSAN_PRODI_TREE = SELEKSI_PRODI_DITERIMA_TREE.filter(
  (opt) => opt !== '-- Semua Prodi Diterima --'
);

export const KELULUSAN_STATUS_OPTIONS = [
  '-- Semua Status --',
  'Belum Memiliki Status',
  'Rekomendasi',
  'Diterima',
  'Cadangan',
  'Cadangan Disetujui',
];

export const buildInitialRekomendasiProdiRows = () =>
  basePendaftarList.slice(0, 80).map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const prodiList = Array.isArray(p.prodi) && p.prodi.length > 0 ? p.prodi : ['S1 - Manajemen'];
    const statuses = p.filterStatuses || [];
    const isLulus = statuses.includes('Lulus') || statuses.includes('Sudah Memiliki NIM');
    const statusPool = [
      'Belum Memiliki Status',
      'Rekomendasi',
      'Diterima',
      'Cadangan',
      'Cadangan Disetujui',
    ];
    const statusLulusan = isLulus ? 'Diterima' : statusPool[idx % statusPool.length];
    const kode = p.kode || `262110${String(idx + 1).padStart(4, '0')}`;

    return {
      id: `rek-${p.id}`,
      kodePendaftar: kode,
      namaPendaftar: p.nama,
      pendaftar: `${kode} - ${p.nama}`,
      nomorUjian: `UJ-${kode}`,
      pil: `Pilihan ${(idx % Math.min(3, prodiList.length)) + 1}`,
      pilAngka: (idx % Math.min(3, prodiList.length)) + 1,
      programStudi: prodiList[idx % prodiList.length],
      periode,
      gelombang,
      jalur,
      sistemKuliah,
      seleksi: jalur.toLowerCase().includes('rpl')
        ? 'Asesmen Portofolio RPL'
        : 'Ujian Tulis Berbasis Komputer (CBT)',
      nilai: 70 + (idx % 26),
      emailTerkirim: statusLulusan === 'Diterima' || statusLulusan === 'Rekomendasi',
      pjCadangan: statusLulusan === 'Cadangan' || statusLulusan === 'Cadangan Disetujui' ? 'Admin PMB' : '-',
      setCadangan: statusLulusan === 'Cadangan Disetujui',
      statusLulusan,
    };
  });

export const DAFTAR_KUOTA_PRODI_DATA = [
  {
    id: 1,
    programStudi: 'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
    grade: '',
    nilaiTerendah: '',
    nilaiTertinggi: '',
    nilaiRataRata: '',
    jumlahNilaiLulus: '',
    jumlahPendaftar: '',
    kuota: 25,
    rekomendasi: '',
    diterima: '',
    cadangan: '',
    cadanganDisetujui: '',
    statusKuota: 'tersedia',
  },
  {
    id: 2,
    programStudi: 'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
    grade: '',
    nilaiTerendah: '0.00',
    nilaiTertinggi: '0.00',
    nilaiRataRata: '0.00',
    jumlahNilaiLulus: 25,
    jumlahPendaftar: 25,
    kuota: '',
    rekomendasi: 0,
    diterima: 1,
    cadangan: 0,
    cadanganDisetujui: 0,
    statusKuota: 'melebihi',
  },
  {
    id: 3,
    programStudi: 'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
    grade: '',
    nilaiTerendah: '0.00',
    nilaiTertinggi: '0.00',
    nilaiRataRata: '0.00',
    jumlahNilaiLulus: 35,
    jumlahPendaftar: 35,
    kuota: '',
    rekomendasi: 0,
    diterima: 1,
    cadangan: 0,
    cadanganDisetujui: 0,
    statusKuota: 'melebihi',
  },
  {
    id: 4,
    programStudi: 'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
    grade: '',
    nilaiTerendah: '0.00',
    nilaiTertinggi: '0.00',
    nilaiRataRata: '0.00',
    jumlahNilaiLulus: 30,
    jumlahPendaftar: 30,
    kuota: '',
    rekomendasi: 0,
    diterima: 0,
    cadangan: 0,
    cadanganDisetujui: 0,
    statusKuota: 'melebihi',
  },
  {
    id: 5,
    programStudi: 'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
    grade: '',
    nilaiTerendah: '0.00',
    nilaiTertinggi: '0.00',
    nilaiRataRata: '0.00',
    jumlahNilaiLulus: 19,
    jumlahPendaftar: 19,
    kuota: '',
    rekomendasi: 0,
    diterima: 14,
    cadangan: 0,
    cadanganDisetujui: 1,
    statusKuota: 'melebihi',
  },
  {
    id: 6,
    programStudi: 'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
    grade: '',
    nilaiTerendah: '0.00',
    nilaiTertinggi: '0.00',
    nilaiRataRata: '0.00',
    jumlahNilaiLulus: 10,
    jumlahPendaftar: 10,
    kuota: 100,
    rekomendasi: 0,
    diterima: 0,
    cadangan: 0,
    cadanganDisetujui: 0,
    statusKuota: 'tersedia',
  },
  {
    id: 7,
    programStudi: 'S1 - Manajemen',
    grade: '70',
    nilaiTerendah: '72.00',
    nilaiTertinggi: '94.00',
    nilaiRataRata: '83.50',
    jumlahNilaiLulus: 48,
    jumlahPendaftar: 55,
    kuota: 200,
    rekomendasi: 12,
    diterima: 36,
    cadangan: 4,
    cadanganDisetujui: 2,
    statusKuota: 'cadangan',
  },
  {
    id: 8,
    programStudi: 'S1 - Ilmu Hukum',
    grade: '70',
    nilaiTerendah: '74.00',
    nilaiTertinggi: '91.00',
    nilaiRataRata: '82.10',
    jumlahNilaiLulus: 40,
    jumlahPendaftar: 40,
    kuota: 40,
    rekomendasi: 0,
    diterima: 40,
    cadangan: 0,
    cadanganDisetujui: 0,
    statusKuota: 'sesuai',
  },
  {
    id: 9,
    programStudi: 'S1 - Teknik Informatika',
    grade: '70',
    nilaiTerendah: '75.00',
    nilaiTertinggi: '96.00',
    nilaiRataRata: '85.20',
    jumlahNilaiLulus: 62,
    jumlahPendaftar: 68,
    kuota: 180,
    rekomendasi: 15,
    diterima: 47,
    cadangan: 0,
    cadanganDisetujui: 0,
    statusKuota: 'tersedia',
  },
];

export const buildRegistrasiUlangPendaftarList = () =>
  basePendaftarList.map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const statuses = p.filterStatuses || [];
    const isMahasiswa = statuses.includes('Sudah Memiliki NIM');
    const isLulus = statuses.includes('Lulus') || isMahasiswa;
    const prodiList = Array.isArray(p.prodi) && p.prodi.length > 0 ? p.prodi : [];
    const prodiDiterima = isLulus ? prodiList[0] || '' : '';
    const kode = p.kode || `262110${String(idx + 1).padStart(4, '0')}`;
    const nim = isMahasiswa ? `26110${String(1001 + idx).slice(-4)}` : '';

    return {
      id: p.id,
      kode,
      nama: p.nama,
      inisial: p.inisial || (p.nama || 'P').slice(0, 2).toUpperCase(),
      warna: p.warna || 'bg-sky-700',
      prodiPilihan: prodiList,
      prodiDiterima,
      informasi: `${periode} - ${jalur} - ${gelombang} - ${sistemKuliah}`,
      nim,
      isMahasiswa,
      berkasDaftarUlang: [],
    };
  });

export const GENERATE_MHS_STATUS_OPTIONS = [
  '-- Semua Status -',
  'Perlu Daftar Ulang',
  'Daftar Ulang',
  'Perlu Generate NIM',
  'Perlu Generate Mahasiswa',
  'Sudah Menjadi Mahasiswa',
];

export const buildInitialGenerateMahasiswaRows = () =>
  basePendaftarList.slice(0, 80).map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const statuses = p.filterStatuses || [];
    const sudahDaftarUlang =
      statuses.includes('Sudah Daftar Ulang') || statuses.includes('Sudah Memiliki NIM');
    const sudahMahasiswa = statuses.includes('Sudah Memiliki NIM');
    const kode = p.kode || `262110${String(idx + 1).padStart(4, '0')}`;
    const prodiDiterima = (Array.isArray(p.prodi) && p.prodi[0]) || 'S1 - Manajemen';
    const nim = sudahMahasiswa
      ? `${periode.slice(2, 4)}110${String(1001 + idx).slice(-4)}`
      : sudahDaftarUlang && idx % 2 === 0
        ? `${periode.slice(2, 4)}110${String(2001 + idx).slice(-4)}`
        : '';

    return {
      id: `gm-${p.id}`,
      idPendaftar: kode,
      nama: p.nama,
      lp: idx % 2 === 0 ? 'L' : 'P',
      periode,
      gelombang,
      jalur,
      sistemKuliah,
      prodiDiterima,
      daftarUlang: sudahDaftarUlang,
      nim,
      mahasiswa: sudahMahasiswa,
    };
  });

export const buildInitialPembatalanNimRows = () => [
  {
    id: 'bn-1',
    periode: '2026 Genap',
    jalur: 'SELEKSI MANDIRI',
    gelombang: 'Gelombang 1',
    sistemKuliah: 'Reguler',
    periodePendaftaran: '2026 Genap - SELEKSI MANDIRI - Gelombang 1',
    programStudi: 'S1 - Teknik Informatika',
    nim: '261106040012',
    namaPendaftar: 'AHMAD FAUZAN',
  },
  {
    id: 'bn-2',
    periode: '2026 Genap',
    jalur: 'SELEKSI MANDIRI',
    gelombang: 'Gelombang 1',
    sistemKuliah: 'Reguler',
    periodePendaftaran: '2026 Genap - SELEKSI MANDIRI - Gelombang 1',
    programStudi: 'S1 - Manajemen',
    nim: '261104010035',
    namaPendaftar: 'SITI RAHMAWATI',
  },
  {
    id: 'bn-3',
    periode: '2026 Genap',
    jalur: 'SELEKSI MANDIRI',
    gelombang: 'Gelombang 1',
    sistemKuliah: 'Reguler',
    periodePendaftaran: '2026 Genap - SELEKSI MANDIRI - Gelombang 1',
    programStudi: 'S1 - Ilmu Hukum',
    nim: '261102010019',
    namaPendaftar: 'MUHAMMAD RIZKY PRATAMA',
  },
  {
    id: 'bn-4',
    periode: '2025 Ganjil',
    jalur: 'SELEKSI MANDIRI',
    gelombang: 'Gelombang 2',
    sistemKuliah: 'Reguler',
    periodePendaftaran: '2025 Ganjil - SELEKSI MANDIRI - Gelombang 2',
    programStudi: 'S1 - Pendidikan Agama Islam',
    nim: '251105010044',
    namaPendaftar: 'NURUL HIDAYAH',
  },
];


