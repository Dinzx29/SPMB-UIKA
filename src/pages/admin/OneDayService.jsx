import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchableSelect from '../../components/ui/SearchableSelect';
import { basePendaftarList, buildPendaftarDetail } from '../../data/pendaftarData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../hooks/useReferensi';

const SHORT_MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const formatNowTimestamp = (date = new Date()) => {
  const day = date.getDate();
  const month = SHORT_MONTHS_ID[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}, ${hours}:${mins}`;
};

const inferGenderFromName = (nama = '') => {
  const first = nama.trim().split(/\s+/)[0].toUpperCase();
  const femaleHints = [
    'NIDA', 'SUCI', 'SITI', 'NURUL', 'PUTRI', 'DEWI', 'NADIA', 'INTAN', 'RINA', 'YULIA',
    'RAHMA', 'ANNISA', 'FITRIA', 'SHINTA', 'AULIA', 'KARTIKA', 'SALMA', 'CITRA', 'NABILA',
    'WULAN', 'SALSA', 'ZAHRA', 'MELATI', 'SYIFA', 'DIVIA', 'DIA', 'AISYAH', 'RICKA',
    'DEDE', 'ZALFA', 'SAFIRATUL', 'LINA', 'KEYZA',
  ];
  return femaleHints.includes(first) ? 'P' : 'L';
};

const formatProdiDisplay = (p = '') => p.replace(/^(S[123]|Prof|D4)\s*-\s*/i, '$1 ');

const formatProdiModalDisplay = (p = '') =>
  p.replace(/^(S[123]|Prof|D4)\s+(?!-\s)/i, '$1 - ');

const buildDefaultBerkasForItem = (item) => {
  if (item.customBerkas) return item.customBerkas;
  const kode = item.id || '410120001';
  const slugName = (item.nama || 'Pendaftar')
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const isPostgrad = (item.jalurGelombang || '').includes('S2') || (item.jalurGelombang || '').includes('S3');

  return [
    {
      key: 'ktp',
      nama: 'KTP',
      wajib: true,
      fileName: `${kode} - KTP.jpeg`,
      status: 'Diproses',
      catatan: '',
    },
    {
      key: 'ijazah',
      nama: isPostgrad ? 'Scan Ijazah S1' : 'Scan Ijazah / SKL SMA Sederajat',
      wajib: true,
      fileName: `${kode} - ${isPostgrad ? 'IJZ_S1' : 'IJZ_SMA'}.pdf`,
      status: 'Diproses',
      catatan: '',
    },
    {
      key: 'kk',
      nama: 'Kartu Keluarga',
      wajib: false,
      fileName: `${kode} - KK.pdf`,
      status: 'Diproses',
      catatan: '',
    },
    {
      key: 'pasfoto',
      nama: 'Pasfoto Formal Warna Terbaru (Tidak Selfie)',
      wajib: false,
      fileName: '',
      status: 'Diproses',
      catatan: '',
    },
    {
      key: 'transkrip',
      nama: isPostgrad ? 'Scan Transkrip Nilai S1 yang telah dilegalisir' : 'Scan Rapor Semester 1 - 5',
      wajib: false,
      fileName: `Transkrip_${slugName}.pdf`,
      status: 'Diproses',
      catatan: '',
    },
  ];
};

const mapBaseItemToOds = (item, extras = {}) => {
  const [periodeTahun = '2026 Ganjil', gelombangPart = 'Gelombang 1'] = (item.jalur || '').split(' - ');
  const ketParts = (item.ketJalur || '').split(' - ');
  const jalurNama = ketParts[0] || 'SELEKSI MANDIRI';
  const sistemKuliahPart = ketParts.find((p) => p === 'Reguler' || p === 'Karyawan') || 'Reguler';
  const detailInfo = buildPendaftarDetail(item);

  return {
    id: item.kode,
    nama: item.nama,
    jk: inferGenderFromName(item.nama),
    nik: item.nik || detailInfo?.formData?.nik || '',
    asalInstitusi: detailInfo?.pendidikan?.asalInstitusi || 'SMAN 1 CIBINONG',
    jurusan: detailInfo?.pendidikan?.jurusan || '',
    periodeKey: periodeTahun,
    periode: `${periodeTahun} - ${sistemKuliahPart}`,
    jalurGelombang: `${jalurNama} - ${gelombangPart}`,
    pilihanProdi: (item.prodi || []).map(formatProdiDisplay),
    pilihanProdiModal: (item.prodi || []).map(formatProdiModalDisplay),
    prodiDiterima: item.prodi?.[0] || '-',
    email: item.email || '-',
    telepon: item.telepon || '-',
    seleksiDetail: extras.seleksiDetail || '',
    tanggalDihubungi: extras.tanggalDihubungi || '',
    contacted: Boolean(extras.contacted),
    pendaftarBucket: extras.pendaftarBucket || 'verifikasi',
    daftarUlangBucket: extras.daftarUlangBucket || 'verifikasi',
    sourcePendaftar: item,
  };
};

// ==========================================
// DATA DUMMY AWAL (SELARAS DENGAN FOTO SIAKAD & DATA PENDAFTAR)
// ==========================================
const buildInitialOdsState = () => {
  // 1. PEMINAT
  const genapPeminat = [
    {
      id: '410120002',
      nama: 'NIDA SABITA AZZAHRO',
      jk: 'P',
      periodeKey: '2026 Genap',
      periode: '2026 Genap - Reguler',
      jalurGelombang: 'PASCASARJANA (S2) - Gelombang 1',
      pilihanProdi: [
        'S2 Pendidikan Agama Islam (S2)',
        'S2 Teknologi Pendidikan (S2)',
        'S2 Komunikasi dan Penyiaran Islam (S2)',
      ],
      email: 'Sabitanida704@gmail.com',
      telepon: '087730128523',
      contacted: false,
      tanggalDihubungi: '',
    },
    {
      id: '262111210001',
      nama: 'IMAN SANTOSO',
      jk: 'L',
      periodeKey: '2026 Genap',
      periode: '2026 Genap - Reguler',
      jalurGelombang: 'PASCASARJANA (S3) - Gelombang 1',
      pilihanProdi: [
        'S3 Ekonomi Syariah (S3)',
        'S3 Pendidikan Agama Islam (S3)',
      ],
      email: 'imans3004@gmail.com',
      telepon: '08158822900',
      contacted: true,
      tanggalDihubungi: '16 Nov 2026, 13:19',
    },
  ];

  const featuredGanjilPeminatBelum = [
    {
      id: '4102641838',
      nama: 'KAFKA NAVISA RAHMAN',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'BEASISWA KIP - Gelombang 1',
      pilihanProdi: ['S1 Manajemen', 'S1 Bisnis Digital', 'S1 Akuntansi'],
      email: 'kapkanavisa72@gmail.com',
      telepon: '081995778346',
      contacted: false,
      tanggalDihubungi: '',
    },
    {
      id: '4102641837',
      nama: 'DEDE RAHMAWATI',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'BEASISWA KIP - Gelombang 1',
      pilihanProdi: ['S1 Pendidikan Agama Islam', 'S1 Komunikasi dan Penyiaran Islam', 'S1 Pendidikan Guru Madrasah Ibtidaiyah'],
      email: 'dederahmawati510@gmail.com',
      telepon: '085880816966',
      contacted: false,
      tanggalDihubungi: '',
    },
    {
      id: '4102641835',
      nama: 'PUTRI AURA TANDANI',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'BEASISWA KIP - Gelombang 1',
      pilihanProdi: ['S1 Pendidikan Agama Islam', 'S1 Pendidikan Guru Madrasah Ibtidaiyah', 'S1 Komunikasi dan Penyiaran Islam'],
      email: 'auratandaniputri@gmail.com',
      telepon: '089688029002',
      contacted: false,
      tanggalDihubungi: '',
    },
  ];

  const baseInactiveOtherPeriods = ['2026 Ganjil', '2025 Ganjil', '2025 Genap', '2024 Ganjil', '2024 Genap'].flatMap((per) => {
    const inPeriod = basePendaftarList.filter((item) => item.jalur.startsWith(per));
    const belum = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Akun Belum Aktif (Peminat)'))
      .slice(0, 18)
      .map((item) => mapBaseItemToOds(item, { contacted: false, tanggalDihubungi: '' }));
    const sudah = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Akun Aktif (Pendaftar)'))
      .slice(0, 12)
      .map((item, idx) =>
        mapBaseItemToOds(item, {
          contacted: true,
          tanggalDihubungi: `${10 + (idx % 6)} Nov 2026, ${String(9 + (idx % 7)).padStart(2, '0')}:${String(12 + idx * 3).padStart(2, '0')}`,
        })
      );
    return [...belum, ...sudah];
  });

  // 2. PENDAFTAR
  const genapPendaftar = [
    {
      id: '410120001',
      nama: 'ADITHIA HERMAWAN',
      jk: 'L',
      nik: '3271063007990008',
      asalInstitusi: 'Universitas Ibn Khaldun Bogor',
      jurusan: '',
      periodeKey: '2026 Genap',
      periode: '2026 Genap - Reguler',
      jalurGelombang: 'PASCASARJANA (S2) - Gelombang 1',
      pilihanProdi: [
        'S2 - Teknologi Pendidikan (S2)',
        'S2 - Manajemen (S2)',
        'S2 - Pendidikan Agama Islam (S2)',
      ],
      pilihanProdiModal: [
        'S2 - Teknologi Pendidikan (S2)',
        'S2 - Manajemen (S2)',
        'S2 - Pendidikan Agama Islam (S2)',
      ],
      email: 'adithiahermawan2025@gmail.com',
      telepon: '08388400876',
      pendaftarBucket: 'verifikasi',
      customBerkas: [
        { key: 'ktp', nama: 'KTP', wajib: true, fileName: '410120001 - KTP.jpeg', status: 'Diproses', catatan: '' },
        { key: 'ijazah', nama: 'Scan Ijazah S1', wajib: true, fileName: '410120001 - IJZ_S1.pdf', status: 'Diproses', catatan: '' },
        { key: 'kk', nama: 'Kartu Keluarga', wajib: false, fileName: '410120001 - KK.pdf', status: 'Diproses', catatan: '' },
        { key: 'pasfoto', nama: 'Pasfoto Formal Warna Terbaru (Tidak Selfie)', wajib: false, fileName: '', status: 'Diproses', catatan: '' },
        { key: 'transkrip', nama: 'Scan Transkrip Nilai S1 yang telah dilegalisir', wajib: false, fileName: 'Transkrip_Adithia Hermawan.pdf', status: 'Diproses', catatan: '' },
      ],
    },
  ];

  const featuredGanjilPendaftar = [
    {
      id: '4102680008',
      nama: 'ABDAD ABDILLAH KHAIRULLAH',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'DISABILITAS - Gelombang 2',
      pilihanProdi: ['S1 Pendidikan Masyarakat'],
      email: 'bundaabdadabsyar@gmail.com',
      telepon: '0895351988481',
      pendaftarBucket: 'verifikasi',
    },
    {
      id: '4102680001',
      nama: 'MUHAMMAD RAHID ALFARAFS',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'DISABILITAS - Gelombang 1',
      pilihanProdi: ["S1 Ilmu Al-Qur'an dan Tafsir", 'S1 Pendidikan Bahasa Inggris'],
      email: 'rahidm457@gmail.com',
      telepon: '082288084708',
      pendaftarBucket: 'verifikasi',
    },
    {
      id: '4102660032',
      nama: 'ZALFA HAYA HUMAIRA',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'Jalur Afirmasi 1 - Gelombang 1',
      pilihanProdi: ['D4 Perbankan dan Keuangan Digital (Sarjana Terapan)'],
      email: 'zalfhaha@gmail.com',
      telepon: '089652250261',
      pendaftarBucket: 'verifikasi',
    },
    {
      id: '4102660016',
      nama: 'CASEY SACHIO SYABANA',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'Beasiswa Orang Tua Asuh - Gelombang 1',
      pilihanProdi: ['S1 Manajemen', 'S1 Bisnis Digital', 'S1 Ilmu Lingkungan'],
      email: 'esacti29@gmail.com',
      telepon: '08567902699',
      pendaftarBucket: 'verifikasi',
    },
  ];

  const basePendaftarOtherPeriods = ['2026 Ganjil', '2025 Ganjil', '2025 Genap', '2024 Ganjil', '2024 Genap'].flatMap((per) => {
    const inPeriod = basePendaftarList.filter((item) => item.jalur.startsWith(per));
    const verifikasi = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Sudah Finalisasi') && (item.filterStatuses || []).includes('Belum Diterima Prodi'))
      .slice(0, 14)
      .map((item) => mapBaseItemToOds(item, { pendaftarBucket: 'verifikasi' }));
    const belumFinal = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Akun Aktif (Pendaftar)') && (item.filterStatuses || []).includes('Belum Finalisasi'))
      .slice(0, 14)
      .map((item) => mapBaseItemToOds(item, { pendaftarBucket: 'belum_final' }));
    return [...verifikasi, ...belumFinal];
  });

  // 3. PESERTA SELEKSI (2026 Genap = 0 sesuai foto)
  const featuredGanjilSeleksi = [
    {
      id: '4112530093',
      nama: 'SUCI ISTRIANA',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Karyawan',
      jalurGelombang: 'PASCASARJANA (S3) - Gelombang 1',
      pilihanProdi: ['S3 Pendidikan Agama Islam (S3)', 'S3 Ekonomi Syariah (S3)'],
      seleksiDetail: 'Wawancara & Karya Ilmiah',
    },
    {
      id: '4112530092',
      nama: 'FAISAL AMRI',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Karyawan',
      jalurGelombang: 'PASCASARJANA (S3) - Gelombang 1',
      pilihanProdi: ['S3 Ekonomi Syariah (S3)', 'S3 Pendidikan Agama Islam (S3)'],
      seleksiDetail: 'Wawancara & Karya Ilmiah',
    },
    {
      id: '4102660024',
      nama: 'SAFIRATUL ADAWIYAH',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'Beasiswa Orang Tua Asuh - Gelombang 1',
      pilihanProdi: ['S1 Sistem Informasi', 'S1 Manajemen Haji dan Umrah', 'D4 Perbankan dan Keuangan Digital (Sarjana Terapan)'],
      seleksiDetail: 'Tes Potensi Akademik',
    },
    {
      id: '4102660018',
      nama: 'SITI NABILA S',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'Beasiswa Orang Tua Asuh - Gelombang 1',
      pilihanProdi: ['S1 Gizi', 'S1 Rekayasa Pertanian dan Biosistem', 'S1 Pendidikan Bahasa Inggris'],
      seleksiDetail: 'Tes Potensi Akademik',
    },
  ];

  const baseSeleksiOtherPeriods = ['2026 Ganjil', '2025 Ganjil', '2025 Genap', '2024 Ganjil', '2024 Genap'].flatMap((per) =>
    basePendaftarList
      .filter((item) => item.jalur.startsWith(per) && (item.filterStatuses || []).includes('Sudah Finalisasi') && !(item.filterStatuses || []).includes('Lulus'))
      .slice(0, 10)
      .map((item) => mapBaseItemToOds(item, { seleksiDetail: 'Tes Potensi Akademik' }))
  );

  // 4. DAFTAR ULANG (2026 Genap = 0 sesuai foto)
  const featuredGanjilDaftarUlang = [
    {
      id: '4101262047',
      nama: 'MUHAMAD FADLI AL FARABI',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'SELEKSI MANDIRI - Gelombang 2',
      prodiDiterima: 'S1 - Teknik Mesin',
      email: 'mfadialfarabi4@gmail.com',
      telepon: '088296653709',
      daftarUlangBucket: 'verifikasi',
    },
    {
      id: '4101261446',
      nama: 'LINA MELINDA KUSUMAWATY',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Karyawan',
      jalurGelombang: 'PASCASARJANA (S3) - Gelombang 1',
      prodiDiterima: 'S3 - Pendidikan Agama Islam (S3)',
      email: 'lina.m.kusumawaty@gmail.com',
      telepon: '085921236893',
      daftarUlangBucket: 'verifikasi',
    },
    {
      id: '4101260706',
      nama: 'KEYZA ALUNA KHANZA',
      jk: 'P',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'SELEKSI MANDIRI - Gelombang 2',
      prodiDiterima: 'S1 - Perdagangan Internasional',
      email: 'raferthaal@gmail.com',
      telepon: '085924218063',
      daftarUlangBucket: 'verifikasi',
    },
    {
      id: '4101260408',
      nama: 'ABDILLAH HAFIZNI',
      jk: 'L',
      periodeKey: '2026 Ganjil',
      periode: '2026 Ganjil - Reguler',
      jalurGelombang: 'SELEKSI MANDIRI - Gelombang 1',
      prodiDiterima: 'S1 - Pendidikan Agama Islam',
      email: 'niiscary11@gmail.com',
      telepon: '08987492976',
      daftarUlangBucket: 'verifikasi',
    },
  ];

  const baseDaftarUlangOtherPeriods = ['2026 Ganjil', '2025 Ganjil', '2025 Genap', '2024 Ganjil', '2024 Genap'].flatMap((per) => {
    const inPeriod = basePendaftarList.filter((item) => item.jalur.startsWith(per));
    const verif = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Lulus') && (item.filterStatuses || []).includes('Belum Daftar Ulang'))
      .slice(0, 8)
      .map((item) => mapBaseItemToOds(item, { daftarUlangBucket: 'verifikasi' }));
    const belumBayar = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Lulus') && (item.filterStatuses || []).includes('Belum Memiliki NIM'))
      .slice(0, 12)
      .map((item) => mapBaseItemToOds(item, { daftarUlangBucket: 'belum_bayar' }));
    const sudah = inPeriod
      .filter((item) => (item.filterStatuses || []).includes('Sudah Daftar Ulang'))
      .slice(0, 14)
      .map((item) => mapBaseItemToOds(item, { daftarUlangBucket: 'sudah' }));
    return [...verif, ...belumBayar, ...sudah];
  });

  return {
    peminatList: [...genapPeminat, ...featuredGanjilPeminatBelum, ...baseInactiveOtherPeriods],
    pendaftarList: [...genapPendaftar, ...featuredGanjilPendaftar, ...basePendaftarOtherPeriods],
    seleksiList: [...featuredGanjilSeleksi, ...baseSeleksiOtherPeriods],
    daftarUlangList: [...featuredGanjilDaftarUlang, ...baseDaftarUlangOtherPeriods],
  };
};

const OneDayService = () => {
  const navigate = useNavigate();
  const initialData = useMemo(() => buildInitialOdsState(), []);

  // State Data Dinamis ODS
  const [peminatList, setPeminatList] = useState(initialData.peminatList);
  const [pendaftarList, setPendaftarList] = useState(initialData.pendaftarList);
  const [seleksiList, setSeleksiList] = useState(initialData.seleksiList);
  const [daftarUlangList, setDaftarUlangList] = useState(initialData.daftarUlangList);

  // State Filter Atas
  const [periode, setPeriode] = useState('2026 Genap');
  const [gelombang, setGelombang] = useState('-- Semua Gelombang --');
  const [jalur, setJalur] = useState('-- Semua Jalur Pendaftaran --');
  const [sistemKuliah, setSistemKuliah] = useState('-- Semua Sistem Kuliah --');

  // State Tab Statistik Utama (Peminat | Pendaftar | Peserta Seleksi | Daftar Ulang)
  const [activeStatTab, setActiveStatTab] = useState('Peminat');

  // Sub-Tab per Tab Utama
  const [subTabPeminat, setSubTabPeminat] = useState('belum'); // 'belum' | 'sudah'
  const [subTabPendaftar, setSubTabPendaftar] = useState('verifikasi'); // 'verifikasi' | 'belum_final'
  const [subTabDaftarUlang, setSubTabDaftarUlang] = useState('verifikasi'); // 'verifikasi' | 'belum_bayar' | 'sudah'

  // State Pencarian & Pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [toastMessage, setToastMessage] = useState(null);

  // State Pop-up Konfirmasi Sudah Dihubungi / Aksi (Tidak / Iya) + Animasi
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    type: 'contact', // 'contact' | 'kelulusan'
    item: null,
  });
  const [confirmAnimating, setConfirmAnimating] = useState(false);

  // State Modal Verifikasi Berkas ("Informasi Pendaftar") + Animasi
  const [verifModal, setVerifModal] = useState({
    isOpen: false,
    sourceTab: 'pendaftar', // 'pendaftar' | 'daftar_ulang'
    item: null,
  });
  const [verifAnimating, setVerifAnimating] = useState(false);
  const [berkasByApplicant, setBerkasByApplicant] = useState({});
  const [verifDraft, setVerifDraft] = useState([]);
  const [previewDoc, setPreviewDoc] = useState(null);

  const openConfirmModal = (type, item) => {
    setConfirmAnimating(false);
    setConfirmModal({ isOpen: true, type, item });
    setTimeout(() => setConfirmAnimating(true), 20);
  };

  const closeConfirmModal = () => {
    setConfirmAnimating(false);
    setTimeout(() => {
      setConfirmModal({ isOpen: false, type: 'contact', item: null });
    }, 200);
  };

  const openVerifModal = (item, sourceTab = 'pendaftar') => {
    const existingDocs = berkasByApplicant[item.id] || buildDefaultBerkasForItem(item);
    setVerifDraft(existingDocs.map((d) => ({ ...d })));
    setPreviewDoc(null);
    setVerifAnimating(false);
    setVerifModal({ isOpen: true, sourceTab, item });
    setTimeout(() => setVerifAnimating(true), 20);
  };

  const closeVerifModal = () => {
    setPreviewDoc(null);
    setVerifAnimating(false);
    setTimeout(() => {
      setVerifModal({ isOpen: false, sourceTab: 'pendaftar', item: null });
    }, 220);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Opsi Filter
  const periodeOptions = useMemo(() => {
    const startYear = Math.max(2027, new Date().getFullYear());
    const options = ['-- Semua Periode --'];
    for (let year = startYear; year >= 2020; year -= 1) {
      options.push(`${year} Genap`);
      options.push(`${year} Ganjil`);
    }
    return options;
  }, []);

  const gelombangOptions = useGelombangOptions('-- Semua Gelombang --');
  const jalurOptions = useJalurOptions('-- Semua Jalur Pendaftaran --');
  const sistemKuliahOptions = useSistemKuliahOptions('-- Semua Sistem Kuliah --');

  const matchesTopFilters = useCallback((item) => {
    if (periode && periode !== '-- Semua Periode --') {
      if ((item.periodeKey || '').toLowerCase() !== periode.toLowerCase()) return false;
    }
    if (gelombang && gelombang !== '-- Semua Gelombang --') {
      if (!(item.jalurGelombang || '').toLowerCase().includes(gelombang.toLowerCase())) return false;
    }
    if (jalur && jalur !== '-- Semua Jalur Pendaftaran --') {
      if (!(item.jalurGelombang || '').toLowerCase().includes(jalur.toLowerCase())) return false;
    }
    if (sistemKuliah && sistemKuliah !== '-- Semua Sistem Kuliah --') {
      if (!(item.periode || '').toLowerCase().includes(sistemKuliah.toLowerCase())) return false;
    }
    return true;
  }, [periode, gelombang, jalur, sistemKuliah]);

  const matchesSearch = useCallback((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.id || '').toLowerCase().includes(q) ||
      (item.nama || '').toLowerCase().includes(q) ||
      (item.periode || '').toLowerCase().includes(q) ||
      (item.jalurGelombang || '').toLowerCase().includes(q) ||
      (item.prodiDiterima || '').toLowerCase().includes(q) ||
      (item.pilihanProdi || []).join(' ').toLowerCase().includes(q) ||
      (item.email || '').toLowerCase().includes(q) ||
      (item.telepon || '').toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Hitungan dinamis berdasarkan filter aktif
  const peminatByFilter = useMemo(() => peminatList.filter(matchesTopFilters), [peminatList, matchesTopFilters]);
  const pendaftarByFilter = useMemo(() => pendaftarList.filter(matchesTopFilters), [pendaftarList, matchesTopFilters]);
  const seleksiByFilter = useMemo(() => seleksiList.filter(matchesTopFilters), [seleksiList, matchesTopFilters]);
  const daftarUlangByFilter = useMemo(() => daftarUlangList.filter(matchesTopFilters), [daftarUlangList, matchesTopFilters]);

  const peminatBelumCount = peminatByFilter.filter((p) => !p.contacted).length;
  const peminatSudahCount = peminatByFilter.filter((p) => p.contacted).length;

  const pendaftarVerifCount = pendaftarByFilter.filter((p) => p.pendaftarBucket === 'verifikasi').length;
  const pendaftarBelumFinalCount = pendaftarByFilter.filter((p) => p.pendaftarBucket === 'belum_final').length;

  const duVerifCount = daftarUlangByFilter.filter((p) => p.daftarUlangBucket === 'verifikasi').length;
  const duBelumBayarCount = daftarUlangByFilter.filter((p) => p.daftarUlangBucket === 'belum_bayar').length;
  const duSudahCount = daftarUlangByFilter.filter((p) => p.daftarUlangBucket === 'sudah').length;

  const statTabs = [
    {
      id: 'Peminat',
      label: 'Peminat',
      count: peminatByFilter.length,
      alertBadge: peminatBelumCount > 0 ? `${peminatBelumCount} Peminat Baru` : '',
    },
    {
      id: 'Pendaftar',
      label: 'Pendaftar',
      count: pendaftarByFilter.length,
      alertBadge: pendaftarVerifCount > 0 ? `${pendaftarVerifCount} Perlu Diverifikasi` : '',
    },
    {
      id: 'Peserta Seleksi',
      label: 'Peserta Seleksi',
      count: seleksiByFilter.length,
      alertBadge: seleksiByFilter.length > 0 ? `${seleksiByFilter.length} Perlu Dinilai` : '',
    },
    {
      id: 'Daftar Ulang',
      label: 'Daftar Ulang',
      count: daftarUlangByFilter.length,
      alertBadge: duVerifCount > 0 ? `${duVerifCount} Perlu Diverifikasi` : '',
    },
  ];

  // Rows aktif untuk tiap tab & sub-tab
  const activeTabRows = useMemo(() => {
    if (activeStatTab === 'Peminat') {
      return peminatByFilter.filter((item) => (subTabPeminat === 'belum' ? !item.contacted : item.contacted)).filter(matchesSearch);
    }
    if (activeStatTab === 'Pendaftar') {
      return pendaftarByFilter.filter((item) => item.pendaftarBucket === subTabPendaftar).filter(matchesSearch);
    }
    if (activeStatTab === 'Peserta Seleksi') {
      return seleksiByFilter.filter(matchesSearch);
    }
    return daftarUlangByFilter.filter((item) => item.daftarUlangBucket === subTabDaftarUlang).filter(matchesSearch);
  }, [
    activeStatTab,
    subTabPeminat,
    subTabPendaftar,
    subTabDaftarUlang,
    peminatByFilter,
    pendaftarByFilter,
    seleksiByFilter,
    daftarUlangByFilter,
    matchesSearch,
  ]);

  const totalPages = Math.max(1, Math.ceil(activeTabRows.length / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * rowsPerPage;
  const paginatedRows = activeTabRows.slice(startIndex, startIndex + rowsPerPage);

  const handleOpenDetail = (item) => {
    const matchedBase = basePendaftarList.find((p) => p.kode === item.id);
    const payload = matchedBase || item.sourcePendaftar || {
      id: item.id,
      inisial: item.nama.slice(0, 2).toUpperCase(),
      warna: 'bg-[#004b87]',
      isFoto: false,
      nama: item.nama,
      kode: item.id,
      jalur: `${item.periodeKey || periode} - ${(item.jalurGelombang || '').split(' - ')[1] || 'Gelombang 1'}`,
      ketJalur: `${(item.jalurGelombang || '').split(' - ')[0] || 'PASCASARJANA (S2)'} - ${(item.periode || '').includes('Karyawan') ? 'Karyawan' : 'Reguler'}`,
      prodi: item.pilihanProdi?.length ? item.pilihanProdi : [item.prodiDiterima || 'S1 - Manajemen'],
      status: item.contacted ? ['Sudah Dihubungi'] : ['Akun Belum Aktif (Peminat)'],
      filterStatuses: item.contacted ? ['Akun Aktif (Pendaftar)'] : ['Akun Belum Aktif (Peminat)'],
      email: item.email,
      telepon: item.telepon,
    };
    navigate('/admin/data_pendaftar', { state: { pendaftar: payload, mode: 'detail' } });
  };

  // Konfirmasi pop-up (Tidak / Iya)
  const handleConfirmAction = () => {
    const { type, item } = confirmModal;
    if (!item) return;

    if (type === 'contact') {
      const nowStr = formatNowTimestamp(new Date());
      setPeminatList((prev) =>
        prev.map((row) =>
          row.id === item.id
            ? { ...row, contacted: true, tanggalDihubungi: nowStr }
            : row
        )
      );
      closeConfirmModal();
      showToast(`${item.nama} ditandai sudah dihubungi pada ${nowStr}.`);
      return;
    }

    if (type === 'ingatkan') {
      closeConfirmModal();
      showToast(`Pengingat finalisasi telah dikirim ke ${item.nama}.`);
      return;
    }

    if (type === 'kelulusan') {
      setSeleksiList((prev) => prev.filter((row) => row.id !== item.id));
      setDaftarUlangList((prev) => [
        {
          ...item,
          prodiDiterima: item.pilihanProdi?.[0] || 'S1 - Manajemen',
          daftarUlangBucket: 'verifikasi',
        },
        ...prev,
      ]);
      closeConfirmModal();
      showToast(`${item.nama} dinyatakan Lulus dan masuk daftar ulang.`);
    }
  };

  // Simpan Verifikasi Berkas dari Modal "Informasi Pendaftar"
  const handleSaveVerifBerkas = (sendNotification = false) => {
    const { item, sourceTab } = verifModal;
    if (!item) return;

    setBerkasByApplicant((prev) => ({
      ...prev,
      [item.id]: verifDraft.map((d) => ({ ...d })),
    }));

    const allWajibValid = verifDraft
      .filter((d) => d.wajib)
      .every((d) => d.status === 'Valid / Sesuai');
    const hasInvalid = verifDraft.some((d) => d.status === 'Tidak Sesuai');

    if (allWajibValid && !hasInvalid) {
      if (sourceTab === 'pendaftar') {
        setPendaftarList((prev) => prev.filter((row) => row.id !== item.id));
        setSeleksiList((prev) => [
          {
            ...item,
            seleksiDetail: 'Berkas Terverifikasi',
          },
          ...prev,
        ]);
      } else {
        setDaftarUlangList((prev) =>
          prev.map((row) =>
            row.id === item.id ? { ...row, daftarUlangBucket: 'sudah' } : row
          )
        );
      }
    }

    closeVerifModal();
    if (allWajibValid && !hasInvalid) {
      showToast(
        sendNotification
          ? `Berkas ${item.nama} valid & notifikasi telah dikirim.`
          : `Berkas ${item.nama} berhasil diverifikasi.`
      );
    } else if (hasInvalid) {
      showToast(
        sendNotification
          ? `Catatan perbaikan berkas disimpan & notifikasi dikirim ke ${item.nama}.`
          : `Status ketidaksesuaian berkas ${item.nama} berhasil disimpan.`
      );
    } else {
      showToast(
        sendNotification
          ? `Progres verifikasi berkas ${item.nama} disimpan & notifikasi dikirim.`
          : `Perubahan status berkas ${item.nama} berhasil disimpan.`
      );
    }
  };

  const handleExportKontak = () => {
    const rowsToExport = peminatByFilter
      .filter((item) => (subTabPeminat === 'belum' ? !item.contacted : item.contacted))
      .filter(matchesSearch);

    const escapeHtml = (val) =>
      String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const statusLabel = subTabPeminat === 'belum' ? 'Belum Dihubungi' : 'Sudah Dihubungi';
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <style>
          table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
          th { background-color: #004b87; color: #ffffff; font-weight: bold; padding: 8px 10px; border: 1px solid #cbd5e1; text-align: left; }
          td { padding: 6px 10px; border: 1px solid #cbd5e1; vertical-align: top; }
          .text-cell { mso-number-format: '\\@'; }
        </style>
      </head>
      <body>
        <h3>DATA KONTAK PEMINAT ONE DAY SERVICE - SPMB UIKA</h3>
        <p>Periode: ${escapeHtml(periode)} | Status: ${escapeHtml(statusLabel)} | Total: ${rowsToExport.length} data</p>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Kode Peminat</th>
              <th>Nama Peminat</th>
              <th>JK</th>
              <th>Periode &amp; Sistem Kuliah</th>
              <th>Jalur &amp; Gelombang</th>
              <th>Pilihan Program Studi</th>
              <th>Email</th>
              <th>No. HP / Telepon</th>
              <th>Status Kontak</th>
              <th>Tanggal Dihubungi</th>
            </tr>
          </thead>
          <tbody>
            ${rowsToExport
              .map(
                (r, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td class="text-cell">${escapeHtml(r.id)}</td>
                <td>${escapeHtml(r.nama)}</td>
                <td>${escapeHtml(r.jk)}</td>
                <td>${escapeHtml(r.periode)}</td>
                <td>${escapeHtml(r.jalurGelombang)}</td>
                <td>${escapeHtml((r.pilihanProdi || []).join('; '))}</td>
                <td>${escapeHtml(r.email)}</td>
                <td class="text-cell">${escapeHtml(r.telepon)}</td>
                <td>${r.contacted ? 'Sudah Dihubungi' : 'Belum Dihubungi'}</td>
                <td>${escapeHtml(r.tanggalDihubungi || '-')}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', excelContent], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const subSlug = subTabPeminat === 'belum' ? 'belum-dihubungi' : 'sudah-dihubungi';
    link.download = `Kontak_Peminat_ODS_${periode.replace(/\s+/g, '_')}_${subSlug}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Berhasil mengexport ${rowsToExport.length} kontak peminat ke Excel (.xls).`);
  };

  // Helper Pagination Component Sesuai Foto
  const renderPagination = (label) => {
    const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
    return (
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-5 pb-1 border-t border-gray-200 text-[13.5px] text-gray-600">
        <div>
          Menampilkan <strong className="text-gray-900 font-bold">{paginatedRows.length}</strong> dari{' '}
          <strong className="text-gray-900 font-bold">{activeTabRows.length}</strong> data {label}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span>Tampilkan</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-2.5 py-1 text-[13px] bg-white outline-none cursor-pointer focus:border-[#004b87]"
            >
              <option value={10}>10 baris</option>
              <option value={25}>25 baris</option>
              <option value={50}>50 baris</option>
              <option value={100}>100 baris</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            {totalPages > 1 && (
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 rounded flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40 transition-colors cursor-pointer"
              >
                &lt;
              </button>
            )}
            {pageNumbers.map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`w-8 h-8 rounded flex items-center justify-center text-[13.5px] transition-colors cursor-pointer ${
                  safePage === pageNum
                    ? 'bg-[#004b87] text-white font-bold'
                    : 'text-gray-700 hover:bg-gray-100 font-medium'
                }`}
              >
                {pageNum}
              </button>
            ))}
            {totalPages > 1 && (
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-8 h-8 rounded flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40 transition-colors cursor-pointer"
              >
                &gt;
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative flex flex-col gap-5 w-full font-sans bg-[#f5f6f8] p-5 min-h-screen">
      {/* Toast Notifikasi */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#00a65a] text-white px-4 py-2.5 rounded shadow-lg text-[13.5px] flex items-center gap-2 animate-fadeIn">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* POP-UP KONFIRMASI TIDAK / IYA DENGAN ANIMASI HALUS */}
      {confirmModal.isOpen && confirmModal.item && (
        <div
          className={`fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-2xs flex items-center justify-center p-4 transition-opacity duration-200 ${
            confirmAnimating ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeConfirmModal}
        >
          <div
            className={`bg-white rounded-lg shadow-2xl border border-gray-200 w-full max-w-[420px] overflow-hidden transform transition-all duration-200 ease-out ${
              confirmAnimating ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-3'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-sky-50 border border-sky-200 text-[#004b87] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[17px] font-bold text-gray-900">
                {confirmModal.type === 'contact'
                  ? 'Konfirmasi Sudah Dihubungi'
                  : confirmModal.type === 'ingatkan'
                    ? 'Kirim Pengingat Finalisasi'
                    : 'Konfirmasi Set Kelulusan'}
              </h3>
              <p className="text-[13.5px] text-gray-600 leading-relaxed">
                {confirmModal.type === 'contact' ? (
                  <>
                    Apakah Anda yakin peminat <strong className="text-gray-900">{confirmModal.item.nama}</strong> ({confirmModal.item.id}) sudah dihubungi?
                  </>
                ) : confirmModal.type === 'ingatkan' ? (
                  <>
                    Apakah Anda yakin ingin mengirim pengingat finalisasi data ke <strong className="text-gray-900">{confirmModal.item.nama}</strong>?
                  </>
                ) : (
                  <>
                    Apakah Anda yakin meluluskan peserta seleksi <strong className="text-gray-900">{confirmModal.item.nama}</strong>?
                  </>
                )}
              </p>
              {confirmModal.type === 'contact' && (
                <div className="text-[12px] text-gray-500 bg-gray-50 border border-gray-200 rounded py-1.5 px-3 inline-block">
                  Waktu tercatat: <strong className="text-[#dc2626]">{formatNowTimestamp(new Date())}</strong>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={closeConfirmModal}
                className="px-5 py-2 rounded-md border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 font-semibold text-[13px] transition-colors cursor-pointer"
              >
                Tidak
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className="px-6 py-2 rounded-md bg-[#004b87] hover:bg-[#003865] text-white font-semibold text-[13px] transition-colors shadow-xs cursor-pointer"
              >
                Iya
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL VERIFIKASI BERKAS ("INFORMASI PENDAFTAR") SESUAI PERSIS GAMBAR */}
      {verifModal.isOpen && verifModal.item && (() => {
        const vItem = verifModal.item;
        const [jalurLabel = 'PASCASARJANA (S2)', gelombangLabel = 'Gelombang 1'] = (vItem.jalurGelombang || '').split(' - ');
        const [periodeLabel = '2026 Genap', sistemLabel = 'Reguler'] = (vItem.periode || '').split(' - ');
        const prodiModalList = vItem.pilihanProdiModal || (vItem.pilihanProdi || []).map(formatProdiModalDisplay);
        const allValid = verifDraft.length > 0 && verifDraft.filter((d) => d.wajib).every((d) => d.status === 'Valid / Sesuai');
        const hasRejected = verifDraft.some((d) => d.status === 'Tidak Sesuai');

        return (
          <div
            className={`fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-2xs flex items-center justify-center p-4 transition-opacity duration-200 ${
              verifAnimating ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeVerifModal}
          >
            <div
              className={`bg-white rounded-lg shadow-2xl border border-gray-200 w-full max-w-[760px] max-h-[90vh] flex flex-col overflow-hidden transform transition-all duration-200 ease-out ${
                verifAnimating ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between shrink-0 bg-white">
                <h3 className="text-[17px] font-bold text-gray-900">Informasi Pendaftar</h3>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded text-[12px] font-semibold ${
                      hasRejected
                        ? 'bg-rose-50 text-rose-600'
                        : allValid
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#eef2ff] text-[#3b5bdb]'
                    }`}
                  >
                    {hasRejected
                      ? 'Berkas Tidak Sesuai'
                      : allValid
                        ? 'Berkas Valid'
                        : 'Berkas Perlu Diverifikasi'}
                  </span>
                  <button
                    type="button"
                    onClick={closeVerifModal}
                    className="text-gray-400 hover:text-gray-700 p-1 rounded transition-colors cursor-pointer"
                    aria-label="Tutup"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {/* Grid Informasi Pendaftar 4 Kolom */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 pb-5 border-b border-gray-200 text-[13px]">
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">{vItem.id}</div>
                    <div className="font-bold text-gray-900 leading-snug">
                      {vItem.nama} ({vItem.jk})
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">NIK</div>
                    <div className="font-bold text-gray-900 leading-snug">{vItem.nik || '-'}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">Jalur Pendaftaran</div>
                    <div className="font-bold text-gray-900 leading-snug">{jalurLabel}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">Gelombang</div>
                    <div className="font-bold text-gray-900 leading-snug">{gelombangLabel}</div>
                  </div>

                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">Asal Institusi</div>
                    <div className="font-bold text-gray-900 leading-snug">{vItem.asalInstitusi || '-'}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">Jurusan</div>
                    <div className="font-bold text-gray-900 leading-snug">{vItem.jurusan || ''}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">Periode</div>
                    <div className="font-bold text-gray-900 leading-snug">{periodeLabel}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-[12px] mb-0.5">Sistem Kuliah</div>
                    <div className="font-bold text-gray-900 leading-snug">{sistemLabel}</div>
                  </div>

                  {prodiModalList.map((prdName, idx) => (
                    <div key={`${prdName}-${idx}`}>
                      <div className="text-gray-500 text-[12px] mb-0.5">Pilihan Prodi {idx + 1}</div>
                      <div className="font-bold text-gray-900 leading-snug">{prdName}</div>
                    </div>
                  ))}
                </div>

                {/* Daftar Berkas Pendaftar */}
                <div>
                  <div className="grid grid-cols-12 gap-4 pb-3 border-b border-gray-200 text-[13px] font-bold text-gray-900">
                    <div className="col-span-5">Berkas Pendaftar</div>
                    <div className="col-span-3">Sudah Sesuai?</div>
                    <div className="col-span-4">Catatan</div>
                  </div>

                  <div className="divide-y divide-gray-200">
                    {verifDraft.map((doc, idx) => (
                      <div key={doc.key} className="grid grid-cols-12 gap-4 py-4 items-start text-[13px]">
                        <div className="col-span-5 space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-gray-800 leading-snug">{doc.nama}</span>
                            {doc.wajib && (
                              <span className="bg-emerald-50 text-emerald-700 text-[11px] font-semibold px-2 py-0.5 rounded">
                                Wajib
                              </span>
                            )}
                          </div>
                          {doc.fileName ? (
                            <>
                              <div className="text-gray-500 text-[12.5px] break-all">{doc.fileName}</div>
                              <button
                                type="button"
                                onClick={() => setPreviewDoc(doc)}
                                className="inline-flex items-center gap-1.5 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-800 px-3 py-1.5 rounded text-[12.5px] font-medium transition-colors cursor-pointer"
                              >
                                <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                <span>Lihat Detail</span>
                              </button>
                            </>
                          ) : (
                            <div className="text-gray-400 text-[12.5px]">Belum ada berkas</div>
                          )}
                        </div>

                        <div className="col-span-3">
                          <select
                            value={doc.status}
                            onChange={(e) => {
                              const nextStatus = e.target.value;
                              setVerifDraft((prev) =>
                                prev.map((row, rIdx) => (rIdx === idx ? { ...row, status: nextStatus } : row))
                              );
                            }}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-[13px] text-gray-800 bg-white outline-none focus:border-[#004b87] cursor-pointer"
                          >
                            <option value="Diproses">Diproses</option>
                            <option value="Valid / Sesuai">Valid / Sesuai</option>
                            <option value="Tidak Sesuai">Tidak Sesuai</option>
                          </select>
                        </div>

                        <div className="col-span-4">
                          <textarea
                            rows={2}
                            value={doc.catatan}
                            onChange={(e) => {
                              const nextCatatan = e.target.value;
                              setVerifDraft((prev) =>
                                prev.map((row, rIdx) => (rIdx === idx ? { ...row, catatan: nextCatatan } : row))
                              );
                            }}
                            placeholder="Tulis catatan ..."
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-[13px] text-gray-800 bg-white outline-none focus:border-[#004b87] placeholder-gray-400 resize-y"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Email & Nomor HP di bagian bawah body seperti Foto 3 */}
                <div className="pt-4 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    <div>
                      <div className="text-gray-500 text-[12px]">Email</div>
                      <a
                        href={`mailto:${vItem.email}`}
                        className="text-[#004b87] hover:underline font-medium inline-flex items-center gap-1 break-all"
                      >
                        <span>{vItem.email}</span>
                        <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                    </svg>
                    <div>
                      <div className="text-gray-500 text-[12px]">Nomor HP</div>
                      <a
                        href={`https://wa.me/${(vItem.telepon || '').replace(/^0/, '62')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#004b87] hover:underline font-medium inline-flex items-center gap-1"
                      >
                        <span>{vItem.telepon}</span>
                        <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Modal */}
              <div className="px-6 py-4 border-t border-gray-200 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    closeVerifModal();
                    handleOpenDetail(vItem);
                  }}
                  className="px-4 py-2 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Lihat Detail Pendaftar
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSaveVerifBerkas(false)}
                    className="px-5 py-2 rounded-md bg-[#004b87] hover:bg-[#003865] text-white text-[13px] font-semibold transition-colors shadow-xs cursor-pointer"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveVerifBerkas(true)}
                    className="px-5 py-2 rounded-md bg-[#004b87] hover:bg-[#003865] text-white text-[13px] font-semibold transition-colors shadow-xs cursor-pointer"
                  >
                    Simpan & Kirim Notifikasi
                  </button>
                </div>
              </div>

              {/* Preview Nested Modal untuk tombol "Lihat Detail" Berkas */}
              {previewDoc && (
                <div
                  className="fixed inset-0 z-[60] bg-slate-900/60 flex items-center justify-center p-4"
                  onClick={() => setPreviewDoc(null)}
                >
                  <div
                    className="bg-white rounded-lg shadow-2xl border border-gray-200 w-full max-w-[480px] overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="px-5 py-3.5 border-b border-gray-200 flex items-center justify-between">
                      <div>
                        <div className="text-[14px] font-bold text-gray-900">{previewDoc.nama}</div>
                        <div className="text-[12px] text-gray-500">{previewDoc.fileName}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(null)}
                        className="text-gray-400 hover:text-gray-700 p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="p-6 bg-slate-50 flex flex-col items-center justify-center text-center gap-3 min-h-[220px]">
                      <div className="w-16 h-16 rounded-lg bg-sky-100 text-[#004b87] flex items-center justify-center">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[13.5px] font-semibold text-gray-800">{previewDoc.fileName}</p>
                        <p className="text-[12px] text-gray-500">
                          Pemilik: {vItem.nama} ({vItem.id})
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3 border-t border-gray-200 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(null)}
                        className="px-4 py-1.5 rounded bg-[#004b87] hover:bg-[#003865] text-white text-[12.5px] font-semibold cursor-pointer"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      <div className="max-w-[1700px] w-full mx-auto flex flex-col gap-5">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-1">
          <div>
            <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-2 font-medium">
              <svg className="w-4 h-4 cursor-pointer text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-gray-400">›</span>
              <span>One Day Service</span>
            </div>
            <h2 className="text-[26px] font-bold text-gray-900 tracking-tight">Pendaftaran</h2>
          </div>

          <button
            onClick={() => navigate('/admin/ods_pencarianpendaftar')}
            className="flex items-center gap-2 bg-[#004b87] hover:bg-[#003865] text-white px-5 py-2.5 rounded-md text-[14px] font-medium transition-colors shadow-sm cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>Cari Semua Pendaftar</span>
          </button>
        </div>

        {/* KOTAK FILTER */}
        <div className="w-full bg-white border-t-[3px] border-t-[#004b87] rounded-md p-6 shadow-sm relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-4 relative z-50">
                <label className="w-40 text-[14px] font-bold text-gray-800 shrink-0">Periode</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect
                    options={periodeOptions}
                    value={periode}
                    onChange={(val) => {
                      setPeriode(val);
                      setCurrentPage(1);
                    }}
                    placeholder="Pilih Periode..."
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 relative z-40">
                <label className="w-40 text-[14px] font-bold text-gray-800 shrink-0">Jalur Pendaftaran</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect
                    options={jalurOptions}
                    value={jalur}
                    onChange={(val) => {
                      setJalur(val);
                      setCurrentPage(1);
                    }}
                    placeholder="Pilih Jalur..."
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 relative z-30">
                <label className="w-40 text-[14px] font-bold text-gray-800 shrink-0">Gelombang</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect
                    options={gelombangOptions}
                    value={gelombang}
                    onChange={(val) => {
                      setGelombang(val);
                      setCurrentPage(1);
                    }}
                    placeholder="Pilih Gelombang..."
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 relative z-20">
                <label className="w-40 text-[14px] font-bold text-gray-800 shrink-0">Sistem Kuliah</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect
                    options={sistemKuliahOptions}
                    value={sistemKuliah}
                    onChange={(val) => {
                      setSistemKuliah(val);
                      setCurrentPage(1);
                    }}
                    placeholder="Pilih Sistem Kuliah..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KOTAK STATISTIK TAB & BADGE SESUAI PERSIS FOTO */}
        <div className="w-full bg-white rounded-md shadow-sm border border-gray-200 mt-2 overflow-hidden flex flex-col">
          {/* 4 TAB KOTAK DENGAN ANGKA BESAR & BADGE ORANYE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-gray-200">
            {statTabs.map((tab) => {
              const isActive = activeStatTab === tab.id;
              return (
                <div
                  key={tab.id}
                  onClick={() => {
                    setActiveStatTab(tab.id);
                    setCurrentPage(1);
                  }}
                  className={`p-5 border-r border-gray-200 last:border-r-0 cursor-pointer transition-all ${
                    isActive
                      ? 'bg-white border-t-[3px] border-t-[#004b87] -mt-[1px]'
                      : 'bg-white hover:bg-gray-50/80 border-t-[3px] border-t-transparent'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-gray-700 text-[14px] font-medium">
                    <span>{tab.label}</span>
                    <span className="text-gray-400 text-[13px]">ⓘ</span>
                  </div>

                  <div className="flex items-baseline gap-3 mt-2">
                    <span className="text-[32px] font-bold text-[#004b87] leading-none tracking-tight">
                      {tab.count}
                    </span>
                    {tab.alertBadge && (
                      <div className="flex items-center gap-1 text-[#e67e22] text-[12px] font-semibold">
                        <span className="w-3.5 h-3.5 rounded-full bg-[#fcf8e3] border border-[#f39c12] text-[#f39c12] flex items-center justify-center text-[10px] font-bold">
                          !
                        </span>
                        <span>{tab.alertBadge}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* KONTEN TAB UTAMA */}
          <div key={`${activeStatTab}-${subTabPeminat}-${subTabPendaftar}-${subTabDaftarUlang}`} className="p-6 animate-fadeIn">
            {/* ============================================================== */}
            {/* 1. TAB PEMINAT */}
            {/* ============================================================== */}
            {activeStatTab === 'Peminat' && (
              <div className="flex flex-col gap-6">
                {/* SUB-TAB: Belum Dihubungi & Sudah Dihubungi */}
                <div className="flex items-center gap-8 border-b border-gray-200 pb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubTabPeminat('belum');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabPeminat === 'belum'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Belum Dihubungi</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabPeminat === 'belum' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {peminatBelumCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubTabPeminat('sudah');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabPeminat === 'sudah'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Sudah Dihubungi</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabPeminat === 'sudah' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {peminatSudahCount}
                    </span>
                  </button>
                </div>

                {/* Toolbar Search & Export Kontak */}
                <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCurrentPage(1);
                    }}
                    className="flex items-center w-full max-w-[340px]"
                  >
                    <input
                      type="text"
                      placeholder="Cari Peminat"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="border border-gray-300 rounded-l px-3.5 py-2 text-[13.5px] w-full outline-none focus:border-[#004b87] bg-white placeholder-gray-400 text-gray-800"
                    />
                    <button
                      type="submit"
                      className="bg-[#004b87] hover:bg-[#003865] text-white px-3.5 py-2 rounded-r transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </form>

                  <button
                    type="button"
                    onClick={handleExportKontak}
                    className="flex items-center justify-center gap-2 bg-[#f39c12] hover:bg-[#e67e22] text-white px-5 py-2 rounded-md text-[13.5px] font-bold transition-colors shadow-sm cursor-pointer shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>Export Kontak</span>
                  </button>
                </div>

                {/* Tabel Peminat */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[950px]">
                    <thead>
                      <tr className="bg-[#004b87] text-white text-[13.5px] font-semibold">
                        <th className="py-3 px-4 w-[230px]">Peminat</th>
                        <th className="py-3 px-4 w-[240px]">Periode</th>
                        <th className="py-3 px-4 w-[250px]">Pilihan Prodi</th>
                        <th className="py-3 px-4 w-[280px]">Kontak Peminat</th>
                        <th className="py-3 px-4 text-center w-[180px]">
                          {subTabPeminat === 'sudah' ? 'Tanggal Dihubungi' : 'Aksi'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 divide-y divide-gray-200">
                      {paginatedRows.length > 0 ? (
                        paginatedRows.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                            <td className="py-4 px-4 align-top">
                              <div className="text-[12px] text-gray-500 font-mono mb-0.5">{item.id}</div>
                              <button
                                type="button"
                                onClick={() => handleOpenDetail(item)}
                                className="font-bold text-gray-900 leading-snug text-left underline cursor-pointer hover:text-[#004b87]"
                              >
                                {item.nama} ({item.jk})
                              </button>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <div className="text-gray-600 text-[12.5px] mb-0.5">{item.periode}</div>
                              <div className="font-bold text-gray-900 text-[13px]">{item.jalurGelombang}</div>
                            </td>
                            <td className="py-4 px-4 align-top text-gray-800">
                              <div className="space-y-1">
                                {item.pilihanProdi.map((prodiName, pIdx) => (
                                  <div key={pIdx} className="leading-tight">{prodiName}</div>
                                ))}
                              </div>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                                  <a href={`mailto:${item.email}`} className="text-[#004b87] hover:underline flex items-center gap-1 font-medium text-[12.5px]">
                                    <span>{item.email}</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                </div>
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" /></svg>
                                  <a href={`https://wa.me/${item.telepon.replace(/^0/, '62')}`} target="_blank" rel="noreferrer" className="text-[#004b87] hover:underline flex items-center gap-1 font-medium text-[12.5px]">
                                    <span>{item.telepon}</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-center align-top">
                              {subTabPeminat === 'sudah' ? (
                                <div className="text-center leading-snug">
                                  <div className="text-[12.5px] text-gray-600">Sudah dihubungi pada</div>
                                  <div className="text-[13px] font-bold text-[#dc2626] mt-0.5">
                                    {item.tanggalDihubungi}
                                  </div>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => openConfirmModal('contact', item)}
                                  className="w-full inline-flex items-center justify-center gap-2 border border-[#004b87] text-[#004b87] hover:bg-[#004b87] hover:text-white px-3.5 py-2 rounded-md font-semibold text-[13px] transition-colors shadow-xs cursor-pointer"
                                >
                                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" /></svg>
                                  <span>Sudah Dihubungi</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-gray-500 text-[13.5px]">
                            Belum ada data peminat yang sesuai filter pada kategori ini.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {renderPagination('pendaftar')}
              </div>
            )}

            {/* ============================================================== */}
            {/* 2. TAB PENDAFTAR */}
            {/* ============================================================== */}
            {activeStatTab === 'Pendaftar' && (
              <div className="flex flex-col gap-6">
                {/* SUB-TAB: Perlu Diverifikasi & Belum Finalisasi */}
                <div className="flex items-center gap-8 border-b border-gray-200 pb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubTabPendaftar('verifikasi');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabPendaftar === 'verifikasi'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Perlu Diverifikasi</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabPendaftar === 'verifikasi' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {pendaftarVerifCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubTabPendaftar('belum_final');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabPendaftar === 'belum_final'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Belum Finalisasi</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabPendaftar === 'belum_final' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {pendaftarBelumFinalCount}
                    </span>
                  </button>
                </div>

                {/* Toolbar Search Pendaftar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCurrentPage(1);
                  }}
                  className="flex items-center w-full max-w-[340px]"
                >
                  <input
                    type="text"
                    placeholder="Cari Pendaftar"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded-l px-3.5 py-2 text-[13.5px] w-full outline-none focus:border-[#004b87] bg-white placeholder-gray-400 text-gray-800"
                  />
                  <button
                    type="submit"
                    className="bg-[#004b87] hover:bg-[#003865] text-white px-3.5 py-2 rounded-r transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </form>

                {/* Tabel Pendaftar */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[950px]">
                    <thead>
                      <tr className="bg-[#004b87] text-white text-[13.5px] font-semibold">
                        <th className="py-3 px-4 w-[230px]">Pendaftar</th>
                        <th className="py-3 px-4 w-[240px]">Periode</th>
                        <th className="py-3 px-4 w-[260px]">Pilihan Prodi</th>
                        <th className="py-3 px-4 w-[280px]">Kontak Pendaftar</th>
                        <th className="py-3 px-4 text-center w-[170px]">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 divide-y divide-gray-200">
                      {paginatedRows.length > 0 ? (
                        paginatedRows.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                            <td className="py-4 px-4 align-top">
                              <div className="text-[12px] text-gray-500 font-mono mb-0.5">{item.id}</div>
                              <button
                                type="button"
                                onClick={() => handleOpenDetail(item)}
                                className="font-bold text-gray-900 leading-snug text-left underline cursor-pointer hover:text-[#004b87]"
                              >
                                {item.nama} ({item.jk})
                              </button>
                            </td>

                            <td className="py-4 px-4 align-top">
                              <div className="text-gray-600 text-[12.5px] mb-0.5">{item.periode}</div>
                              <div className="font-bold text-gray-900 text-[13px]">{item.jalurGelombang}</div>
                            </td>

                            <td className="py-4 px-4 align-top text-gray-800">
                              <div className="space-y-1">
                                {item.pilihanProdi.map((prodiName, pIdx) => (
                                  <div key={pIdx} className="leading-tight">{prodiName}</div>
                                ))}
                              </div>
                            </td>

                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                                  <a href={`mailto:${item.email}`} className="text-[#004b87] hover:underline flex items-center gap-1 font-medium text-[12.5px]">
                                    <span>{item.email}</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                </div>
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" /></svg>
                                  <a href={`https://wa.me/${item.telepon.replace(/^0/, '62')}`} target="_blank" rel="noreferrer" className="text-[#004b87] hover:underline flex items-center gap-1 font-medium text-[12.5px]">
                                    <span>{item.telepon}</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                </div>
                              </div>
                            </td>

                            <td className="py-4 px-4 text-center align-top">
                              <button
                                type="button"
                                onClick={() =>
                                  subTabPendaftar === 'verifikasi'
                                    ? openVerifModal(item, 'pendaftar')
                                    : openConfirmModal('ingatkan', item)
                                }
                                className="w-full inline-flex items-center justify-center gap-2 border border-[#004b87] text-[#004b87] hover:bg-[#004b87] hover:text-white px-3.5 py-2.5 rounded-md font-semibold text-[13px] transition-colors shadow-xs cursor-pointer"
                              >
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span>{subTabPendaftar === 'verifikasi' ? 'Verifikasi Berkas' : 'Ingatkan Finalisasi'}</span>
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-gray-500 text-[13.5px]">
                            Belum ada data pendaftar pada kategori ini.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {renderPagination('pendaftar')}
              </div>
            )}

            {/* ============================================================== */}
            {/* 3. TAB PESERTA SELEKSI */}
            {/* ============================================================== */}
            {activeStatTab === 'Peserta Seleksi' && (
              <div className="flex flex-col gap-6">
                {/* Toolbar Search Peserta Seleksi */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCurrentPage(1);
                  }}
                  className="flex items-center w-full max-w-[340px]"
                >
                  <input
                    type="text"
                    placeholder="Cari Peserta Seleksi"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded-l px-3.5 py-2 text-[13.5px] w-full outline-none focus:border-[#004b87] bg-white placeholder-gray-400 text-gray-800"
                  />
                  <button
                    type="submit"
                    className="bg-[#004b87] hover:bg-[#003865] text-white px-3.5 py-2 rounded-r transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </form>

                {/* Tabel Peserta Seleksi */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[950px]">
                    <thead>
                      <tr className="bg-[#004b87] text-white text-[13.5px] font-semibold">
                        <th className="py-3 px-4 w-[230px]">Pendaftar</th>
                        <th className="py-3 px-4 w-[240px]">Periode</th>
                        <th className="py-3 px-4 w-[270px]">Pilihan Prodi</th>
                        <th className="py-3 px-4 w-[230px]">Seleksi</th>
                        <th className="py-3 px-4 text-center w-[170px]">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 divide-y divide-gray-200">
                      {paginatedRows.length > 0 ? (
                        paginatedRows.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                            <td className="py-5 px-4 align-top">
                              <div className="text-[12px] text-gray-500 font-mono mb-1">{item.id}</div>
                              <button
                                type="button"
                                onClick={() => handleOpenDetail(item)}
                                className="font-bold text-gray-900 leading-snug text-left underline cursor-pointer hover:text-[#004b87]"
                              >
                                {item.nama} ({item.jk})
                              </button>
                            </td>

                            <td className="py-5 px-4 align-top">
                              <div className="text-gray-600 text-[12.5px] mb-1">{item.periode}</div>
                              <div className="font-bold text-gray-900 text-[13px]">{item.jalurGelombang}</div>
                            </td>

                            <td className="py-5 px-4 align-top text-gray-800">
                              <div className="space-y-1">
                                {item.pilihanProdi.map((prodiName, pIdx) => (
                                  <div key={pIdx} className="leading-tight">{prodiName}</div>
                                ))}
                              </div>
                            </td>

                            <td className="py-5 px-4 align-top text-gray-500">
                              {item.seleksiDetail || '-'}
                            </td>

                            <td className="py-5 px-4 text-center align-top">
                              <button
                                type="button"
                                onClick={() => openConfirmModal('kelulusan', item)}
                                className="w-full inline-flex items-center justify-center gap-2 border border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-3.5 py-2 rounded-md font-semibold text-[13px] transition-colors shadow-xs cursor-pointer"
                              >
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <span>Set Kelulusan</span>
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-gray-500 text-[13.5px]">
                            Belum ada peserta seleksi pada filter saat ini.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {renderPagination('peserta seleksi')}
              </div>
            )}

            {/* ============================================================== */}
            {/* 4. TAB DAFTAR ULANG */}
            {/* ============================================================== */}
            {activeStatTab === 'Daftar Ulang' && (
              <div className="flex flex-col gap-6">
                {/* SUB-TAB: Perlu Diverifikasi | Belum Bayar | Sudah Daftar Ulang */}
                <div className="flex flex-wrap items-center gap-8 border-b border-gray-200 pb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubTabDaftarUlang('verifikasi');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabDaftarUlang === 'verifikasi'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Perlu Diverifikasi</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabDaftarUlang === 'verifikasi' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {duVerifCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubTabDaftarUlang('belum_bayar');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabDaftarUlang === 'belum_bayar'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Belum Bayar</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabDaftarUlang === 'belum_bayar' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {duBelumBayarCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubTabDaftarUlang('sudah');
                      setCurrentPage(1);
                    }}
                    className={`flex items-center gap-2.5 text-[14px] pb-2 cursor-pointer transition-colors ${
                      subTabDaftarUlang === 'sudah'
                        ? 'font-bold text-[#004b87] border-b-[3px] border-b-[#004b87] -mb-[11px]'
                        : 'font-semibold text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Sudah Daftar Ulang</span>
                    <span
                      className={`text-[12px] font-bold px-2 py-0.5 rounded-[3px] text-white ${
                        subTabDaftarUlang === 'sudah' ? 'bg-[#004b87]' : 'bg-[#6c757d]'
                      }`}
                    >
                      {duSudahCount}
                    </span>
                  </button>
                </div>

                {/* Toolbar Search Daftar Ulang */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCurrentPage(1);
                  }}
                  className="flex items-center w-full max-w-[340px]"
                >
                  <input
                    type="text"
                    placeholder="Cari Daftar Ulang"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded-l px-3.5 py-2 text-[13.5px] w-full outline-none focus:border-[#004b87] bg-white placeholder-gray-400 text-gray-800"
                  />
                  <button
                    type="submit"
                    className="bg-[#004b87] hover:bg-[#003865] text-white px-3.5 py-2 rounded-r transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </form>

                {/* Tabel Daftar Ulang */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[950px]">
                    <thead>
                      <tr className="bg-[#004b87] text-white text-[13.5px] font-semibold">
                        <th className="py-3 px-4 w-[230px]">Pendaftar</th>
                        <th className="py-3 px-4 w-[240px]">Periode</th>
                        <th className="py-3 px-4 w-[250px]">Prodi Diterima</th>
                        <th className="py-3 px-4 w-[280px]">Kontak Pendaftar</th>
                        <th className="py-3 px-4 text-center w-[170px]">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-700 divide-y divide-gray-200">
                      {paginatedRows.length > 0 ? (
                        paginatedRows.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/70 transition-colors">
                            <td className="py-4 px-4 align-top">
                              <div className="text-[12px] text-gray-500 font-mono mb-0.5">{item.id}</div>
                              <button
                                type="button"
                                onClick={() => handleOpenDetail(item)}
                                className="font-bold text-gray-900 leading-snug text-left underline cursor-pointer hover:text-[#004b87]"
                              >
                                {item.nama} ({item.jk})
                              </button>
                            </td>

                            <td className="py-4 px-4 align-top">
                              <div className="text-gray-600 text-[12.5px] mb-0.5">{item.periode}</div>
                              <div className="font-bold text-gray-900 text-[13px]">{item.jalurGelombang}</div>
                            </td>

                            <td className="py-4 px-4 align-top font-medium text-gray-800">
                              {item.prodiDiterima}
                            </td>

                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                                  <a href={`mailto:${item.email}`} className="text-[#004b87] hover:underline flex items-center gap-1 font-medium text-[12.5px]">
                                    <span>{item.email}</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                </div>
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-gray-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" /></svg>
                                  <a href={`https://wa.me/${item.telepon.replace(/^0/, '62')}`} target="_blank" rel="noreferrer" className="text-[#004b87] hover:underline flex items-center gap-1 font-medium text-[12.5px]">
                                    <span>{item.telepon}</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                  </a>
                                </div>
                              </div>
                            </td>

                            <td className="py-4 px-4 text-center align-top">
                              {subTabDaftarUlang === 'sudah' ? (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-xs text-[12px] font-semibold bg-emerald-100 text-emerald-700">
                                  Terverifikasi
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => openVerifModal(item, 'daftar_ulang')}
                                  className="w-full inline-flex items-center justify-center gap-2 border border-[#004b87] text-[#004b87] hover:bg-[#004b87] hover:text-white px-3.5 py-2.5 rounded-md font-semibold text-[13px] transition-colors shadow-xs cursor-pointer"
                                >
                                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                  <span>Verifikasi Berkas</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-gray-500 text-[13.5px]">
                            Belum ada data daftar ulang pada kategori ini.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {renderPagination('daftar ulang')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneDayService;
