// DATA MASTER, MENU, & GENERATOR LAPORAN SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { basePendaftarList, buildPendaftarDetail } from './pendaftarData';
import {
  buildInitialNilaiSeleksiRows,
  getPeriodeOptions,
  SELEKSI_PRODI_DITERIMA_TREE,
} from './seleksiData';
import { buildInitialRekomendasiProdiRows } from './kelulusanData';
import { PERIODE_PENDAFTARAN_DATA } from './pengaturanData';
import { baseSekolahData } from './sekolahData';
import { basePerguruanTinggiData } from './perguruanTinggiData';
import { baseWilayahData } from './wilayahData';
import {
  getRekomendasiList,
  getKuesionerList,
  getRuangList,
  getJasAlmamaterOptions,
} from './referensiData';

export const stripJenjangProdi = (prodiName = '') => {
  if (!prodiName) return '';
  return String(prodiName)
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('--')) return trimmed;
      return trimmed
        .replace(/^(D\d|S1|S2|S3|Prof)\s*[-–]?\s+/i, '')
        .replace(/,\s*(D\d|S1|S2|S3|Prof)\s*[-–]?\s+/gi, ', ')
        .trim();
    })
    .join('\n');
};

export const LAPORAN_MENU_GROUPS = [
  {
    key: 'pendaftar',
    label: 'Pendaftar',
    heading: 'PENDAFTAR',
    items: [
      { label: 'Biodata', to: '/admin/laporan/pendaftar/biodata' },
      { label: 'UKT', to: '/admin/laporan/pendaftar/ukt' },
      { label: 'Bidikmisi', to: '/admin/laporan/pendaftar/bidikmisi' },
      { label: 'Pendaftar Per Tahap', to: '/admin/laporan/pendaftar/per-tahap' },
      { label: 'Bukti Pendaftaran', to: '/admin/laporan/pendaftar/bukti-pendaftaran' },
      { label: 'Pilihan Prodi Pendaftar', to: '/admin/laporan/pendaftar/pilihan-prodi' },
      { label: 'Perekomendasi Pendaftar', to: '/admin/laporan/pendaftar/perekomendasi' },
      { label: 'Perhitungan UKT Pendaftar', to: '/admin/laporan/pendaftar/perhitungan-ukt' },
    ],
  },
  {
    key: 'seleksi',
    label: 'Seleksi',
    heading: 'SELEKSI',
    items: [
      { label: 'Hasil/Nilai Seleksi', to: '/admin/laporan/seleksi/nilai-seleksi' },
      { label: 'Presensi Ruang Ujian', to: '/admin/laporan/seleksi/presensi-ruang-ujian' },
      { label: 'Daftar Hadir', to: '/admin/laporan/seleksi/daftar-hadir' },
      { label: 'Jadwal', to: '/admin/laporan/seleksi/jadwal-seleksi' },
      { label: 'Kartu Ujian', to: '/admin/laporan/seleksi/kartu-ujian' },
      { label: 'Rekap Nilai Rapor Pendaftar', to: '/admin/laporan/seleksi/rapor-pendaftar' },
    ],
  },
  {
    key: 'kelulusan',
    label: 'Kelulusan',
    heading: 'KELULUSAN',
    items: [
      { label: 'Rekomendasi Prodi', to: '/admin/laporan/kelulusan/rekomendasi-prodi' },
      { label: 'Daftar Ulang', to: '/admin/laporan/kelulusan/daftar-ulang' },
      { label: 'Cetak KTM', to: '/admin/laporan/kelulusan/cetak-ktm' },
      { label: 'Letter of Acceptance (LoA)', to: '/admin/laporan/kelulusan/loa' },
      { label: 'Surat Pernyataan Mahasiswa', to: '/admin/laporan/kelulusan/surat-pernyataan' },
    ],
  },
  {
    key: 'rekapitulasi',
    label: 'Rekapitulasi',
    heading: 'REKAPITULASI',
    items: [
      { label: 'Prodi Pendaftar', to: '/admin/laporan/rekapitulasi/rekap-prodi' },
      { label: 'Kuota UKT', to: '/admin/laporan/rekapitulasi/kuota-ukt' },
      { label: 'Bidikmisi', to: '/admin/laporan/rekapitulasi/bidikmisi' },
      { label: 'Rekomendasi Prodi', to: '/admin/laporan/rekapitulasi/rekomendasi-prodi' },
      { label: 'Sekolah Pendaftar', to: '/admin/laporan/rekapitulasi/rekap-sekolah' },
      { label: 'Rekap Kota Pendaftar', to: '/admin/laporan/rekapitulasi/rekap-kota' },
      { label: 'Laporan Daftar Kuesioner', to: '/admin/laporan/rekapitulasi/rekap-kuesioner' },
      { label: 'Rekap Persentase Kuesioner', to: '/admin/laporan/rekapitulasi/persentase-kuesioner' },
      { label: 'Rekap Ukuran Jas Almamater', to: '/admin/laporan/rekapitulasi/ukuran-jas' },
    ],
  },
  {
    key: 'manual',
    label: 'Laporan Manual',
    heading: 'LAPORAN MANUAL',
    items: [{ label: 'Cetak Laporan Manual', to: '/admin/laporan/manual' }],
  },
];

export const LAPORAN_PERIODE_REQUIRED_OPTIONS = getPeriodeOptions();
export const LAPORAN_PERIODE_OPTIONS = ['-- Semua Periode --', ...LAPORAN_PERIODE_REQUIRED_OPTIONS];
export const LAPORAN_PERIODE_PILIH_OPTIONS = ['-- Pilih Periode --', ...LAPORAN_PERIODE_REQUIRED_OPTIONS];

const ALL_DUMMY_PRODI_NAMES = Array.from(
  new Set([
    ...basePendaftarList.flatMap((p) => (Array.isArray(p.prodi) ? p.prodi : [])),
    ...SELEKSI_PRODI_DITERIMA_TREE.filter((p) => !p.startsWith('--') && !p.startsWith('---'))
      .map((p) => p.trim())
      .filter((p) => /^(D\d|Prof|S1|S2|S3)\s*-/i.test(p)),
  ])
)
  .filter(Boolean)
  .sort((a, b) => a.localeCompare(b, 'id'));

export const LAPORAN_PRODI_DITERIMA_OPTIONS = [
  '-- Pilih Prodi Diterima --',
  ...ALL_DUMMY_PRODI_NAMES,
];

export const LAPORAN_PRODI_DITERIMA_TREE_OPTIONS = [
  { value: '-- Pilih Prodi Diterima --', label: '-- Pilih Prodi Diterima --', indent: 0 },
  ...SELEKSI_PRODI_DITERIMA_TREE.filter((item) => item !== '-- Semua Prodi Diterima --').map(
    (item) => {
      if (item.startsWith('--- ')) {
        const clean = item.replace(/^---\s*/, '').trim();
        return { value: clean, label: clean, indent: 2 };
      }
      if (item.startsWith('-- ')) {
        const clean = item.replace(/^--\s*/, '').trim();
        return { value: clean, label: clean, indent: 1 };
      }
      return { value: item, label: item, indent: 0 };
    }
  ),
];

export const LAPORAN_PROGRAM_STUDI_TREE_OPTIONS = LAPORAN_PRODI_DITERIMA_TREE_OPTIONS.filter(
  (opt) => opt.value !== '-- Pilih Prodi Diterima --'
);

export const LAPORAN_PRODI_OPTIONS = [
  { value: '-- Pilih Unit / Program Studi --', label: '-- Pilih Unit / Program Studi --', indent: 0 },
  ...LAPORAN_PROGRAM_STUDI_TREE_OPTIONS,
];

export const LAPORAN_PROGRAM_STUDI_PILIH_OPTIONS = [
  { value: '-- Pilih Program Studi --', label: '-- Pilih Program Studi --', indent: 0 },
  ...LAPORAN_PROGRAM_STUDI_TREE_OPTIONS,
];

export const LAPORAN_STATUS_DAFTAR_ULANG_OPTIONS = [
  '-- Pilih Status --',
  'Daftar Ulang',
  'Sudah Menjadi Mahasiswa',
  'Belum Daftar Ulang',
];

export const LAPORAN_PILIHAN_SEMUA_OPTIONS = [
  '-- Semua Pilihan --',
  'Pilihan 1',
  'Pilihan 2',
  'Pilihan 3',
];

export const LAPORAN_STATUS_REKOMENDASI_OPTIONS = [
  '-- Semua Status --',
  'Rekomendasi',
  'Diterima',
  'Afirmasi',
  'Afirmasi Disetujui',
  'Ditolak',
];

export const LAPORAN_STATUS_REKAP_REKOM_OPTIONS = [
  '-- Semua Status --',
  'Rekomendasi',
  'Diterima',
  'Afirmasi',
  'Afirmasi Disetujui',
];

export const LAPORAN_STATUS_ALMAMATER_OPTIONS = [
  'Diterima',
  'Diterima & Sudah Daftar Ulang',
  'Diterima & Belum Daftar Ulang',
];

export const getLaporanUkuranJasOptions = () =>
  getJasAlmamaterOptions('-- Pilih Ukuran Jas Almamater --');

export const getPeriodePendaftaranByFilter = (filters = {}) => {
  let list = PERIODE_PENDAFTARAN_DATA;
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem('spmb_uika_periode_pendaftaran_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) list = parsed;
      }
    } catch {
      // Gunakan data default
    }
  }

  return Array.from(
    new Set(
      list
        .filter((item) => {
          const itemPeriode = String(item.periode || item.periodePendaftaran || '');
          const itemGelombang = String(item.gelombang || '');
          const itemJalur = String(item.jalur || item.jalurPendaftaran || '');
          const itemSistem = String(item.sistemKuliah || '');

          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            itemPeriode !== filters.periode
          ) {
            return false;
          }
          if (
            filters.gelombang &&
            !filters.gelombang.startsWith('--') &&
            itemGelombang !== filters.gelombang
          ) {
            return false;
          }
          if (
            filters.jalur &&
            !filters.jalur.startsWith('--') &&
            itemJalur.toLowerCase() !== filters.jalur.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.sistemKuliah &&
            !filters.sistemKuliah.startsWith('--') &&
            itemSistem.toLowerCase() !== filters.sistemKuliah.toLowerCase()
          ) {
            return false;
          }
          return true;
        })
        .map((item) => item.nama || item.namaPeriode)
        .filter(Boolean)
    )
  );
};

export const LAPORAN_UNIT_KAMPUS_OPTIONS = LAPORAN_PROGRAM_STUDI_TREE_OPTIONS;

export const LAPORAN_PENERIMA_UKT_OPTIONS = ['Mahasiswa', 'Pendaftar'];

export const LAPORAN_KELOMPOK_UKT_OPTIONS = [
  '-- Pilih Kelompok UKT --',
  'UKT 1 (KIP / Khusus)',
  'UKT 2 (Reguler A)',
  'UKT 3 (Reguler B)',
  'UKT 4 (Reguler C)',
  'UKT 5 (Mandiri / Karyawan)',
];

export const LAPORAN_BIDIKMISI_STATUS_OPTIONS = [
  '-- Pilih Status --',
  'Direkomendasikan',
  'Dalam Peninjauan',
  'Diterima',
  'Tidak Direkomendasikan',
];

export const LAPORAN_PILIHAN_KE_OPTIONS = [
  '-- Pilih Pilihan --',
  'Pilihan 1',
  'Pilihan 2',
  'Pilihan 3',
];

export const LAPORAN_URUTKAN_PRODI_OPTIONS = ['Prodi', 'Pendaftar'];

export const LAPORAN_STATUS_AKTIF_OPTIONS = ['-- Pilih Status --', 'Aktif', 'Tidak Aktif'];

export const LAPORAN_STATUS_OPTIONS = [
  '-- Pilih Status --',
  'Peminat',
  'Akun Aktif',
  'Belum Finalisasi',
  'Sudah Finalisasi',
  'Lulus',
  'Sudah Daftar Ulang',
  'Sudah Memiliki NIM',
];

export const LAPORAN_URUTAN_OPTIONS = [
  '-- Pilih Urutan --',
  'Kode Pendaftar',
  'Nama Pendaftar',
  'Tanggal Daftar',
  'Program Studi',
];

export const LAPORAN_TAHAP_OPTIONS = [
  '-- Semua Tahap --',
  'Peminat (Belum Aktif)',
  'Akun Aktif (Pendaftar)',
  'Belum Finalisasi',
  'Sudah Finalisasi',
  'Lulus Seleksi',
  'Sudah Daftar Ulang',
  'Sudah Memiliki NIM',
];

export const LAPORAN_STATUS_SELEKSI_OPTIONS = [
  '-- Semua Status --',
  'Lulus',
  'Tidak Lulus',
  'Diproses',
];

