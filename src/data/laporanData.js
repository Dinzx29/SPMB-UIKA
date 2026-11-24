// DATA MASTER, MENU, & GENERATOR LAPORAN SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { basePendaftarList } from './pendaftarData';
import {
  buildInitialNilaiSeleksiRows,
  getPeriodeOptions,
  SELEKSI_PRODI_DITERIMA_TREE,
} from './seleksiData';
import { buildInitialRekomendasiProdiRows } from './kelulusanData';
import {
  getRekomendasiList,
  getKuesionerList,
  getRuangList,
  getSekolahList,
} from './referensiData';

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
      { label: 'Jadwal Seleksi', to: '/admin/laporan/seleksi/jadwal-seleksi' },
      { label: 'Daftar Hadir Ujian', to: '/admin/laporan/seleksi/daftar-hadir' },
      { label: 'Kartu Ujian', to: '/admin/laporan/seleksi/kartu-ujian' },
      { label: 'Nilai Seleksi', to: '/admin/laporan/seleksi/nilai-seleksi' },
      { label: 'Syarat Seleksi', to: '/admin/laporan/seleksi/syarat-seleksi' },
      { label: 'Rapor Pendaftar', to: '/admin/laporan/seleksi/rapor-pendaftar' },
    ],
  },
  {
    key: 'kelulusan',
    label: 'Kelulusan',
    heading: 'KELULUSAN',
    items: [
      { label: 'Kelulusan Pendaftar', to: '/admin/laporan/kelulusan/kelulusan-pendaftar' },
      { label: 'Daftar Ulang', to: '/admin/laporan/kelulusan/daftar-ulang' },
      { label: 'Diterima Per Prodi', to: '/admin/laporan/kelulusan/diterima-per-prodi' },
      { label: 'Pembatalan NIM', to: '/admin/laporan/kelulusan/pembatalan-nim' },
    ],
  },
  {
    key: 'rekapitulasi',
    label: 'Rekapitulasi',
    heading: 'REKAPITULASI',
    items: [
      { label: 'Rekap Pendaftar', to: '/admin/laporan/rekapitulasi/rekap-pendaftar' },
      { label: 'Rekap Sekolah', to: '/admin/laporan/rekapitulasi/rekap-sekolah' },
      { label: 'Rekap Kota / Kabupaten', to: '/admin/laporan/rekapitulasi/rekap-kota' },
      { label: 'Rekap Prodi', to: '/admin/laporan/rekapitulasi/rekap-prodi' },
      { label: 'Rekap Kuesioner', to: '/admin/laporan/rekapitulasi/rekap-kuesioner' },
      { label: 'Rekap Rekomendasi', to: '/admin/laporan/rekapitulasi/rekap-rekomendasi' },
    ],
  },
  {
    key: 'manual',
    label: 'Laporan Manual',
    heading: 'LAPORAN MANUAL',
    items: [{ label: 'Laporan Manual', to: '/admin/laporan/manual' }],
  },
];

export const LAPORAN_PERIODE_REQUIRED_OPTIONS = getPeriodeOptions();
export const LAPORAN_PERIODE_OPTIONS = ['-- Semua Periode --', ...LAPORAN_PERIODE_REQUIRED_OPTIONS];

