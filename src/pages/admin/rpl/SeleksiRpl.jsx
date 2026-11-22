import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
  useJenisPendaftaranOptions,
} from '../../../hooks/useReferensi';

const buildPendaftarPayload = (item) => {
  const words = (item.nama || '').trim().split(/\s+/).filter(Boolean);
  const inisial =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : (item.nama || 'RP').slice(0, 2).toUpperCase();
  const isBelumAktif = item.status === 'Belum Aktif';
  const statuses = isBelumAktif
    ? ['Akun Belum Aktif (Peminat)', 'Belum Finalisasi']
    : ['Akun Aktif (Pendaftar)', 'Sudah Finalisasi', item.status];

  return {
    id: `rpl-${item.noPendaftar}`,
    kode: item.noPendaftar,
    nama: item.nama,
    inisial,
    warna: 'bg-[#2b4c5e]',
    isFoto: false,
    jalur: `${item.periode} - ${item.gelombang}`,
    ketJalur: `${item.jalur} - ${item.sistemKuliah}`,
    tipeRpl: item.tipeRpl,
    prodi: [item.prodi],
    email: item.email,
    telepon: item.telepon,
    jenisKelamin: item.gender,
    daftarOnline: true,
    agama: isBelumAktif ? '' : 'Islam',
    suku: isBelumAktif ? '' : 'Sunda',
    status: statuses,
    filterStatuses: statuses,
  };
};