export const getJenisProgramBySeleksiFilter = (filters = {}) => {
  const rows = buildInitialNilaiSeleksiRows();
  const matched = rows.filter((item) => {
    if (filters.periode && !filters.periode.startsWith('--') && item.periode !== filters.periode) {
      return false;
    }
    if (
      filters.gelombang &&
      !filters.gelombang.startsWith('--') &&
      item.gelombang !== filters.gelombang
    ) {
      return false;
    }
    if (
      filters.jalur &&
      !filters.jalur.startsWith('--') &&
      item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.sistemKuliah &&
      !filters.sistemKuliah.startsWith('--') &&
      item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  return Array.from(new Set(matched.map((item) => item.jenisProgram).filter(Boolean))).sort(
    (a, b) => a.localeCompare(b, 'id')
  );
};

export const getJenisSeleksiByFilter = (filters = {}) => {
  const rows = buildInitialNilaiSeleksiRows();
  const matched = rows.filter((item) => {
    if (filters.periode && !filters.periode.startsWith('--') && item.periode !== filters.periode) {
      return false;
    }
    if (
      filters.gelombang &&
      !filters.gelombang.startsWith('--') &&
      item.gelombang !== filters.gelombang
    ) {
      return false;
    }
    if (
      filters.jalur &&
      !filters.jalur.startsWith('--') &&
      item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.sistemKuliah &&
      !filters.sistemKuliah.startsWith('--') &&
      item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  return Array.from(new Set(matched.map((item) => item.seleksi).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, 'id')
  );
};

export const getJadwalSeleksiByFilter = (filters = {}) => {
  const ruangList = getRuangList();
  const rows = buildInitialNilaiSeleksiRows();
  const matched = rows.filter((item) => {
    if (filters.periode && !filters.periode.startsWith('--') && item.periode !== filters.periode) {
      return false;
    }
    if (
      filters.gelombang &&
      !filters.gelombang.startsWith('--') &&
      item.gelombang !== filters.gelombang
    ) {
      return false;
    }
    if (
      filters.jalur &&
      !filters.jalur.startsWith('--') &&
      item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.sistemKuliah &&
      !filters.sistemKuliah.startsWith('--') &&
      item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.jenisSeleksi &&
      !filters.jenisSeleksi.startsWith('--') &&
      item.seleksi.toLowerCase() !== filters.jenisSeleksi.toLowerCase()
    ) {
      return false;
    }
    return true;
  });

  return Array.from(
    new Set(
      matched.slice(0, 8).map((item, idx) => {
        const ruang = ruangList[idx % Math.max(1, ruangList.length)]?.nama || 'Ruang 01';
        const tanggal = `${String(10 + (idx % 12)).padStart(2, '0')} Des 2026`;
        const waktu = idx % 2 === 0 ? '08:00 - 10:00' : '13:00 - 15:00';
        return `${tanggal} (${waktu}) - ${ruang} - ${item.seleksi}`;
      })
    )
  );
};

export const LAPORAN_STATUS_KELULUSAN_OPTIONS = [
  '-- Semua Status --',
  'Diterima',
  'Rekomendasi',
  'Cadangan',
  'Cadangan Disetujui',
  'Belum Memiliki Status',
];

export const LAPORAN_FORMAT_OPTIONS = ['HTML', 'PDF', 'Excel (XLS)'];

export const BIODATA_DEFAULT_COLUMNS = [
  { key: 'pendaftarDisplay', label: 'Pendaftar' },
  { key: 'periodePendaftaran', label: 'Periode Pendaftaran' },
  { key: 'prodiPilihan', label: 'Prodi' },
  { key: 'prodiDiterima', label: 'Prodi Diterima' },
  { key: 'jenisKelamin', label: 'Jenis Kelamin', align: 'center' },
  { key: 'identitas', label: 'Identitas' },
  { key: 'kontak', label: 'Kontak' },
  { key: 'domisili', label: 'Domisili' },
  { key: 'tglDaftar', label: 'Tgl. Daftar', align: 'center' },
  { key: 'tglDaftarUlang', label: 'Tgl. Daftar Ulang', align: 'center' },
];

export const BIODATA_PIVOT_COLUMNS = [
  { key: 'kode', label: 'Kode Pendaftar' },
  { key: 'nama', label: 'Nama Pendaftar' },
  { key: 'noUjian', label: 'No. Ujian' },
  { key: 'telepon', label: 'No. HP' },
  { key: 'prodiPilihan', label: 'Prodi Pilihan' },
  { key: 'prodiDiterima', label: 'Prodi Diterima' },
  { key: 'nim', label: 'NIM' },
  { key: 'periode', label: 'Periode', align: 'center' },
  { key: 'jalur', label: 'Jalur Pendaftaran' },
  { key: 'gelombang', label: 'Gelombang', align: 'center' },
  { key: 'sistemKuliah', label: 'Sistem Kuliah', align: 'center' },
  { key: 'kodeProdiDiterima', label: 'Kode Prodi Diterima', align: 'center' },
  { key: 'email', label: 'Email' },
  { key: 'jenisKelamin', label: 'Jenis Kelamin', align: 'center' },
  { key: 'identitas', label: 'Identitas' },
  { key: 'kontak', label: 'Kontak' },
  { key: 'domisili', label: 'Domisili' },
  { key: 'sekolah', label: 'Asal Sekolah' },
  { key: 'tglDaftar', label: 'Tgl. Daftar', align: 'center' },
  { key: 'tglDaftarUlang', label: 'Tgl. Daftar Ulang', align: 'center' },
];

export const DEFAULT_BIODATA_PIVOT_KEYS = [
  'kode',
  'nama',
  'noUjian',
  'telepon',
  'prodiPilihan',
  'prodiDiterima',
];

const formatRupiah = (amount) =>
  `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;

const parsePendaftarRow = (p, idx) => {
  const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
  const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
  const jalur = ketParts[0] || 'SELEKSI MANDIRI';
  const sistemKuliah = ketParts[1] || 'Reguler';
  const prodiList = Array.isArray(p.prodi) && p.prodi.length > 0 ? p.prodi : ['S1 - Manajemen'];
  const statuses = Array.isArray(p.filterStatuses) ? p.filterStatuses : [];

  const uktPool = [
    { kelompok: 'UKT 1 (KIP / Khusus)', nominal: 2400000, poin: 18 },
    { kelompok: 'UKT 2 (Reguler A)', nominal: 3650000, poin: 36 },
    { kelompok: 'UKT 3 (Reguler B)', nominal: 4500000, poin: 54 },
    { kelompok: 'UKT 4 (Reguler C)', nominal: 5400000, poin: 72 },
    { kelompok: 'UKT 5 (Mandiri / Karyawan)', nominal: 6250000, poin: 88 },
  ];
  const uktInfo = uktPool[idx % uktPool.length];
  const kotaPool = [
    'KOTA BOGOR',
    'KABUPATEN BOGOR',
    'KOTA DEPOK',
    'KABUPATEN SUKABUMI',
    'KOTA BEKASI',
    'KABUPATEN CIANJUR',
    'KOTA TANGERANG SELATAN',
    'JAKARTA SELATAN',
  ];
  const sekolahPool = [
    'SMAN 1 BOGOR',
    'SMAN 2 BOGOR',
    'SMKN 3 BOGOR',
    'MAN 1 KOTA BOGOR',
    'SMAN 1 CIBINONG',
    'SMAIT UMMUL QURO BOGOR',
    'SMAN 1 DEPOK',
    'SMK WIKRAMA BOGOR',
  ];

  const kode = p.kode || `262110${String(idx + 1).padStart(4, '0')}`;
  const isLulus = statuses.includes('Lulus') || statuses.includes('Sudah Memiliki NIM');
  const isDaftarUlang =
    statuses.includes('Sudah Daftar Ulang') || statuses.includes('Sudah Memiliki NIM');
  const yearMatch = periode.match(/\d{4}/);
  const regYear = yearMatch ? yearMatch[0] : '2026';
  const regMonth = periode.includes('Ganjil') ? '07' : '02';
  const regDay = String(1 + (idx % 28)).padStart(2, '0');
  const tglDaftarIso = `${regYear}-${regMonth}-${regDay}`;
  const tglDaftar = `${regDay}-${regMonth}-${regYear}`;
  const tglDaftarUlang = isDaftarUlang
    ? `${String(Math.min(28, Number(regDay) + 5)).padStart(2, '0')}-${regMonth}-${regYear}`
    : '-';
  const telepon = p.telepon || `0812${String(34000000 + idx * 12345).slice(0, 8)}`;
  const email =
    p.email || `${(p.nama || 'pendaftar').toLowerCase().replace(/\s+/g, '.')}@gmail.com`;
  const nik = `32710${String(10000000000 + idx * 7193).slice(0, 11)}`;
  const kota = kotaPool[idx % kotaPool.length];

  return {
    id: p.id,
    kode,
    noUjian: `UJ-${kode}`,
    nama: p.nama,
    inisial: p.inisial || (p.nama || 'PN').slice(0, 2).toUpperCase(),
    warna: p.warna || 'bg-sky-700',
    pendaftarDisplay: `${kode} - ${p.nama}`,
    lp: idx % 2 === 0 ? 'L' : 'P',
    jenisKelamin: idx % 2 === 0 ? 'Laki-laki' : 'Perempuan',
    identitas: `NIK: ${nik}`,
    email,
    telepon,
    kontak: `${telepon} / ${email}`,
    periode,
    gelombang,
    jalur,
    sistemKuliah,
    periodePendaftaran: `${periode} - ${gelombang} (${jalur} / ${sistemKuliah})`,
    prodi1: prodiList[0] || '-',
    prodi2: prodiList[1] || '-',
    prodi3: prodiList[2] || '-',
    prodiPilihan: prodiList.join(', '),
    prodiDiterima: isLulus ? prodiList[0] : '-',
    kodeProdiDiterima: isLulus ? `61${String(201 + (idx % 35))}` : '-',
    statuses,
    statusUtama: (p.status && p.status[0]) || statuses[statuses.length - 1] || 'Akun Aktif',
    uktKelompok: uktInfo.kelompok,
    uktNominal: uktInfo.nominal,
    uktPoin: uktInfo.poin,
    isKip: jalur.toUpperCase().includes('KIP') || idx % 6 === 0,
    skorKip: 62 + (idx % 34),
    kota,
    domisili: `${kota}, JAWA BARAT`,
    sekolah: sekolahPool[idx % sekolahPool.length],
    tglDaftar,
    tglDaftarIso,
    tglDaftarUlang,
    nilaiRapor: (78 + (idx % 19) + (idx % 9) * 0.1).toFixed(2),
    nim: statuses.includes('Sudah Memiliki NIM')
      ? `26110${String(101 + idx).padStart(4, '0')}`
      : '-',
  };
};

const NORMALIZED_PENDAFTAR = basePendaftarList.map(parsePendaftarRow);

export const LAPORAN_PENDAFTAR_AUTOCOMPLETE = NORMALIZED_PENDAFTAR.map((p) => ({
  id: p.id,
  kode: p.kode,
  nama: p.nama,
  label: `${p.kode} - ${p.nama}`,
  periode: p.periode,
  gelombang: p.gelombang,
  jalur: p.jalur,
  sistemKuliah: p.sistemKuliah,
}));

export const buildBuktiPendaftaranRecord = (normalizedItem) => {
  const sourceItem =
    basePendaftarList.find(
      (b) => b.id === normalizedItem.id || b.kode === normalizedItem.kode
    ) || basePendaftarList[0];
  const detail = buildPendaftarDetail(sourceItem);
  const f = detail.formData;
  const k = detail.keluarga;
  const p = detail.pendidikan;
  const pinRaw = (f.tanggalLahir || '1999-03-11').split('-').reverse().join('');
  const alamatFull = [
    f.alamat,
    f.kelurahan ? `Kelurahan ${f.kelurahan}` : '',
    f.kecamatan ? `Kecamatan ${f.kecamatan}` : '',
    f.kota,
  ]
    .filter(Boolean)
    .join(' ');

  return {
    idPendaftar: f.kodePendaftar || normalizedItem.kode,
    pin: pinRaw.slice(0, 8),
    tanggalDaftar: `${f.tanggalDaftar || normalizedItem.tglDaftarIso} 10:15:30`,
    namaLengkap: f.nama || normalizedItem.nama,
    inisial: normalizedItem.inisial,
    warna: normalizedItem.warna || sourceItem?.warna || 'bg-sky-700',
    isFoto: Boolean(sourceItem?.isFoto),
    jalurPendaftaran: detail.jalurPendaftaran || normalizedItem.jalur,
    gelombang: detail.gelombang || normalizedItem.gelombang,
    periode: detail.periodeShort || normalizedItem.periode,
    sistemKuliah: detail.sistemKuliah || normalizedItem.sistemKuliah,
    pilihanProdi1: stripJenjangProdi(detail.prodiChoices[0] || normalizedItem.prodi1),
    prodiDiterima:
      normalizedItem.prodiDiterima !== '-' ? stripJenjangProdi(normalizedItem.prodiDiterima) : '-',
    nik: f.nik || '-',
    agama: f.agama || 'Islam',
    alamatKtp: alamatFull || normalizedItem.domisili,
    pekerjaan: f.pekerjaan || 'Pelajar',
    instansiPekerjaan: f.instansiPekerjaan || '-',
    email: f.email || normalizedItem.email,
    noHp: f.noHp || normalizedItem.telepon,
    noTelpon: '-',
    ttl: `${(f.tempatLahir || 'BOGOR').toUpperCase()}, ${detail.tanggalLahirLabel || '12 Mei 2005'}`,
    jenisKelamin: f.jenisKelamin || normalizedItem.jenisKelamin,
    namaIbu: k.ibuNama || '-',
    namaAyah: k.ayahNama || '-',
    alamatIbu: '-',
    alamatAyah: alamatFull || '-',
    noTelponIbu: '-',
    noTelponAyah: f.telepon || normalizedItem.telepon,
    pekerjaanIbu: k.ibuPekerjaan || 'Ibu Rumah Tangga',
    pekerjaanAyah: k.ayahPekerjaan || 'Wiraswasta',
    penghasilanIbu: 'Kurang dari/ Sama dengan 1.000.000',
    penghasilanAyah: '4.000.001 - 6.000.000',
    nisn: f.nisn || '-',
    namaSekolah: p.asalInstitusi || normalizedItem.sekolah,
    npsn: f.npsn || '-',
    jurusan: p.jurusan || 'IPA / IPS',
    tahunLulus: p.tahunLulus || '2025',
    nilaiRata: p.nilai || normalizedItem.nilaiRapor,
  };
};

export const getActivePrinterRole = () => {
  if (typeof window !== 'undefined') {
    try {
      const raw =
        window.sessionStorage.getItem('spmb_user') ||
        window.localStorage.getItem('spmb_user');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.role) return String(parsed.role).toUpperCase();
      }
    } catch {
      // Abaikan error parse storage
    }
  }
  return 'ADMIN';
};

const getBuktiPrintTimestamp = () => {
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())} WIB`;
};

const renderBuktiCardHtml = (rec, gunakanKop, logoAbsUrl) => `
  <div class="card">
    ${
      gunakanKop
        ? `<div class="green-kop">
            <div class="kop-logo-wrap">
              <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
            </div>
            <div>
              <div class="kop-name">Universitas Ibn Khaldun</div>
              <div class="kop-addr">Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</div>
            </div>
          </div>`
        : ''
    }
    <h1 class="main-title">BUKTI PENDAFTARAN</h1>
    <div class="summary-box">
      <div class="photo-box" style="background:${resolveAvatarHex(rec.warna)};">
        <div class="photo-avatar">${rec.inisial}</div>
        <div class="photo-label">${rec.isFoto ? 'FOTO PENDAFTAR' : 'PROFIL PENDAFTAR'}</div>
      </div>
      <div class="summary-grid">
        <div class="summary-row cols-4">
          <div><div class="lbl">ID Pendaftar</div><div class="val">${rec.idPendaftar}</div></div>
          <div><div class="lbl">PIN</div><div class="val">${rec.pin}</div></div>
          <div><div class="lbl">Tanggal Daftar</div><div class="val">${rec.tanggalDaftar}</div></div>
          <div><div class="lbl">Nama Lengkap</div><div class="val">${rec.namaLengkap}</div></div>
        </div>
        <div class="summary-row cols-4">
          <div><div class="lbl">Jalur Pendaftaran</div><div class="val">${rec.jalurPendaftaran}</div></div>
          <div><div class="lbl">Gelombang</div><div class="val">${rec.gelombang}</div></div>
          <div><div class="lbl">Periode</div><div class="val">${rec.periode}</div></div>
          <div><div class="lbl">Sistem Kuliah</div><div class="val">${rec.sistemKuliah}</div></div>
        </div>
        <div class="summary-row cols-prodi">
          <div><div class="lbl">Pilihan Program Studi 1</div><div class="val">${rec.pilihanProdi1}</div></div>
          <div><div class="lbl">Prodi Diterima</div><div class="val">${rec.prodiDiterima}</div></div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2>Data Calon Mahasiswa</h2>
      <div class="grid-3">
        <div><div class="lbl">NIK / No. KTP</div><div class="val">${rec.nik}</div></div>
        <div><div class="lbl">Agama</div><div class="val">${rec.agama}</div></div>
        <div><div class="lbl">Alamat Sesuai KTP</div><div class="val">${rec.alamatKtp}</div></div>
        <div><div class="lbl">Pekerjaan</div><div class="val">${rec.pekerjaan}</div></div>
        <div><div class="lbl">Instansi Pekerjaan</div><div class="val">${rec.instansiPekerjaan}</div></div>
        <div></div>
        <div><div class="lbl">Alamat Email</div><div class="val">${rec.email}</div></div>
        <div><div class="lbl">Nomer Hp</div><div class="val">${rec.noHp}</div></div>
        <div><div class="lbl">Nomer Telpon</div><div class="val">${rec.noTelpon}</div></div>
        <div><div class="lbl">Tempat, Tanggal Lahir</div><div class="val">${rec.ttl}</div></div>
        <div><div class="lbl">Jenis Kelamin</div><div class="val">${rec.jenisKelamin}</div></div>
        <div></div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="section">
      <h2>Data Orang Tua / Wali Calon Mahasiswa</h2>
      <div class="grid-2">
        <div><div class="lbl">Nama Ibu</div><div class="val">${rec.namaIbu}</div></div>
        <div><div class="lbl">Nama Ayah</div><div class="val">${rec.namaAyah}</div></div>
        <div><div class="lbl">Alamat Ibu</div><div class="val">${rec.alamatIbu}</div></div>
        <div><div class="lbl">Alamat Ayah</div><div class="val">${rec.alamatAyah}</div></div>
        <div><div class="lbl">No. Telpon Ibu</div><div class="val">${rec.noTelponIbu}</div></div>
        <div><div class="lbl">No. Telpon Ayah</div><div class="val">${rec.noTelponAyah}</div></div>
        <div><div class="lbl">Pekerjaan Ibu</div><div class="val">${rec.pekerjaanIbu}</div></div>
        <div><div class="lbl">Pekerjaan Ayah</div><div class="val">${rec.pekerjaanAyah}</div></div>
        <div><div class="lbl">Penghasilan Ibu</div><div class="val">${rec.penghasilanIbu}</div></div>
        <div><div class="lbl">Penghasilan Ayah</div><div class="val">${rec.penghasilanAyah}</div></div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="section">
      <h2>Data Sekolah Calon Mahasiswa</h2>
      <div class="grid-3">
        <div><div class="lbl">NISN</div><div class="val">${rec.nisn}</div></div>
        <div><div class="lbl">Nama Sekolah</div><div class="val">${rec.namaSekolah}</div></div>
        <div><div class="lbl">NPSN</div><div class="val">${rec.npsn}</div></div>
        <div><div class="lbl">Jurusan</div><div class="val">${rec.jurusan}</div></div>
        <div><div class="lbl">Tahun Lulus</div><div class="val">${rec.tahunLulus}</div></div>
        <div><div class="lbl">Nilai Rata-rata</div><div class="val">${rec.nilaiRata}</div></div>
      </div>
    </div>
  </div>
`;

export const buildBuktiPendaftaranHtml = ({ records, gunakanKop, logoAbsUrl }) => {
  const cardsHtml =
    records.length > 0
      ? records.map((rec) => renderBuktiCardHtml(rec, gunakanKop, logoAbsUrl)).join('')
      : `<div class="card"><div class="empty-box">Tidak ada data pendaftar yang ditemukan untuk parameter yang dipilih.</div></div>`;

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Bukti Pendaftar</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; background: #ffffff; color: #1e293b; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
      .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 12px 32px; display: flex; justify-content: space-between; align-items: center; }
      .top-bar-title { font-size: 16px; color: #64748b; }
      .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 7px 14px; font-size: 13px; cursor: pointer; }
      .page-wrap { padding: 20px 16px; }
      .card { max-width: 780px; margin: 0 auto 24px auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 4px; padding: 28px 32px; page-break-after: always; }
      .card:last-child { page-break-after: auto; }
      .green-kop { background: #5cb83a; padding: 12px 18px; display: flex; align-items: center; gap: 14px; }
      .kop-logo-wrap { width: 62px; height: 62px; background: #ffffff; border-radius: 4px; padding: 3px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .kop-logo-wrap img { width: 100%; height: 100%; object-fit: contain; }
      .kop-name { font-size: 17px; font-weight: bold; color: #111827; }
      .kop-addr { font-size: 11px; color: #1f2937; margin-top: 2px; }
      .main-title { text-align: center; font-size: 17px; font-weight: bold; letter-spacing: 0.4px; margin: 18px 0 16px 0; color: #1f2937; }
      .summary-box { background: #f4f8fc; border: 1px solid #e2ecf5; border-radius: 3px; padding: 14px 16px; display: flex; gap: 18px; margin-bottom: 22px; }
      .photo-box { width: 112px; height: 142px; background: #cc1f1a; border: 2px solid #ffffff; box-shadow: 0 1px 3px rgba(0,0,0,0.12); display: flex; flex-direction: column; align-items: center; justify-content: center; color: #ffffff; flex-shrink: 0; }
      .photo-avatar { font-size: 28px; font-weight: bold; }
      .photo-label { font-size: 9px; opacity: 0.85; margin-top: 6px; letter-spacing: 0.5px; }
      .summary-grid { flex: 1; display: flex; flex-direction: column; gap: 10px; }
      .summary-row { padding-bottom: 8px; border-bottom: 1px solid #e2ecf5; }
      .summary-row:last-child { border-bottom: none; padding-bottom: 0; }
      .cols-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
      .cols-prodi { display: grid; grid-template-columns: 3fr 1fr; gap: 10px; }
      .section h2 { font-size: 14px; font-weight: bold; color: #1e293b; margin: 0 0 12px 0; }
      .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 16px; }
      .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 24px; }
      .lbl { font-size: 10px; color: #94a3b8; margin-bottom: 3px; }
      .val { font-size: 12px; color: #1e293b; font-weight: 500; line-height: 1.35; }
      .divider { border-top: 1px solid #e5e7eb; margin: 20px 0; }
      .empty-box { background: #fcf8e3; border: 1px solid #faebcc; color: #8a6d3b; text-align: center; padding: 14px; font-size: 12.5px; font-weight: bold; }
      .watermark { padding: 10px 24px; font-size: 9.5px; color: #475569; font-family: monospace; }
      @media print { .top-bar { display: none; } .page-wrap { padding: 0; } .card { border: none; margin: 0; max-width: 100%; } }
    </style>
  </head>
  <body>
    <div>
      <div class="top-bar">
        <div class="top-bar-title">Bukti Pendaftar</div>
        <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
      </div>
      <div class="page-wrap">${cardsHtml}</div>
    </div>
    <div class="watermark">
      Dicetak oleh: ${getActivePrinterRole()}, pada ${getBuktiPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_cetakformulir
    </div>
  </body>
  </html>`;
};

const TAILWIND_BG_TO_HEX = {
  'bg-stone-700': '#44403c',
  'bg-stone-600': '#57534e',
  'bg-emerald-800': '#065f46',
  'bg-teal-800': '#115e59',
  'bg-rose-800': '#9f1239',
  'bg-blue-900': '#1e3a8a',
  'bg-indigo-800': '#3730a3',
  'bg-sky-800': '#075985',
  'bg-sky-700': '#0369a1',
  'bg-amber-800': '#92400e',
  'bg-slate-700': '#334155',
};

const resolveAvatarHex = (warna) => TAILWIND_BG_TO_HEX[warna] || '#0369a1';

export const buildKartuUjianRecord = (normalizedItem) => {
  const sourceItem =
    basePendaftarList.find(
      (b) => b.id === normalizedItem.id || b.kode === normalizedItem.kode
    ) || basePendaftarList[0];
  const detail = buildPendaftarDetail(sourceItem);
  const f = detail.formData || {};
  const ruangList = getRuangList();
  const nilaiRows = buildInitialNilaiSeleksiRows();
  const matchedNilai = nilaiRows.filter(
    (r) => String(r.idPendaftar) === String(normalizedItem.kode)
  );

  const jadwalList = matchedNilai.map((item, idx) => {
    const ruang = ruangList[idx % Math.max(1, ruangList.length)]?.nama || 'Ruang 01';
    return {
      tanggal: `${String(10 + (idx % 12)).padStart(2, '0')} Des 2026`,
      ruang,
      materi: item.seleksi,
    };
  });

  const jalurHeader = [
    detail.jalurPendaftaran || normalizedItem.jalur,
    detail.gelombang || normalizedItem.gelombang,
    detail.sistemKuliah || normalizedItem.sistemKuliah,
  ]
    .filter(Boolean)
    .join(' ')
    .toUpperCase();

  const prodiList = (
    Array.isArray(sourceItem?.prodi) && sourceItem.prodi.length > 0
      ? sourceItem.prodi
      : [normalizedItem.prodi1].filter(Boolean)
  ).map((p) => stripJenjangProdi(p));

  return {
    kode: f.kodePendaftar || normalizedItem.kode,
    nama: f.nama || normalizedItem.nama,
    inisial:
      normalizedItem.inisial ||
      sourceItem?.inisial ||
      (normalizedItem.nama || 'PN').slice(0, 2).toUpperCase(),
    warna: normalizedItem.warna || sourceItem?.warna || 'bg-sky-700',
    isFoto: Boolean(sourceItem?.isFoto),
    jenisKelamin: f.jenisKelamin || normalizedItem.jenisKelamin || 'Laki-Laki',
    tanggalLahir: detail.tanggalLahirLabel || '12 Mei 2005',
    lokasiUjian: 'UIKA',
    jalurHeader,
    jadwalList,
    prodiList,
  };
};

export const buildKartuUjianHtml = ({ records, gunakanKop, logoAbsUrl }) => {
  const cardsHtml =
    records.length > 0
      ? records
          .map(
            (rec) => `
          <div class="card">
            ${
              gunakanKop
                ? `<div class="header-row">
                    <div class="header-col header-left">
                      <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                      <div class="h-bold">KARTU UJIAN MASUK PERGURUAN TINGGI</div>
                      <div class="h-bold">${rec.jalurHeader}</div>
                      <div class="h-reg">UNIVERSITAS IBN KHALDUN</div>
                      <div class="h-reg">KARTU TANDA PESERTA UJIAN</div>
                    </div>
                    <div class="header-col">
                      <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                      <div class="h-bold">UJIAN MASUK PERGURUAN TINGGI</div>
                      <div class="h-bold">${rec.jalurHeader}</div>
                      <div class="h-reg">UNIVERSITAS IBN KHALDUN</div>
                      <div class="h-reg">KARTU TANDA PESERTA UJIAN</div>
                    </div>
                  </div>`
                : ''
            }
            <div class="body-row">
              <div class="body-left">
                <div class="profile-card">
                  <div class="photo-wrap">
                    <div class="avatar-box" style="background:${resolveAvatarHex(rec.warna)};">
                      <div class="avatar-init">${rec.inisial}</div>
                      <div class="avatar-sub">${rec.isFoto ? 'FOTO PENDAFTAR' : 'PROFIL PENDAFTAR'}</div>
                    </div>
                  </div>
                  <table class="bio-tbl">
                    <tr><td class="lbl">Kode Pendaftar</td><td class="sep">:</td><td class="val"><strong>${rec.kode}</strong></td></tr>
                    <tr><td class="lbl">Nama</td><td class="sep">:</td><td class="val">${rec.nama}</td></tr>
                    <tr><td class="lbl">Jenis Kelamin</td><td class="sep">:</td><td class="val">${rec.jenisKelamin}</td></tr>
                    <tr><td class="lbl">Tanggal Lahir</td><td class="sep">:</td><td class="val">${rec.tanggalLahir}</td></tr>
                    <tr><td class="lbl">Lokasi Ujian</td><td class="sep">:</td><td class="val">${rec.lokasiUjian}</td></tr>
                  </table>
                </div>
              </div>
              <div class="body-right">
                <table class="jadwal-tbl">
                  <thead>
                    <tr><th colspan="3">Jadwal Ujian</th></tr>
                    <tr><th style="width:26%;">Tanggal</th><th style="width:27%;">Ruang</th><th>Materi Ujian</th></tr>
                  </thead>
                  ${
                    rec.jadwalList.length > 0
                      ? `<tbody>${rec.jadwalList
                          .map(
                            (j) =>
                              `<tr><td style="text-align:center;">${j.tanggal}</td><td style="text-align:center;">${j.ruang}</td><td>${j.materi}</td></tr>`
                          )
                          .join('')}</tbody>`
                      : ''
                  }
                </table>
                <div class="prodi-list">
                  <div>Pilihan Prodi Ujian :</div>
                  ${rec.prodiList
                    .map((p, idx) => `<div>Pilihan ${idx + 1}: ${p}</div>`)
                    .join('')}
                </div>
              </div>
            </div>
          </div>`
          )
          .join('')
      : `<div class="empty-box">Tidak ada data pendaftar yang ditemukan.</div>`;

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Laporan Kartu Ujian</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; background: #ffffff; color: #0f172a; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
      .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
      .top-bar-title { font-size: 17px; color: #64748b; }
      .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
      .page-wrap { padding: 28px 16px; }
      .card { max-width: 780px; margin: 0 auto 24px auto; border: 1px solid #0f172a; background: #ffffff; }
      .header-row { display: grid; grid-template-columns: 1fr 1fr; background: #f4f6f9; border-bottom: 1px solid #0f172a; }
      .header-col { padding: 12px 14px; text-align: center; }
      .header-left { border-right: 1px solid #0f172a; }
      .header-col img { width: 46px; height: 46px; object-fit: contain; margin-bottom: 4px; }
      .h-bold { font-size: 11px; font-weight: bold; text-transform: uppercase; line-height: 1.3; }
      .h-reg { font-size: 11px; text-transform: uppercase; line-height: 1.3; }
      .body-row { display: grid; grid-template-columns: 1fr 1fr; }
      .body-left { padding: 14px; border-right: 1px solid #0f172a; display: flex; justify-content: center; align-items: flex-start; }
      .profile-card { width: 235px; border: 1px solid #0f172a; }
      .photo-wrap { padding: 8px; border-bottom: 1px solid #0f172a; display: flex; justify-content: center; }
      .avatar-box { width: 126px; height: 154px; color: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .avatar-init { font-size: 40px; font-weight: bold; }
      .avatar-sub { font-size: 9px; letter-spacing: 0.8px; opacity: 0.85; margin-top: 4px; }
      .bio-tbl { width: 100%; border-collapse: collapse; font-size: 11px; }
      .bio-tbl td { padding: 4px 6px; border-top: 1px solid #0f172a; }
      .bio-tbl tr:first-child td { border-top: none; }
      .bio-tbl .lbl { border-right: 1px solid #0f172a; white-space: nowrap; }
      .bio-tbl .sep { border-right: 1px solid #0f172a; text-align: center; width: 14px; }
      .body-right { padding: 16px; font-size: 11.5px; }
      .jadwal-tbl { width: 100%; border-collapse: collapse; border: 1px solid #0f172a; margin-bottom: 20px; }
      .jadwal-tbl th, .jadwal-tbl td { border: 1px solid #0f172a; padding: 6px 8px; }
      .jadwal-tbl th { background: #a6a6a6; text-align: center; font-weight: bold; }
      .prodi-list { line-height: 1.6; }
      .empty-box { max-width: 780px; margin: 0 auto; background: #fcf8e3; border: 1px solid #faebcc; color: #8a6d3b; text-align: center; padding: 14px; font-weight: bold; font-size: 13px; }
      .watermark { padding: 12px 24px; font-size: 9px; color: #64748b; font-family: monospace; }
      @media print { .top-bar { display: none; } .page-wrap { padding: 8mm; } }
    </style>
  </head>
  <body>
    <div>
      <div class="top-bar">
        <div class="top-bar-title">Laporan Kartu Ujian</div>
        <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
      </div>
      <div class="page-wrap">${cardsHtml}</div>
    </div>
    <div class="watermark">
      Dicetak oleh: ${getActivePrinterRole()}, pada ${getBuktiPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_kartuujian
    </div>
  </body>
  </html>`;
};

const inferFakultasFromProdi = (prodiName = '') => {
  const target = prodiName.trim().toLowerCase();
  let currentFac = 'Fakultas Ekonomi dan Bisnis';
  for (const item of SELEKSI_PRODI_DITERIMA_TREE) {
    if (item.startsWith('-- ') && !item.startsWith('--- ')) {
      currentFac = item.replace(/^--\s*/, '').trim();
    } else if (item.startsWith('--- ')) {
      const clean = item.replace(/^---\s*/, '').trim().toLowerCase();
      if (clean === target || clean.includes(target) || target.includes(clean)) {
        return currentFac;
      }
    }
  }
  return currentFac;
};

const DEKAN_BY_FAKULTAS = {
  'Fakultas Ekonomi dan Bisnis': { nama: 'Immas Nurhayati', nip: '0416047301' },
  'Fakultas Teknik dan Sains': { nama: 'FERIL HARIATI', nip: '0405047301' },
  'Fakultas Keguruan dan Ilmu Pendidikan': { nama: 'Dr. H. Dedi Supriadi, M.Pd', nip: '0412057201' },
  'Fakultas Hukum': { nama: 'Dr. H. M. Zaki Mubarak, S.H., M.H.', nip: '0418067101' },
  'Fakultas Agama Islam': { nama: 'Dr. H. Koko Adya Winata, M.Pd.I', nip: '0411037401' },
  'Fakultas Ilmu Kesehatan': { nama: 'Dr. Siti Khodijah Parinduri, M.K.M', nip: '0421087501' },
  'Sekolah Pascasarjana': { nama: 'Prof. Dr. H. Ending Bahruddin, M.Ag', nip: '0409026801' },
};

export const buildKtmRecord = (normalizedItem, berlakuSampai = '') => {
  const sourceItem =
    basePendaftarList.find(
      (b) => b.id === normalizedItem.id || b.kode === normalizedItem.kode
    ) || basePendaftarList[0];
  const detail = buildPendaftarDetail(sourceItem);
  const f = detail.formData || {};
  const prodiRaw =
    normalizedItem.prodiDiterima && normalizedItem.prodiDiterima !== '-'
      ? normalizedItem.prodiDiterima
      : normalizedItem.prodi1 || sourceItem?.prodi?.[0] || 'S1 - Manajemen';
  const fakultas = inferFakultasFromProdi(prodiRaw);
  const dekan = DEKAN_BY_FAKULTAS[fakultas] || DEKAN_BY_FAKULTAS['Fakultas Ekonomi dan Bisnis'];
  const yearNum = Number((normalizedItem.periode || '2026').slice(0, 4)) || 2026;
  const tahunAkademik = `${yearNum}/${yearNum + 1}`;
  const tanggalCetak = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  let berlakuText = 'Berlaku selama menjadi mahasiswa';
  if (berlakuSampai) {
    const parsedDate = new Date(berlakuSampai);
    if (!Number.isNaN(parsedDate.getTime())) {
      berlakuText = `Berlaku s/d ${parsedDate.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })}`;
    }
  }

  const fallbackNim = `261106${String(normalizedItem.kode || '00001').slice(-6).padStart(6, '0')}`;

  return {
    kode: f.kodePendaftar || normalizedItem.kode,
    nama: f.nama || normalizedItem.nama,
    nim: normalizedItem.nim && normalizedItem.nim !== '-' ? normalizedItem.nim : fallbackNim,
    inisial:
      normalizedItem.inisial ||
      sourceItem?.inisial ||
      (normalizedItem.nama || 'PN').slice(0, 2).toUpperCase(),
    warna: normalizedItem.warna || sourceItem?.warna || 'bg-sky-700',
    isFoto: Boolean(sourceItem?.isFoto),
    ttl: `${(f.tempatLahir || 'BOGOR').toUpperCase()}, ${detail.tanggalLahirLabel || '23 September 2004'}`,
    alamat: f.alamat || f.kota || normalizedItem.kota || 'Bogor',
    fakultas,
    fakultasUpper: fakultas.toUpperCase(),
    prodiClean: stripJenjangProdi(prodiRaw),
    tahunAkademik,
    noHp: f.noHp || normalizedItem.telepon || '-',
    berlakuText,
    tanggalCetak,
    pejabatNama: dekan.nama,
    pejabatNip: dekan.nip,
  };
};

export const buildKtmHtml = ({ records = [], gunakanKop = true, logoAbsUrl = '' }) => {
  const isError = records.length === 0;
  const docTitle = isError ? 'errorktm' : 'rep_ktm';
  const bodyHtml = isError
    ? `<div class="ktm-empty">Data tidak ditemukan</div>`
    : records
        .map(
          (rec) => `
          <div class="ktm-card ktm-back">
            <div>
              <h2>IDENTITAS PEMEGANG KARTU</h2>
              <table class="bio">
                <tr><td class="lbl">Nama</td><td class="sep">:</td><td>${rec.nama}</td></tr>
                <tr><td class="lbl">N I M</td><td class="sep">:</td><td>${rec.nim}</td></tr>
                <tr><td class="lbl">Tempat, Tgl. Lahir</td><td class="sep">:</td><td>${rec.ttl}</td></tr>
                <tr><td class="lbl">Alamat</td><td class="sep">:</td><td>${rec.alamat}</td></tr>
                <tr><td class="lbl">Jurusan</td><td class="sep">:</td><td>${rec.fakultas}</td></tr>
                <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td>${rec.prodiClean}</td></tr>
                <tr><td class="lbl">Tahun Akademik</td><td class="sep">:</td><td>${rec.tahunAkademik}</td></tr>
                <tr><td class="lbl">HP</td><td class="sep">:</td><td>${rec.noHp}</td></tr>
              </table>
            </div>
            <div>
              <div class="ttd">Tanda Tangan</div>
              <div class="back-foot"><span>${rec.berlakuText}</span><span>${rec.nama}</span></div>
            </div>
          </div>
          <div class="ktm-card ktm-front">
            <div class="front-inner">
              ${
                gunakanKop
                  ? `<div class="kop">
                      <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                      <div class="kop-txt">
                        <div class="u-name">UNIVERSITAS IBN KHALDUN</div>
                        <div class="f-name">${rec.fakultasUpper}</div>
                        <div class="addr">Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</div>
                        <div class="addr">Telp. 0251-8356884 Fax</div>
                      </div>
                    </div>`
                  : ''
              }
              <div class="banner">KARTU MAHASISWA</div>
              <div class="mid">
                <div class="photo-col">
                  <div class="avatar" style="background:${resolveAvatarHex(rec.warna)};">
                    <div class="init">${rec.inisial}</div>
                    <div class="sub">${rec.isFoto ? 'FOTO MHS' : 'PROFIL MHS'}</div>
                  </div>
                  <div class="m-name">${rec.nama}</div>
                  <div class="m-nim">NIM : ${rec.nim}</div>
                </div>
                <div class="sign-col">
                  <div>Bogor, ${rec.tanggalCetak}</div>
                  <div style="height:44px;"></div>
                  <div class="pejabat">${rec.pejabatNama}</div>
                  <div>NIP. ${rec.pejabatNip}</div>
                </div>
              </div>
              <div class="foot-bar">Bawalah selalu kartu ini dalam menghadiri setiap kegiatan Akademik</div>
            </div>
          </div>`
        )
        .join('');

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>${docTitle}</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #323639; color: #e2e8f0; min-height: 100vh; }
      .bar { height: 50px; background: #2a2d30; border-bottom: 1px solid #181a1c; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; }
      .bar-title { font-size: 14px; font-weight: 500; color: #f1f5f9; }
      .btn { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 7px 14px; font-size: 12.5px; cursor: pointer; }
      .canvas { padding: 32px 16px; display: flex; flex-direction: column; align-items: center; gap: 20px; }
      .ktm-empty { width: 460px; height: 290px; background: #ffffff; color: #111827; display: flex; align-items: center; justify-content: center; font-size: 15px; box-shadow: 0 12px 30px rgba(0,0,0,0.45); }
      .ktm-card { width: 460px; min-height: 292px; box-shadow: 0 12px 30px rgba(0,0,0,0.45); color: #0f172a; }
      .ktm-back { background: #f3fcff; border: 1px solid #cbd5e1; padding: 16px 20px; display: flex; flex-direction: column; justify-content: space-between; }
      .ktm-back h2 { margin: 0 0 10px 0; text-align: center; font-size: 15px; color: #008000; }
      .bio { width: 100%; border-collapse: collapse; font-size: 11px; line-height: 1.5; }
      .bio .lbl { width: 122px; }
      .bio .sep { width: 12px; }
      .ttd { text-align: right; padding-right: 44px; font-size: 11px; margin: 10px 0 22px 0; }
      .back-foot { display: flex; justify-content: space-between; font-size: 10.5px; }
      .ktm-front { background: #ffffff; border: 1px solid #94a3b8; padding: 6px; }
      .front-inner { border: 1px solid #64748b; background: #f8fdfb; min-height: 278px; display: flex; flex-direction: column; justify-content: space-between; }
      .kop { display: flex; align-items: center; gap: 10px; padding: 8px 12px 6px 12px; }
      .kop img { width: 46px; height: 46px; object-fit: contain; }
      .kop-txt { flex: 1; text-align: center; padding-right: 28px; line-height: 1.25; }
      .u-name { font-size: 13px; font-weight: bold; }
      .f-name { font-size: 11.5px; font-weight: bold; }
      .addr { font-size: 8.5px; color: #334155; }
      .banner { background: #008000; color: #ffffff; text-align: center; font-weight: bold; font-size: 15px; padding: 4px 0; letter-spacing: 0.6px; }
      .mid { display: flex; justify-content: space-between; align-items: flex-end; padding: 12px 24px; }
      .photo-col { text-align: center; }
      .avatar { width: 86px; height: 104px; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 0 auto 6px auto; }
      .avatar .init { font-size: 28px; font-weight: bold; }
      .avatar .sub { font-size: 7px; opacity: 0.85; margin-top: 2px; }
      .m-name { font-size: 10.5px; font-weight: bold; }
      .m-nim { font-size: 10px; margin-top: 2px; }
      .sign-col { text-align: center; font-size: 10px; padding-right: 8px; }
      .pejabat { font-weight: bold; text-decoration: underline; }
      .foot-bar { background: #008000; color: #ffffff; text-align: center; font-size: 9.5px; padding: 4px 8px; }
      @media print { body { background: #fff; } .bar { display: none; } .ktm-card, .ktm-empty { box-shadow: none; } }
    </style>
  </head>
  <body>
    <div class="bar">
      <div class="bar-title">${docTitle}</div>
      <button class="btn" onclick="window.print()">&#128424; Cetak</button>
    </div>
    <div class="canvas">${bodyHtml}</div>
  </body>
  </html>`;
};

const formatNominalId = (num) =>
  `${Number(num || 0).toLocaleString('id-ID')},00`;

export const buildLoaRecord = (normalizedItem) => {
  const sourceItem =
    basePendaftarList.find(
      (b) => b.id === normalizedItem.id || b.kode === normalizedItem.kode
    ) || basePendaftarList[0];
  const detail = buildPendaftarDetail(sourceItem);
  const f = detail.formData || {};
  const [yearStr = '2026', semStr = 'Genap'] = (normalizedItem.periode || '2026 Genap').split(' ');
  const yearNum = Number(yearStr) || 2026;
  const tahunAkademikLabel = `${yearNum - 1}/${yearNum} ${semStr}`;
  const prodiRaw =
    normalizedItem.prodiDiterima && normalizedItem.prodiDiterima !== '-'
      ? normalizedItem.prodiDiterima
      : normalizedItem.prodi1 || sourceItem?.prodi?.[0] || 'S1 - Bisnis Digital';
  const prodiDisplay = stripJenjangProdi(prodiRaw);
  const jalurUpper = (normalizedItem.jalur || '').toUpperCase();
  const statuses = normalizedItem.statuses || [];
  const isPaidAll =
    statuses.includes('Sudah Daftar Ulang') || statuses.includes('Sudah Memiliki NIM');
  // Jalur beasiswa/PPG/prestasi tidak menampilkan rincian tagihan biaya kuliah (sesuai Gambar 6 SIAKAD)
  const isBebasTagihan =
    jalurUpper.includes('PPG') ||
    jalurUpper.includes('KIP') ||
    jalurUpper.includes('PRESTASI') ||
    jalurUpper.includes('DISABILITAS');
  const hasPembayaran = !isBebasTagihan;

  const rawTagihan = [
    { nama: 'Formulir', jatuhTempo: `31 Jul ${yearNum}, 23:59 WIB`, nominal: 400000, alwaysPaid: true },
    { nama: 'UPM (Uang Pembinaan Mahasiswa)', jatuhTempo: '', nominal: 200000 },
    { nama: "Ta'aruf", jatuhTempo: '', nominal: 1000000 },
    { nama: 'Wakaf Masjid Ibn Khaldun', jatuhTempo: '', nominal: 500000 },
    { nama: 'SPP', jatuhTempo: '', nominal: 2500000 },
    { nama: 'Sumbangan Fasilitas', jatuhTempo: '', nominal: 1000000 },
    { nama: 'Uang Gedung Tahap 1', jatuhTempo: '', nominal: 2000000 },
    { nama: 'Uang Gedung Tahap 2', jatuhTempo: '', nominal: 2000000 },
    { nama: 'SKS Semester 1', jatuhTempo: '', nominal: 800000 },
    { nama: 'Ujian Akhir Semester', jatuhTempo: '', nominal: 800000 },
  ];

  const tagihanList = hasPembayaran
    ? rawTagihan.map((t) => {
        const lunas = isPaidAll || Boolean(t.alwaysPaid);
        return {
          nama: t.nama,
          jatuhTempo: t.jatuhTempo,
          nominalTagihan: formatNominalId(t.nominal),
          nominalPotongan: '0,00',
          nominalBayar: lunas ? formatNominalId(t.nominal) : '0,00',
          status: lunas ? 'Lunas' : 'Belum Lunas',
          bayarValue: lunas ? t.nominal : 0,
        };
      })
    : [];

  const totalBayarNum = tagihanList.reduce((acc, r) => acc + r.bayarValue, 0);
  const tanggalCetak = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return {
    kode: f.kodePendaftar || normalizedItem.kode,
    nama: f.nama || normalizedItem.nama,
    jalur: normalizedItem.jalur || 'SELEKSI MANDIRI',
    gelombang: normalizedItem.gelombang || 'Gelombang 1',
    sistemKuliah: normalizedItem.sistemKuliah || 'Reguler',
    tahunAkademikLabel,
    prodiDisplay,
    jadwalDaftarUlang: `1 Agustus ${yearNum} s/d 30 September ${yearNum}`,
    hasPembayaran,
    tagihanList,
    totalBayar: formatNominalId(totalBayarNum),
    tanggalCetak,
  };
};

export const buildLoaHtml = ({ records = [], gunakanKop = true, logoAbsUrl = '' }) => {
  const lettersHtml =
    records.length === 0
      ? `<div style="max-width:780px;margin:0 auto;background:#fcf8e3;border:1px solid #faebcc;color:#8a6d3b;text-align:center;padding:12px 16px;font-size:13px;font-weight:bold;">Tidak ada data yang ditemukan</div>`
      : records
    .map(
      (rec) => `
      <article class="letter">
        ${
          gunakanKop
            ? `<div class="kop">
                <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                <div class="kop-text">
                  <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
                  <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
                  <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
                </div>
              </div>
              <div class="double-line"></div>`
            : ''
        }
        <div class="title-wrap">
          <h1>Letter of Acceptance (LoA)</h1>
          <div class="no-surat">NO : ${rec.kode}</div>
        </div>
        <p><strong>Perihal :</strong> Penerimaan Mahasiswa Baru Tahun Akademik ${rec.tahunAkademikLabel}</p>
        <p style="margin-bottom:10px;">Kepada Penerima.<br/><strong>${rec.nama}</strong></p>
        <p class="indent">
          Berdasarkan hasil seleksi penerimaan mahasiswa baru jalur ${rec.jalur} ${rec.gelombang}, sistem kuliah ${rec.sistemKuliah}, dengan hasil , Anda telah dinyatakan <strong>LULUS</strong> sebagai mahasiswa baru pada tahun akademik ${rec.tahunAkademikLabel}. Dengan keterangan sebagai berikut:
        </p>
        <table class="info-tbl">
          <tr><td style="width:115px;">Nama</td><td style="width:14px;">:</td><td>${rec.nama}</td></tr>
          <tr><td>Kode Pendaftar</td><td>:</td><td>${rec.kode}</td></tr>
          <tr><td>Program Studi</td><td>:</td><td>${rec.prodiDisplay}</td></tr>
        </table>
        ${
          rec.hasPembayaran && rec.tagihanList.length > 0
            ? `<p class="indent">
                Selanjutnya Saudara/i diwajibkan untuk melakukan proses daftar ulang yang akan dilaksanakan pada tanggal <strong>${rec.jadwalDaftarUlang}</strong>. Untuk informasi lebih lanjut silahkan hubungi bagian Administrasi.
              </p>
              <p>Berikut kami lampirkan rincian biaya kuliah. Apabila terdapat tagihan yang belum lunas, harap diselesaikan sebelum jatuh tempo.</p>
              <table class="fee-tbl">
                <thead>
                  <tr>
                    <th>Tagihan</th>
                    <th style="width:135px;">Tanggal Jatuh Tempo</th>
                    <th style="width:115px;">Nominal Tagihan</th>
                    <th style="width:100px;">Nominal Potongan</th>
                    <th style="width:115px;">Nominal Bayar</th>
                    <th style="width:110px;">Status Pembayaran</th>
                  </tr>
                </thead>
                <tbody>
                  ${rec.tagihanList
                    .map(
                      (r) =>
                        `<tr><td>${r.nama}</td><td>${r.jatuhTempo}</td><td style="text-align:right;">${r.nominalTagihan}</td><td style="text-align:right;">${r.nominalPotongan}</td><td style="text-align:right;">${r.nominalBayar}</td><td style="text-align:center;">${r.status}</td></tr>`
                    )
                    .join('')}
                  <tr style="font-weight:bold;">
                    <td colspan="4">Total</td>
                    <td style="text-align:right;">${rec.totalBayar}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>`
            : ''
        }
        <p class="indent">
          Demikian surat ini, atas perhatian dan kerjasamanya kami ucapkan terima kasih atas kepercayaan saudara/i dalam memilih Universitas Ibn Khaldun sebagai tempat menuntut ilmu.
        </p>
        <div class="sign-wrap">
          <div class="sign-box">
            <div>Bogor, ${rec.tanggalCetak}</div>
            <div>Wakil Rektor Bidang Akademik</div>
            <div style="height:46px;"></div>
            <div>Prof.Dr Hj. Maemunah Sa'diyah, S. Ag., M. Ag</div>
            <div>NIDN. 0329116803</div>
          </div>
        </div>
      </article>`
    )
    .join('');

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Laporan Letter of Acceptance (LoA)</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; color: #0f172a; background: #ffffff; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
      .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
      .top-bar-title { font-size: 17px; color: #64748b; }
      .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
      .wrap { padding: 24px 16px; }
      .letter { max-width: 780px; margin: 0 auto 40px auto; font-size: 12px; line-height: 1.6; page-break-after: always; }
      .letter:last-child { page-break-after: auto; }
      .kop { display: flex; align-items: center; padding-bottom: 12px; }
      .kop img { width: 82px; height: 82px; object-fit: contain; margin-left: 8px; margin-right: 16px; }
      .kop-text { flex: 1; text-align: center; padding-right: 82px; }
      .kop-text h2 { margin: 0; font-size: 20px; font-weight: bold; text-transform: uppercase; }
      .kop-text p { margin: 3px 0 0 0; font-size: 12px; color: #334155; }
      .double-line { border-top: 2px solid #64748b; border-bottom: 1px solid #64748b; height: 4px; margin-bottom: 20px; }
      .title-wrap { text-align: center; margin-bottom: 24px; }
      .title-wrap h1 { margin: 0; font-size: 16px; text-decoration: underline; text-underline-offset: 4px; }
      .no-surat { font-size: 11.5px; color: #334155; margin-top: 6px; }
      p { margin: 0 0 10px 0; text-align: justify; }
      .indent { text-indent: 38px; }
      .info-tbl { border-collapse: collapse; margin: 8px 0 14px 0; font-size: 12px; }
      .info-tbl td { padding: 2px 2px; vertical-align: top; }
      .fee-tbl { width: 100%; border-collapse: collapse; font-size: 11.5px; margin: 10px 0 16px 0; }
      .fee-tbl th, .fee-tbl td { border: 1px solid #1e293b; padding: 5px 8px; }
      .fee-tbl th { text-align: center; font-weight: bold; }
      .sign-wrap { display: flex; justify-content: flex-end; margin-top: 28px; }
      .sign-box { text-align: right; font-size: 12px; line-height: 1.45; }
      .watermark { padding: 12px 24px; font-size: 9px; color: #64748b; font-family: monospace; }
      @media print { .top-bar { display: none; } .wrap { padding: 8mm; } }
    </style>
  </head>
  <body>
    <div>
      <div class="top-bar">
        <div class="top-bar-title">Laporan Letter of Acceptance (LoA)</div>
        <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
      </div>
      <div class="wrap">${lettersHtml}</div>
    </div>
    <div class="watermark">
      Dicetak oleh: ${getActivePrinterRole()}, pada ${getBuktiPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_loa
    </div>
  </body>
  </html>`;
};

export const buildSuratPernyataanRecord = (normalizedItem) => {
  const sourceItem =
    basePendaftarList.find(
      (b) => b.id === normalizedItem.id || b.kode === normalizedItem.kode
    ) || basePendaftarList[0];
  const detail = buildPendaftarDetail(sourceItem);
  const f = detail.formData || {};
  const prodiRaw =
    normalizedItem.prodiDiterima && normalizedItem.prodiDiterima !== '-'
      ? normalizedItem.prodiDiterima
      : normalizedItem.prodi1 || sourceItem?.prodi?.[0] || 'S1 - Bisnis Digital';
  const prodiDisplay = stripJenjangProdi(prodiRaw);
  const tanggalCetak = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return {
    kode: f.kodePendaftar || normalizedItem.kode,
    nama: (f.nama || normalizedItem.nama || '').toUpperCase(),
    ttl: `${f.tempatLahir || 'Kota Bogor'}, ${detail.tanggalLahirLabel || '26 November 2007'}`,
    alamat: (f.alamat || f.kota || normalizedItem.kota || 'Kota Bogor').toUpperCase(),
    prodiDisplay,
    email: f.email || normalizedItem.email || '-',
    noHp: f.noHp || normalizedItem.telepon || '-',
    tanggalCetak,
  };
};

export const buildSuratPernyataanHtml = ({ records = [], gunakanKop = true, logoAbsUrl = '' }) => {
  const lettersHtml =
    records.length === 0
      ? `<div style="max-width:780px;margin:0 auto;background:#fcf8e3;border:1px solid #faebcc;color:#8a6d3b;text-align:center;padding:12px 16px;font-size:13px;font-weight:bold;">Tidak ada data yang ditemukan</div>`
      : records
          .map(
            (rec) => `
      <article class="letter">
        ${
          gunakanKop
            ? `<div class="kop">
                <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                <div class="kop-text">
                  <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
                  <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
                  <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
                </div>
              </div>
              <div class="double-line"></div>`
            : ''
        }
        <h1 class="doc-title">Surat Pernyataan Mahasiswa Baru</h1>
        <p>Yang bertanda tangan dibawah ini saya :</p>
        <table class="bio-tbl">
          <tr><td class="lbl">Nama Lengkap</td><td class="sep">:</td><td>${rec.nama}</td></tr>
          <tr><td class="lbl">Kode Pendaftar</td><td class="sep">:</td><td>${rec.kode}</td></tr>
          <tr><td class="lbl">Tempat, Tanggal Lahir</td><td class="sep">:</td><td>${rec.ttl}</td></tr>
          <tr><td class="lbl">Alamat</td><td class="sep">:</td><td>${rec.alamat}</td></tr>
          <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td>${rec.prodiDisplay}</td></tr>
          <tr><td class="lbl">Email</td><td class="sep">:</td><td>${rec.email}</td></tr>
          <tr><td class="lbl">No. Handphone</td><td class="sep">:</td><td>${rec.noHp}</td></tr>
        </table>
        <p>Dengan ini saya menyatakan :</p>
        <ol class="points">
          <li>Bersedia mematuhi semua ketentuan administrasi sebagaimana yang ditentukan oleh Universitas Ibn Khaldun</li>
          <li>Bersedia mematuhi semua peraturan disiplin, tata tertib dan etika mahasiswa di lingkungan Universitas Ibn Khaldun</li>
          <li>Bersedia mematuhi segala ketentuan berkenaan dengan hak dan kewajiban sebagai mahasiswa Universitas Ibn Khaldun</li>
          <li>Bersedia menjaga nama baik almamater Universitas Ibn Khaldun</li>
        </ol>
        <p>Demikian surat pernyataan ini dibuat dengan sesungguhnya tanpa ada paksaan dari pihak manapun, untuk dapat dipergunakan sebagaimana mestinya.</p>
        <div class="sign-wrap">
          <div class="sign-box">
            <div>Bogor, ${rec.tanggalCetak}</div>
            <div>yang Menyatakan,</div>
            <div style="height:78px;"></div>
            <div style="font-weight:bold;">${rec.nama}</div>
          </div>
        </div>
      </article>`
          )
          .join('');

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Laporan Surat Pernyataan Mahasiswa Baru</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; background: #ffffff; color: #0f172a; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
      .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
      .top-bar-title { font-size: 17px; color: #64748b; }
      .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
      .wrap { padding: 24px 16px; }
      .letter { max-width: 780px; margin: 0 auto 48px auto; font-size: 12.5px; line-height: 1.65; page-break-after: always; }
      .kop { display: flex; align-items: center; gap: 16px; padding-bottom: 10px; }
      .kop img { width: 82px; height: 82px; object-fit: contain; margin-left: 8px; }
      .kop-text { flex: 1; text-align: center; padding-right: 60px; }
      .kop-text h2 { margin: 0; font-size: 20px; letter-spacing: 0.4px; }
      .kop-text p { margin: 2px 0 0 0; font-size: 11.5px; color: #334155; }
      .double-line { border-top: 2px solid #64748b; border-bottom: 1px solid #64748b; height: 4px; margin-bottom: 22px; }
      .doc-title { text-align: center; font-size: 21px; font-weight: bold; margin: 0 0 24px 0; }
      p { margin: 0 0 12px 0; }
      .bio-tbl { width: 100%; border-collapse: collapse; margin: 0 0 16px 0; font-size: 12.5px; }
      .bio-tbl td { padding: 2px 2px; vertical-align: top; }
      .bio-tbl .lbl { width: 165px; }
      .bio-tbl .sep { width: 14px; }
      .points { margin: 0 0 16px 0; padding-left: 20px; }
      .points li { margin-bottom: 4px; }
      .sign-wrap { display: flex; justify-content: flex-end; margin-top: 28px; padding-right: 48px; }
      .sign-box { width: 220px; text-align: left; font-size: 12.5px; line-height: 1.6; }
      .watermark { padding: 12px 24px; font-size: 9px; color: #64748b; font-family: monospace; }
      @media print { .top-bar { display: none; } .wrap { padding: 8mm; } }
    </style>
  </head>
  <body>
    <div>
      <div class="top-bar">
        <div class="top-bar-title">Laporan Surat Pernyataan Mahasiswa Baru</div>
        <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
      </div>
      <div class="wrap">${lettersHtml}</div>
    </div>
    <div class="watermark">
      Dicetak oleh: ${getActivePrinterRole()}, pada ${getBuktiPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_pernyataan
    </div>
  </body>
  </html>`;
};

export const buildKuesionerPendaftarRecord = (normalizedItem, idx = 0) => {
  const allQuestions = getKuesionerList();
  const preferredIds = ['11', '12', '14', '13', '15'];
  const picked = preferredIds
    .map((id) => allQuestions.find((q) => String(q.id) === id || String(q.kode) === id))
    .filter(Boolean);
  const questions = picked.length > 0 ? picked : allQuestions.slice(0, 5);
  const seed = Number(String(normalizedItem.kode || idx).slice(-4)) || idx;

  const items = questions.map((q, qIdx) => {
    const opts = Array.isArray(q.jawaban) ? q.jawaban : [];
    const ans =
      opts.length > 0
        ? opts[(seed + qIdx) % opts.length]?.nama || '-'
        : 'Sangat Puas';
    return {
      pertanyaan: q.nama,
      jawaban: ans,
    };
  });

  return {
    kode: normalizedItem.kode,
    nama: (normalizedItem.nama || '').toUpperCase(),
    items,
  };
};

export const buildKuesionerPendaftarHtml = ({
  records = [],
  metaGrid = { left: [], right: [] },
  gunakanKop = true,
  logoAbsUrl = '',
}) => {
  const leftMetaHtml = (metaGrid?.left || [])
    .map(
      (m) =>
        `<tr><td style="width:160px;padding:2px 4px;">${m.label}</td><td style="padding:2px 6px;">:</td><td style="padding:2px 4px;">${m.value}</td></tr>`
    )
    .join('');
  const rightMetaHtml = (metaGrid?.right || [])
    .map(
      (m) =>
        `<tr><td style="width:160px;padding:2px 4px;">${m.label}</td><td style="padding:2px 6px;">:</td><td style="padding:2px 4px;">${m.value}</td></tr>`
    )
    .join('');

  const bodyHtml =
    records.length === 0
      ? `<div class="empty-banner">Tidak ada data yang ditemukan</div>`
      : `
        <h1 class="doc-title">LAPORAN DAFTAR KUESIONER PENDAFTAR</h1>
        <div class="meta-wrap">
          <table>${leftMetaHtml}</table>
          <table>${rightMetaHtml}</table>
        </div>
        <table class="data-tbl">
          <thead>
            <tr>
              <th style="width:38px;">No</th>
              <th style="width:96px;">Kode Pendaftar</th>
              <th style="width:180px;">Nama Pendaftar</th>
              <th>Pertanyaan</th>
              <th style="width:170px;">Jawaban</th>
            </tr>
          </thead>
          <tbody>
            ${records
              .map((rec, rIdx) =>
                rec.items
                  .map(
                    (qa, qIdx) => `
                  <tr>
                    ${
                      qIdx === 0
                        ? `<td rowspan="${rec.items.length}" style="text-align:center;">${rIdx + 1}</td>
                           <td rowspan="${rec.items.length}" style="text-align:center;">${rec.kode}</td>
                           <td rowspan="${rec.items.length}">${rec.nama}</td>`
                        : ''
                    }
                    <td>${qa.pertanyaan}</td>
                    <td>${qa.jawaban}</td>
                  </tr>`
                  )
                  .join('')
              )
              .join('')}
          </tbody>
        </table>`;

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Laporan Daftar Kuesioner Pendaftar</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; background: #ffffff; color: #0f172a; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
      .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
      .top-bar-title { font-size: 17px; color: #64748b; }
      .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
      .wrap { max-width: 980px; margin: 0 auto; padding: 24px 20px; width: 100%; }
      .kop { display: flex; align-items: center; gap: 16px; padding-bottom: 10px; }
      .kop img { width: 82px; height: 82px; object-fit: contain; margin-left: 8px; }
      .kop-text { flex: 1; text-align: center; padding-right: 60px; }
      .kop-text h2 { margin: 0; font-size: 20px; letter-spacing: 0.4px; }
      .kop-text p { margin: 2px 0 0 0; font-size: 11.5px; color: #334155; }
      .double-line { border-top: 2px solid #64748b; border-bottom: 1px solid #64748b; height: 4px; margin-bottom: 14px; }
      .empty-banner { background: #fcf8e3; border: 1px solid #faebcc; color: #8a6d3b; text-align: center; padding: 14px; font-size: 13px; font-weight: bold; border-radius: 2px; }
      .doc-title { text-align: center; font-size: 14px; font-weight: bold; margin: 14px 0 18px 0; text-transform: uppercase; }
      .meta-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 12px; margin-bottom: 16px; }
      .meta-wrap table { border-collapse: collapse; }
      .data-tbl { width: 100%; border-collapse: collapse; font-size: 12px; }
      .data-tbl th, .data-tbl td { border: 1px solid #334155; padding: 6px 8px; vertical-align: top; }
      .data-tbl th { text-align: center; font-weight: bold; }
      .watermark { padding: 12px 24px; font-size: 9px; color: #64748b; font-family: monospace; }
      @media print { .top-bar { display: none; } .wrap { padding: 8mm; } }
    </style>
  </head>
  <body>
    <div>
      <div class="top-bar">
        <div class="top-bar-title">Laporan Daftar Kuesioner Pendaftar</div>
        <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
      </div>
      <div class="wrap">
        ${
          gunakanKop
            ? `<div class="kop">
                <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                <div class="kop-text">
                  <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
                  <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
                  <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
                </div>
              </div>
              <div class="double-line"></div>`
            : ''
        }
        ${bodyHtml}
      </div>
    </div>
    <div class="watermark">
      Dicetak oleh: ${getActivePrinterRole()}, pada ${getBuktiPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_kuisionerpendaftar
    </div>
  </body>
  </html>`;
};

const PERSENTASE_KUESIONER_TEMPLATE = [
  {
    pertanyaan:
      'Melalui media sosial atau kegiatan apa Anda pertama kali mengetahui informasi tentang Penerimaan Mahasiswa Baru (PMB) Universitas Ibn Khaldun Bogor?',
    options: [
      { label: 'Instagram', weight: 0.4 },
      { label: 'Lainnya', weight: 0.366 },
      { label: 'Facebook', weight: 0.007 },
      { label: 'TikTok', weight: 0.104 },
      { label: 'YouTube', weight: 0.009 },
      { label: 'Website resmi Universitas Ibn Khaldun Bogor', weight: 0.027 },
      { label: 'Kegiatan promosi/event yang diadakan UIKA', weight: 0.006 },
      { label: 'Stand atau kunjungan UIKA ke sekolah', weight: 0.006 },
      { label: 'Guru/BK sekolah', weight: 0.006 },
      { label: 'Teman atau keluarga', weight: 0.069 },
    ],
  },
  {
    pertanyaan:
      'Siapa yang paling berpengaruh dalam keputusan Anda untuk mendaftar ke Universitas Ibn Khaldun Bogor',
    options: [
      { label: 'Orang Tua', weight: 0.846 },
      { label: 'Teman', weight: 0.081 },
      { label: 'Guru', weight: 0.059 },
      { label: 'Konsultan Pendidikan/Bimbel', weight: 0.014 },
    ],
  },
  {
    pertanyaan:
      'Bagaimana tingkat kepuasan Anda terhadap layanan PMB Universitas Ibn Khaldun Bogor melalui WhatsApp',
    options: [
      { label: 'Sangat Puas', weight: 0.404 },
      { label: 'Puas', weight: 0.448 },
      { label: 'Cukup Puas', weight: 0.143 },
      { label: 'Tidak Puas', weight: 0.005 },
    ],
  },
  {
    pertanyaan: 'Apakah Anda juga mendaftar di Perguruan Tinggi Swasta lain?',
    options: [
      { label: 'Ya', weight: 0.074 },
      { label: 'Tidak', weight: 0.926 },
    ],
  },
  {
    pertanyaan:
      'Bagaimana tingkat kepuasan Anda terhadap penggunaan Aplikasi PMB Universitas Ibn Khaldun Bogor',
    options: [
      { label: 'Sangat Puas', weight: 0.365 },
      { label: 'Puas', weight: 0.512 },
      { label: 'Cukup Puas', weight: 0.123 },
      { label: 'Tidak Puas', weight: 0 },
    ],
  },
];

const distributeCounts = (total, options, seedOffset = 0) => {
  if (total <= 0) {
    return options.map((o) => ({ label: o.label, jumlah: 0, persentase: '0' }));
  }
  const adjustedWeights = options.map((o, idx) => {
    if (o.weight <= 0) return 0;
    const jitter = 1 + ((((seedOffset + idx * 7) % 9) - 4) * 0.03);
    return Math.max(0.001, o.weight * jitter);
  });
  const weightSum = adjustedWeights.reduce((s, w) => s + w, 0) || 1;
  const counts = adjustedWeights.map((w) => Math.floor((total * w) / weightSum));
  let remainder = total - counts.reduce((s, c) => s + c, 0);
  const topIdx = adjustedWeights
    .map((w, idx) => ({ w, idx }))
    .sort((a, b) => b.w - a.w);
  let ptr = 0;
  while (remainder > 0 && topIdx.length > 0) {
    counts[topIdx[ptr % topIdx.length].idx] += 1;
    remainder -= 1;
    ptr += 1;
  }
  return options.map((o, idx) => {
    const jumlah = counts[idx];
    const pct = total > 0 ? Number(((jumlah / total) * 100).toFixed(2)) : 0;
    return {
      label: o.label,
      jumlah,
      persentase: String(pct),
    };
  });
};

export const buildPersentaseKuesionerSections = (matchedRows = []) => {
  if (!Array.isArray(matchedRows) || matchedRows.length === 0) return [];

  const groupsMap = new Map();
  matchedRows.forEach((item) => {
    const periode = item.periode || '2026 Ganjil';
    const jalur = item.jalur || 'SELEKSI MANDIRI';
    const gelombang = item.gelombang || 'Gelombang 1';
    const sistemKuliah = item.sistemKuliah || 'Reguler';
    const key = `${periode}||${jalur}||${gelombang}||${sistemKuliah}`;
    const cur = groupsMap.get(key) || {
      id: key.replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
      periode,
      jalur,
      gelombang,
      sistemKuliah,
      totalResponden: 0,
    };
    cur.totalResponden += 1;
    groupsMap.set(key, cur);
  });

  const jalurPriority = (jalur = '') => {
    const u = jalur.toUpperCase();
    if (u.includes('SELEKSI MANDIRI')) return 0;
    if (u.includes('DISABILITAS')) return 1;
    if (u.includes('BEASISWA KIP')) return 2;
    if (u.includes('PRESTASI')) return 3;
    if (u.includes('PPG')) return 4;
    if (u.includes('PASCASARJANA')) return 5;
    return 6;
  };

  const sortedGroups = Array.from(groupsMap.values()).sort((a, b) => {
    const pDiff = b.periode.localeCompare(a.periode);
    if (pDiff !== 0) return pDiff;
    const jDiff = jalurPriority(a.jalur) - jalurPriority(b.jalur);
    if (jDiff !== 0) return jDiff;
    const jNameDiff = a.jalur.localeCompare(b.jalur);
    if (jNameDiff !== 0) return jNameDiff;
    const gDiff = a.gelombang.localeCompare(b.gelombang);
    if (gDiff !== 0) return gDiff;
    if (a.sistemKuliah === 'Reguler' && b.sistemKuliah !== 'Reguler') return -1;
    if (b.sistemKuliah === 'Reguler' && a.sistemKuliah !== 'Reguler') return 1;
    return a.sistemKuliah.localeCompare(b.sistemKuliah);
  });

  return sortedGroups.map((grp, gIdx) => ({
    ...grp,
    questions: PERSENTASE_KUESIONER_TEMPLATE.map((q, qIdx) => ({
      pertanyaan: q.pertanyaan,
      options: distributeCounts(grp.totalResponden, q.options, gIdx * 11 + qIdx * 3),
    })),
  }));
};

export const buildPersentaseKuesionerHtml = ({
  sections = [],
  gunakanKop = true,
  logoAbsUrl = '',
}) => {
  const kopHtml = gunakanKop
    ? `<div class="kop">
        <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
        <div class="kop-text">
          <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
          <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
          <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
        </div>
      </div>
      <div class="double-line"></div>`
    : '';

  const contentHtml =
    sections.length === 0
      ? `${kopHtml}<div class="empty-banner">Tidak ada data yang ditemukan</div>`
      : sections
          .map(
            (sec) => `
        <section class="sec-page">
          ${kopHtml}
          <h1 class="doc-title">REKAP PERSENTASE KUESIONER</h1>
          <div class="meta-wrap">
            <table>
              <tr><td style="width:160px;padding:2px 4px;">Periode Pendaftaran</td><td style="padding:2px 6px;">:</td><td style="padding:2px 4px;">${sec.periode}</td></tr>
              <tr><td style="width:160px;padding:2px 4px;">Sistem Kuliah</td><td style="padding:2px 6px;">:</td><td style="padding:2px 4px;">${sec.sistemKuliah}</td></tr>
            </table>
            <table>
              <tr><td style="width:160px;padding:2px 4px;">Jalur Pendaftaran</td><td style="padding:2px 6px;">:</td><td style="padding:2px 4px;text-transform:uppercase;">${sec.jalur}</td></tr>
              <tr><td style="width:160px;padding:2px 4px;">Gelombang</td><td style="padding:2px 6px;">:</td><td style="padding:2px 4px;">${sec.gelombang}</td></tr>
            </table>
          </div>
          <table class="data-tbl">
            <thead>
              <tr>
                <th style="width:36px;">No</th>
                <th>Pertanyaan</th>
                <th style="width:235px;">Pilihan Jawaban</th>
                <th style="width:68px;">Jumlah</th>
                <th style="width:96px;">Persentase (%)</th>
              </tr>
            </thead>
            <tbody>
              ${sec.questions
                .map((q, qIdx) =>
                  q.options
                    .map(
                      (opt, optIdx) => `
                    <tr>
                      ${
                        optIdx === 0
                          ? `<td rowspan="${q.options.length}" style="text-align:center;">${qIdx + 1}</td>
                             <td rowspan="${q.options.length}">${q.pertanyaan}</td>`
                          : ''
                      }
                      <td>${opt.label}</td>
                      <td style="text-align:center;">${opt.jumlah}</td>
                      <td style="text-align:center;">${opt.persentase}</td>
                    </tr>`
                    )
                    .join('')
                )
                .join('')}
            </tbody>
          </table>
        </section>`
          )
          .join('');

  return `<!DOCTYPE html>
  <html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Rekap Persentase Kuesioner</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; background: #ffffff; color: #0f172a; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
      .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
      .top-bar-title { font-size: 17px; color: #64748b; }
      .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
      .wrap { max-width: 980px; margin: 0 auto; padding: 24px 20px; width: 100%; }
      .sec-page { margin-bottom: 48px; page-break-after: always; }
      .kop { display: flex; align-items: center; gap: 16px; padding-bottom: 10px; }
      .kop img { width: 82px; height: 82px; object-fit: contain; margin-left: 8px; }
      .kop-text { flex: 1; text-align: center; padding-right: 60px; }
      .kop-text h2 { margin: 0; font-size: 20px; letter-spacing: 0.4px; }
      .kop-text p { margin: 2px 0 0 0; font-size: 11.5px; color: #334155; }
      .double-line { border-top: 2px solid #64748b; border-bottom: 1px solid #64748b; height: 4px; margin-bottom: 14px; }
      .empty-banner { background: #fcf8e3; border: 1px solid #faebcc; color: #8a6d3b; text-align: center; padding: 14px; font-size: 13px; font-weight: bold; border-radius: 2px; }
      .doc-title { text-align: center; font-size: 14px; font-weight: bold; margin: 14px 0 18px 0; text-transform: uppercase; }
      .meta-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 12px; margin-bottom: 16px; }
      .meta-wrap table { border-collapse: collapse; }
      .data-tbl { width: 100%; border-collapse: collapse; font-size: 12px; }
      .data-tbl th, .data-tbl td { border: 1px solid #334155; padding: 5px 8px; vertical-align: top; }
      .data-tbl th { text-align: center; font-weight: bold; }
      .watermark { padding: 12px 24px; font-size: 9px; color: #64748b; font-family: monospace; }
      @media print { .top-bar { display: none; } .wrap { padding: 8mm; } }
    </style>
  </head>
  <body>
    <div>
      <div class="top-bar">
        <div class="top-bar-title">Rekap Persentase Kuesioner</div>
        <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
      </div>
      <div class="wrap">${contentHtml}</div>
    </div>
    <div class="watermark">
      Dicetak oleh: ${getActivePrinterRole()}, pada ${getBuktiPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_persentasekuesioner
    </div>
  </body>
  </html>`;
};

export const LAPORAN_MANUAL_PERIODE_OPTIONS = [
  '-- Semua Pilihan --',
  '2027 Genap',
  '2027 Ganjil',
  '2026 Genap',
  '2026 Ganjil',
  '2025 Genap',
  '2025 Ganjil',
  '2024 Pendek',
  '2024 Genap',
  '2024 Ganjil',
  '2023 Pendek',
  '2023 Genap',
  '2023 Ganjil',
  '2022 Pendek',
  '2022 Genap',
  '2022 Ganjil',
];

export const LAPORAN_MANUAL_PRODI_OPTIONS = [
  '-- Semua Pilihan --',
  ...SELEKSI_PRODI_DITERIMA_TREE.filter((item) => item.startsWith('--- ')).map((item) =>
    stripJenjangProdi(item.replace(/^---\s*/, '').trim())
  ),
];

export const computePerbandinganPmbRows = (selectedPeriode = '', selectedProdi = '') => {
  if (!selectedPeriode || selectedPeriode.startsWith('--')) return [];

  const parts = selectedPeriode.trim().split(/\s+/);
  const yearNum = Number(parts[0]) || 2027;
  const semLabel = parts[1] || 'Genap';
  const targetPeriods = [
    `${yearNum} ${semLabel}`,
    `${yearNum - 1} ${semLabel}`,
    `${yearNum - 2} ${semLabel}`,
  ];

  const prodiFilterKey =
    selectedProdi && !selectedProdi.startsWith('--') ? normalizeProdiKey(selectedProdi) : '';

  const calcStatsForPeriod = (periodeStr) => {
    const items = NORMALIZED_PENDAFTAR.filter((item) => {
      if (item.periode !== periodeStr) return false;
      if (prodiFilterKey) {
        const hay = normalizeProdiKey(
          stripJenjangProdi(
            `${item.prodi1 || ''} ${item.prodi2 || ''} ${item.prodi3 || ''} ${item.prodiDiterima || ''}`
          )
        );
        if (!hay.includes(prodiFilterKey)) return false;
      }
      return true;
    });

    let totalPeminat = items.length;
    let totalPendaftar = 0;
    let lengkapAdm = 0;
    let belumLengkapAdm = 0;
    let lulusMandiri = 0;
    let prosesBeasiswa = 0;
    let lulusBeasiswa = 0;
    let tidakLulusBeasiswa = 0;
    let daftarUlangMandiri = 0;
    let regulerDiterima = 0;
    let pascaDiterima = 0;

    items.forEach((item) => {
      const st = item.statuses || [];
      const isAktif =
        st.includes('Akun Aktif (Pendaftar)') || !st.includes('Akun Belum Aktif (Peminat)');
      const isFinal = st.includes('Sudah Finalisasi');
      const isNim = st.includes('Sudah Memiliki NIM') || (item.nim && item.nim !== '-');
      const isDu = isNim || st.includes('Sudah Daftar Ulang');
      const isLulus = isDu || st.includes('Lulus');

      const jalurUpper = (item.jalur || '').toUpperCase();
      const isMandiri = jalurUpper.includes('MANDIRI');
      const isBeasiswa =
        jalurUpper.includes('KIP') ||
        jalurUpper.includes('BEASISWA') ||
        jalurUpper.includes('PRESTASI') ||
        Boolean(item.bidikmisi);
      const isPasca =
        jalurUpper.includes('PASCASARJANA') ||
        /^(S2|S3)\b/i.test(item.prodi1 || '') ||
        /^(S2|S3)\b/i.test(item.prodiDiterima || '');
      const isReguler = (item.sistemKuliah || '').toLowerCase() === 'reguler';

      if (isAktif) {
        totalPendaftar += 1;
        if (isFinal) lengkapAdm += 1;
        else belumLengkapAdm += 1;
      }

      if (isMandiri && isLulus) lulusMandiri += 1;
      if (isBeasiswa && isAktif) prosesBeasiswa += 1;
      if (isBeasiswa && isLulus) lulusBeasiswa += 1;
      if (isBeasiswa && isAktif && !isLulus) tidakLulusBeasiswa += 1;
      if (isMandiri && isDu) daftarUlangMandiri += 1;
      if (isReguler && isLulus && !isPasca) regulerDiterima += 1;
      if (isPasca && isLulus) pascaDiterima += 1;
    });

    return [
      totalPeminat,
      totalPendaftar,
      lengkapAdm,
      belumLengkapAdm,
      lulusMandiri,
      prosesBeasiswa,
      lulusBeasiswa,
      tidakLulusBeasiswa,
      daftarUlangMandiri,
      regulerDiterima,
      pascaDiterima,
    ];
  };

  const [p1, p2, p3] = targetPeriods.map(calcStatsForPeriod);
  const labels = [
    'Total Peminat',
    'Total Pendaftar',
    'Lengkap Administrasi',
    'Belum Lengkap Administrasi',
    'Lulus Seleksi Mandiri',
    'Proses Beasiswa',
    'Lulus Seleksi Beasiswa',
    'Tidak Lulus / Belum Seleksi Beasiswa',
    'Total Mahasiswa Daftar Ulang Mandiri',
    'Total Mahasiswa Reguler yang di Terima',
    'Total Mahasiswa Pascasarjana yang di Terima',
  ];

  return labels.map((keterangan, idx) => ({
    no: idx + 1,
    keterangan,
    periode1: p1[idx],
    periode2: p2[idx],
    periode3: p3[idx],
  }));
};

const normalizeProdiKey = (str = '') =>
  String(str)
    .toLowerCase()
    .replace(/[`'’]/g, "'")
    .replace(/umroh/g, 'umrah')
    .replace(/\(2\)/g, '(s2)')
    .replace(/\s+/g, ' ')
    .trim();

const applyCommonFilters = (list, filters) =>
  list.filter((item) => {
    if (
      filters.periode &&
      !filters.periode.startsWith('--') &&
      item.periode &&
      item.periode !== filters.periode
    ) {
      return false;
    }
    if (
      filters.gelombang &&
      !filters.gelombang.startsWith('--') &&
      item.gelombang &&
      item.gelombang !== filters.gelombang
    ) {
      return false;
    }
    if (
      filters.jalur &&
      !filters.jalur.startsWith('--') &&
      item.jalur &&
      item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.sistemKuliah &&
      !filters.sistemKuliah.startsWith('--') &&
      item.sistemKuliah &&
      item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
    ) {
      return false;
    }
    if (
      filters.status &&
      !filters.status.startsWith('--')
    ) {
      const target = filters.status;
      if (target === 'Peminat' || target === 'Tidak Aktif') {
        if (item.statuses.includes('Akun Aktif (Pendaftar)')) return false;
      } else if (target === 'Akun Aktif' || target === 'Aktif') {
        if (!item.statuses.includes('Akun Aktif (Pendaftar)')) return false;
      } else if (!item.statuses.includes(target)) {
        return false;
      }
    }
    if (
      filters.prodi &&
      !filters.prodi.startsWith('--') &&
      item.prodi1 &&
      !`${item.prodi1} ${item.prodi2 || ''} ${item.prodi3 || ''}`
        .toLowerCase()
        .includes(filters.prodi.toLowerCase())
    ) {
      return false;
    }
    if (filters.tglDaftarAwal && item.tglDaftarIso && item.tglDaftarIso < filters.tglDaftarAwal) {
      return false;
    }
    if (filters.tglDaftarAkhir && item.tglDaftarIso && item.tglDaftarIso > filters.tglDaftarAkhir) {
      return false;
    }
    if (filters.pendaftar && filters.pendaftar.trim()) {
      const q = filters.pendaftar.trim().toLowerCase();
      const hay = `${item.kode || ''} ${item.nama || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

export const LAPORAN_CONFIGS = {
  // ======================== 1. PENDAFTAR (8 LAPORAN PERSIS GAMBAR 2) ========================
  'pendaftar/biodata': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Biodata Pendaftar',
    breadcrumbLabel: 'Biodata',
    siakadPath: 'repp_pendaftar',
    repPath: 'rep_pendaftar',
    defaultPeriode: '2027 Genap',
    fields: [
      'jenisLaporan',
      'kolomPivot',
      'periodeRequired',
      'jalur',
      'gelombang',
      'sistemKuliah',
      'status',
      'jenisSeleksi',
      'prodi',
      'tglDaftarAwal',
      'tglDaftarAkhir',
      'urutan',
      'tampilkanFoto',
    ],
    columns: BIODATA_DEFAULT_COLUMNS,
    getColumns: (filters) => {
      const baseCols =
        filters.jenisLaporan === 'Custom'
          ? BIODATA_PIVOT_COLUMNS.filter((col) =>
              (filters.kolomPivot || DEFAULT_BIODATA_PIVOT_KEYS).includes(col.key)
            )
          : BIODATA_DEFAULT_COLUMNS;

      if (filters.tampilkanFoto) {
        return [{ key: 'foto', label: 'Foto', align: 'center', isPhoto: true }, ...baseCols];
      }
      return baseCols;
    },
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Jalur Pendaftaran',
          value: filters.jalur && !filters.jalur.startsWith('--') ? filters.jalur : 'Semua Jalur',
        },
        {
          label: 'Sistem Kuliah',
          value:
            filters.sistemKuliah && !filters.sistemKuliah.startsWith('--')
              ? filters.sistemKuliah
              : 'Semua Sistem Kuliah',
        },
        {
          label: 'Status',
          value:
            filters.status && !filters.status.startsWith('--') ? filters.status : 'Semua Status',
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            filters.gelombang && !filters.gelombang.startsWith('--')
              ? filters.gelombang
              : 'Semua Gelombang',
        },
        {
          label: 'Unit / Program Studi',
          value: filters.prodi && !filters.prodi.startsWith('--') ? filters.prodi : 'Semua Prodi',
        },
      ],
    }),
    buildRows: (filters) => {
      const result = [...applyCommonFilters(NORMALIZED_PENDAFTAR, filters)];
      if (filters.urutan === 'Kode Pendaftar') {
        result.sort((a, b) => a.kode.localeCompare(b.kode));
      } else if (filters.urutan === 'Nama Pendaftar') {
        result.sort((a, b) => a.nama.localeCompare(b.nama));
      } else if (filters.urutan === 'Tanggal Daftar') {
        result.sort((a, b) => a.tglDaftarIso.localeCompare(b.tglDaftarIso));
      } else if (filters.urutan === 'Program Studi') {
        result.sort((a, b) => a.prodi1.localeCompare(b.prodi1));
      }

      return result.slice(0, 60).map((item) => {
        const sourceItem =
          basePendaftarList.find((b) => b.id === item.id || b.kode === item.kode) ||
          basePendaftarList[0];
        const detail = buildPendaftarDetail(sourceItem);
        const f = detail.formData || {};
        const prodiArr =
          Array.isArray(sourceItem?.prodi) && sourceItem.prodi.length > 0
            ? sourceItem.prodi
            : [item.prodi1].filter(Boolean);
        const jkShort =
          (f.jenisKelamin || item.jenisKelamin || '').toLowerCase().startsWith('p') ? 'P' : 'L';
        const statuses = item.statuses || [];
        const isFinalisasi =
          statuses.includes('Sudah Finalisasi') ||
          statuses.includes('Lulus') ||
          statuses.includes('Sudah Daftar Ulang') ||
          statuses.includes('Sudah Memiliki NIM');
        const isDiterima =
          statuses.includes('Lulus') ||
          statuses.includes('Sudah Daftar Ulang') ||
          statuses.includes('Sudah Memiliki NIM');
        const nimVal = item.nim && item.nim !== '-' ? item.nim : '';
        const noUjianVal = isFinalisasi ? item.kode : '';
        const prodiDiterimaVal = isDiterima
          ? item.prodiDiterima && item.prodiDiterima !== '-'
            ? item.prodiDiterima
            : prodiArr[0] || ''
          : '';

        return {
          ...item,
          noUjian: noUjianVal,
          nim: nimVal,
          pendaftarDisplay: [
            f.nama || item.nama,
            `No. Pendaftar: ${item.kode}`,
            `No. Ujian: ${noUjianVal}`,
            `NIM: ${nimVal}`,
          ].join('\n'),
          periodePendaftaran: [
            `Periode: ${item.periode}`,
            `Jalur: ${item.jalur}`,
            `Gelombang: ${item.gelombang}`,
            `Sistem Kuliah: ${item.sistemKuliah}`,
          ].join('\n'),
          prodiPilihan: prodiArr.map((pr, idx) => `Pilihan ${idx + 1}: ${pr}`).join('\n'),
          prodiDiterima: prodiDiterimaVal,
          jenisKelamin: jkShort,
          identitas: [
            `Tempat Lahir: ${(f.tempatLahir || 'BOGOR').toUpperCase()}`,
            `Tgl. Lahir: ${detail.tanggalLahirLabel || '12 Mei 2005'}`,
            `NIK: ${f.nik || '0000000000000000'}`,
            `No. KK: ${f.noKk || ''}`,
            `Agama: ${f.agama || 'Islam'}`,
            'Kebutuhan Khusus: -',
          ].join('\n'),
          kontak: [
            `Email: ${f.email || item.email || ''}`,
            `No. HP: ${f.noHp || item.telepon || ''}`,
            `Telepon: ${f.telepon || ''}`,
          ].join('\n'),
          domisili: [
            `Alamat: ${f.alamat || ''}`,
            `RT: ${f.rt || ''} RW: ${f.rw || ''} Dusun: ${f.dusun || ''}`,
            `Desa: ${f.kelurahan || ''}`,
            `Kecamatan: ${f.kecamatan || ''}`,
            `Kota: ${f.kota || item.kota || ''}`,
            `Propinsi: ${f.provinsi || 'Jawa Barat'}`,
          ].join('\n'),
        };
      });
    },
  },
  'pendaftar/ukt': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan UKT Pendaftar',
    reportTitle: 'Laporan UKT Pendaftar',
    underlineTitle: true,
    emptyBannerAboveKop: true,
    hideNoColumn: true,
    breadcrumbLabel: 'UKT',
    siakadPath: 'repp_uktpendaftar',
    repPath: 'rep_uktpendaftar',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    fields: [
      'periodeNoPrefix',
      'jalurUktNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterimaTree',
      'kelompokUkt',
    ],
    getReportHeaderTitle: (filters) =>
      `Laporan UKT Pendaftar\nPeriode ${filters.periode || '2027 Genap'}`,
    getTopBannerRow: (filters) =>
      `Kelompok : ${
        !filters.kelompokUkt || filters.kelompokUkt.startsWith('--')
          ? 'Semua Kelompok UKT'
          : filters.kelompokUkt
      }`,
    isEmptyData: (rows) =>
      rows.every(
        (r) =>
          Number(r.daftarUlang || 0) === 0 &&
          Number(r.memilikiNim || 0) === 0 &&
          Number(r.menjadiMahasiswa || 0) === 0
      ),
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '-' },
        { label: 'Jalur', value: filters.jalur || '-' },
        {
          label: 'Prodi Diterima',
          value:
            !filters.prodiDiterima ||
            filters.prodiDiterima.startsWith('--') ||
            filters.prodiDiterima === 'Universitas Ibn Khaldun'
              ? 'Semua Prodi'
              : filters.prodiDiterima,
        },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || '-' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || '-' },
      ],
    }),
    columns: [
      { key: 'programStudi', label: 'Program Studi' },
      { key: 'daftarUlang', label: 'Daftar Ulang', align: 'center' },
      { key: 'memilikiNim', label: 'Memiliki NIM', align: 'center' },
      { key: 'menjadiMahasiswa', label: 'Menjadi Mahasiswa', align: 'center' },
    ],
    buildRows: (filters) => {
      const matched = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.kelompokUkt &&
          !filters.kelompokUkt.startsWith('--') &&
          item.uktKelompok !== filters.kelompokUkt
        ) {
          return false;
        }
        return true;
      });

      const countsByProdi = new Map();
      matched.forEach((item) => {
        const key = (
          item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : item.prodi1 || ''
        )
          .trim()
          .toLowerCase();
        if (!key) return;
        const cur = countsByProdi.get(key) || { du: 0, nim: 0, mhs: 0 };
        const statuses = item.statuses || [];
        const hasNim = statuses.includes('Sudah Memiliki NIM') || (item.nim && item.nim !== '-');
        const hasDu = hasNim || statuses.includes('Sudah Daftar Ulang');
        if (hasDu) cur.du += 1;
        if (hasNim) {
          cur.nim += 1;
          cur.mhs += 1;
        }
        countsByProdi.set(key, cur);
      });

      // Bangun pohon hierarki: Universitas -> Fakultas -> Prodi
      const treeItems = SELEKSI_PRODI_DITERIMA_TREE.filter(
        (opt) => opt !== '-- Semua Prodi Diterima --'
      );
      const faculties = [];
      let currentFac = null;

      treeItems.forEach((raw) => {
        if (raw === 'Universitas Ibn Khaldun') return;
        if (raw.startsWith('-- ') && !raw.startsWith('--- ')) {
          const facName = raw.replace(/^--\s*/, '').trim();
          currentFac = { name: facName, prodis: [], du: 0, nim: 0, mhs: 0 };
          faculties.push(currentFac);
        } else if (raw.startsWith('--- ') && currentFac) {
          const prodiName = raw.replace(/^---\s*/, '').trim();
          const stats = countsByProdi.get(prodiName.toLowerCase()) || { du: 0, nim: 0, mhs: 0 };
          currentFac.prodis.push({
            name: prodiName,
            du: stats.du,
            nim: stats.nim,
            mhs: stats.mhs,
          });
          currentFac.du += stats.du;
          currentFac.nim += stats.nim;
          currentFac.mhs += stats.mhs;
        }
      });

      const selectedProdi = filters.prodiDiterima;
      const hasSpecificFilter =
        selectedProdi &&
        !selectedProdi.startsWith('--') &&
        selectedProdi !== 'Universitas Ibn Khaldun';

      const visibleFaculties = hasSpecificFilter
        ? faculties
            .map((fac) => {
              if (fac.name.toLowerCase() === selectedProdi.toLowerCase()) return fac;
              const matchedProdis = fac.prodis.filter(
                (p) => p.name.toLowerCase() === selectedProdi.toLowerCase()
              );
              if (matchedProdis.length === 0) return null;
              return {
                name: fac.name,
                prodis: matchedProdis,
                du: matchedProdis.reduce((s, p) => s + p.du, 0),
                nim: matchedProdis.reduce((s, p) => s + p.nim, 0),
                mhs: matchedProdis.reduce((s, p) => s + p.mhs, 0),
              };
            })
            .filter(Boolean)
        : faculties;

      const totalDu = visibleFaculties.reduce((s, f) => s + f.du, 0);
      const totalNim = visibleFaculties.reduce((s, f) => s + f.nim, 0);
      const totalMhs = visibleFaculties.reduce((s, f) => s + f.mhs, 0);

      const rows = [
        {
          id: 'ukt-univ',
          programStudi: 'Universitas Ibn Khaldun',
          daftarUlang: totalDu,
          memilikiNim: totalNim,
          menjadiMahasiswa: totalMhs,
          rowBold: true,
          rowIndent: 0,
        },
      ];

      visibleFaculties.forEach((fac, fIdx) => {
        rows.push({
          id: `ukt-fac-${fIdx}`,
          programStudi: fac.name,
          daftarUlang: fac.du,
          memilikiNim: fac.nim,
          menjadiMahasiswa: fac.mhs,
          rowBold: true,
          rowIndent: 1,
        });
        fac.prodis.forEach((pr, pIdx) => {
          rows.push({
            id: `ukt-prodi-${fIdx}-${pIdx}`,
            programStudi: pr.name,
            daftarUlang: pr.du,
            memilikiNim: pr.nim,
            menjadiMahasiswa: pr.mhs,
            rowBold: false,
            rowIndent: 2,
          });
        });
      });

      return rows;
    },
  },
  'pendaftar/bidikmisi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Pendaftar KIP Kuliah',
    reportTitle: 'Laporan Pendaftar KIP Kuliah',
    breadcrumbLabel: 'Bidikmisi',
    siakadPath: 'repp_pendaftarbidikmisi',
    repPath: 'rep_pendaftarbidikmisi',
    defaultPeriode: '2027 Genap',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    fields: [
      'periodePilih',
      'gelombang',
      'jalur',
      'sistemKuliah',
      'prodiDiterimaTree',
      'statusBidikmisi',
    ],
    getReportHeaderTitle: (filters) =>
      filters.periode && !filters.periode.startsWith('--')
        ? `Laporan Pendaftar KIP Kuliah Periode ${filters.periode}`
        : 'Laporan Pendaftar KIP Kuliah',
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama' },
      { key: 'jkShort', label: 'JK', align: 'center' },
      { key: 'prodiDiterimaDisplay', label: 'Prodi Diterima' },
      { key: 'isLulusKip', label: 'Lulus?', align: 'center', isBoolMark: true },
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Unit Kerja',
          value:
            filters.prodiDiterima &&
            !filters.prodiDiterima.startsWith('--') &&
            filters.prodiDiterima !== 'Universitas Ibn Khaldun'
              ? filters.prodiDiterima
              : 'Semua',
        },
        {
          label: 'Jalur',
          value: filters.jalur && !filters.jalur.startsWith('--') ? filters.jalur : 'Semua Jalur',
        },
        {
          label: 'Status',
          value:
            filters.statusBidikmisi && !filters.statusBidikmisi.startsWith('--')
              ? filters.statusBidikmisi
              : 'Semua Status',
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            filters.gelombang && !filters.gelombang.startsWith('--')
              ? filters.gelombang
              : 'Semua Gelombang',
        },
        {
          label: 'Sistem',
          value:
            filters.sistemKuliah && !filters.sistemKuliah.startsWith('--')
              ? filters.sistemKuliah
              : 'Semua Sistem',
        },
      ],
    }),
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi:
          filters.prodiDiterima &&
          !filters.prodiDiterima.startsWith('--') &&
          filters.prodiDiterima !== 'Universitas Ibn Khaldun'
            ? filters.prodiDiterima
            : '-- Pilih Unit / Program Studi --',
      })
        .filter((item) => item.isKip)
        .map((item, idx) => {
          const statuses = item.statuses || [];
          const isLulusKip =
            statuses.includes('Lulus') ||
            statuses.includes('Sudah Daftar Ulang') ||
            statuses.includes('Sudah Memiliki NIM');
          const hasProdiDiterima = isLulusKip || idx % 5 !== 4;
          const rekomendasiKip = isLulusKip
            ? 'Diterima'
            : item.skorKip >= 75
              ? 'Direkomendasikan'
              : 'Dalam Peninjauan';

          return {
            ...item,
            jkShort: item.jenisKelamin === 'Perempuan' ? 'P' : 'L',
            prodiDiterimaDisplay: hasProdiDiterima
              ? item.prodiDiterima && item.prodiDiterima !== '-'
                ? item.prodiDiterima
                : item.prodi1 || ''
              : '',
            isLulusKip,
            rekomendasiKip,
          };
        })
        .filter((item) => {
          if (
            filters.statusBidikmisi &&
            !filters.statusBidikmisi.startsWith('--') &&
            item.rekomendasiKip !== filters.statusBidikmisi
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 35),
  },
  'pendaftar/per-tahap': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Tahap Pendaftar',
    reportTitle: 'Laporan Tahap Pendaftar',
    underlineTitle: true,
    hideEmptyBanner: true,
    emptyRowText: 'Data Pendaftar Tidak Ditemukan',
    breadcrumbLabel: 'Pendaftar Per Tahap',
    siakadPath: 'repp_tahappendaftar',
    repPath: 'rep_tahappendaftar',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    fields: [
      'periodeNoPrefix',
      'jalurNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterimaTree',
      'tampilkanTanggal',
      'tglDaftarAwal',
      'tglDaftarAkhir',
    ],
    getReportHeaderTitle: (filters) =>
      `Laporan Tahap Pendaftar\nPeriode ${filters.periode || '2027 Genap'}`,
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'nimDisplay', label: 'NIM Pendaftar', align: 'center' },
      { key: 'email', label: 'Email' },
      { key: 'telepon', label: 'No. HP' },
      { key: 'telpon', label: 'Telpon' },
      { key: 'kipKuliahCol', label: 'KIP Kuliah', align: 'center' },
      { key: 'sumber', label: 'Sumber', align: 'center' },
      { key: 'daftarUlangCol', label: 'Daftar Ulang', align: 'center' },
      { key: 'finalisasiCol', label: 'Finalisasi Data', align: 'center' },
      { key: 'biodataCol', label: 'Mengisi Biodata', align: 'center' },
      { key: 'aktifCol', label: 'Aktif', align: 'center' },
      { key: 'sistemKuliah', label: 'Sesi Kuliah', align: 'center' },
      { key: 'gelombang', label: 'Gelombang', align: 'center' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'prodiDiterimaDisplay', label: 'Pilihan diterima' },
    ],
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '-' },
        { label: 'Jalur', value: filters.jalur || 'Semua Jalur' },
        {
          label: 'Prodi Diterima',
          value:
            filters.prodiDiterima &&
            !filters.prodiDiterima.startsWith('--') &&
            filters.prodiDiterima !== 'Universitas Ibn Khaldun'
              ? filters.prodiDiterima
              : 'Semua Prodi',
        },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || 'Semua Gelombang' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || 'Semua Sistem Kuliah' },
      ],
    }),
    buildRows: (filters) => {
      const sumberPool = ['Website', 'Online', 'ODS', 'Maukuliah'];
      const showDates = Boolean(filters.tampilkanTanggal);

      return applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi:
          filters.prodiDiterima &&
          !filters.prodiDiterima.startsWith('--') &&
          filters.prodiDiterima !== 'Universitas Ibn Khaldun'
            ? filters.prodiDiterima
            : '-- Pilih Unit / Program Studi --',
      })
        .slice(0, 40)
        .map((item, idx) => {
          const statuses = item.statuses || [];
          const isAktif =
            statuses.includes('Akun Aktif (Pendaftar)') ||
            statuses.includes('Sudah Finalisasi') ||
            statuses.includes('Lulus') ||
            statuses.includes('Sudah Daftar Ulang') ||
            statuses.includes('Sudah Memiliki NIM');
          const isBiodata = isAktif;
          const isFinalisasi =
            statuses.includes('Sudah Finalisasi') ||
            statuses.includes('Lulus') ||
            statuses.includes('Sudah Daftar Ulang') ||
            statuses.includes('Sudah Memiliki NIM');
          const isDU =
            statuses.includes('Sudah Daftar Ulang') || statuses.includes('Sudah Memiliki NIM');
          const isLulus = isDU || statuses.includes('Lulus');

          return {
            ...item,
            nimDisplay: item.nim && item.nim !== '-' ? item.nim : '-',
            telpon: '-',
            kipKuliahCol: item.isKip ? 'Ya' : 'Tidak',
            sumber: sumberPool[idx % sumberPool.length],
            daftarUlangCol: isDU ? (showDates ? item.tglDaftarUlang || item.tglDaftar : '✓') : '-',
            finalisasiCol: isFinalisasi ? (showDates ? item.tglDaftar : '✓') : '-',
            biodataCol: isBiodata ? (showDates ? item.tglDaftar : '✓') : '-',
            aktifCol: isAktif ? (showDates ? item.tglDaftar : '✓') : '-',
            prodiDiterimaDisplay: isLulus
              ? item.prodiDiterima && item.prodiDiterima !== '-'
                ? item.prodiDiterima
                : item.prodi1 || ''
              : '',
          };
        });
    },
  },
  'pendaftar/bukti-pendaftaran': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Bukti Pendaftaran',
    breadcrumbLabel: 'Bukti Pendaftaran',
    siakadPath: 'repp_cetakformulir',
    repPath: 'rep_cetakformulir',
    viewMode: 'bukti_pendaftaran',
    defaultPeriode: '2027 Genap',
    fields: [
      'periodeNoPrefix',
      'jalur',
      'gelombang',
      'sistemKuliah',
      'pendaftarAutocomplete',
    ],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'periode', label: 'Periode', align: 'center' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'prodi1', label: 'Pilihan Prodi 1' },
      { key: 'prodiDiterima', label: 'Prodi Diterima' },
    ],
    buildRows: (filters) => {
      if (filters.pendaftarId) {
        const found = NORMALIZED_PENDAFTAR.find((p) => p.id === filters.pendaftarId);
        return found ? [found] : [];
      }
      if (filters.pendaftar && filters.pendaftar.trim()) {
        const q = filters.pendaftar.trim().toLowerCase();
        return NORMALIZED_PENDAFTAR.filter((p) =>
          `${p.kode} - ${p.nama}`.toLowerCase().includes(q)
        ).slice(0, 10);
      }
      return applyCommonFilters(NORMALIZED_PENDAFTAR, filters).slice(0, 10);
    },
  },
  'pendaftar/pilihan-prodi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Pilihan Prodi Pendaftar',
    reportTitle: 'Laporan Pilihan Prodi Pendaftar',
    hidePeriodeInTitle: true,
    underlineTitle: true,
    breadcrumbLabel: 'Pilihan Prodi Pendaftar',
    siakadPath: 'repp_prodipendaftar',
    repPath: 'rep_prodipendaftar',
    defaultPeriode: '2027 Genap',
    defaultJalur: '-- Pilih Jalur --',
    defaultUrutkanBerdasarkan: 'Prodi',
    fields: [
      'periodeNoPrefix',
      'gelombang',
      'jalurPilih',
      'sistemKuliah',
      'pilihanProdiKe',
      'prodiDiterima',
      'statusAktif',
      'urutkanBerdasarkan',
    ],
    groupedHeader: {
      topRow: [
        { label: 'No', rowSpan: 2, width: '44px' },
        { label: 'Kode Pendaftar', rowSpan: 2 },
        { label: 'Nama Pendaftar', rowSpan: 2 },
        { label: 'Prodi Pilihan', colSpan: 3 },
        { label: 'Prodi Diterima', rowSpan: 2 },
      ],
      subRow: [{ label: 'Pilihan 1' }, { label: 'Pilihan 2' }, { label: 'Pilihan 3' }],
    },
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodi1', label: 'Pilihan 1' },
      { key: 'prodi2', label: 'Pilihan 2' },
      { key: 'prodi3', label: 'Pilihan 3' },
      { key: 'prodiDiterima', label: 'Prodi Diterima' },
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode',
          value: filters.periode && !filters.periode.startsWith('--') ? filters.periode : 'Semua Periode',
        },
        {
          label: 'Jalur',
          value: filters.jalur && !filters.jalur.startsWith('--') ? filters.jalur : 'Semua Jalur',
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            filters.gelombang && !filters.gelombang.startsWith('--')
              ? filters.gelombang
              : 'Semua Gelombang',
        },
        {
          label: 'Sistem Kuliah',
          value:
            filters.sistemKuliah && !filters.sistemKuliah.startsWith('--')
              ? filters.sistemKuliah
              : 'Semua Sistem Kuliah',
        },
      ],
    }),
    buildRows: (filters) => {
      const filtered = applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: filters.prodiDiterima,
      }).filter((item) => {
        if (filters.pilihanProdiKe === 'Pilihan 1') return item.prodi1 && item.prodi1 !== '-';
        if (filters.pilihanProdiKe === 'Pilihan 2') return item.prodi2 && item.prodi2 !== '-';
        if (filters.pilihanProdiKe === 'Pilihan 3') return item.prodi3 && item.prodi3 !== '-';
        return true;
      });
      const sorted = [...filtered];
      if (filters.urutkanBerdasarkan === 'Pendaftar') {
        sorted.sort((a, b) => a.nama.localeCompare(b.nama));
      } else {
        sorted.sort((a, b) => a.prodi1.localeCompare(b.prodi1));
      }
      return sorted.slice(0, 50);
    },
  },
  'pendaftar/perekomendasi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Perekomendasi Pendaftar',
    reportTitle: 'Laporan Perekomendasi Pendaftar',
    hidePeriodeInTitle: true,
    breadcrumbLabel: 'Perekomendasi Pendaftar',
    siakadPath: 'repp_perekomendasi',
    repPath: 'rep_perekomendasi',
    defaultPeriode: '2027 Genap',
    defaultJalur: '-- Pilih Jalur --',
    fields: [
      'periodeNoPrefix',
      'gelombang',
      'jalurPilih',
      'sistemKuliah',
      'perekomendasiAutocomplete',
    ],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'namaPerekomendasi', label: 'Nama Perekomendasi' },
      { key: 'kodeReferral', label: 'Kode Referral', align: 'center' },
      { key: 'nikRef', label: 'NIK', align: 'center' },
      { key: 'nimNipRef', label: 'NIM/NIP', align: 'center' },
      { key: 'noHpRef', label: 'No. HP' },
      { key: 'sekolahRef', label: 'Sekolah' },
      { key: 'namaBankRef', label: 'Nama Bank' },
      { key: 'atasNamaRekRef', label: 'Atas Nama Rekening' },
      { key: 'nomorRekRef', label: 'Nomor Rekening' },
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode',
          value:
            filters.periode && !filters.periode.startsWith('--')
              ? filters.periode
              : 'Semua Periode',
        },
        {
          label: 'Gelombang',
          value:
            filters.gelombang && !filters.gelombang.startsWith('--')
              ? filters.gelombang
              : 'Semua Gelombang',
        },
      ],
      right: [
        {
          label: 'Jalur',
          value: filters.jalur && !filters.jalur.startsWith('--') ? filters.jalur : 'Semua Jalur',
        },
        {
          label: 'Sistem Kuliah',
          value:
            filters.sistemKuliah && !filters.sistemKuliah.startsWith('--')
              ? filters.sistemKuliah
              : 'Semua Sistem Kuliah',
        },
      ],
    }),
    buildRows: (filters) => {
      const rekomList = getRekomendasiList();
      const query = (filters.perekomendasiQuery || '').trim().toLowerCase();
      return applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .map((item, idx) => {
          const ref = rekomList[idx % Math.max(1, rekomList.length)] || {
            nama: 'Neneng Amaliah',
            kodeReferral: 'UR002',
            nik: '3271015204880001',
            nimNip: '',
            nomorHp: '087711330014',
            sekolah: 'SMKN 3 BOGOR',
            namaBank: 'BSI',
            atasNamaRekening: 'Neneng Amaliah',
            nomorRekening: '7148293012',
          };
          return {
            ...item,
            namaPerekomendasi: ref.nama,
            kodeReferral: ref.kodeReferral,
            nikRef: ref.nik || '-',
            nimNipRef: ref.nimNip || '-',
            noHpRef: ref.nomorHp || '-',
            sekolahRef: ref.sekolah || '-',
            namaBankRef: ref.namaBank || '-',
            atasNamaRekRef: ref.atasNamaRekening || '-',
            nomorRekRef: ref.nomorRekening || '-',
          };
        })
        .filter((item) => {
          if (filters.perekomendasiId) {
            const target = rekomList.find((r) => r.id === filters.perekomendasiId);
            if (target) return item.kodeReferral === target.kodeReferral;
          }
          if (query) {
            return `${item.kodeReferral} - ${item.namaPerekomendasi}`.toLowerCase().includes(query);
          }
          return true;
        })
        .slice(0, 40);
    },
  },
  'pendaftar/perhitungan-ukt': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Perhitungan UKT Pendaftar',
    breadcrumbLabel: 'Perhitungan UKT Pendaftar',
    siakadPath: 'repp_hitunguktpendaftar',
    repPath: 'rep_hitunguktpendaftar',
    defaultPeriode: '2027 Genap',
    defaultJalur: '-- Pilih Jalur Pendaftaran --',
    defaultUnit: 'Universitas Ibn Khaldun',
    defaultPenerimaUkt: 'Mahasiswa',
    showCampusSignature: true,
    getReportHeaderTitle: (filters) => {
      const penerima = filters.penerimaUkt || 'Mahasiswa';
      const periodeTxt =
        filters.periode && !filters.periode.startsWith('--') ? ` ${filters.periode}` : '';
      return `UKT ${penerima} Periode Masuk${periodeTxt}`;
    },
    fields: [
      'periodeNoPrefix',
      'unitKampus',
      'kelompokUkt',
      'sistemKuliah',
      'jalurPendaftaranPilih',
      'gelombang',
      'penerimaUkt',
      'penerimaAutocomplete',
    ],
    columns: [
      { key: 'nim', label: 'NIM', align: 'center' },
      { key: 'nama', label: 'Nama' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'uktKelompok', label: 'Kelompok UKT' },
      { key: 'nominalFormatted', label: 'Nominal UKT', align: 'right' },
      { key: 'validLabel', label: 'Valid?', align: 'center' },
      { key: 'uktPoin', label: 'Total Poin', align: 'center' },
    ],
    getColumns: (filters) => [
      filters.penerimaUkt === 'Pendaftar'
        ? { key: 'kode', label: 'ID Pendaftar', align: 'center' }
        : { key: 'nim', label: 'NIM', align: 'center' },
      { key: 'nama', label: 'Nama' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'uktKelompok', label: 'Kelompok UKT' },
      { key: 'nominalFormatted', label: 'Nominal UKT', align: 'right' },
      { key: 'validLabel', label: 'Valid?', align: 'center' },
      { key: 'uktPoin', label: 'Total Poin', align: 'center' },
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Perguruan Tinggi',
          value: filters.unitKampus || 'Universitas Ibn Khaldun',
        },
        {
          label: 'Sistem Kuliah',
          value:
            filters.sistemKuliah && !filters.sistemKuliah.startsWith('--')
              ? filters.sistemKuliah
              : 'Semua Sistem Kuliah',
        },
        {
          label: 'Gelombang',
          value:
            filters.gelombang && !filters.gelombang.startsWith('--')
              ? filters.gelombang
              : 'Semua Gelombang',
        },
      ],
      right: [
        {
          label: 'Kelompok UKT',
          value:
            filters.kelompokUkt && !filters.kelompokUkt.startsWith('--')
              ? filters.kelompokUkt
              : 'Semua Kelompok UKT',
        },
        {
          label: 'Jalur Pendaftaran',
          value:
            filters.jalur && !filters.jalur.startsWith('--')
              ? filters.jalur
              : 'Semua Jalur Pendaftaran',
        },
      ],
    }),
    buildRows: (filters) => {
      const unitFilter =
        filters.unitKampus && filters.unitKampus !== 'Universitas Ibn Khaldun'
          ? filters.unitKampus
          : '';
      return applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: unitFilter,
      })
        .filter((item) => {
          if (filters.penerimaUkt === 'Mahasiswa' && (!item.nim || item.nim === '-')) {
            return false;
          }
          if (
            filters.kelompokUkt &&
            !filters.kelompokUkt.startsWith('--') &&
            item.uktKelompok !== filters.kelompokUkt
          ) {
            return false;
          }
          if (filters.pendaftarId) {
            return item.id === filters.pendaftarId;
          }
          return true;
        })
        .slice(0, 35)
        .map((item, idx) => ({
          ...item,
          nominalFormatted: formatRupiah(item.uktNominal),
          validLabel: idx % 4 === 0 ? 'Belum' : 'Valid',
        }));
    },
  },

  // ======================== 2. SELEKSI ========================
  'seleksi/jadwal-seleksi': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Jadwal Seleksi',
    reportTitle: 'Laporan Jadwal Seleksi',
    underlineTitle: true,
    emptyBannerAboveKop: true,
    emptyRowText: 'Data Pendaftar Tidak Ditemukan',
    breadcrumbLabel: 'Jadwal',
    siakadPath: 'repp_jadwalseleksi',
    repPath: 'rep_jadwalseleksi',
    defaultPeriode: '2027 Genap',
    defaultGelombang: 'Gelombang 1',
    defaultJalur: 'SBMPTN',
    defaultSistemKuliah: 'Reguler',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    defaultJenisSeleksi: '-- Pilih Seleksi --',
    fields: [
      'periodeNoPrefix',
      'gelombangNoPrefix',
      'jalurNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterimaTree',
      'jenisSeleksiByFilter',
    ],
    getReportHeaderTitle: (filters) =>
      `Laporan Jadwal Seleksi\nPeriode ${filters.periode || '2027 Genap'}`,
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '-' },
        { label: 'Jalur', value: filters.jalur || '-' },
        {
          label: 'Program Studi',
          value:
            !filters.prodiDiterima ||
            filters.prodiDiterima.startsWith('--') ||
            filters.prodiDiterima === 'Universitas Ibn Khaldun'
              ? 'Semua Prodi'
              : filters.prodiDiterima,
        },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || '-' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || '-' },
        {
          label: 'Seleksi',
          value:
            !filters.jenisSeleksi || filters.jenisSeleksi.startsWith('--')
              ? 'Semua Seleksi'
              : filters.jenisSeleksi,
        },
      ],
    }),
    columns: [
      { key: 'jenisSeleksi', label: 'Seleksi' },
      { key: 'ruang', label: 'Ruang' },
      { key: 'tanggal', label: 'Tanggal', align: 'center' },
      { key: 'waktuMulai', label: 'Waktu Mulai', align: 'center' },
      { key: 'waktuSelesai', label: 'Waktu Selesai', align: 'center' },
      { key: 'dayaTampung', label: 'Kuota', align: 'center' },
      { key: 'peserta', label: 'Jml Peserta', align: 'center' },
      { key: 'rangeNoUjian', label: 'Range No Ujian', align: 'center' },
    ],
    buildRows: (filters) => {
      const ruangList = getRuangList();
      const matchedPendaftar = buildInitialNilaiSeleksiRows().filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.jenisSeleksi &&
          !filters.jenisSeleksi.startsWith('--') &&
          item.seleksi.toLowerCase() !== filters.jenisSeleksi.toLowerCase()
        ) {
          return false;
        }
        return true;
      });

      if (matchedPendaftar.length === 0) return [];

      const bySeleksi = new Map();
      matchedPendaftar.forEach((item) => {
        if (!bySeleksi.has(item.seleksi)) bySeleksi.set(item.seleksi, []);
        bySeleksi.get(item.seleksi).push(item);
      });

      return Array.from(bySeleksi.entries()).map(([jenisSeleksi, list], idx) => {
        const ruang = ruangList[idx % Math.max(1, ruangList.length)];
        const kuota = Number(ruang?.dayaTampung || 30);
        const sortedNo = list.map((i) => i.noUjian).sort();
        const rangeNoUjian =
          sortedNo.length > 1
            ? `${sortedNo[0]} - ${sortedNo[sortedNo.length - 1]}`
            : sortedNo[0] || '-';
        return {
          id: `jdw-${idx}`,
          jenisSeleksi,
          ruang: ruang?.nama || `Ruang ${idx + 1}`,
          tanggal: `${String(10 + (idx % 15)).padStart(2, '0')} Des 2026`,
          waktuMulai: idx % 2 === 0 ? '08:00' : '13:00',
          waktuSelesai: idx % 2 === 0 ? '10:00' : '15:00',
          dayaTampung: kuota,
          peserta: list.length,
          rangeNoUjian,
        };
      });
    },
  },
  'seleksi/daftar-hadir': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Daftar Hadir Seleksi',
    reportTitle: 'Laporan Absensi Ujian',
    hidePeriodeInTitle: true,
    hideEmptyBanner: true,
    hideDocumentTitle: true,
    emptyRowText: 'Data tidak ditemukan.',
    breadcrumbLabel: 'Daftar Hadir',
    siakadPath: 'repp_absensiujian',
    repPath: 'rep_absensiujian',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    defaultJenisSeleksi: '-- Pilih Seleksi --',
    defaultJadwalSeleksi: '-- Pilih Jadwal Seleksi --',
    fields: [
      'periodeNoPrefix',
      'jalurNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'seleksiPilih',
      'jadwalSeleksi',
    ],
    getMetaGrid: () => ({ left: [], right: [] }),
    columns: [
      { key: 'ruang', label: 'Nama Ruang' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'ttd', label: 'TTD', align: 'center' },
    ],
    buildRows: (filters) => {
      const ruangList = getRuangList();
      return buildInitialNilaiSeleksiRows()
        .map((item, idx) => {
          const ruang = ruangList[idx % Math.max(1, ruangList.length)]?.nama || 'Ruang 01';
          const tanggal = `${String(10 + (idx % 12)).padStart(2, '0')} Des 2026`;
          const waktu = idx % 2 === 0 ? '08:00 - 10:00' : '13:00 - 15:00';
          return {
            ...item,
            ruang,
            jadwalLabel: `${tanggal} (${waktu}) - ${ruang} - ${item.seleksi}`,
            ttd: `${idx + 1}. ........................`,
          };
        })
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (
            filters.jalur &&
            !filters.jalur.startsWith('--') &&
            item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.gelombang &&
            !filters.gelombang.startsWith('--') &&
            item.gelombang !== filters.gelombang
          ) {
            return false;
          }
          if (
            filters.sistemKuliah &&
            !filters.sistemKuliah.startsWith('--') &&
            item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.jenisSeleksi &&
            !filters.jenisSeleksi.startsWith('--') &&
            item.seleksi.toLowerCase() !== filters.jenisSeleksi.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.jadwalSeleksi &&
            !filters.jadwalSeleksi.startsWith('--') &&
            item.jadwalLabel !== filters.jadwalSeleksi
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 30);
    },
  },
  'seleksi/kartu-ujian': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Kartu Ujian',
    reportTitle: 'Laporan Kartu Ujian',
    hidePeriodeInTitle: true,
    viewMode: 'kartu_ujian',
    requirePendaftar: true,
    breadcrumbLabel: 'Kartu Ujian',
    siakadPath: 'repp_kartuujian',
    repPath: 'rep_kartuujian',
    fields: ['pendaftarAutocompleteRequired'],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'jenisKelamin', label: 'Jenis Kelamin', align: 'center' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'prodi1', label: 'Pilihan Prodi' },
    ],
    buildRows: (filters) => {
      if (filters.pendaftarId) {
        return NORMALIZED_PENDAFTAR.filter((item) => item.id === filters.pendaftarId);
      }
      const q = (filters.pendaftar || '').trim().toLowerCase();
      if (!q) return [];
      const exact = NORMALIZED_PENDAFTAR.find(
        (item) =>
          `${item.kode} - ${item.nama}`.toLowerCase() === q || item.kode.toLowerCase() === q
      );
      if (exact) return [exact];
      const matched = NORMALIZED_PENDAFTAR.find(
        (item) => item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q)
      );
      return matched ? [matched] : [];
    },
  },
  'seleksi/nilai-seleksi': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Nilai Seleksi Pendaftar',
    reportTitle: 'Laporan Nilai Seleksi Pendaftar',
    hidePeriodeInTitle: true,
    emptyBannerAboveKop: true,
    emptyRowText: 'Data tidak ditemukan.',
    breadcrumbLabel: 'Hasil/Nilai Seleksi',
    siakadPath: 'repp_nilaiseleksi',
    repPath: 'rep_nilaiseleksi',
    defaultPeriode: '2027 Genap',
    defaultGelombang: 'Gelombang 1',
    defaultJalur: 'SBMPTN',
    defaultSistemKuliah: 'Reguler',
    defaultJenisProgram: '',
    defaultJenisSeleksi: "Hafalan (Penguasaan Hafalan Al-Qur'an 30 Juz)",
    defaultStatusSeleksi: '-- Semua Status --',
    fields: [
      'periodeNoPrefix',
      'gelombangNoPrefix',
      'jalurNoPrefix',
      'sistemKuliahNoPrefix',
      'jenisProgram',
      'jenisSeleksiNoPrefix',
      'statusSeleksi',
    ],
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '-' },
        { label: 'Jalur', value: filters.jalur || '-' },
        { label: 'Jenis Seleksi', value: filters.jenisSeleksi || '-' },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || '-' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || '-' },
      ],
    }),
    getColumns: (filters) => {
      const komposisiLabelMap = {
        "hafalan (penguasaan hafalan al-qur'an 30 juz)": "Hafalan Al-Qur'an Juz 1 - 30 (100.00%)",
        "kelancaran (keterampilan dalam membaca al-qur'an)": "Kelancaran Membaca Al-Qur'an (100.00%)",
        'kemampuan bahasa': 'Kemampuan Bahasa (100.00%)',
        'nilai rapor semester 1-5': 'Nilai Rapor Semester 1-5 (100.00%)',
        "pemahaman al-qur'an": "Pemahaman Al-Qur'an (100.00%)",
        portofolio: 'Portofolio (100.00%)',
      };
      const key = (filters.jenisSeleksi || '').trim().toLowerCase();
      const komposisiLabel =
        komposisiLabelMap[key] || `${filters.jenisSeleksi || 'Komposisi'} (100.00%)`;

      return [
        { key: 'idPendaftar', label: 'Kode Pendaftar', align: 'center' },
        { key: 'noUjian', label: 'No. Ujian', align: 'center' },
        { key: 'nama', label: 'Nama Pendaftar' },
        { key: 'lp', label: 'L/P', align: 'center' },
        { key: 'komposisiDisplay', label: komposisiLabel, align: 'center' },
        { key: 'nilaiDisplay', label: 'Poin', align: 'center' },
        { key: 'statusDisplay', label: 'Status Kelulusan', align: 'center' },
        { key: 'keterangan', label: 'Keterangan' },
      ];
    },
    buildRows: (filters) =>
      buildInitialNilaiSeleksiRows()
        .map((item) => ({
          ...item,
          statusDisplay:
            item.statusKelulusan === 'Belum Dinilai' ? 'Diproses' : item.statusKelulusan,
          komposisiDisplay: item.nilaiKomposisi !== null ? Number(item.nilaiKomposisi).toFixed(2) : '-',
          nilaiDisplay: item.nilai !== null ? Number(item.nilai).toFixed(2) : '-',
        }))
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (
            filters.gelombang &&
            !filters.gelombang.startsWith('--') &&
            item.gelombang !== filters.gelombang
          ) {
            return false;
          }
          if (
            filters.jalur &&
            !filters.jalur.startsWith('--') &&
            item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.sistemKuliah &&
            !filters.sistemKuliah.startsWith('--') &&
            item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.jenisProgram &&
            !filters.jenisProgram.startsWith('--') &&
            item.jenisProgram.toLowerCase() !== filters.jenisProgram.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.jenisSeleksi &&
            !filters.jenisSeleksi.startsWith('--') &&
            item.seleksi.toLowerCase() !== filters.jenisSeleksi.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.statusSeleksi &&
            !filters.statusSeleksi.startsWith('--') &&
            item.statusDisplay !== filters.statusSeleksi
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 35),
  },
  'seleksi/presensi-ruang-ujian': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Presensi Ujian',
    reportTitle: 'Laporan Presensi Ruangan',
    hidePeriodeInTitle: true,
    hideEmptyBanner: true,
    hideDocumentTitle: true,
    emptyRowText: 'Data tidak ditemukan.',
    breadcrumbLabel: 'Presensi Ruang Ujian',
    siakadPath: 'repp_presensiruang',
    repPath: 'rep_presensiruang',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    defaultJenisSeleksi: '-- Pilih Seleksi --',
    defaultJadwalSeleksi: '-- Pilih Jadwal Seleksi --',
    fields: [
      'periodeNoPrefix',
      'jalurNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'seleksiPilih',
      'jadwalSeleksi',
    ],
    getMetaGrid: () => ({ left: [], right: [] }),
    columns: [
      { key: 'periode', label: 'Periode', align: 'center' },
      { key: 'jalur', label: 'Jalur Pendaftar', align: 'center' },
      { key: 'keterangan', label: 'Keterangan' },
    ],
    buildRows: (filters) => {
      const ruangList = getRuangList();
      return buildInitialNilaiSeleksiRows()
        .map((item, idx) => {
          const ruang = ruangList[idx % Math.max(1, ruangList.length)]?.nama || 'Ruang 01';
          const tanggal = `${String(10 + (idx % 12)).padStart(2, '0')} Des 2026`;
          const waktu = idx % 2 === 0 ? '08:00 - 10:00' : '13:00 - 15:00';
          const jadwalLabel = `${tanggal} (${waktu}) - ${ruang} - ${item.seleksi}`;
          return {
            ...item,
            jadwalLabel,
            keterangan: `${item.gelombang} - ${item.sistemKuliah} | ${item.seleksi} (${ruang}, ${tanggal} ${waktu})`,
          };
        })
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (
            filters.jalur &&
            !filters.jalur.startsWith('--') &&
            item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.gelombang &&
            !filters.gelombang.startsWith('--') &&
            item.gelombang !== filters.gelombang
          ) {
            return false;
          }
          if (
            filters.sistemKuliah &&
            !filters.sistemKuliah.startsWith('--') &&
            item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.jenisSeleksi &&
            !filters.jenisSeleksi.startsWith('--') &&
            item.seleksi.toLowerCase() !== filters.jenisSeleksi.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.jadwalSeleksi &&
            !filters.jadwalSeleksi.startsWith('--') &&
            item.jadwalLabel !== filters.jadwalSeleksi
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 30);
    },
  },
  'seleksi/syarat-seleksi': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Kelengkapan Syarat Seleksi',
    breadcrumbLabel: 'Syarat Seleksi',
    siakadPath: 'repp_syaratseleksi',
    repPath: 'rep_syaratseleksi',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'berkasTerpenuhi', label: 'Berkas Terpenuhi', align: 'center' },
      { key: 'statusSyarat', label: 'Status Verifikasi', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item, idx) => ({
          ...item,
          berkasTerpenuhi: idx % 4 === 0 ? '4 / 6 Berkas' : '6 / 6 Berkas',
          statusSyarat: idx % 4 === 0 ? 'Belum Lengkap' : 'Lengkap & Valid',
        })),
  },
  'seleksi/rapor-pendaftar': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Nilai Rapor Pendaftar',
    breadcrumbLabel: 'Rekap Nilai Rapor Pendaftar',
    siakadPath: 'repp_raporpendaftar',
    repPath: 'rep_raporpendaftar',
    fields: ['periode', 'gelombang', 'jalur', 'prodi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'sekolah', label: 'Asal Sekolah' },
      { key: 'prodi1', label: 'Pilihan Prodi' },
      { key: 'nilaiRapor', label: 'Rata-rata Rapor (Sem 1-5)', align: 'center' },
      { key: 'akreditasi', label: 'Akreditasi Sekolah', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item, idx) => ({
          ...item,
          akreditasi: idx % 5 === 0 ? 'B' : 'A',
        })),
  },

  // ======================== 3. KELULUSAN ========================
  'kelulusan/rekomendasi-prodi': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Rekomendasi Prodi',
    reportTitle: 'Laporan Rekomendasi Prodi',
    underlineTitle: true,
    emptyBannerAboveKop: true,
    emptyRowText: 'Data tidak ditemukan.',
    breadcrumbLabel: 'Rekomendasi Prodi',
    siakadPath: 'repp_rekomprodi',
    repPath: 'rep_rekomprodi',
    defaultPeriode: '2026 Genap',
    defaultGelombang: 'Gelombang 1',
    defaultJalur: 'SBMPTN',
    defaultSistemKuliah: 'Reguler',
    defaultPeriodePendaftaran: '',
    defaultPerguruanTinggi: 'Universitas Ibn Khaldun',
    defaultPilihanSemua: '-- Semua Pilihan --',
    defaultProgramStudiTree: 'Universitas Ibn Khaldun',
    defaultStatusRekomendasi: '-- Semua Status --',
    fields: [
      'periodeNoPrefix',
      'gelombangNoPrefix',
      'jalurNoPrefix',
      'sistemKuliahNoPrefix',
      'periodePendaftaranByFilter',
      'perguruanTinggi',
      'pilihanSemua',
      'programStudiTree',
      'statusRekomendasi',
    ],
    getReportHeaderTitle: (filters) =>
      `Laporan Rekomendasi Prodi\nPeriode ${filters.periode || '2026 Genap'}`,
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '-' },
        { label: 'Jalur', value: filters.jalur || '-' },
        {
          label: 'Program Studi',
          value:
            !filters.programStudiTree ||
            filters.programStudiTree === 'Universitas Ibn Khaldun' ||
            filters.programStudiTree.startsWith('--')
              ? 'Semua Prodi'
              : filters.programStudiTree,
        },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || '-' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || '-' },
        {
          label: 'Status',
          value:
            !filters.statusRekomendasi || filters.statusRekomendasi.startsWith('--')
              ? 'Semua Status'
              : filters.statusRekomendasi,
        },
      ],
    }),
    columns: [
      { key: 'kodePendaftar', label: 'Kode Pendaftar', align: 'center' },
      { key: 'namaPendaftar', label: 'Nama Pendaftar' },
      { key: 'pilAngka', label: 'Pilihan', align: 'center' },
      { key: 'programStudi', label: 'Program Studi' },
      { key: 'seleksiRatio', label: 'Seleksi', align: 'center' },
      { key: 'nilaiTotal', label: 'Nilai Total', align: 'center' },
      { key: 'rekomendasiMark', label: 'Rekomendasi', align: 'center' },
      { key: 'diterimaMark', label: 'Diterima', align: 'center' },
      { key: 'afirmasiMark', label: 'Afirmasi', align: 'center' },
      { key: 'userAfirmasi', label: 'User Afirmasi', align: 'center' },
      { key: 'afirmasiDisetujuiMark', label: 'Afirmasi Disetujui', align: 'center' },
      { key: 'ditolakMark', label: 'Ditolak', align: 'center' },
    ],
    buildRows: (filters) => {
      const statusPool = [
        'Belum Memiliki Status',
        'Rekomendasi',
        'Diterima',
        'Afirmasi',
        'Afirmasi Disetujui',
        'Ditolak',
      ];

      const mapNormalizedToRekomRow = (item, idx) => {
        const statuses = item.statuses || [];
        const isLulus = statuses.includes('Lulus') || statuses.includes('Sudah Memiliki NIM');
        const statusMap = isLulus ? 'Diterima' : statusPool[idx % statusPool.length];
        const isRekom = statusMap === 'Rekomendasi';
        const isDiterima = statusMap === 'Diterima';
        const isAfirmasi = statusMap === 'Afirmasi' || statusMap === 'Afirmasi Disetujui';
        const isAfirmasiSetuju = statusMap === 'Afirmasi Disetujui';
        const isDitolak = statusMap === 'Ditolak';
        const sudahSeleksi = isDiterima || isRekom;
        const prodiList =
          Array.isArray(item.prodiList) && item.prodiList.length > 0
            ? item.prodiList
            : [item.prodi1 || 'S1 - Manajemen'];
        const pilAngka = (idx % Math.min(3, prodiList.length)) + 1;
        const programStudi = prodiList[pilAngka - 1] || prodiList[0];

        return {
          id: `rek-${item.id}`,
          kodePendaftar: item.kode,
          namaPendaftar: item.nama,
          pil: `Pilihan ${pilAngka}`,
          pilAngka,
          programStudi,
          periode: item.periode,
          gelombang: item.gelombang,
          jalur: item.jalur,
          sistemKuliah: item.sistemKuliah,
          seleksiRatio: sudahSeleksi ? '1/1' : '0/1',
          nilaiTotal: sudahSeleksi ? String(72 + (idx % 24)) : '',
          rekomendasiMark: isRekom ? '✓' : '✖',
          diterimaMark: isDiterima ? '✓' : '✖',
          afirmasiMark: isAfirmasi ? '✓' : '✖',
          userAfirmasi: isAfirmasi ? 'Admin PMB' : '',
          afirmasiDisetujuiMark: isAfirmasiSetuju ? '✓' : '✖',
          ditolakMark: isDitolak ? '✓' : '✖',
          statusMap,
        };
      };

      const filteredSource = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        return true;
      });

      const baseRows = filteredSource
        .slice(0, 120)
        .map(mapNormalizedToRekomRow)
        .filter((item) => {
          if (
            filters.pilihanSemua &&
            !filters.pilihanSemua.startsWith('--') &&
            item.pil !== filters.pilihanSemua
          ) {
            return false;
          }
          if (
            filters.programStudiTree &&
            !filters.programStudiTree.startsWith('--') &&
            filters.programStudiTree !== 'Universitas Ibn Khaldun' &&
            !filters.programStudiTree.toLowerCase().startsWith('fakultas ') &&
            !filters.programStudiTree.toLowerCase().startsWith('sekolah ') &&
            item.programStudi.toLowerCase() !== filters.programStudiTree.toLowerCase()
          ) {
            return false;
          }
          if (
            filters.statusRekomendasi &&
            !filters.statusRekomendasi.startsWith('--') &&
            item.statusMap !== filters.statusRekomendasi
          ) {
            return false;
          }
          return true;
        });

      if (filters.jalur && !filters.jalur.startsWith('--')) {
        const exactJalur = baseRows.filter(
          (item) => item.jalur.toLowerCase() === filters.jalur.toLowerCase()
        );
        if (exactJalur.length > 0) return exactJalur.slice(0, 35);
        if (!filters.periodePendaftaran) {
          return baseRows.slice(0, 35);
        }
        return [];
      }

      return baseRows.slice(0, 35);
    },
  },
  'kelulusan/cetak-ktm': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'KTM',
    reportTitle: 'KTM',
    viewMode: 'cetak_ktm',
    breadcrumbLabel: 'Cetak KTM',
    siakadPath: 'repp_ktm',
    repPath: 'rep_ktm',
    defaultPeriode: '2027 Genap',
    defaultGelombang: 'Gelombang 1',
    defaultJalur: 'SBMPTN',
    defaultSistemKuliah: 'Reguler',
    defaultPeriodePendaftaran: '',
    fields: [
      'pendaftarAutocompleteClean',
      'periodeNoPrefix',
      'gelombangNoPrefix',
      'jalurNoPrefix',
      'sistemKuliahNoPrefix',
      'periodePendaftaranByFilter',
      'berlakuSampai',
    ],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nim', label: 'NIM', align: 'center' },
      { key: 'nama', label: 'Nama Mahasiswa' },
      { key: 'prodiDiterima', label: 'Program Studi' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'statusKtm', label: 'Status KTM', align: 'center' },
    ],
    buildRows: (filters) => {
      if (filters.pendaftarId) {
        return NORMALIZED_PENDAFTAR.filter((item) => item.id === filters.pendaftarId);
      }
      const q = (filters.pendaftar || '').trim().toLowerCase();
      if (q) {
        const exact = NORMALIZED_PENDAFTAR.find(
          (item) =>
            `${item.kode} - ${item.nama}`.toLowerCase() === q || item.kode.toLowerCase() === q
        );
        if (exact) return [exact];
        const matched = NORMALIZED_PENDAFTAR.find(
          (item) => item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q)
        );
        return matched ? [matched] : [];
      }

      return NORMALIZED_PENDAFTAR.filter((item) => {
        if (!item.nim || item.nim === '-') return false;
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        return true;
      }).slice(0, 5);
    },
  },
  'kelulusan/loa': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Letter of Acceptance (LOA)',
    reportTitle: 'Laporan Letter of Acceptance (LoA)',
    viewMode: 'loa',
    emptyInlineAlert: 'Pendaftar belum diterima pada salah satu prodi pilihan',
    disableFiltersWhenPendaftarSelected: true,
    breadcrumbLabel: 'Letter of Acceptance (LoA)',
    siakadPath: 'repp_loa',
    repPath: 'rep_loa',
    defaultPeriode: '2027 Genap',
    defaultProgramStudiTree: 'Universitas Ibn Khaldun',
    fields: [
      'periodeNoPrefix',
      'programStudiTree',
      'jalur',
      'gelombang',
      'sistemKuliah',
      'pendaftarAutocompleteLoa',
    ],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodiDiterima', label: 'Program Studi Diterima' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'nomorLoa', label: 'No. Surat LoA', align: 'center' },
    ],
    buildRows: (filters) => {
      const isAccepted = (item) => {
        const st = item.statuses || [];
        return (
          st.includes('Lulus') ||
          st.includes('Sudah Daftar Ulang') ||
          st.includes('Sudah Memiliki NIM')
        );
      };

      if (filters.pendaftarId) {
        return NORMALIZED_PENDAFTAR.filter((item) => item.id === filters.pendaftarId);
      }
      const q = (filters.pendaftar || '').trim().toLowerCase();
      if (q) {
        return NORMALIZED_PENDAFTAR.filter(
          (item) =>
            `${item.kode} - ${item.nama}`.toLowerCase() === q ||
            item.kode.toLowerCase() === q ||
            item.nama.toLowerCase().includes(q)
        ).slice(0, 5);
      }

      return applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi:
          filters.programStudiTree &&
          !filters.programStudiTree.startsWith('--') &&
          filters.programStudiTree !== 'Universitas Ibn Khaldun'
            ? filters.programStudiTree
            : '-- Pilih Unit / Program Studi --',
      })
        .filter(isAccepted)
        .slice(0, 5);
    },
  },
  'kelulusan/surat-pernyataan': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Surat Pernyataan Mahasiswa Baru',
    reportTitle: 'Laporan Surat Pernyataan Mahasiswa Baru',
    viewMode: 'surat_pernyataan',
    emptyInlineAlert: 'Pendaftar belum diterima pada salah satu prodi pilihan',
    disableFiltersWhenPendaftarSelected: true,
    breadcrumbLabel: 'Surat Pernyataan Mahasiswa Baru',
    siakadPath: 'repp_pernyataan',
    repPath: 'rep_pernyataan',
    defaultPeriode: '2027 Genap',
    defaultProgramStudiTree: 'Universitas Ibn Khaldun',
    fields: [
      'periodeNoPrefix',
      'programStudiTree',
      'jalur',
      'gelombang',
      'sistemKuliah',
      'pendaftarAutocompleteLoa',
    ],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Mahasiswa' },
      { key: 'prodiDiterima', label: 'Program Studi' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'statusPernyataan', label: 'Status Surat', align: 'center' },
    ],
    buildRows: (filters) => {
      const isAccepted = (item) => {
        const st = item.statuses || [];
        return (
          st.includes('Lulus') ||
          st.includes('Sudah Daftar Ulang') ||
          st.includes('Sudah Memiliki NIM')
        );
      };

      if (filters.pendaftarId) {
        return NORMALIZED_PENDAFTAR.filter((item) => item.id === filters.pendaftarId);
      }
      const q = (filters.pendaftar || '').trim().toLowerCase();
      if (q) {
        return NORMALIZED_PENDAFTAR.filter(
          (item) =>
            `${item.kode} - ${item.nama}`.toLowerCase() === q ||
            item.kode.toLowerCase() === q ||
            item.nama.toLowerCase().includes(q)
        ).slice(0, 5);
      }

      return applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi:
          filters.programStudiTree &&
          !filters.programStudiTree.startsWith('--') &&
          filters.programStudiTree !== 'Universitas Ibn Khaldun'
            ? filters.programStudiTree
            : '-- Pilih Unit / Program Studi --',
      })
        .filter(isAccepted)
        .slice(0, 5);
    },
  },
  'kelulusan/kelulusan-pendaftar': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Kelulusan Pendaftar',
    breadcrumbLabel: 'Kelulusan Pendaftar',
    siakadPath: 'repp_kelulusan',
    repPath: 'rep_kelulusan',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'statusKelulusan'],
    columns: [
      { key: 'kodePendaftar', label: 'ID Pendaftar', align: 'center' },
      { key: 'namaPendaftar', label: 'Nama Pendaftar' },
      { key: 'programStudi', label: 'Program Studi' },
      { key: 'pil', label: 'Pilihan', align: 'center' },
      { key: 'nilai', label: 'Nilai', align: 'center' },
      { key: 'statusLulusan', label: 'Status Kelulusan', align: 'center' },
    ],
    buildRows: (filters) =>
      buildInitialRekomendasiProdiRows()
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (
            filters.prodi &&
            !filters.prodi.startsWith('--') &&
            item.programStudi !== filters.prodi
          ) {
            return false;
          }
          if (
            filters.statusKelulusan &&
            !filters.statusKelulusan.startsWith('--') &&
            item.statusLulusan !== filters.statusKelulusan
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 35),
  },
  'kelulusan/daftar-ulang': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Daftar Ulang',
    reportTitle: 'Laporan Daftar Ulang',
    underlineTitle: true,
    hideEmptyBanner: true,
    emptyRowText: 'Data tidak ditemukan.',
    breadcrumbLabel: 'Daftar Ulang',
    siakadPath: 'repp_daftarulang',
    repPath: 'rep_daftarulang',
    defaultPeriode: '2026 Genap',
    defaultGelombang: '-- Pilih Gelombang --',
    defaultJalur: '-- Pilih Jalur Pendaftar --',
    defaultSistemKuliah: '-- Pilih Sistem Kuliah --',
    defaultProgramStudiPilih: '-- Pilih Program Studi --',
    defaultStatusDaftarUlang: '-- Pilih Status --',
    fields: [
      'periodeNoPrefix',
      'gelombang',
      'jalur',
      'sistemKuliah',
      'programStudiPilih',
      'statusDaftarUlang',
      'tglDaftarUlangAwal',
      'tglDaftarUlangAkhir',
    ],
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '-' },
        {
          label: 'Jalur',
          value: !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Program Studi',
          value:
            !filters.programStudiPilih ||
            filters.programStudiPilih.startsWith('--') ||
            filters.programStudiPilih === 'Universitas Ibn Khaldun'
              ? 'Semua Prodi'
              : filters.programStudiPilih,
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
        {
          label: 'Status',
          value:
            !filters.statusDaftarUlang || filters.statusDaftarUlang.startsWith('--')
              ? 'Semua Status'
              : filters.statusDaftarUlang,
        },
      ],
    }),
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'jkShort', label: 'JK', align: 'center' },
      { key: 'prodiDiterimaDisplay', label: 'Prodi Diterima' },
      { key: 'tglDaftarUlangDisplay', label: 'Tgl. Daftar Ulang' },
      { key: 'daftarUlangText', label: 'Daftar Ulang' },
      { key: 'nimDisplay', label: 'NIM', align: 'center' },
    ],
    buildRows: (filters) => {
      const bulanNama = [
        'Januari',
        'Februari',
        'Maret',
        'April',
        'Mei',
        'Juni',
        'Juli',
        'Agustus',
        'September',
        'Oktober',
        'November',
        'Desember',
      ];
      const pad = (n) => String(n).padStart(2, '0');

      return applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi:
          filters.programStudiPilih &&
          !filters.programStudiPilih.startsWith('--') &&
          filters.programStudiPilih !== 'Universitas Ibn Khaldun'
            ? filters.programStudiPilih
            : '-- Pilih Unit / Program Studi --',
      })
        .slice(0, 80)
        .map((item, idx) => {
          const isMhs =
            item.statuses.includes('Sudah Memiliki NIM') || (item.nim && item.nim !== '-');
          const isDU = isMhs || item.statuses.includes('Sudah Daftar Ulang') || idx % 3 !== 0;
          const statusDU = isMhs
            ? 'Sudah Menjadi Mahasiswa'
            : isDU
              ? 'Daftar Ulang'
              : 'Belum Daftar Ulang';
          const day = 1 + ((idx * 5 + 9) % 27);
          const monthIdx = (idx * 2 + 1) % 7;
          const year = (item.periode || '2026').slice(0, 4);
          const jam = `${pad(8 + (idx % 10))}:${pad((idx * 13 + 7) % 60)}:${pad(
            (idx * 17 + 11) % 60
          )}`;
          const tglDaftarUlangDisplay = isDU
            ? `${day} ${bulanNama[monthIdx]} ${year}, ${jam}`
            : '-';

          return {
            ...item,
            jkShort: item.jenisKelamin === 'Perempuan' ? 'P' : 'L',
            prodiDiterimaDisplay:
              item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : item.prodi1,
            tglDaftarUlangDisplay,
            daftarUlangText: isDU ? 'Sudah Daftar Ulang' : 'Belum Daftar Ulang',
            nimDisplay: isMhs
              ? item.nim && item.nim !== '-'
                ? item.nim
                : `26110${String(4010001 + idx * 17).slice(0, 7)}`
              : '-',
            statusDU,
          };
        })
        .filter((item) => {
          if (
            filters.statusDaftarUlang &&
            !filters.statusDaftarUlang.startsWith('--') &&
            item.statusDU !== filters.statusDaftarUlang
          ) {
            return false;
          }
          if (filters.tglDaftarUlangAwal && item.tglDaftarIso < filters.tglDaftarUlangAwal) {
            return false;
          }
          if (filters.tglDaftarUlangAkhir && item.tglDaftarIso > filters.tglDaftarUlangAkhir) {
            return false;
          }
          return true;
        })
        .slice(0, 35);
    },
  },
  'kelulusan/diterima-per-prodi': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Pendaftar Diterima Per Prodi',
    breadcrumbLabel: 'Diterima Per Prodi',
    siakadPath: 'repp_diterimaprodi',
    repPath: 'rep_diterimaprodi',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi'],
    columns: [
      { key: 'prodi', label: 'Program Studi' },
      { key: 'pendaftar', label: 'Jumlah Pendaftar', align: 'center' },
      { key: 'diterima', label: 'Diterima', align: 'center' },
      { key: 'daftarUlang', label: 'Daftar Ulang', align: 'center' },
      { key: 'memilikiNim', label: 'Memiliki NIM', align: 'center' },
    ],
    buildRows: (filters) => {
      const grouped = new Map();
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters).forEach((item, idx) => {
        const key = item.prodi1;
        const cur = grouped.get(key) || {
          prodi: key,
          pendaftar: 0,
          diterima: 0,
          daftarUlang: 0,
          memilikiNim: 0,
        };
        cur.pendaftar += 1;
        if (item.statuses.includes('Lulus') || idx % 2 === 0) cur.diterima += 1;
        if (item.statuses.includes('Sudah Daftar Ulang') || idx % 3 === 0) cur.daftarUlang += 1;
        if (item.statuses.includes('Sudah Memiliki NIM') || idx % 4 === 0) cur.memilikiNim += 1;
        grouped.set(key, cur);
      });
      return Array.from(grouped.values()).sort((a, b) => b.pendaftar - a.pendaftar);
    },
  },
  'kelulusan/pembatalan-nim': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Laporan Pembatalan NIM',
    breadcrumbLabel: 'Pembatalan NIM',
    siakadPath: 'repp_batalnim',
    repPath: 'rep_batalnim',
    fields: ['periode', 'gelombang', 'jalur', 'prodi'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nimBatal', label: 'NIM Dibatalkan', align: 'center' },
      { key: 'nama', label: 'Nama Mahasiswa' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'alasan', label: 'Alasan Pembatalan' },
      { key: 'tglBatal', label: 'Tanggal Batal', align: 'center' },
    ],
    buildRows: (filters) => {
      const alasanPool = [
        'Mengundurkan diri',
        'Pindah Program Studi',
        'Tidak melengkapi berkas daftar ulang',
      ];
      return applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 8)
        .map((item, idx) => ({
          ...item,
          nimBatal: `26110${String(801 + idx)}`,
          alasan: alasanPool[idx % alasanPool.length],
          tglBatal: `${String(12 + idx).padStart(2, '0')} Nov 2026`,
        }));
    },
  },

  // ======================== 4. REKAPITULASI ========================
  'rekapitulasi/rekap-pendaftar': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekapitulasi Pendaftar',
    breadcrumbLabel: 'Rekap Pendaftar',
    siakadPath: 'repp_rekappendaftar',
    repPath: 'rep_rekappendaftar',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah'],
    columns: [
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'sistemKuliah', label: 'Sistem Kuliah' },
      { key: 'total', label: 'Total Pendaftar', align: 'center' },
      { key: 'finalisasi', label: 'Sudah Finalisasi', align: 'center' },
      { key: 'lulus', label: 'Lulus Seleksi', align: 'center' },
      { key: 'daftarUlang', label: 'Daftar Ulang', align: 'center' },
    ],
    buildRows: (filters) => {
      const map = new Map();
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters).forEach((item, idx) => {
        const key = `${item.jalur}||${item.sistemKuliah}`;
        const cur = map.get(key) || {
          jalur: item.jalur,
          sistemKuliah: item.sistemKuliah,
          total: 0,
          finalisasi: 0,
          lulus: 0,
          daftarUlang: 0,
        };
        cur.total += 1;
        if (item.statuses.includes('Sudah Finalisasi') || idx % 2 === 0) cur.finalisasi += 1;
        if (item.statuses.includes('Lulus') || idx % 3 === 0) cur.lulus += 1;
        if (item.statuses.includes('Sudah Daftar Ulang') || idx % 4 === 0) cur.daftarUlang += 1;
        map.set(key, cur);
      });
      return Array.from(map.values()).sort((a, b) => b.total - a.total);
    },
  },
  'rekapitulasi/rekap-sekolah': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Sekolah Pendaftar',
    reportTitle: 'Laporan Rekapitulasi Sekolah Pendaftar',
    hidePeriodeInTitle: true,
    showDateFooter: true,
    breadcrumbLabel: 'Sekolah Pendaftar',
    siakadPath: 'repp_rekapsekolah',
    repPath: 'rep_rekapsekolah',
    defaultPeriode: '2027 Genap',
    fields: [
      'periode',
      'gelombang',
      'jalurPilih',
      'sistemKuliah',
      'pilihanProdiKe',
      'programStudiPilih',
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode',
          value:
            !filters.periode || filters.periode.startsWith('--')
              ? 'Semua Periode'
              : filters.periode,
        },
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Program Studi',
          value:
            !filters.programStudiPilih || filters.programStudiPilih.startsWith('--')
              ? 'Semua Program Studi'
              : filters.programStudiPilih,
        },
      ],
      right: [
        {
          label: 'Jalur',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
    }),
    columns: [
      { key: 'namaSekolah', label: 'Nama Sekolah' },
      { key: 'peminat', label: 'Peminat', align: 'right' },
      { key: 'pendaftar', label: 'Pendaftar', align: 'right' },
      { key: 'diterima', label: 'Diterima', align: 'right' },
      { key: 'daftarUlang', label: 'Daftar Ulang', align: 'right' },
      { key: 'memilikiNim', label: 'Memiliki NIM', align: 'right' },
    ],
    buildRows: (filters) => {
      const prodiFilter =
        filters.programStudiPilih && !filters.programStudiPilih.startsWith('--')
          ? normalizeProdiKey(filters.programStudiPilih)
          : '';
      const pilihanFilter = filters.pilihanProdiKe || '';

      const matched = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        if (prodiFilter) {
          let targetProdi = `${item.prodi1 || ''} ${item.prodi2 || ''} ${item.prodi3 || ''} ${item.prodiDiterima || ''}`;
          if (pilihanFilter === 'Pilihan 1') targetProdi = item.prodi1 || '';
          else if (pilihanFilter === 'Pilihan 2') targetProdi = item.prodi2 || '';
          else if (pilihanFilter === 'Pilihan 3') targetProdi = item.prodi3 || '';
          if (!normalizeProdiKey(targetProdi).includes(prodiFilter)) return false;
        } else if (pilihanFilter === 'Pilihan 2' && (!item.prodi2 || item.prodi2 === '-')) {
          return false;
        } else if (pilihanFilter === 'Pilihan 3' && (!item.prodi3 || item.prodi3 === '-')) {
          return false;
        }
        return true;
      });

      if (matched.length === 0) return [];

      const baselineCount = Math.max(
        1,
        NORMALIZED_PENDAFTAR.filter((item) => item.periode === '2026 Ganjil').length
      );
      const ratio = matched.length / baselineCount;

      const isPascaFilter =
        (filters.jalur || '').toUpperCase().includes('PASCASARJANA') ||
        (filters.programStudiPilih || '').startsWith('S2') ||
        (filters.programStudiPilih || '').startsWith('S3');

      const tidakInputRow = {
        name: 'TIDAK INPUT SEKOLAH',
        peminat: 118,
        pendaftar: 78,
        lulus: 56,
        daftarUlang: 53,
        mahasiswa: 53,
      };

      const sourcePool = isPascaFilter
        ? [tidakInputRow, ...basePerguruanTinggiData]
        : [tidakInputRow, ...baseSekolahData, ...basePerguruanTinggiData];

      return sourcePool
        .map((s) => {
          const peminat = Math.round((s.peminat || 0) * ratio);
          const pendaftar = Math.min(peminat, Math.round((s.pendaftar || 0) * ratio));
          const diterima = Math.min(pendaftar, Math.round((s.lulus || 0) * ratio));
          const daftarUlang = Math.min(diterima, Math.round((s.daftarUlang || 0) * ratio));
          const memilikiNim = Math.min(daftarUlang, Math.round((s.mahasiswa || 0) * ratio));
          return {
            namaSekolah: String(s.name || '').toUpperCase(),
            peminat,
            pendaftar,
            diterima,
            daftarUlang,
            memilikiNim,
          };
        })
        .filter((row) => row.peminat > 0)
        .sort((a, b) => {
          if (a.namaSekolah === 'TIDAK INPUT SEKOLAH') return -1;
          if (b.namaSekolah === 'TIDAK INPUT SEKOLAH') return 1;
          return b.peminat - a.peminat || b.pendaftar - a.pendaftar;
        })
        .slice(0, 120);
    },
  },
  'rekapitulasi/rekap-kota': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Kota Pendaftar',
    reportTitle: 'Laporan Rekapitulasi Kota Pendaftar',
    hidePeriodeInTitle: true,
    showDateFooter: true,
    breadcrumbLabel: 'Rekap Kota Pendaftar',
    siakadPath: 'repp_rekapkota',
    repPath: 'rep_rekapkota',
    defaultPeriode: '2027 Genap',
    fields: [
      'periode',
      'gelombang',
      'jalurPilih',
      'sistemKuliah',
      'pilihanProdiKe',
      'programStudiPilih',
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode',
          value:
            !filters.periode || filters.periode.startsWith('--')
              ? 'Semua Periode'
              : filters.periode,
        },
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Program Studi',
          value:
            !filters.programStudiPilih || filters.programStudiPilih.startsWith('--')
              ? 'Semua Program Studi'
              : stripJenjangProdi(filters.programStudiPilih),
        },
      ],
      right: [
        {
          label: 'Jalur',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
    }),
    columns: [
      { key: 'namaKota', label: 'Nama Kota' },
      { key: 'peminat', label: 'Peminat', align: 'right' },
      { key: 'pendaftar', label: 'Pendaftar', align: 'right' },
      { key: 'diterima', label: 'Diterima', align: 'right' },
      { key: 'daftarUlang', label: 'Daftar Ulang', align: 'right' },
      { key: 'memilikiNim', label: 'Memiliki NIM', align: 'right' },
    ],
    buildRows: (filters) => {
      const prodiFilter =
        filters.programStudiPilih && !filters.programStudiPilih.startsWith('--')
          ? normalizeProdiKey(filters.programStudiPilih)
          : '';
      const pilihanFilter = filters.pilihanProdiKe || '';

      const matched = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        if (prodiFilter) {
          let targetProdi = `${item.prodi1 || ''} ${item.prodi2 || ''} ${item.prodi3 || ''} ${item.prodiDiterima || ''}`;
          if (pilihanFilter === 'Pilihan 1') targetProdi = item.prodi1 || '';
          else if (pilihanFilter === 'Pilihan 2') targetProdi = item.prodi2 || '';
          else if (pilihanFilter === 'Pilihan 3') targetProdi = item.prodi3 || '';
          if (!normalizeProdiKey(targetProdi).includes(prodiFilter)) return false;
        } else if (pilihanFilter === 'Pilihan 2' && (!item.prodi2 || item.prodi2 === '-')) {
          return false;
        } else if (pilihanFilter === 'Pilihan 3' && (!item.prodi3 || item.prodi3 === '-')) {
          return false;
        }
        return true;
      });

      if (matched.length === 0) return [];

      const baselineCount = Math.max(
        1,
        NORMALIZED_PENDAFTAR.filter((item) => item.periode === '2026 Ganjil').length
      );
      const ratio = matched.length / baselineCount;

      const tidakInputKota = {
        name: 'TIDAK INPUT Kota',
        peminat: 252,
        pendaftar: 82,
        lulus: 52,
        daftarUlang: 49,
        mahasiswa: 45,
      };

      return [tidakInputKota, ...baseWilayahData]
        .map((w) => {
          const peminat = Math.round((w.peminat || 0) * ratio);
          const pendaftar = Math.min(peminat, Math.round((w.pendaftar || 0) * ratio));
          const diterima = Math.min(pendaftar, Math.round((w.lulus || 0) * ratio));
          const daftarUlang = Math.min(diterima, Math.round((w.daftarUlang || 0) * ratio));
          const memilikiNim = Math.min(daftarUlang, Math.round((w.mahasiswa || 0) * ratio));
          return {
            namaKota: w.name,
            peminat,
            pendaftar,
            diterima,
            daftarUlang,
            memilikiNim,
          };
        })
        .filter((row) => row.peminat > 0)
        .sort((a, b) => b.peminat - a.peminat || b.pendaftar - a.pendaftar);
    },
  },
  'rekapitulasi/rekap-prodi': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Prodi Pendaftar',
    reportTitle: 'Laporan Rekap Pendaftar',
    breadcrumbLabel: 'Prodi Pendaftar',
    siakadPath: 'repp_rekapprodi',
    repPath: 'rep_rekapprodi',
    defaultPeriode: '2027 Genap',
    underlineTitle: true,
    hideNoColumn: true,
    hideEmptyBanner: true,
    fields: [
      'periodeNoPrefix',
      'gelombang',
      'jalurPilih',
      'sistemKuliah',
      'pilihanProdiKe',
      'tglDaftarAwal',
      'tglDaftarAkhir',
    ],
    getReportHeaderTitle: (filters) =>
      `Laporan Rekap Pendaftar\nPeriode ${filters.periode || '2027 Genap'}`,
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '2027 Genap' },
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
      ],
      right: [
        {
          label: 'Jalur',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
    }),
    columns: [
      { key: 'prodi', label: 'Program Studi' },
      { key: 'peminat', label: 'Peminat', align: 'right' },
      { key: 'pendaftar', label: 'Pendaftar', align: 'right' },
      { key: 'diterima', label: 'Diterima', align: 'right' },
      { key: 'daftarUlang', label: 'Daftar Ulang', align: 'right' },
      { key: 'memilikiNim', label: 'Memiliki NIM', align: 'right' },
    ],
    buildRows: (filters) => {
      const matched = applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: '-- Pilih Unit / Program Studi --',
      });

      const countsByProdi = new Map();
      const pilihanFilter = filters.pilihanProdiKe || '';

      matched.forEach((item) => {
        const statuses = item.statuses || [];
        const isActivePendaftar =
          statuses.includes('Akun Aktif (Pendaftar)') ||
          !statuses.includes('Akun Belum Aktif (Peminat)');
        const hasNim = statuses.includes('Sudah Memiliki NIM') || (item.nim && item.nim !== '-');
        const hasDu = hasNim || statuses.includes('Sudah Daftar Ulang');
        const isDiterima = hasDu || statuses.includes('Lulus');

        let targetProdi = item.prodi1 || '';
        if (pilihanFilter === 'Pilihan 2') {
          targetProdi = item.prodi2 && item.prodi2 !== '-' ? item.prodi2 : '';
        } else if (pilihanFilter === 'Pilihan 3') {
          targetProdi = item.prodi3 && item.prodi3 !== '-' ? item.prodi3 : '';
        } else if (
          (!pilihanFilter || pilihanFilter.startsWith('--')) &&
          isDiterima &&
          item.prodiDiterima &&
          item.prodiDiterima !== '-'
        ) {
          targetProdi = item.prodiDiterima;
        }

        const key = normalizeProdiKey(targetProdi);
        if (!key) return;

        const cur = countsByProdi.get(key) || {
          peminat: 0,
          pendaftar: 0,
          diterima: 0,
          daftarUlang: 0,
          memilikiNim: 0,
        };
        cur.peminat += 1;
        if (isActivePendaftar) cur.pendaftar += 1;
        if (isDiterima) cur.diterima += 1;
        if (hasDu) cur.daftarUlang += 1;
        if (hasNim) cur.memilikiNim += 1;
        countsByProdi.set(key, cur);
      });

      const treeItems = SELEKSI_PRODI_DITERIMA_TREE.filter(
        (opt) => opt !== '-- Semua Prodi Diterima --' && opt !== 'Universitas Ibn Khaldun'
      );

      const faculties = [];
      let currentFac = null;

      treeItems.forEach((raw) => {
        if (raw.startsWith('-- ') && !raw.startsWith('--- ')) {
          currentFac = {
            name: raw.replace(/^--\s*/, '').trim(),
            prodis: [],
            peminat: 0,
            pendaftar: 0,
            diterima: 0,
            daftarUlang: 0,
            memilikiNim: 0,
          };
          faculties.push(currentFac);
        } else if (raw.startsWith('--- ') && currentFac) {
          const prodiName = raw.replace(/^---\s*/, '').trim();
          const stats = countsByProdi.get(normalizeProdiKey(prodiName)) || {
            peminat: 0,
            pendaftar: 0,
            diterima: 0,
            daftarUlang: 0,
            memilikiNim: 0,
          };
          currentFac.prodis.push({ name: prodiName, ...stats });
          currentFac.peminat += stats.peminat;
          currentFac.pendaftar += stats.pendaftar;
          currentFac.diterima += stats.diterima;
          currentFac.daftarUlang += stats.daftarUlang;
          currentFac.memilikiNim += stats.memilikiNim;
        }
      });

      const rows = [];
      faculties.forEach((fac, fIdx) => {
        rows.push({
          id: `rekapprodi-fac-${fIdx}`,
          prodi: fac.name,
          peminat: fac.peminat,
          pendaftar: fac.pendaftar,
          diterima: fac.diterima,
          daftarUlang: fac.daftarUlang,
          memilikiNim: fac.memilikiNim,
          rowBold: true,
          rowIndent: 0,
        });
        fac.prodis.forEach((p, pIdx) => {
          rows.push({
            id: `rekapprodi-prodi-${fIdx}-${pIdx}`,
            prodi: p.name,
            peminat: p.peminat,
            pendaftar: p.pendaftar,
            diterima: p.diterima,
            daftarUlang: p.daftarUlang,
            memilikiNim: p.memilikiNim,
            rowBold: false,
            rowIndent: 0,
          });
        });
      });

      return rows;
    },
  },
  'rekapitulasi/kuota-ukt': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Kuota UKT',
    reportTitle: 'Laporan Rekap Kuota UKT',
    breadcrumbLabel: 'Kuota UKT',
    siakadPath: 'repp_kuotaukt',
    repPath: 'rep_kuotaukt',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    underlineTitle: true,
    emptyBannerAboveKop: true,
    hideNoColumn: true,
    emptyRowText: 'Data Pendaftar Tidak Ditemukan',
    fields: [
      'periodeNoPrefix',
      'jalurNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterimaTree',
    ],
    getReportHeaderTitle: (filters) =>
      `Laporan Rekap Kuota UKT\nPeriode ${filters.periode || '2027 Genap'}`,
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '2027 Genap' },
        {
          label: 'Jalur',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Prodi Diterima',
          value:
            !filters.prodiDiterima || filters.prodiDiterima.startsWith('--')
              ? 'Universitas Ibn Khaldun'
              : filters.prodiDiterima,
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
    }),
    groupedHeader: {
      topRow: [
        { label: 'Program\nStudi', rowSpan: 2, width: '170px' },
        { label: 'KIP KULIAH', colSpan: 2 },
        { label: 'KELOMPOK 2', colSpan: 2 },
        { label: 'KELOMPOK 3', colSpan: 2 },
        { label: 'KELOMPOK 4', colSpan: 2 },
        { label: 'KELOMPOK 5', colSpan: 2 },
        { label: 'AFIRMASI UIKA\nBOGOR SKEMA 1', colSpan: 2 },
        { label: 'AFIRMASI UIKA\nBOGOR SKEMA 2', colSpan: 2 },
        { label: 'ALUMNI', colSpan: 2 },
        { label: 'KIP KULIAH 2024', colSpan: 2 },
        { label: 'KERJA SAMA', colSpan: 2 },
      ],
      subRow: Array.from({ length: 10 }).flatMap(() => [
        { label: 'KUOTA' },
        { label: 'PENERIMA' },
      ]),
    },
    columns: [
      { key: 'prodi', label: 'Program Studi' },
      { key: 'kipKuota', label: 'KUOTA', align: 'center' },
      { key: 'kipPenerima', label: 'PENERIMA', align: 'center' },
      { key: 'k2Kuota', label: 'KUOTA', align: 'center' },
      { key: 'k2Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'k3Kuota', label: 'KUOTA', align: 'center' },
      { key: 'k3Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'k4Kuota', label: 'KUOTA', align: 'center' },
      { key: 'k4Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'k5Kuota', label: 'KUOTA', align: 'center' },
      { key: 'k5Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'af1Kuota', label: 'KUOTA', align: 'center' },
      { key: 'af1Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'af2Kuota', label: 'KUOTA', align: 'center' },
      { key: 'af2Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'alumniKuota', label: 'KUOTA', align: 'center' },
      { key: 'alumniPenerima', label: 'PENERIMA', align: 'center' },
      { key: 'kip24Kuota', label: 'KUOTA', align: 'center' },
      { key: 'kip24Penerima', label: 'PENERIMA', align: 'center' },
      { key: 'ksKuota', label: 'KUOTA', align: 'center' },
      { key: 'ksPenerima', label: 'PENERIMA', align: 'center' },
    ],
    buildRows: (filters) => {
      const matched = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        return true;
      });

      if (matched.length === 0) return [];

      const byProdi = new Map();
      matched.forEach((item, idx) => {
        const prodiRaw =
          item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : item.prodi1 || '';
        const key = normalizeProdiKey(prodiRaw);
        if (!key) return;
        const cur = byProdi.get(key) || {
          prodi: prodiRaw,
          kipPenerima: 0,
          k2Penerima: 0,
          k3Penerima: 0,
          k4Penerima: 0,
          k5Penerima: 0,
          af1Penerima: 0,
          af2Penerima: 0,
          alumniPenerima: 0,
          kip24Penerima: 0,
          ksPenerima: 0,
        };
        const jUpper = (item.jalur || '').toUpperCase();
        if (jUpper.includes('KIP')) {
          cur.kipPenerima += 1;
        } else if (item.uktKelompok?.includes('UKT 2')) {
          cur.k2Penerima += 1;
        } else if (item.uktKelompok?.includes('UKT 3')) {
          cur.k3Penerima += 1;
        } else if (item.uktKelompok?.includes('UKT 4')) {
          cur.k4Penerima += 1;
        } else if (item.uktKelompok?.includes('UKT 5')) {
          cur.k5Penerima += 1;
        } else if (idx % 5 === 0) {
          cur.af1Penerima += 1;
        } else if (idx % 5 === 1) {
          cur.af2Penerima += 1;
        } else if (idx % 5 === 2) {
          cur.alumniPenerima += 1;
        } else if (idx % 5 === 3) {
          cur.kip24Penerima += 1;
        } else {
          cur.ksPenerima += 1;
        }
        byProdi.set(key, cur);
      });

      const selectedProdi = filters.prodiDiterima;
      const hasProdiFilter =
        selectedProdi &&
        !selectedProdi.startsWith('--') &&
        selectedProdi !== 'Universitas Ibn Khaldun';

      const rows = [];
      let currentFac = '';
      SELEKSI_PRODI_DITERIMA_TREE.forEach((raw, idx) => {
        if (raw.startsWith('-- ') && !raw.startsWith('--- ')) {
          currentFac = raw.replace(/^--\s*/, '').trim();
          return;
        }
        if (!raw.startsWith('--- ')) return;
        const prodiName = raw.replace(/^---\s*/, '').trim();
        if (
          hasProdiFilter &&
          normalizeProdiKey(prodiName) !== normalizeProdiKey(selectedProdi) &&
          normalizeProdiKey(currentFac) !== normalizeProdiKey(selectedProdi)
        ) {
          return;
        }
        const stat = byProdi.get(normalizeProdiKey(prodiName));
        if (!stat) return;
        rows.push({
          id: `kuota-ukt-${idx}`,
          prodi: prodiName,
          kipKuota: Math.max(10, stat.kipPenerima + 5),
          kipPenerima: stat.kipPenerima,
          k2Kuota: Math.max(15, stat.k2Penerima + 5),
          k2Penerima: stat.k2Penerima,
          k3Kuota: Math.max(20, stat.k3Penerima + 5),
          k3Penerima: stat.k3Penerima,
          k4Kuota: Math.max(20, stat.k4Penerima + 5),
          k4Penerima: stat.k4Penerima,
          k5Kuota: Math.max(15, stat.k5Penerima + 5),
          k5Penerima: stat.k5Penerima,
          af1Kuota: Math.max(5, stat.af1Penerima + 3),
          af1Penerima: stat.af1Penerima,
          af2Kuota: Math.max(5, stat.af2Penerima + 3),
          af2Penerima: stat.af2Penerima,
          alumniKuota: Math.max(10, stat.alumniPenerima + 4),
          alumniPenerima: stat.alumniPenerima,
          kip24Kuota: Math.max(5, stat.kip24Penerima + 3),
          kip24Penerima: stat.kip24Penerima,
          ksKuota: Math.max(5, stat.ksPenerima + 3),
          ksPenerima: stat.ksPenerima,
        });
      });

      return rows;
    },
  },
  'rekapitulasi/bidikmisi': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Pendaftar KIP Kuliah',
    reportTitle: 'Rekap Pendaftar KIP Kuliah',
    breadcrumbLabel: 'Bidikmisi',
    siakadPath: 'repp_rekapbidikmisi',
    repPath: 'rep_rekapbidikmisi',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    underlineTitle: true,
    emptyBannerAboveKop: true,
    emptyRowText: 'Data Pendaftar Tidak Ditemukan',
    fields: [
      'periodeNoPrefix',
      'jalurNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterimaTree',
    ],
    getReportHeaderTitle: (filters) =>
      `Rekap Pendaftar KIP Kuliah\nPeriode ${filters.periode || '2027 Genap'}`,
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Periode', value: filters.periode || '2027 Genap' },
        {
          label: 'Jalur',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Prodi Diterima',
          value:
            !filters.prodiDiterima || filters.prodiDiterima.startsWith('--')
              ? 'Universitas Ibn Khaldun'
              : filters.prodiDiterima,
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
    }),
    columns: [
      { key: 'prodi', label: 'PROGRAM STUDI' },
      { key: 'peminatKip', label: 'PEMINAT KIP KULIAH', align: 'right' },
      { key: 'lulus', label: 'LULUS', align: 'right' },
      { key: 'ditolak', label: 'DITOLAK', align: 'right' },
    ],
    buildRows: (filters) => {
      const selectedProdi = filters.prodiDiterima;
      const hasProdiFilter =
        selectedProdi &&
        !selectedProdi.startsWith('--') &&
        selectedProdi !== 'Universitas Ibn Khaldun';

      const allowedProdiKeys = new Set();
      if (hasProdiFilter) {
        let currentFac = '';
        SELEKSI_PRODI_DITERIMA_TREE.forEach((raw) => {
          if (raw.startsWith('-- ') && !raw.startsWith('--- ')) {
            currentFac = raw.replace(/^--\s*/, '').trim();
          } else if (raw.startsWith('--- ')) {
            const prodiName = raw.replace(/^---\s*/, '').trim();
            if (
              normalizeProdiKey(prodiName) === normalizeProdiKey(selectedProdi) ||
              normalizeProdiKey(currentFac) === normalizeProdiKey(selectedProdi)
            ) {
              allowedProdiKeys.add(normalizeProdiKey(prodiName));
            }
          }
        });
      }

      const matched = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        const isKip = (item.jalur || '').toUpperCase().includes('KIP') || Boolean(item.bidikmisi);
        if (!isKip) return false;

        if (hasProdiFilter) {
          const itemProdi =
            item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : item.prodi1 || '';
          if (!allowedProdiKeys.has(normalizeProdiKey(itemProdi))) return false;
        }
        return true;
      });

      const map = new Map();
      matched.forEach((m) => {
        const prodiRaw =
          m.prodiDiterima && m.prodiDiterima !== '-' ? m.prodiDiterima : m.prodi1 || 'S1 - Manajemen';
        const key = normalizeProdiKey(prodiRaw);
        const cur = map.get(key) || {
          prodi: prodiRaw,
          peminatKip: 0,
          lulus: 0,
          ditolak: 0,
        };
        cur.peminatKip += 1;
        const st = m.statuses || [];
        const isLulus =
          st.includes('Lulus') ||
          st.includes('Sudah Daftar Ulang') ||
          st.includes('Sudah Memiliki NIM');
        if (isLulus) {
          cur.lulus += 1;
        } else {
          cur.ditolak += 1;
        }
        map.set(key, cur);
      });

      return Array.from(map.values()).sort((a, b) => b.peminatKip - a.peminatKip);
    },
  },
  'rekapitulasi/rekomendasi-prodi': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Rekomendasi Prodi',
    reportTitle: 'Rekap Rekomendasi Prodi',
    breadcrumbLabel: 'Rekomendasi Prodi',
    siakadPath: 'repp_rekaprekomprodi',
    repPath: 'rep_rekaprekomprodi',
    defaultPeriode: '2027 Genap',
    defaultGelombang: 'Gelombang 1',
    defaultJalur: 'SBMPTN',
    defaultSistemKuliah: 'Reguler',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    defaultPilihanSemua: '-- Semua Pilihan --',
    defaultStatusRekomendasi: '-- Semua Status --',
    underlineTitle: true,
    hideNoColumn: true,
    hideEmptyBanner: true,
    fields: [
      'periode',
      'gelombang',
      'jalur',
      'sistemKuliah',
      'prodiDiterimaTree',
      'pilihanSemua',
      'statusRekapRekom',
    ],
    getReportHeaderTitle: (filters) =>
      `Rekap Rekomendasi Prodi\n${
        !filters.periode || filters.periode.startsWith('--')
          ? 'Semua Periode'
          : `Periode ${filters.periode}`
      }`,
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode',
          value:
            !filters.periode || filters.periode.startsWith('--')
              ? 'Semua Periode'
              : filters.periode,
        },
        {
          label: 'Jalur',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Prodi Diterima',
          value:
            !filters.prodiDiterima || filters.prodiDiterima.startsWith('--')
              ? 'Universitas Ibn Khaldun'
              : filters.prodiDiterima,
        },
      ],
      right: [
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
    }),
    columns: [
      { key: 'programStudi', label: 'PROGRAM STUDI' },
      { key: 'grade', label: 'Grade', align: 'right' },
      { key: 'nilaiTerendah', label: 'Nilai Terendah', align: 'right' },
      { key: 'nilaiTertinggi', label: 'Nilai Tertinggi', align: 'right' },
      { key: 'nilaiRataRata', label: 'Nilai Rata-rata', align: 'right' },
      { key: 'jumlahNilaiLulus', label: 'Jumlah Nilai Lulus', align: 'right' },
      { key: 'jumlahPendaftar', label: 'Jumlah Pendaftar', align: 'right' },
      { key: 'kuota', label: 'Kuota', align: 'right' },
      { key: 'rekomendasi', label: 'Rekomendasi', align: 'right' },
      { key: 'diterima', label: 'Diterima', align: 'right' },
      { key: 'afirmasi', label: 'Afirmasi', align: 'right' },
      { key: 'afirmasiDisetujui', label: 'Afirmasi Disetujui', align: 'right' },
    ],
    buildRows: (filters) => {
      const KUOTA_BY_PRODI = {
        [normalizeProdiKey('Prof - Pendidikan Profesi Guru')]: 1000,
        [normalizeProdiKey('S1 - Pendidikan Bahasa Inggris')]: 100,
        [normalizeProdiKey('S2 - Hukum Bisnis (S2)')]: 100,
        [normalizeProdiKey('S1 - Ilmu Hukum')]: 150,
        [normalizeProdiKey('S1 - Manajemen')]: 200,
        [normalizeProdiKey('D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)')]: 100,
        [normalizeProdiKey('S1 - Akuntansi')]: 150,
        [normalizeProdiKey('S1 - Bisnis Digital')]: 100,
        [normalizeProdiKey('S1 - Perdagangan Internasional')]: 80,
        [normalizeProdiKey('S1 - Pendidikan Agama Islam')]: 160,
        [normalizeProdiKey('S1 - Ekonomi Syariah')]: 120,
        [normalizeProdiKey('S1 - Komunikasi dan Penyiaran Islam')]: 100,
        [normalizeProdiKey('S1 - Teknik Informatika')]: 180,
        [normalizeProdiKey('S1 - Sistem Informasi')]: 120,
        [normalizeProdiKey('S1 - Teknik Sipil')]: 100,
        [normalizeProdiKey('S1 - Teknik Mesin')]: 80,
        [normalizeProdiKey('S1 - Teknik Elektro')]: 80,
        [normalizeProdiKey('S1 - Kesehatan Masyarakat')]: 100,
        [normalizeProdiKey('S1 - Gizi')]: 80,
        [normalizeProdiKey('S2 - Pendidikan Agama Islam (S2)')]: 80,
        [normalizeProdiKey('S2 - Ekonomi Syariah (S2)')]: 60,
        [normalizeProdiKey('S2 - Manajemen (S2)')]: 60,
      };

      const matched = NORMALIZED_PENDAFTAR.filter((item) => {
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          return false;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          return false;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          return false;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          return false;
        }
        return true;
      });

      const pilihanFilter = filters.pilihanSemua || '-- Semua Pilihan --';
      const statusFilter = filters.statusRekomendasi || '-- Semua Status --';
      const statsByProdi = new Map();

      matched.forEach((item, idx) => {
        const st = item.statuses || [];
        const isDiterima =
          st.includes('Lulus') ||
          st.includes('Sudah Daftar Ulang') ||
          st.includes('Sudah Memiliki NIM');
        const isAfirmasiDisetujui = !isDiterima && idx % 17 === 0;
        const isAfirmasi = !isDiterima && !isAfirmasiDisetujui && idx % 13 === 0;
        const isRekomendasi =
          !isDiterima && !isAfirmasi && !isAfirmasiDisetujui && st.includes('Sudah Finalisasi');

        const derivedStatus = isDiterima
          ? 'Diterima'
          : isAfirmasiDisetujui
            ? 'Afirmasi Disetujui'
            : isAfirmasi
              ? 'Afirmasi'
              : isRekomendasi
                ? 'Rekomendasi'
                : 'Lainnya';

        if (!statusFilter.startsWith('--') && derivedStatus !== statusFilter) {
          return;
        }

        let targetProdi =
          item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : item.prodi1 || '';
        if (pilihanFilter === 'Pilihan 1') {
          targetProdi = item.prodi1 || '';
        } else if (pilihanFilter === 'Pilihan 2') {
          targetProdi = item.prodi2 && item.prodi2 !== '-' ? item.prodi2 : '';
        } else if (pilihanFilter === 'Pilihan 3') {
          targetProdi = item.prodi3 && item.prodi3 !== '-' ? item.prodi3 : '';
        }

        const key = normalizeProdiKey(targetProdi);
        if (!key) return;

        const seed = Number(String(item.kode || idx).slice(-4)) || idx;
        const score = isDiterima ? 72 + (seed % 25) : 58 + (seed % 24);
        const passedGrade = score >= 65;

        const cur = statsByProdi.get(key) || {
          scores: [],
          jumlahNilaiLulus: 0,
          jumlahPendaftar: 0,
          rekomendasi: 0,
          diterima: 0,
          afirmasi: 0,
          afirmasiDisetujui: 0,
        };
        cur.scores.push(score);
        if (passedGrade) cur.jumlahNilaiLulus += 1;
        cur.jumlahPendaftar += 1;
        if (derivedStatus === 'Rekomendasi') cur.rekomendasi += 1;
        if (derivedStatus === 'Diterima') cur.diterima += 1;
        if (derivedStatus === 'Afirmasi') cur.afirmasi += 1;
        if (derivedStatus === 'Afirmasi Disetujui') cur.afirmasiDisetujui += 1;
        statsByProdi.set(key, cur);
      });

      const formatStatMetrics = (agg) => {
        const hasScores = agg.scores.length > 0;
        const minVal = hasScores ? Math.min(...agg.scores) : 0;
        const maxVal = hasScores ? Math.max(...agg.scores) : 0;
        const avgVal = hasScores
          ? agg.scores.reduce((s, v) => s + v, 0) / agg.scores.length
          : 0;
        return {
          grade: hasScores ? '65.00' : '0.00',
          nilaiTerendah: minVal.toFixed(2),
          nilaiTertinggi: maxVal.toFixed(2),
          nilaiRataRata: avgVal.toFixed(2),
          jumlahNilaiLulus: agg.jumlahNilaiLulus,
          jumlahPendaftar: agg.jumlahPendaftar,
          kuota: agg.kuota,
          rekomendasi: agg.rekomendasi,
          diterima: agg.diterima,
          afirmasi: agg.afirmasi,
          afirmasiDisetujui: agg.afirmasiDisetujui,
        };
      };

      const treeItems = SELEKSI_PRODI_DITERIMA_TREE.filter(
        (opt) => opt !== '-- Semua Prodi Diterima --' && opt !== 'Universitas Ibn Khaldun'
      );

      const faculties = [];
      let currentFac = null;

      treeItems.forEach((raw) => {
        if (raw.startsWith('-- ') && !raw.startsWith('--- ')) {
          currentFac = {
            name: raw.replace(/^--\s*/, '').trim(),
            prodis: [],
            scores: [],
            jumlahNilaiLulus: 0,
            jumlahPendaftar: 0,
            kuota: 0,
            rekomendasi: 0,
            diterima: 0,
            afirmasi: 0,
            afirmasiDisetujui: 0,
          };
          faculties.push(currentFac);
        } else if (raw.startsWith('--- ') && currentFac) {
          const prodiRaw = raw.replace(/^---\s*/, '').trim();
          const prodiDisplay = stripJenjangProdi(prodiRaw);
          const key = normalizeProdiKey(prodiRaw);
          const kuota = KUOTA_BY_PRODI[key] ?? 0;
          const s = statsByProdi.get(key) || {
            scores: [],
            jumlahNilaiLulus: 0,
            jumlahPendaftar: 0,
            rekomendasi: 0,
            diterima: 0,
            afirmasi: 0,
            afirmasiDisetujui: 0,
          };
          const prodiEntry = {
            rawName: prodiRaw,
            displayName: prodiDisplay,
            ...s,
            kuota,
          };
          currentFac.prodis.push(prodiEntry);
          currentFac.scores.push(...s.scores);
          currentFac.jumlahNilaiLulus += s.jumlahNilaiLulus;
          currentFac.jumlahPendaftar += s.jumlahPendaftar;
          currentFac.kuota += kuota;
          currentFac.rekomendasi += s.rekomendasi;
          currentFac.diterima += s.diterima;
          currentFac.afirmasi += s.afirmasi;
          currentFac.afirmasiDisetujui += s.afirmasiDisetujui;
        }
      });

      const selectedProdi = filters.prodiDiterima;
      const hasProdiFilter =
        selectedProdi &&
        !selectedProdi.startsWith('--') &&
        selectedProdi !== 'Universitas Ibn Khaldun';

      const visibleFaculties = hasProdiFilter
        ? faculties
            .map((fac) => {
              if (normalizeProdiKey(fac.name) === normalizeProdiKey(selectedProdi)) {
                return fac;
              }
              const matchedProdis = fac.prodis.filter(
                (p) => normalizeProdiKey(p.rawName) === normalizeProdiKey(selectedProdi)
              );
              if (matchedProdis.length === 0) return null;
              return {
                name: fac.name,
                prodis: matchedProdis,
                scores: matchedProdis.flatMap((p) => p.scores),
                jumlahNilaiLulus: matchedProdis.reduce((a, p) => a + p.jumlahNilaiLulus, 0),
                jumlahPendaftar: matchedProdis.reduce((a, p) => a + p.jumlahPendaftar, 0),
                kuota: matchedProdis.reduce((a, p) => a + p.kuota, 0),
                rekomendasi: matchedProdis.reduce((a, p) => a + p.rekomendasi, 0),
                diterima: matchedProdis.reduce((a, p) => a + p.diterima, 0),
                afirmasi: matchedProdis.reduce((a, p) => a + p.afirmasi, 0),
                afirmasiDisetujui: matchedProdis.reduce((a, p) => a + p.afirmasiDisetujui, 0),
              };
            })
            .filter(Boolean)
        : faculties;

      const univAgg = {
        scores: visibleFaculties.flatMap((f) => f.scores),
        jumlahNilaiLulus: visibleFaculties.reduce((a, f) => a + f.jumlahNilaiLulus, 0),
        jumlahPendaftar: visibleFaculties.reduce((a, f) => a + f.jumlahPendaftar, 0),
        kuota: visibleFaculties.reduce((a, f) => a + f.kuota, 0),
        rekomendasi: visibleFaculties.reduce((a, f) => a + f.rekomendasi, 0),
        diterima: visibleFaculties.reduce((a, f) => a + f.diterima, 0),
        afirmasi: visibleFaculties.reduce((a, f) => a + f.afirmasi, 0),
        afirmasiDisetujui: visibleFaculties.reduce((a, f) => a + f.afirmasiDisetujui, 0),
      };

      const rows = [
        {
          id: 'rekaprekom-univ',
          programStudi: 'Universitas Ibn Khaldun',
          ...formatStatMetrics(univAgg),
          rowBold: false,
          rowIndent: 0,
        },
      ];

      visibleFaculties.forEach((fac, fIdx) => {
        rows.push({
          id: `rekaprekom-fac-${fIdx}`,
          programStudi: fac.name,
          ...formatStatMetrics(fac),
          rowBold: false,
          rowIndent: 1,
        });
        fac.prodis.forEach((p, pIdx) => {
          rows.push({
            id: `rekaprekom-prodi-${fIdx}-${pIdx}`,
            programStudi: p.displayName,
            ...formatStatMetrics(p),
            rowBold: false,
            rowIndent: 2,
          });
        });
      });

      return rows;
    },
  },
  'rekapitulasi/persentase-kuesioner': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Persentase Kuesioner',
    reportTitle: 'Rekap Persentase Kuesioner',
    breadcrumbLabel: 'Rekap Persentase Kuesioner',
    siakadPath: 'repp_persentasekuesioner',
    repPath: 'rep_persentasekuesioner',
    viewMode: 'persentase_kuesioner',
    defaultPeriode: '2027 Genap',
    fields: ['periode', 'jalur', 'gelombang', 'sistemKuliah'],
    columns: [
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'gelombang', label: 'Gelombang', align: 'center' },
      { key: 'sistemKuliah', label: 'Sistem Kuliah', align: 'center' },
      { key: 'periode', label: 'Periode', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: '-- Pilih Unit / Program Studi --',
      }),
  },
  'rekapitulasi/ukuran-jas': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekap Ukuran Jas Almamater',
    reportTitle: 'Rekap Ukuran Jas Almamater',
    hidePeriodeInTitle: true,
    breadcrumbLabel: 'Rekap Ukuran Jas Almamater',
    siakadPath: 'repp_rekapalmamater',
    repPath: 'rep_rekapalmamater',
    defaultPeriode: '2027 Genap',
    defaultProdiDiterima: '-- Pilih Prodi Diterima --',
    defaultUkuranJas: '-- Pilih Ukuran Jas Almamater --',
    defaultStatusAlmamater: 'Diterima',
    fields: [
      'periode',
      'jalur',
      'gelombang',
      'sistemKuliah',
      'prodiDiterimaTree',
      'ukuranJasAlmamater',
      'statusAlmamater',
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode',
          value:
            !filters.periode || filters.periode.startsWith('--')
              ? 'Semua Periode'
              : filters.periode,
        },
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
        {
          label: 'Prodi Diterima',
          value:
            !filters.prodiDiterima ||
            filters.prodiDiterima.startsWith('--') ||
            filters.prodiDiterima === 'Universitas Ibn Khaldun'
              ? 'Semua Prodi'
              : stripJenjangProdi(filters.prodiDiterima),
        },
      ],
      right: [
        {
          label: 'Jalur Pendaftaran',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
        {
          label: 'Status Pendaftar',
          value: filters.statusAlmamater || 'Diterima',
        },
      ],
    }),
    columns: [
      { key: 'kode', label: 'Kode Pendaftar' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodiDiterimaDisplay', label: 'Prodi Diterima' },
      { key: 'nimDisplay', label: 'NIM Pendaftar' },
      { key: 'ukuranJas', label: 'Ukuran Jas Almamater', align: 'center' },
    ],
    getFooterSummary: (rows = []) => {
      const counts = {};
      rows.forEach((r) => {
        const sz = r.ukuranJas || '-';
        counts[sz] = (counts[sz] || 0) + 1;
      });
      const order = ['S', 'M', 'L', 'XL', 'XXL', 'L3', 'L4', 'L5', 'L6'];
      const breakdown = Object.keys(counts)
        .sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return a.localeCompare(b);
        })
        .map((sz) => ({ label: sz, count: counts[sz] }));

      return {
        leftTitle: 'Total Ukuran Jas Almamater',
        rightTitle: `Total Jas Almamater: ${rows.length}`,
        breakdown,
      };
    },
    buildRows: (filters) => {
      const selectedProdi = filters.prodiDiterima;
      const hasProdiFilter =
        selectedProdi &&
        !selectedProdi.startsWith('--') &&
        selectedProdi !== 'Universitas Ibn Khaldun';

      const allowedProdiKeys = new Set();
      if (hasProdiFilter) {
        let currentFac = '';
        SELEKSI_PRODI_DITERIMA_TREE.forEach((raw) => {
          if (raw.startsWith('-- ') && !raw.startsWith('--- ')) {
            currentFac = raw.replace(/^--\s*/, '').trim();
          } else if (raw.startsWith('--- ')) {
            const prodiName = raw.replace(/^---\s*/, '').trim();
            if (
              normalizeProdiKey(prodiName) === normalizeProdiKey(selectedProdi) ||
              normalizeProdiKey(currentFac) === normalizeProdiKey(selectedProdi)
            ) {
              allowedProdiKeys.add(normalizeProdiKey(prodiName));
            }
          }
        });
      }

      const statusFilter = filters.statusAlmamater || 'Diterima';
      const ukuranFilter =
        filters.ukuranJasAlmamater && !filters.ukuranJasAlmamater.startsWith('--')
          ? filters.ukuranJasAlmamater
          : '';

      const hashCode = (str = '') => {
        let h = 0;
        for (let i = 0; i < str.length; i += 1) {
          h = (h * 31 + str.charCodeAt(i)) >>> 0;
        }
        return h;
      };

      const matched = [];
      for (let i = 0; i < NORMALIZED_PENDAFTAR.length; i += 1) {
        const item = NORMALIZED_PENDAFTAR[i];
        if (
          filters.periode &&
          !filters.periode.startsWith('--') &&
          item.periode !== filters.periode
        ) {
          continue;
        }
        if (
          filters.jalur &&
          !filters.jalur.startsWith('--') &&
          item.jalur.toLowerCase() !== filters.jalur.toLowerCase()
        ) {
          continue;
        }
        if (
          filters.gelombang &&
          !filters.gelombang.startsWith('--') &&
          item.gelombang !== filters.gelombang
        ) {
          continue;
        }
        if (
          filters.sistemKuliah &&
          !filters.sistemKuliah.startsWith('--') &&
          item.sistemKuliah.toLowerCase() !== filters.sistemKuliah.toLowerCase()
        ) {
          continue;
        }

        const st = item.statuses || [];
        const hasNim = st.includes('Sudah Memiliki NIM') || (item.nim && item.nim !== '-');
        const isDu = hasNim || st.includes('Sudah Daftar Ulang');
        const isDiterima = isDu || st.includes('Lulus');
        if (!isDiterima) continue;
        if (statusFilter === 'Diterima & Sudah Daftar Ulang' && !isDu) continue;
        if (statusFilter === 'Diterima & Belum Daftar Ulang' && isDu) continue;

        const prodiRaw =
          item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : item.prodi1 || '';
        if (hasProdiFilter && !allowedProdiKeys.has(normalizeProdiKey(prodiRaw))) {
          continue;
        }

        const h = hashCode(`${item.id || ''}-${item.kode || ''}`);
        const ukuranJas = ['S', 'M', 'L', 'XL'][h % 4];
        if (ukuranFilter && ukuranJas !== ukuranFilter) continue;

        const prodiClean = stripJenjangProdi(prodiRaw);
        const nimVal = hasNim
          ? item.nim && item.nim !== '-'
            ? item.nim
            : `26110${String(4050001 + (h % 99999)).slice(0, 7)}`
          : '';

        matched.push({
          id: item.id,
          kode: item.kode,
          nama: (item.nama || '').toUpperCase(),
          prodiDiterimaDisplay: prodiClean,
          nimDisplay: nimVal,
          ukuranJas,
        });
      }

      return matched
        .sort(
          (a, b) =>
            a.prodiDiterimaDisplay.localeCompare(b.prodiDiterimaDisplay) ||
            a.kode.localeCompare(b.kode)
        )
        .slice(0, 150);
    },
  },
  'rekapitulasi/rekap-kuesioner': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Laporan Kuesioner Pendaftar',
    reportTitle: 'Laporan Daftar Kuesioner Pendaftar',
    breadcrumbLabel: 'Laporan Daftar Kuesioner Pendaftar',
    siakadPath: 'repp_kuisionerpendaftar',
    repPath: 'rep_kuisionerpendaftar',
    viewMode: 'kuesioner_pendaftar',
    defaultPeriode: '2027 Genap',
    fields: [
      'periode',
      'jalur',
      'gelombang',
      'sistemKuliah',
      'pendaftarAutocompleteClean',
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Periode Pendaftaran',
          value:
            !filters.periode || filters.periode.startsWith('--')
              ? 'Semua Periode'
              : filters.periode,
        },
        {
          label: 'Sistem Kuliah',
          value:
            !filters.sistemKuliah || filters.sistemKuliah.startsWith('--')
              ? 'Semua Sistem Kuliah'
              : filters.sistemKuliah,
        },
      ],
      right: [
        {
          label: 'Jalur Pendaftaran',
          value:
            !filters.jalur || filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
        },
        {
          label: 'Gelombang',
          value:
            !filters.gelombang || filters.gelombang.startsWith('--')
              ? 'Semua Gelombang'
              : filters.gelombang,
        },
      ],
    }),
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'periode', label: 'Periode', align: 'center' },
      { key: 'jalur', label: 'Jalur' },
    ],
    buildRows: (filters) => {
      if (filters.pendaftarId) {
        return NORMALIZED_PENDAFTAR.filter((item) => item.id === filters.pendaftarId);
      }
      const q = (filters.pendaftar || '').trim().toLowerCase();
      if (q) {
        return NORMALIZED_PENDAFTAR.filter(
          (item) =>
            `${item.kode} - ${item.nama}`.toLowerCase() === q ||
            item.kode.toLowerCase().includes(q) ||
            item.nama.toLowerCase().includes(q)
        ).slice(0, 20);
      }
      return applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: '-- Pilih Unit / Program Studi --',
      }).slice(0, 25);
    },
  },
  'rekapitulasi/rekap-rekomendasi': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekapitulasi Pemberi Rekomendasi',
    breadcrumbLabel: 'Rekap Rekomendasi',
    siakadPath: 'repp_rekaprekomendasi',
    repPath: 'rep_rekaprekomendasi',
    fields: ['periode', 'gelombang', 'jalur'],
    columns: [
      { key: 'kodeReferral', label: 'Kode Referral', align: 'center' },
      { key: 'nama', label: 'Nama Pemberi Rekomendasi' },
      { key: 'nomorHp', label: 'Nomor HP' },
      { key: 'sekolah', label: 'Sekolah' },
      { key: 'totalPendaftar', label: 'Pendaftar Direkomendasikan', align: 'center' },
      { key: 'daftarUlang', label: 'Sudah Daftar Ulang', align: 'center' },
    ],
    buildRows: () =>
      getRekomendasiList().map((item, idx) => ({
        kodeReferral: item.kodeReferral,
        nama: item.nama,
        nomorHp: item.nomorHp || '-',
        sekolah: item.sekolah || '-',
        totalPendaftar: 12 - (idx % 9),
        daftarUlang: Math.max(1, 8 - (idx % 6)),
      })),
  },
};

