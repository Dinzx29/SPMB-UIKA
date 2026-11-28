// DATA MASTER, MENU, & GENERATOR LAPORAN SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { basePendaftarList, buildPendaftarDetail } from './pendaftarData';
import {
  buildInitialNilaiSeleksiRows,
  getPeriodeOptions,
  SELEKSI_PRODI_DITERIMA_TREE,
} from './seleksiData';
import { buildInitialRekomendasiProdiRows } from './kelulusanData';
import { PERIODE_PENDAFTARAN_DATA } from './pengaturanData';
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

export const LAPORAN_PRODI_OPTIONS = [
  '-- Pilih Unit / Program Studi --',
  ...ALL_DUMMY_PRODI_NAMES,
];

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

export const LAPORAN_UNIT_KAMPUS_OPTIONS = [
  'Universitas Ibn Khaldun',
  ...ALL_DUMMY_PRODI_NAMES,
];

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
    pilihanProdi1: detail.prodiChoices[0] || normalizedItem.prodi1,
    prodiDiterima: normalizedItem.prodiDiterima !== '-' ? normalizedItem.prodiDiterima : '-',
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

  const prodiList =
    Array.isArray(sourceItem?.prodi) && sourceItem.prodi.length > 0
      ? sourceItem.prodi
      : [normalizedItem.prodi1].filter(Boolean);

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
        const nimVal = item.nim && item.nim !== '-' ? item.nim : '-';
        const noUjianVal = item.noUjian || item.kode;

        return {
          ...item,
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
          prodiDiterima:
            item.prodiDiterima && item.prodiDiterima !== '-' ? item.prodiDiterima : prodiArr[0] || '-',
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
    breadcrumbLabel: 'UKT',
    siakadPath: 'repp_uktpendaftar',
    repPath: 'rep_uktpendaftar',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    fields: [
      'periodeNoPrefix',
      'jalurUktNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterima',
      'kelompokUkt',
    ],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodiDiterima', label: 'Prodi Diterima' },
      { key: 'uktKelompok', label: 'Kelompok UKT' },
      { key: 'nominalFormatted', label: 'Nominal UKT', align: 'right' },
      { key: 'statusValidasi', label: 'Status Validasi', align: 'center' },
    ],
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Jalur', value: filters.jalur || 'Semua Jalur' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || 'Semua Sistem Kuliah' },
        {
          label: 'Kelompok UKT',
          value:
            filters.kelompokUkt && !filters.kelompokUkt.startsWith('--')
              ? filters.kelompokUkt
              : 'Semua Kelompok UKT',
        },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || 'Semua Gelombang' },
        {
          label: 'Prodi Diterima',
          value:
            filters.prodiDiterima && !filters.prodiDiterima.startsWith('--')
              ? filters.prodiDiterima
              : 'Semua Prodi',
        },
      ],
    }),
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: filters.prodiDiterima,
      })
        .filter((item) => {
          if (
            filters.kelompokUkt &&
            !filters.kelompokUkt.startsWith('--') &&
            item.uktKelompok !== filters.kelompokUkt
          ) {
            return false;
          }
          return true;
        })
        .slice(0, 35)
        .map((item, idx) => ({
          ...item,
          nominalFormatted: formatRupiah(item.uktNominal),
          statusValidasi: idx % 3 === 0 ? 'Menunggu Verifikasi' : 'Tervalidasi',
        })),
  },
  'pendaftar/bidikmisi': {
    groupKey: 'pendaftar',
    groupLabel: 'Pendaftar',
    title: 'Laporan Pendaftar KIP Kuliah',
    breadcrumbLabel: 'Bidikmisi',
    siakadPath: 'repp_pendaftarbidikmisi',
    repPath: 'rep_pendaftarbidikmisi',
    defaultPeriode: '-- Pilih Periode --',
    fields: [
      'periodePilih',
      'gelombang',
      'jalur',
      'sistemKuliah',
      'prodiDiterima',
      'statusBidikmisi',
    ],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'sekolah', label: 'Asal Sekolah' },
      { key: 'prodiDiterima', label: 'Prodi Diterima' },
      { key: 'skorKip', label: 'Poin KIP', align: 'center' },
      { key: 'rekomendasiKip', label: 'Status KIP Kuliah', align: 'center' },
    ],
    getMetaGrid: (filters) => ({
      left: [
        {
          label: 'Jalur Pendaftar',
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
          label: 'Prodi Diterima',
          value:
            filters.prodiDiterima && !filters.prodiDiterima.startsWith('--')
              ? filters.prodiDiterima
              : 'Semua Prodi',
        },
      ],
    }),
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: filters.prodiDiterima,
      })
        .filter((item) => item.isKip)
        .map((item) => ({
          ...item,
          rekomendasiKip: item.skorKip >= 75 ? 'Direkomendasikan' : 'Dalam Peninjauan',
        }))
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
    breadcrumbLabel: 'Pendaftar Per Tahap',
    siakadPath: 'repp_tahappendaftar',
    repPath: 'rep_tahappendaftar',
    defaultPeriode: '2027 Genap',
    defaultJalur: 'SBMPTN',
    defaultGelombang: 'Gelombang 1',
    defaultSistemKuliah: 'Reguler',
    fields: [
      'periodeNoPrefix',
      'jalurNoPrefix',
      'gelombangNoPrefix',
      'sistemKuliahNoPrefix',
      'prodiDiterima',
      'tampilkanTanggal',
      'tglDaftarAwal',
      'tglDaftarAkhir',
    ],
    columns: [
      { key: 'kode', label: 'ID Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodiDiterima', label: 'Prodi Diterima' },
      { key: 'tahapDaftar', label: 'Daftar', align: 'center' },
      { key: 'tahapFinalisasi', label: 'Finalisasi', align: 'center' },
      { key: 'tahapLulus', label: 'Lulus', align: 'center' },
      { key: 'tahapDaftarUlang', label: 'Daftar Ulang', align: 'center' },
    ],
    getColumns: (filters) => {
      const base = [
        { key: 'kode', label: 'ID Pendaftar', align: 'center' },
        { key: 'nama', label: 'Nama Pendaftar' },
        { key: 'prodiDiterima', label: 'Prodi Diterima' },
        { key: 'tahapDaftar', label: 'Daftar', align: 'center' },
        { key: 'tahapFinalisasi', label: 'Finalisasi', align: 'center' },
        { key: 'tahapLulus', label: 'Lulus', align: 'center' },
        { key: 'tahapDaftarUlang', label: 'Daftar Ulang', align: 'center' },
      ];
      if (filters.tampilkanTanggal) {
        return [
          ...base,
          { key: 'tglDaftar', label: 'Tgl. Daftar', align: 'center' },
          { key: 'tglDaftarUlang', label: 'Tgl. Daftar Ulang', align: 'center' },
        ];
      }
      return base;
    },
    getMetaGrid: (filters) => ({
      left: [
        { label: 'Jalur Pendaftar', value: filters.jalur || 'Semua Jalur' },
        { label: 'Sistem Kuliah', value: filters.sistemKuliah || 'Semua Sistem Kuliah' },
      ],
      right: [
        { label: 'Gelombang', value: filters.gelombang || 'Semua Gelombang' },
        {
          label: 'Prodi Diterima',
          value:
            filters.prodiDiterima && !filters.prodiDiterima.startsWith('--')
              ? filters.prodiDiterima
              : 'Semua Prodi',
        },
      ],
    }),
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, {
        ...filters,
        prodi: filters.prodiDiterima,
      })
        .slice(0, 40)
        .map((item) => ({
          ...item,
          tahapDaftar: item.statuses.includes('Akun Aktif (Pendaftar)') ? '✓' : '-',
          tahapFinalisasi: item.statuses.includes('Sudah Finalisasi') ? '✓' : '-',
          tahapLulus: item.statuses.includes('Lulus') ? '✓' : '-',
          tahapDaftarUlang: item.statuses.includes('Sudah Daftar Ulang') ? '✓' : '-',
        })),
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
    title: 'Laporan Cetak KTM',
    reportTitle: 'Laporan Cetak KTM',
    breadcrumbLabel: 'Cetak KTM',
    siakadPath: 'repp_cetakktm',
    repPath: 'rep_cetakktm',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftarAutocomplete'],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nim', label: 'NIM', align: 'center' },
      { key: 'nama', label: 'Nama Mahasiswa' },
      { key: 'prodiDiterima', label: 'Program Studi' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'statusKtm', label: 'Status KTM', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .filter((item) => item.nim && item.nim !== '-')
        .slice(0, 30)
        .map((item) => ({
          ...item,
          statusKtm: 'Siap Cetak',
        })),
  },
  'kelulusan/loa': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Letter of Acceptance (LoA)',
    reportTitle: 'Letter of Acceptance (LoA)',
    breadcrumbLabel: 'Letter of Acceptance (LoA)',
    siakadPath: 'repp_loa',
    repPath: 'rep_loa',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftarAutocomplete'],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Pendaftar' },
      { key: 'prodiDiterima', label: 'Program Studi Diterima' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'nomorLoa', label: 'No. Surat LoA', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .filter((item) => item.prodiDiterima && item.prodiDiterima !== '-')
        .slice(0, 30)
        .map((item, idx) => ({
          ...item,
          nomorLoa: `LoA/${String(idx + 1).padStart(3, '0')}/PMB-UIKA/2026`,
        })),
  },
  'kelulusan/surat-pernyataan': {
    groupKey: 'kelulusan',
    groupLabel: 'Kelulusan',
    title: 'Surat Pernyataan Mahasiswa',
    reportTitle: 'Surat Pernyataan Mahasiswa',
    breadcrumbLabel: 'Surat Pernyataan Mahasiswa',
    siakadPath: 'repp_suratpernyataan',
    repPath: 'rep_suratpernyataan',
    fields: ['periode', 'gelombang', 'jalur', 'sistemKuliah', 'prodi', 'pendaftarAutocomplete'],
    columns: [
      { key: 'kode', label: 'Kode Pendaftar', align: 'center' },
      { key: 'nama', label: 'Nama Mahasiswa' },
      { key: 'prodiDiterima', label: 'Program Studi' },
      { key: 'jalur', label: 'Jalur Pendaftaran' },
      { key: 'statusPernyataan', label: 'Status Surat', align: 'center' },
    ],
    buildRows: (filters) =>
      applyCommonFilters(NORMALIZED_PENDAFTAR, filters)
        .slice(0, 30)
        .map((item) => ({
          ...item,
          statusPernyataan: 'Siap Cetak',
        })),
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