const SeleksiRpl = () => {
  const navigate = useNavigate();
  // STATE PENCARIAN & FILTER UTAMA
  const [searchQuery, setSearchQuery] = useState('');
  const [periode, setPeriode] = useState('2026 Genap');
  const [prodi, setProdi] = useState('-- Semua Program Studi --');
  const [status, setStatus] = useState('-- Semua Status --');

  // STATE MODAL "FILTER LENGKAP"
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isFilterAnimating, setIsFilterAnimating] = useState(false);

  // DRAFT STATE UNTUK MODAL FILTER
  const [modalJalur, setModalJalur] = useState('-- Semua Jalur Pendaftaran --');
  const [modalGelombang, setModalGelombang] = useState('-- Semua Gelombang --');
  const [modalSistemKuliah, setModalSistemKuliah] = useState('-- Semua Sistem Kuliah --');
  const [modalJenisPendaftaran, setModalJenisPendaftaran] = useState('-- Semua Jenis Pendaftaran --');

  // ACTIVE APPLIED FILTER STATE DARI MODAL
  const [appliedJalur, setAppliedJalur] = useState('-- Semua Jalur Pendaftaran --');
  const [appliedGelombang, setAppliedGelombang] = useState('-- Semua Gelombang --');
  const [appliedSistemKuliah, setAppliedSistemKuliah] = useState('-- Semua Sistem Kuliah --');
  const [appliedJenisPendaftaran, setAppliedJenisPendaftaran] = useState('-- Semua Jenis Pendaftaran --');

  // STATE TABS (Peminat, Verifikasi Berkas, dll)
  const [activeTab, setActiveTab] = useState('Peminat');

  // DATA DUMMY LENGKAP PENDAFTAR VALIDASI RPL
  const allData = useMemo(() => [
    {
      id: 1,
      noPendaftar: '262110730001',
      nama: 'MUHAMMAD RIZKY PRATAMA',
      gender: 'L',
      tipeRpl: 'RPL Perolehan SKS',
      periode: '2026 Genap',
      sistemKuliah: 'Karyawan',
      jalur: 'RPL PEROLEHAN SKS',
      gelombang: 'Gelombang 1',
      jenisPendaftaran: 'Pendaftar Baru',
      prodi: 'S1 - Ilmu Hukum',
      prodiPilihanNo: 1,
      telepon: '089652338732',
      email: 'muhammadrzkyprtm4@gmail.com',
      status: 'Belum Aktif',
      tab: 'Peminat'
    },
    {
      id: 2,
      noPendaftar: '262110710002',
      nama: 'TESTING',
      gender: 'L',
      tipeRpl: 'RPL Perolehan SKS',
      periode: '2026 Genap',
      sistemKuliah: 'Reguler',
      jalur: 'RPL PEROLEHAN SKS',
      gelombang: 'Gelombang 1',
      jenisPendaftaran: 'Pendaftar Baru',
      prodi: 'S1 - Ekonomi Syariah',
      prodiPilihanNo: 1,
      telepon: '0895404937200',
      email: 'divadinullah@gmail.com',
      status: 'Belum Aktif',
      tab: 'Peminat'
    },
    {
      id: 3,
      noPendaftar: '262110730003',
      nama: 'NUR INDAH SARI',
      gender: 'P',
      tipeRpl: 'RPL Perolehan SKS',
      periode: '2026 Genap',
      sistemKuliah: 'Karyawan',
      jalur: 'RPL PEROLEHAN SKS',
      gelombang: 'Gelombang 1',
      jenisPendaftaran: 'Pendaftar Baru',
      prodi: 'S1 - Manajemen',
      prodiPilihanNo: 1,
      telepon: '081298765432',
      email: 'nurindahsari@gmail.com',
      status: 'Belum Aktif',
      tab: 'Peminat'
    },
    {
      id: 4,
      noPendaftar: '262110730004',
      nama: 'ACHMAD FAUZI',
      gender: 'L',
      tipeRpl: 'RPL Transfer SKS',
      periode: '2026 Genap',
      sistemKuliah: 'Karyawan',
      jalur: 'RPL PEROLEHAN SKS',
      gelombang: 'Gelombang 1',
      jenisPendaftaran: 'Pindahan',
      prodi: 'S1 - Teknik Informatika',
      prodiPilihanNo: 1,
      telepon: '085712349876',
      email: 'achmadfauzi99@gmail.com',
      status: 'Belum Aktif',
      tab: 'Peminat'
    },
    // Data untuk tab lainnya (agar realistis saat diklik)
    {
      id: 5,
      noPendaftar: '262110720005',
      nama: 'SITI AMINAH',
      gender: 'P',
      tipeRpl: 'RPL Perolehan SKS',
      periode: '2026 Genap',
      sistemKuliah: 'Reguler',
      jalur: 'RPL PEROLEHAN SKS',
      gelombang: 'Gelombang 1',
      jenisPendaftaran: 'Pendaftar Baru',
      prodi: 'S1 - Pendidikan Agama Islam',
      prodiPilihanNo: 1,
      telepon: '081388776655',
      email: 'sitiaminah@gmail.com',
      status: 'Berkas Lengkap',
      tab: 'Verifikasi Berkas'
    },
    {
      id: 6,
      noPendaftar: '262110720006',
      nama: 'DEDDY KURNIAWAN',
      gender: 'L',
      tipeRpl: 'RPL Perolehan SKS',
      periode: '2026 Genap',
      sistemKuliah: 'Karyawan',
      jalur: 'RPL PEROLEHAN SKS',
      gelombang: 'Gelombang 1',
      jenisPendaftaran: 'Pendaftar Baru',
      prodi: 'S1 - Teknik Mesin',
      prodiPilihanNo: 1,
      telepon: '081799887766',
      email: 'deddykurniawan@gmail.com',
      status: 'Menunggu Asesor',
      tab: 'Perlu Didistribusikan Asesor'
    }
  ], []);

  // BUKA MODAL FILTER LENGKAP
  const handleOpenFilterModal = () => {
    setModalJalur(appliedJalur);
    setModalGelombang(appliedGelombang);
    setModalSistemKuliah(appliedSistemKuliah);
    setModalJenisPendaftaran(appliedJenisPendaftaran);
    setIsFilterModalOpen(true);
    setTimeout(() => setIsFilterAnimating(true), 50);
  };

  // TUTUP MODAL FILTER LENGKAP
  const handleCloseFilterModal = () => {
    setIsFilterAnimating(false);
    setTimeout(() => setIsFilterModalOpen(false), 250);
  };

  // TERAPKAN FILTER DARI MODAL
  const handleApplyModalFilter = () => {
    setAppliedJalur(modalJalur);
    setAppliedGelombang(modalGelombang);
    setAppliedSistemKuliah(modalSistemKuliah);
    setAppliedJenisPendaftaran(modalJenisPendaftaran);
    handleCloseFilterModal();
  };

  // DATA PILIHAN DROPDOWN
  const periodeOptions = ['2026 Genap', '2026 Ganjil', '2025 Genap', '2025 Ganjil', '2024 Genap', '2024 Ganjil'];

  const prodiOptions = [
    '-- Semua Program Studi --',
    'S1 - Ilmu Hukum',
    'S1 - Ekonomi Syariah',
    'S1 - Manajemen',
    'S1 - Bisnis Digital',
    'S1 - Akuntansi',
    'S1 - Teknik Informatika',
    'S1 - Sistem Informasi',
    'S1 - Teknik Sipil',
    'S1 - Teknik Elektro',
    'S1 - Teknik Mesin',
    'S1 - Pendidikan Agama Islam',
    'S1 - Pendidikan Bahasa Inggris',
    'S2 - Pendidikan Agama Islam (S2)',
    'S2 - Manajemen (S2)',
    'S2 - Ekonomi Syariah (S2)'
  ];

  const statusOptions = [
    '-- Semua Status --',
    'Belum Aktif',
    'Aktif',
  ];

  const jalurModalOptions = useJalurOptions('-- Semua Jalur Pendaftaran --');

  const gelombangModalOptions = useGelombangOptions('-- Semua Gelombang --');

  const sistemKuliahModalOptions = useSistemKuliahOptions('-- Semua Sistem Kuliah --');

  const jenisPendaftaranModalOptions = useJenisPendaftaranOptions('-- Semua Jenis Pendaftaran --');

  // HITUNG JUMLAH PER TAB
  const tabCounts = useMemo(() => {
    return {
      'Peminat': allData.filter(d => d.tab === 'Peminat').length,
      'Verifikasi Berkas': allData.filter(d => d.tab === 'Verifikasi Berkas').length,
      'Perlu Didistribusikan Asesor': allData.filter(d => d.tab === 'Perlu Didistribusikan Asesor').length,
      'Seleksi Pendaftar': allData.filter(d => d.tab === 'Seleksi Pendaftar').length,
      'Penilaian RPL': allData.filter(d => d.tab === 'Penilaian RPL').length,
      'Daftar Ulang': allData.filter(d => d.tab === 'Daftar Ulang').length,
    };
  }, [allData]);

  const tabs = [
    { key: 'Peminat', label: 'Peminat', count: tabCounts['Peminat'] },
    { key: 'Verifikasi Berkas', label: 'Verifikasi Berkas', count: tabCounts['Verifikasi Berkas'] },
    { key: 'Perlu Didistribusikan Asesor', label: 'Perlu Didistribusikan Asesor', count: tabCounts['Perlu Didistribusikan Asesor'] },
    { key: 'Seleksi Pendaftar', label: 'Seleksi Pendaftar', count: tabCounts['Seleksi Pendaftar'] },
    { key: 'Penilaian RPL', label: 'Penilaian RPL', count: tabCounts['Penilaian RPL'] },
    { key: 'Daftar Ulang', label: 'Daftar Ulang', count: tabCounts['Daftar Ulang'] },
  ];

  // FILTERED DATA
  const filteredData = useMemo(() => {
    return allData.filter((item) => {
      // Filter Tab
      if (item.tab !== activeTab) return false;

      // Filter Pencarian
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = item.nama.toLowerCase().includes(query);
        const matchNo = item.noPendaftar.toLowerCase().includes(query);
        const matchProdi = item.prodi.toLowerCase().includes(query);
        const matchEmail = item.email.toLowerCase().includes(query);
        const matchTelp = item.telepon.toLowerCase().includes(query);
        if (!matchName && !matchNo && !matchProdi && !matchEmail && !matchTelp) return false;
      }

      // Filter Periode
      if (periode && item.periode !== periode) return false;

      // Filter Prodi
      if (prodi !== '-- Semua Program Studi --' && item.prodi !== prodi) return false;

      // Filter Status
      if (status !== '-- Semua Status --' && item.status !== status) return false;

      // Filter dari Modal: Jalur
      if (appliedJalur !== '-- Semua Jalur Pendaftaran --' && item.jalur !== appliedJalur) return false;

      // Filter dari Modal: Gelombang
      if (appliedGelombang !== '-- Semua Gelombang --' && item.gelombang !== appliedGelombang) return false;

      // Filter dari Modal: Sistem Kuliah
      if (appliedSistemKuliah !== '-- Semua Sistem Kuliah --' && item.sistemKuliah !== appliedSistemKuliah) return false;

      // Filter dari Modal: Jenis Pendaftaran
      if (appliedJenisPendaftaran !== '-- Semua Jenis Pendaftaran --' && item.jenisPendaftaran !== appliedJenisPendaftaran) return false;

      return true;
    });
  }, [allData, activeTab, searchQuery, periode, prodi, status, appliedJalur, appliedGelombang, appliedSistemKuliah, appliedJenisPendaftaran]);

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans">

      {/* KONTEN UTAMA */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-4">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          <svg className="w-3.5 h-3.5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Rekognisi Pembelajaran Lampau</span>
          <span className="text-slate-400">›</span>
          <span className="text-slate-700 font-semibold">Seleksi RPL</span>
        </div>

        {/* JUDUL HALAMAN */}
        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-4">
          Validasi Pendaftar RPL
        </h1>

        {/* KOTAK FILTER UTAMA DENGAN GARIS BIRU ATAS */}
        <div className="bg-white rounded-md shadow-xs border border-slate-200 border-t-4 border-t-[#004b87] p-5 mb-5">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-end gap-3.5">

            {/* Input Pencarian */}
            <div className="flex-1 min-w-[240px]">
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Cari Pendaftar"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-[38px] px-3.5 text-[13px] border border-r-0 border-slate-300 rounded-l-md outline-none focus:border-sky-500 text-slate-700 placeholder:text-slate-400"
                />
                <button
                  type="button"
                  className="h-[38px] px-4 bg-[#004b87] hover:bg-[#003865] text-white rounded-r-md flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Filter: Periode Pendaftaran */}
            <div className="w-full sm:w-auto min-w-[180px]">
              <label className="block text-[12px] font-semibold text-slate-700 mb-1">
                Periode Pendaftaran
              </label>
              <select
                value={periode}
                onChange={(e) => setPeriode(e.target.value)}
                className="w-full h-[38px] px-3 text-[13px] border border-slate-300 rounded-md bg-white text-slate-700 outline-none focus:border-sky-500 cursor-pointer"
              >
                {periodeOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* Filter: Program Studi */}
            <div className="w-full sm:w-auto min-w-[230px]">
              <label className="block text-[12px] font-semibold text-slate-700 mb-1">
                Program Studi
              </label>
              <select
                value={prodi}
                onChange={(e) => setProdi(e.target.value)}
                className="w-full h-[38px] px-3 text-[13px] border border-slate-300 rounded-md bg-white text-slate-700 outline-none focus:border-sky-500 cursor-pointer"
              >
                {prodiOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* Filter: Status */}
            <div className="w-full sm:w-auto min-w-[170px]">
              <label className="block text-[12px] font-semibold text-slate-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-[38px] px-3 text-[13px] border border-slate-300 rounded-md bg-white text-slate-700 outline-none focus:border-sky-500 cursor-pointer"
              >
                {statusOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* Tombol Filter Lengkap (Sliders Icon) */}
            <div className="shrink-0 flex items-end">
              <button
                type="button"
                onClick={handleOpenFilterModal}
                title="Buka Filter Lengkap"
                className="h-[38px] px-3 border border-slate-300 rounded-md hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors flex items-center justify-center cursor-pointer shadow-2xs"
              >
                <svg className="w-5 h-5 text-[#004b87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </button>
            </div>

          </div>

          {/* CHIP FILTER AKTIF */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100">
            {periode && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[12px] text-slate-700 font-medium">
                <span>Periode Pendaftaran: <strong>{periode}</strong></span>
                <button
                  type="button"
                  onClick={() => setPeriode('')}
                  className="hover:text-red-600 cursor-pointer text-slate-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}

            {prodi !== '-- Semua Program Studi --' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[12px] text-slate-700 font-medium">
                <span>Prodi: <strong>{prodi}</strong></span>
                <button
                  type="button"
                  onClick={() => setProdi('-- Semua Program Studi --')}
                  className="hover:text-red-600 cursor-pointer text-slate-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}

            {status !== '-- Semua Status --' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[12px] text-slate-700 font-medium">
                <span>Status: <strong>{status}</strong></span>
                <button
                  type="button"
                  onClick={() => setStatus('-- Semua Status --')}
                  className="hover:text-red-600 cursor-pointer text-slate-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}

            {appliedJalur !== '-- Semua Jalur Pendaftaran --' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 rounded-full text-[12px] font-medium">
                <span>Jalur: <strong>{appliedJalur}</strong></span>
                <button
                  type="button"
                  onClick={() => setAppliedJalur('-- Semua Jalur Pendaftaran --')}
                  className="hover:text-red-600 cursor-pointer text-sky-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}

            {appliedGelombang !== '-- Semua Gelombang --' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 rounded-full text-[12px] font-medium">
                <span>Gelombang: <strong>{appliedGelombang}</strong></span>
                <button
                  type="button"
                  onClick={() => setAppliedGelombang('-- Semua Gelombang --')}
                  className="hover:text-red-600 cursor-pointer text-sky-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}

            {appliedSistemKuliah !== '-- Semua Sistem Kuliah --' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 rounded-full text-[12px] font-medium">
                <span>Sistem: <strong>{appliedSistemKuliah}</strong></span>
                <button
                  type="button"
                  onClick={() => setAppliedSistemKuliah('-- Semua Sistem Kuliah --')}
                  className="hover:text-red-600 cursor-pointer text-sky-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}

            {appliedJenisPendaftaran !== '-- Semua Jenis Pendaftaran --' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 rounded-full text-[12px] font-medium">
                <span>Jenis: <strong>{appliedJenisPendaftaran}</strong></span>
                <button
                  type="button"
                  onClick={() => setAppliedJenisPendaftaran('-- Semua Jenis Pendaftaran --')}
                  className="hover:text-red-600 cursor-pointer text-sky-400 font-bold ml-0.5 text-xs"
                >
                  ✕
                </button>
              </span>
            )}
          </div>
        </div>

        {/* TABS SUB-NAVIGASI */}
        <div className="bg-white rounded-t-md border-b border-slate-200 px-5 pt-3 mb-0 shadow-2xs">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-3 text-[13.5px] font-medium flex items-center gap-2 cursor-pointer transition-colors relative whitespace-nowrap ${isActive
                      ? 'text-[#004b87] font-semibold border-b-2 border-[#004b87] -mb-[1px]'
                      : 'text-slate-600 hover:text-slate-900 border-b-2 border-transparent'
                    }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${isActive && tab.count > 0
                        ? 'bg-[#004b87] text-white'
                        : tab.count > 0
                          ? 'bg-slate-600 text-white'
                          : 'bg-slate-500 text-white'
                      }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TABEL DATA VALIDASI PENDAFTAR RPL */}
        <div className="bg-white rounded-b-md shadow-xs border border-t-0 border-slate-200 overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[950px]">
              <thead>
                <tr className="bg-[#004b87] text-[13px] font-semibold text-white">
                  <th className="py-3 px-5 w-[280px] border-r border-white">Pendaftar</th>
                  <th className="py-3 px-5 w-[280px] border-r border-white">Periode</th>
                  <th className="py-3 px-5 w-[240px] border-r border-white">Pilihan Prodi</th>
                  <th className="py-3 px-5 w-[260px] border-r border-white">Kontak</th>
                  <th className="py-3 px-5 w-[140px]">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[13px] text-slate-700">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">

                    {/* Kolom Pendaftar */}
                    <td className="py-4 px-5 align-top">
                      <div className="text-[11.5px] text-slate-400 font-mono tracking-wide">
                        {item.noPendaftar}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/admin/data_pendaftar', {
                            state: {
                              pendaftar: buildPendaftarPayload(item),
                              from: '/admin/rpl/seleksi',
                            },
                          })
                        }
                        className="font-bold text-[13.5px] text-left text-slate-900 hover:text-[#004b87] block mt-0.5 tracking-tight hover:underline cursor-pointer"
                      >
                        {item.nama} ({item.gender})
                      </button>
                      <span className="inline-block bg-[#e0e7ff] text-[#3730a3] text-[10.5px] font-medium px-2 py-0.5 rounded mt-1.5 border border-indigo-100">
                        {item.tipeRpl}
                      </span>
                    </td>

                    {/* Kolom Periode */}
                    <td className="py-4 px-5 align-top">
                      <div className="text-xs text-slate-500">
                        {item.periode} - {item.sistemKuliah}
                      </div>
                      <div className="font-bold text-[13px] text-slate-900 mt-0.5">
                        {item.jalur} - {item.gelombang}
                      </div>
                    </td>

                    {/* Kolom Pilihan Prodi */}
                    <td className="py-4 px-5 align-top">
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="w-5 h-5 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-[11px] font-bold shrink-0">
                          {item.prodiPilihanNo}
                        </span>
                        <span className="text-[13px] text-slate-800 font-normal">
                          {item.prodi}
                        </span>
                      </div>
                    </td>

                    {/* Kolom Kontak */}
                    <td className="py-4 px-5 align-top space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-sky-700 hover:text-sky-900 cursor-pointer">
                        {/* Phone icon */}
                        <svg className="w-3.5 h-3.5 text-slate-800 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                        </svg>
                        <span className="font-medium tracking-tight">{item.telepon}</span>
                        {/* External link icon */}
                        <svg className="w-3 h-3 text-slate-500 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-sky-700 hover:text-sky-900 cursor-pointer">
                        {/* Mail icon */}
                        <svg className="w-3.5 h-3.5 text-slate-800 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        <span className="font-medium tracking-tight truncate max-w-[210px]">{item.email}</span>
                        {/* External link icon */}
                        <svg className="w-3 h-3 text-slate-500 ml-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                    </td>

                    {/* Kolom Status */}
                    <td className="py-4 px-5 align-top">
                      <span className="inline-block px-3 py-1 bg-[#fef3c7] text-[#b45309] border border-[#fde68a] rounded text-[11.5px] font-semibold">
                        {item.status}
                      </span>
                    </td>

                  </tr>
                ))}

                {filteredData.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500 text-[13.5px]">
                      Tidak ada data pendaftar validasi RPL yang sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* FOOTER TABEL / PAGINASI */}
          <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 bg-white text-xs text-slate-500">
            <div>
              Hal 1/1 ({filteredData.length} data, 0.0032 detik)
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span>Tampilkan:</span>
                <select className="border border-slate-200 rounded px-2 py-1 text-xs text-slate-700 bg-white">
                  <option value="10">10 baris</option>
                  <option value="25">25 baris</option>
                  <option value="50">50 baris</option>
                </select>
              </div>
              <div className="flex items-center gap-1">
                <button className="px-2 py-1 border border-slate-200 rounded bg-slate-50 text-slate-400 cursor-not-allowed">«</button>
                <button className="px-2 py-1 border border-slate-200 rounded bg-slate-50 text-slate-400 cursor-not-allowed">‹</button>
                <button className="px-2.5 py-1 border border-[#004b87] bg-[#004b87] text-white rounded font-bold">1</button>
                <button className="px-2 py-1 border border-slate-200 rounded bg-slate-50 text-slate-400 cursor-not-allowed">›</button>
                <button className="px-2 py-1 border border-slate-200 rounded bg-slate-50 text-slate-400 cursor-not-allowed">»</button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ===== MODAL "FILTER LENGKAP" (GAMBAR 2) ===== */}
      {isFilterModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isFilterAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={handleCloseFilterModal}
        >
          <div
            className={`bg-white rounded-lg shadow-2xl w-full max-w-[620px] p-6 border border-slate-200 transform transition-all duration-300 ${isFilterAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-transparent">
              <h2 className="text-lg font-bold text-slate-900">Filter Lengkap</h2>
              <button
                type="button"
                onClick={handleCloseFilterModal}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer transition-colors p-1"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            {/* Grid 2 Kolom Pilihan Filter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-8">

              {/* Jalur Pendaftaran */}
              <div>
                <label className="block text-[13px] font-bold text-slate-900 mb-1.5">
                  Jalur Pendaftaran
                </label>
                <select
                  value={modalJalur}
                  onChange={(e) => setModalJalur(e.target.value)}
                  className="w-full h-[38px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
                >
                  {jalurModalOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Gelombang Pendaftaran */}
              <div>
                <label className="block text-[13px] font-bold text-slate-900 mb-1.5">
                  Gelombang Pendaftaran
                </label>
                <select
                  value={modalGelombang}
                  onChange={(e) => setModalGelombang(e.target.value)}
                  className="w-full h-[38px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
                >
                  {gelombangModalOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Sistem Kuliah */}
              <div>
                <label className="block text-[13px] font-bold text-slate-900 mb-1.5">
                  Sistem Kuliah
                </label>
                <select
                  value={modalSistemKuliah}
                  onChange={(e) => setModalSistemKuliah(e.target.value)}
                  className="w-full h-[38px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
                >
                  {sistemKuliahModalOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Jenis Pendaftaran */}
              <div>
                <label className="block text-[13px] font-bold text-slate-900 mb-1.5">
                  Jenis Pendaftaran
                </label>
                <select
                  value={modalJenisPendaftaran}
                  onChange={(e) => setModalJenisPendaftaran(e.target.value)}
                  className="w-full h-[38px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
                >
                  {jenisPendaftaranModalOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Footer Aksi Modal */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleCloseFilterModal}
                className="px-4 py-2 text-[13px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleApplyModalFilter}
                className="px-5 py-2 bg-[#004b87] hover:bg-[#003865] text-white rounded text-[13px] font-semibold transition-colors cursor-pointer shadow-2xs active:scale-[0.98]"
              >
                Terapkan Filter
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default SeleksiRpl;