// ======================== 5. LAPORAN MANUAL ========================
export const INITIAL_LAPORAN_MANUAL_LIST = [
  {
    id: 'lm-1',
    kode: 'LM001',
    nama: 'Rekap Pendaftar Aktif Per Fakultas',
    kategori: 'Pendaftar',
    keterangan: 'Menampilkan daftar pendaftar aktif dikelompokkan berdasarkan fakultas tujuan.',
    aktif: true,
    diperbarui: '24 Nov 2026',
  },
  {
    id: 'lm-2',
    kode: 'LM002',
    nama: 'Daftar Calon Mahasiswa KIP Kuliah Terverifikasi',
    kategori: 'Seleksi',
    keterangan: 'Export data pendaftar jalur Beasiswa KIP yang berkasnya telah diverifikasi.',
    aktif: true,
    diperbarui: '20 Nov 2026',
  },
  {
    id: 'lm-3',
    kode: 'LM003',
    nama: 'Laporan Statistik Sumber Informasi & Referral',
    kategori: 'Rekapitulasi',
    keterangan: 'Analisis efektivitas media promosi dan kode referral pemberi rekomendasi.',
    aktif: true,
    diperbarui: '18 Nov 2026',
  },
];

export const LAPORAN_MANUAL_STORAGE_KEY = 'spmb_uika_laporan_manual_v1';

export const getLaporanManualList = () => {
  if (typeof window === 'undefined') return INITIAL_LAPORAN_MANUAL_LIST;
  try {
    const raw = window.localStorage.getItem(LAPORAN_MANUAL_STORAGE_KEY);
    if (!raw) return INITIAL_LAPORAN_MANUAL_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Abaikan error parse dan gunakan data default
  }
  return INITIAL_LAPORAN_MANUAL_LIST;
};

export const saveLaporanManualList = (list) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LAPORAN_MANUAL_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Abaikan error storage
  }
};