export const LAPORAN_PRODI_OPTIONS = [
  '-- Pilih Unit / Program Studi --',
  ...SELEKSI_PRODI_DITERIMA_TREE.filter((p) => !p.startsWith('--')),
];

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
  { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
  { key: 'nama', label: 'Nama Pendaftar' },
  { key: 'noUjian', label: 'No. Ujian', align: 'center' },
  { key: 'nim', label: 'NIM', align: 'center' },
  { key: 'periode', label: 'Periode', align: 'center' },
  { key: 'jalur', label: 'Jalur Pendaftaran' },
  { key: 'gelombang', label: 'Gelombang', align: 'center' },
  { key: 'sistemKuliah', label: 'Sistem Kuliah', align: 'center' },
  { key: 'kodeProdiDiterima', label: 'Kode Prodi Diterima', align: 'center' },
  { key: 'prodiPilihan', label: 'Prodi Pilihan' },
  { key: 'prodiDiterima', label: 'Prodi Diterima' },
  { key: 'telepon', label: 'No. HP' },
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
      if (target === 'Peminat') {
        if (item.statuses.includes('Akun Aktif (Pendaftar)')) return false;
      } else if (target === 'Akun Aktif') {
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
      return result.slice(0, 60);
    },
  },
  'pendaftar/ukt': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan UKT Pendaftar',
    breadcrumbLabel: 'UKT',
    siakadPath: 'repp_uktpendaftar',
    repPath: 'rep_uktpendaftar',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'uktKelompok', label: 'Kelompok UKT' },
      { key: 'nominalFormatted', label: 'Nominal UKT', align: 'right' },
      { key: 'statusValidasi', label: 'Status Validasi', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item, idx) => ({
          ...item,
          nominalFormatted: formatRupiah(item.uktNominal),
          statusValidasi: idx % 3 === 0 ? 'Menunggu Verifikasi' : 'Tervalidasi',
        })),
  },
  'pendaftar/bidikmisi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Bidikmisi / KIP Kuliah',
    breadcrumbLabel: 'Bidikmisi',
    siakadPath: 'repp_bidikmisi',
    repPath: 'rep_bidikmisi',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'sekolah', label: 'Asal Sekolah' },
      { key: 'prodi1', label: 'Pilihan Prodi' },
      { key: 'skorKip', label: 'Poin KIP', align: 'center' },
      { key: 'rekomendasiKip', label: 'Status KIP Kuliah', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .filter((item) => item.isKip)
        .slice(0, 25)
        .map((item) => ({
          ...item,
          rekomendasiKip: item.skorKip >= 75 ? 'Direkomendasikan' : 'Dalam Peninjauan',
        })),
  },
  'pendaftar/per-tahap': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Pendaftar Per Tahap',
    breadcrumbLabel: 'Pendaftar Per Tahap',
    siakadPath: 'repp_tahappendaftar',
    repPath: 'rep_tahappendaftar',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'tahap', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'jalurLengkap', label: 'Periode / Gelombang' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'prodi1', label: 'Prodi Pilihan' },
      { key: 'tahapSaatIni', label: 'Tahap Saat Ini', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .filter((item) => {
          if (!filters.tahap || filters.tahap.startsWith('--')) return true;
          if (filters.tahap === 'Lulus Seleksi') return item.statuses.includes('Lulus');
          return item.statuses.includes(filters.tahap);
        })
        .slice(0, 35)
        .map((item) => ({
          ...item,
          jalurLengkap: `${item.periode} - ${item.gelombang}`,
          tahapSaatIni: item.statusUtama,
        })),
  },
  'pendaftar/bukti-pendaftaran': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Bukti Pendaftaran',
    breadcrumbLabel: 'Bukti Pendaftaran',
    siakadPath: 'repp_buktipendaftaran',
    repPath: 'rep_buktipendaftaran',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'noBukti', label: 'No. Bukti', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'tglDaftar', label: 'Tanggal Daftar', align: 'center' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'prodi1', label: 'Pilihan Prodi 1' },
      { key: 'statusBayar', label: 'Status Pembayaran', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item, idx) => ({
          ...item,
          noBukti: `BP-UIKA-${String(2026001 + idx)}`,
          statusBayar: idx % 4 === 0 ? 'Belum Lunas' : 'Lunas',
        })),
  },
  'pendaftar/pilihan-prodi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Pilihan Prodi Pendaftar',
    breadcrumbLabel: 'Pilihan Prodi Pendaftar',
    siakadPath: 'repp_pilihanprodi',
    repPath: 'rep_pilihanprodi',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'prodi1', label: 'Pilihan 1' },
      { key: 'prodi2', label: 'Pilihan 2' },
      { key: 'prodi3', label: 'Pilihan 3' },
    ],
    buildRows: (filters) => applyCommonFilters(NORMALIZED_PENDAFTAR, filters).slice(0, 35),
  },
  'pendaftar/perekomendasi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Perekomendasi Pendaftar',
    breadcrumbLabel: 'Perekomendasi Pendaftar',
    siakadPath: 'repp_perekomendasi',
    repPath: 'rep_perekomendasi',
    fields: ['periode', 'gelombang', 'jalur', 'rekomendasi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'pemberiRekomendasi', label: 'Pemberi Rekomendasi' },
      { key: 'kodeReferral', label: 'Kode Referral', align: 'center' },
      { key: 'sekolahRef', label: 'Sekolah / Instansi' },
    ],
    buildRows: (filters) => {
      const rekomList = getRekomendasiList();
      return applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item, idx) => {
          const ref = rekomList[idx % Math.max(1, rekomList.length)] || {
            nama: 'Neneng Amaliah',
            kodeReferral: 'UR002',
            sekolah: 'SMKN 3 BOGOR',
          };
          return {
            ...item,
            pemberiRekomendasi: ref.nama,
            kodeReferral: ref.kodeReferral,
            sekolahRef: ref.sekolah || '-',
          };
        })
        .filter((item) => {
          if (!filters.rekomendasi || filters.rekomendasi.startsWith('--')) return true;
          return item.pemberiRekomendasi === filters.rekomendasi;
        });
    },
  },
  'pendaftar/perhitungan-ukt': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Perhitungan UKT Pendaftar',
    breadcrumbLabel: 'Perhitungan UKT Pendaftar',
    siakadPath: 'repp_hitungukt',
    repPath: 'rep_hitungukt',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodi1', label: 'Program Studi' },
      { key: 'uktPoin', label: 'Total Poin', align: 'center' },
      { key: 'uktKelompok', label: 'Rekomendasi Kelompok UKT' },
      { key: 'nominalFormatted', label: 'Tarif UKT', align: 'right' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item) => ({
          ...item,
          nominalFormatted: formatRupiah(item.uktNominal),
        })),
  },

  // ======================== 2. SELEKSI ========================
  'seleksi/jadwal-seleksi': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Jadwal Seleksi',
    breadcrumbLabel: 'Jadwal Seleksi',
    siakadPath: 'repp_jadwalseleksi',
    repPath: 'rep_jadwalseleksi',
    fields: ['periode', 'gelombang', 'jalur', 'jenisSeleksi', 'ruang'],
    columns: [
      { key: 'kodeJadwal', label: 'Kode Jadwal', align: 'center' },
      { key: 'jenisSeleksi', label: 'Jenis Seleksi' },
      { key: 'tanggal', label: 'Tanggal Pelaksanaan', align: 'center' },
      { key: 'waktu', label: 'Waktu', align: 'center' },
      { key: 'ruang', label: 'Ruang Ujian' },
      { key: 'dayaTampung', label: 'Kapasitas', align: 'center' },
      { key: 'peserta', label: 'Jumlah Peserta', align: 'center' },
    ],
    buildRows: (filters) => {
      const ruangList = getRuangList();
      const jenisList = [
        'Ujian Tulis Berbasis Komputer (CBT)',
        'Wawancara',
        "Kelancaran (Keterampilan dalam Membaca Al-Qur'an)",
        'Asesmen Portofolio RPL',
      ];
      return ruangList
        .slice(0, 12)
        .map((r, idx) => ({
          kodeJadwal: `JDW-2026-${String(idx + 1).padStart(2, '0')}`,
          jenisSeleksi: jenisList[idx % jenisList.length],
          tanggal: `${String(10 + (idx % 15)).padStart(2, '0')} Des 2026`,
          waktu: idx % 2 === 0 ? '08:00 - 10:00 WIB' : '13:00 - 15:00 WIB',
          ruang: r.nama,
          dayaTampung: r.dayaTampung,
          peserta: Math.min(Number(r.dayaTampung || 20), 12 + (idx % 9)),
        }))
        .filter((row) => {
          if (
            filters.jenisSeleksi &&
            !filters.jenisSeleksi.startsWith('--') &&
            row.jenisSeleksi !== filters.jenisSeleksi
          ) {
            return false;
          }
          if (filters.ruang && !filters.ruang.startsWith('--') && row.ruang !== filters.ruang) {
            return false;
          }
          return true;
        });
    },
  },
  'seleksi/daftar-hadir': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Daftar Hadir Ujian',
    breadcrumbLabel: 'Daftar Hadir Ujian',
    siakadPath: 'repp_daftarhadir',
    repPath: 'rep_daftarhadir',
    fields: ['periode', 'gelombang', 'jalur', 'jenisSeleksi', 'ruang'],
    columns: [
      { key: 'noUjian', label: 'No. Ujian', align: 'center' },
      { key: 'idPendaftar', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Peserta' },
      { key: 'lp', label: 'L/P', align: 'center' },
      { key: 'ruang', label: 'Ruang' },
      { key: 'ttd', label: 'Tanda Tangan', align: 'center' },
    ],
    buildRows: (filters) => {
      const ruangList = getRuangList();
      return buildInitialNilaiSeleksiRows()
        .map((item, idx) => ({
          ...item,
          ruang: ruangList[idx % Math.max(1, ruangList.length)]?.nama || 'Ruang 01',
          ttd: `${idx + 1}. ........................`,
        }))
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (filters.ruang && !filters.ruang.startsWith('--') && item.ruang !== filters.ruang) {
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
    title: 'Laporan Kartu Ujian Pendaftar',
    breadcrumbLabel: 'Kartu Ujian',
    siakadPath: 'repp_kartuujian',
    repPath: 'rep_kartuujian',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'pendaftar'],
    columns: [
      { key: 'noUjian', label: 'No. Peserta Ujian', align: 'center' },
      { key: 'idPendaftar', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Peserta' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'seleksi', label: 'Jenis Seleksi' },
      { key: 'statusCetak', label: 'Status Kartu', align: 'center' },
    ],
    buildRows: (filters) =>
      buildInitialNilaiSeleksiRows()
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (filters.pendaftar && filters.pendaftar.trim()) {
            const q = filters.pendaftar.trim().toLowerCase();
            if (!`${item.idPendaftar} ${item.nama}`.toLowerCase().includes(q)) return false;
          }
          return true;
        })
        .slice(0, 30)
        .map((item) => ({
          ...item,
          statusCetak: 'Siap Cetak',
        })),
  },
  'seleksi/nilai-seleksi': {
    groupKey: 'seleksi',
    groupLabel: 'Seleksi',
    title: 'Laporan Nilai Seleksi',
    breadcrumbLabel: 'Nilai Seleksi',
    siakadPath: 'repp_nilaiseleksi',
    repPath: 'rep_nilaiseleksi',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'jenisSeleksi', 'pendaftar'],
    columns: [
      { key: 'idPendaftar', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'jalur', label: 'Jalur' },
      { key: 'seleksi', label: 'Jenis Seleksi' },
      { key: 'nilaiDisplay', label: 'Nilai Akhir', align: 'center' },
      { key: 'statusKelulusan', label: 'Status', align: 'center' },
    ],
    buildRows: (filters) =>
      buildInitialNilaiSeleksiRows()
        .filter((item) => {
          if (
            filters.periode &&
            !filters.periode.startsWith('--') &&
            item.periode !== filters.periode
          ) {
            return false;
          }
          if (
            filters.jenisSeleksi &&
            !filters.jenisSeleksi.startsWith('--') &&
            item.seleksi !== filters.jenisSeleksi
          ) {
            return false;
          }
          if (filters.pendaftar && filters.pendaftar.trim()) {
            const q = filters.pendaftar.trim().toLowerCase();
            if (!`${item.idPendaftar} ${item.nama}`.toLowerCase().includes(q)) return false;
          }
          return true;
        })
        .slice(0, 35)
        .map((item) => ({
          ...item,
          nilaiDisplay: item.nilai !== null ? item.nilai : '-',
        })),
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
    breadcrumbLabel: 'Rapor Pendaftar',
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
    title: 'Laporan Daftar Ulang Pendaftar',
    breadcrumbLabel: 'Daftar Ulang',
    siakadPath: 'repp_daftarulang',
    repPath: 'rep_daftarulang',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftar'],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodi1', label: 'Prodi Diterima' },
      { key: 'nim', label: 'NIM', align: 'center' },
      { key: 'statusDU', label: 'Status Daftar Ulang', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item, idx) => ({
          ...item,
          statusDU:
            item.statuses.includes('Sudah Daftar Ulang') || idx % 2 === 0
              ? 'Sudah Daftar Ulang'
              : 'Belum Daftar Ulang',
        })),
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
    title: 'Rekapitulasi Asal Sekolah',
    breadcrumbLabel: 'Rekap Sekolah',
    siakadPath: 'repp_rekapsekolah',
    repPath: 'rep_rekapsekolah',
    fields: ['periode', 'gelombang', 'jalur', 'provinsi'],
    columns: [
      { key: 'npsn', label: 'NPSN', align: 'center' },
      { key: 'nama', label: 'Nama Sekolah' },
      { key: 'kota', label: 'Kota / Kabupaten' },
      { key: 'provinsi', label: 'Provinsi' },
      { key: 'jumlahPendaftar', label: 'Jumlah Pendaftar', align: 'center' },
      { key: 'jumlahDiterima', label: 'Diterima', align: 'center' },
    ],
    buildRows: (filters) => {
      const sekolahList = getSekolahList();
      return sekolahList
        .filter((s) => {
          if (
            filters.provinsi &&
            !filters.provinsi.startsWith('--') &&
            s.provinsi !== filters.provinsi
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 25)
        .map((s, idx) => ({
          npsn: s.npsn,
          nama: s.nama,
          kota: s.kota,
          provinsi: s.provinsi,
          jumlahPendaftar: 18 - (idx % 14),
          jumlahDiterima: Math.max(1, 13 - (idx % 11)),
        }));
    },
  },
  'rekapitulasi/rekap-kota': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekapitulasi Kota / Kabupaten',
    breadcrumbLabel: 'Rekap Kota / Kabupaten',
    siakadPath: 'repp_rekapkota',
    repPath: 'rep_rekapkota',
    fields: ['periode', 'gelombang', 'jalur', 'provinsi'],
    columns: [
      { key: 'kota', label: 'Kota / Kabupaten' },
      { key: 'pendaftar', label: 'Jumlah Pendaftar', align: 'center' },
      { key: 'lulus', label: 'Lulus Seleksi', align: 'center' },
      { key: 'persen', label: 'Persentase', align: 'right' },
    ],
    buildRows: (filters) => {
      const list = applyCommonFilters(NORMALIZED_PENDAFTAR, filters);
      const map = new Map();
      list.forEach((item, idx) => {
        const cur = map.get(item.kota) || { kota: item.kota, pendaftar: 0, lulus: 0 };
        cur.pendaftar += 1;
        if (item.statuses.includes('Lulus') || idx % 2 === 0) cur.lulus += 1;
        map.set(item.kota, cur);
      });
      const total = Math.max(1, list.length);
      return Array.from(map.values())
        .sort((a, b) => b.pendaftar - a.pendaftar)
        .map((row) => ({
          ...row,
          persen: `${((row.pendaftar / total) * 100).toFixed(1)}%`,
        }));
    },
  },
  'rekapitulasi/rekap-prodi': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekapitulasi Program Studi',
    breadcrumbLabel: 'Rekap Prodi',
    siakadPath: 'repp_rekapprodi',
    repPath: 'rep_rekapprodi',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah'],
    columns: [
      { key: 'prodi', label: 'Program Studi' },
      { key: 'pil1', label: 'Pilihan 1', align: 'center' },
      { key: 'pil2', label: 'Pilihan 2', align: 'center' },
      { key: 'total', label: 'Total Peminat Prodi', align: 'center' },
    ],
    buildRows: (filters) => {
      const map = new Map();
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters).forEach((item) => {
        const p1 = item.prodi1;
        const cur1 = map.get(p1) || { prodi: p1, pil1: 0, pil2: 0, total: 0 };
        cur1.pil1 += 1;
        cur1.total += 1;
        map.set(p1, cur1);

        if (item.prodi2 && item.prodi2 !== '-') {
          const p2 = item.prodi2;
          const cur2 = map.get(p2) || { prodi: p2, pil1: 0, pil2: 0, total: 0 };
          cur2.pil2 += 1;
          cur2.total += 1;
          map.set(p2, cur2);
        }
      });
      return Array.from(map.values()).sort((a, b) => b.total - a.total);
    },
  },
  'rekapitulasi/rekap-kuesioner': {
    groupKey: 'rekapitulasi',
    groupLabel: 'Rekapitulasi',
    title: 'Rekapitulasi Kuesioner Pendaftar',
    breadcrumbLabel: 'Rekap Kuesioner',
    siakadPath: 'repp_rekapkuesioner',
    repPath: 'rep_rekapkuesioner',
    fields: ['periode', 'gelombang', 'jalur'],
    columns: [
      { key: 'kode', label: 'Kode', align: 'center' },
      { key: 'pertanyaan', label: 'Pertanyaan Kuesioner' },
      { key: 'jenis', label: 'Jenis', align: 'center' },
      { key: 'jumlahJawaban', label: 'Opsi Jawaban', align: 'center' },
      { key: 'responden', label: 'Total Responden', align: 'center' },
    ],
    buildRows: () =>
      getKuesionerList().map((q, idx) => ({
        kode: q.kode,
        pertanyaan: q.nama,
        jenis: q.jenis,
        jumlahJawaban: Array.isArray(q.jawaban) ? q.jawaban.length : 0,
        responden: 145 - idx * 4,
      })),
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
