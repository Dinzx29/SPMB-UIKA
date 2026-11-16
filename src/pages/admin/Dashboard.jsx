// Dashboard.jsx
import { useState, useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import SearchableSelect from '../../components/ui/SearchableSelect';
import StatCard from '../../components/ui/StatCard';
import PendaftarChart from '../../components/ui/PendaftarChart';
import TabelInfoGrafik from '../../components/ui/TabelInfoGrafik';
import TabelFunnelPendaftaran from '../../components/ui/TabelFunnelPendaftaran';
import TabelFunnelBulanan from '../../components/ui/TabelFunnelBulanan';
import TabelMahasiswaBaru from '../../components/ui/TabelMahasiswaBaru';
import TabelPerusahaan from '../../components/ui/TabelPerusahaan';
import TabelWilayah from '../../components/ui/TabelWilayah';
import TabelSekolah from '../../components/ui/TabelSekolah';
import TabelPerguruanTinggi from '../../components/ui/TabelPerguruanTinggi';
import TabelSeleksi from '../../components/ui/TabelSeleksi';
import TabelKuesioner from '../../components/ui/TabelKuesioner';
import TabelOrangTua from '../../components/ui/TabelOrangTua';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [activeTab, setActiveTab] = useState('Statistik');
  const [perusahaanMode, setPerusahaanMode] = useState('perusahaan');
  const tabContainerRef = useRef(null);

  // =========================================================================
  // STATE FILTER UTAMA & FILTER LANJUTAN
  // =========================================================================
  const [periode, setPeriode] = useState('2027 Genap');
  const [prodi, setProdi] = useState('-- Semua Unit / Program Studi --');

  // Filter Lanjutan
  const [gelombang, setGelombang] = useState('-- Semua --');
  const [jalur, setJalur] = useState('-- Semua --');
  const [jenisPendaftaran, setJenisPendaftaran] = useState('-- Semua --');
  const [sistemKuliah, setSistemKuliah] = useState('-- Semua --');
  const [jenjang, setJenjang] = useState('-- Semua --');
  const [pendidikanAsal, setPendidikanAsal] = useState('-- Semua --');

  // State Modal Filter Lanjutan & Temporary Selection
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isFilterClosing, setIsFilterClosing] = useState(false);
  const [tempGelombang, setTempGelombang] = useState('-- Semua --');
  const [tempJalur, setTempJalur] = useState('-- Semua --');
  const [tempJenisPendaftaran, setTempJenisPendaftaran] = useState('-- Semua --');
  const [tempSistemKuliah, setTempSistemKuliah] = useState('-- Semua --');
  const [tempJenjang, setTempJenjang] = useState('-- Semua --');
  const [tempPendidikanAsal, setTempPendidikanAsal] = useState('-- Semua --');

  // Buka Modal (Langsung responsif dengan animasi 150ms)
  const openFilterModal = () => {
    setTempGelombang(gelombang);
    setTempJalur(jalur);
    setTempJenisPendaftaran(jenisPendaftaran);
    setTempSistemKuliah(sistemKuliah);
    setTempJenjang(jenjang);
    setTempPendidikanAsal(pendidikanAsal);
    setIsFilterClosing(false);
    setIsFilterModalOpen(true);
  };

  // Tutup Modal (Animasi keluar cepat & standar 120ms tanpa terasa delay)
  const closeFilterModal = () => {
    setIsFilterClosing(true);
    setTimeout(() => {
      setIsFilterModalOpen(false);
      setIsFilterClosing(false);
    }, 120);
  };

  // Terapkan Filter Lanjutan
  const handleApplyFilter = () => {
    setGelombang(tempGelombang);
    setJalur(tempJalur);
    setJenisPendaftaran(tempJenisPendaftaran);
    setSistemKuliah(tempSistemKuliah);
    setJenjang(tempJenjang);
    setPendidikanAsal(tempPendidikanAsal);
    closeFilterModal();
  };

  // Hitung jumlah filter lanjutan yang aktif
  const activeAdvancedCount = [
    gelombang,
    jalur,
    jenisPendaftaran,
    sistemKuliah,
    jenjang,
    pendidikanAsal,
  ].filter((val) => val && val !== '-- Semua --').length;

  const resetAdvancedFilters = () => {
    setGelombang('-- Semua --');
    setJalur('-- Semua --');
    setJenisPendaftaran('-- Semua --');
    setSistemKuliah('-- Semua --');
    setJenjang('-- Semua --');
    setPendidikanAsal('-- Semua --');
  };

  // Toggle filter langsung saat klik grafik (klik item sama = reset ke -- Semua --)
  const handleQuickChartFilter = (field, value) => {
    if (!value) return;
    const toggle = (setter) => setter((prev) => (prev === value ? '-- Semua --' : value));
    if (field === 'jalur') toggle(setJalur);
    else if (field === 'jenisPendaftaran') toggle(setJenisPendaftaran);
    else if (field === 'sistemKuliah') toggle(setSistemKuliah);
    else if (field === 'pendidikanAsal') toggle(setPendidikanAsal);
  };

  // =========================================================================
  // OPSI DROPDOWN
  // =========================================================================
  const generatePeriodeOptions = () => {
    const currentYear = new Date().getFullYear();
    const options = [];
    for (let year = currentYear + 1; year >= 2020; year--) {
      options.push(`${year} Genap`);
      options.push(`${year} Ganjil`);
    }
    return options;
  };

  const periodeOptions = generatePeriodeOptions();
  const gelombangOptions = [
    '-- Semua --',
    'Gelombang 1',
    'Gelombang 2',
    'Gelombang 3',
    'KIP A',
    'KIP B',
    'KIP C',
  ];
  const jalurOptions = [
    '-- Semua --',
    'SELEKSI MANDIRI',
    'PPG (Guru Tertentu)',
    'BEASISWA KIP',
    'Jalur Afirmasi 1',
    'Jalur Prestasi',
    'Jalur Tahfidz',
    'Jalur Kerjasama',
    'Beasiswa UIKA',
    'Jalur RPL',
    'Beasiswa BAZNAS',
  ];
  const jenisPendaftaranOptions = [
    '-- Semua --',
    'Peserta Didik Baru',
    'PPG PGP/PLPG',
    'RPL Perolehan SKS',
    'RPL Transfer SKS',
  ];
  const sistemKuliahOptions = [
    '-- Semua --',
    'Reguler',
    'Karyawan',
    'Karyawan RPL YAPE',
  ];
  const jenjangOptions = [
    '-- Semua --',
    'S1 - Sarjana',
    'S2 - Magister',
    'S3 - Doktor',
    'Profesi',
  ];
  const pendidikanAsalOptions = [
    '-- Semua --',
    'SMA / Sederajat',
    'SMK',
    'MA',
    'Perguruan Tinggi',
    'Paket C / Lainnya',
  ];

  const prodiOptions = [
    '-- Semua Unit / Program Studi --',
    'Universitas Ibn Khaldun',
    '-- Fakultas Keguruan Dan Ilmu Pendidikan',
    '--- S1 - Pendidikan Vokasional Desain Fashion',
    '--- S1 - Pendidikan Matematika',
    '--- S1 - Teknologi Pendidikan',
    '--- S1 - Pendidikan Masyarakat',
    '--- Prof - Pendidikan Profesi Guru',
    '--- S1 - Pendidikan Bahasa Inggris',
    '-- Fakultas Hukum',
    '--- S2 - Hukum Bisnis (S2)',
    '--- S1 - Ilmu Hukum',
    '-- Fakultas Ekonomi Dan Bisnis',
    '--- S1 - Manajemen',
    '--- S1 - Bisnis Digital',
    '--- S1 - Akuntansi',
    '--- S1 - Perdagangan Internasional',
    '-- Fakultas Agama Islam',
    '--- S1 - Ekonomi Syariah',
    '--- S1 - Manajemen Haji Dan Umroh',
    '--- S1 - Bimbingan Dan Konseling Pendidikan Islam',
    '--- S1 - Komunikasi Dan Penyiaran Islam',
    '--- S1 - Hukum Keluarga Islam',
    '--- S1 - Ilmu Al-Qur\'an Dan Tafsir',
    '--- S1 - Pendidikan Agama Islam',
    '--- S1 - Pendidikan Guru Madrasah Ibtidaiyah',
    '-- Fakultas Teknik Dan Sains',
    '--- S1 - Teknik Elektro',
    '--- S1 - Teknik Mesin',
    '--- S1 - Teknik Sipil',
    '--- S1 - Ilmu Lingkungan',
    '--- S1 - Rekayasa Pertanian Dan Biosistem',
    '--- S1 - Teknik Informatika',
    '--- S1 - Sistem Informasi',
    '-- Sekolah Pascasarjana',
    '--- S3 - Ekonomi Syariah (S3)',
    '--- S2 - Ekonomi Syariah (S2)',
    '--- S2 - Manajemen (S2)',
    '--- S2 - Komunikasi Dan Penyiaran Islam (S2)',
    '--- S3 - Pendidikan Agama Islam (S3)',
    '--- S2 - Teknologi Pendidikan (S2)',
    '--- S2 - Pendidikan Agama Islam (S2)',
    '-- Fakultas Ilmu Kesehatan',
    '--- S1 - Kesehatan Masyarakat',
    '--- S1 - Gizi',
  ];

  const tabs = [
    'Statistik',
    'Info Grafik',
    'Funnel Pendaftaran',
    'Funnel Bulanan',
    'Mahasiswa',
    'Wilayah',
    'Sekolah',
    'Perguruan Tinggi',
    'Perusahaan',
    'Seleksi',
    'Kuesioner',
    'Orang Tua',
  ];

  const navigateToPendaftar = (statusValues = []) => {
    navigate('/admin/pendaftar', {
      state: {
        periode,
        prodi: prodi === '-- Semua Unit / Program Studi --' ? 'Universitas Ibn Khaldun' : prodi,
        gelombang: gelombang === '-- Semua --' ? '-- Semua Gelombang --' : gelombang,
        jalur: jalur === '-- Semua --' ? '-- Semua Jalur Pendaftaran --' : jalur,
        sistemKuliah: sistemKuliah === '-- Semua --' ? '-- Semua Sistem Kuliah --' : sistemKuliah,
        statusPendaftar: statusValues,
      },
    });
  };

  // =========================================================================
  // KALKULASI ANGKA STATISTIK (BISA MEMFILTER SECARA REALISTIS)
  // =========================================================================
  const statsData = useMemo(() => {
    const isEmptyPeriode = periode.startsWith('2027');

    // Periode mendatang / belum berjalan (2027 Genap, 2027 Ganjil) selalu tampil 0 agar terlihat jelas data masih kosong
    if (isEmptyPeriode) {
      return {
        peminat: '0',
        akunAktif: '0',
        akunBelumAktif: '0',
        pendaftar: '0',
        sudahFinalisasi: '0',
        belumFinalisasi: '0',
        diterimaProdi: '0',
        daftarUlang: '0',
        sudahDaftarUlang: '0',
        belumDaftarUlang: '0',
      };
    }

    // Jika user memilih periode sebelumnya atau memfilter prodi / filter lanjutan
    let basePeminat = 2991;
    let basePendaftar = 2797;
    let baseFinalisasi = 2493;
    let baseDiterima = 2364;
    let baseDaftarUlang = 2157;

    if (periode.includes('2026 Genap')) {
      basePeminat = 2602;
      basePendaftar = 2433;
      baseFinalisasi = 2169;
      baseDiterima = 2057;
      baseDaftarUlang = 1877;
    } else if (periode.includes('2025')) {
      basePeminat = 3709;
      basePendaftar = 3468;
      baseFinalisasi = 3091;
      baseDiterima = 2931;
      baseDaftarUlang = 2675;
    } else if (periode.includes('2024')) {
      basePeminat = 3350;
      basePendaftar = 3133;
      baseFinalisasi = 2792;
      baseDiterima = 2648;
      baseDaftarUlang = 2416;
    } else if (periode.includes('2023')) {
      basePeminat = 3111;
      basePendaftar = 2909;
      baseFinalisasi = 2593;
      baseDiterima = 2459;
      baseDaftarUlang = 2243;
    } else if (periode.includes('2022')) {
      basePeminat = 2812;
      basePendaftar = 2629;
      baseFinalisasi = 2343;
      baseDiterima = 2222;
      baseDaftarUlang = 2028;
    } else if (periode.includes('2021')) {
      basePeminat = 2453;
      basePendaftar = 2294;
      baseFinalisasi = 2044;
      baseDiterima = 1938;
      baseDaftarUlang = 1769;
    } else if (periode.includes('2020')) {
      basePeminat = 2154;
      basePendaftar = 2014;
      baseFinalisasi = 1795;
      baseDiterima = 1702;
      baseDaftarUlang = 1553;
    }

    if (periode.includes('Genap') && !periode.includes('2026 Genap')) {
      basePeminat = Math.round(basePeminat * 0.87);
      basePendaftar = Math.round(basePendaftar * 0.87);
      baseFinalisasi = Math.round(baseFinalisasi * 0.87);
      baseDiterima = Math.round(baseDiterima * 0.87);
      baseDaftarUlang = Math.round(baseDaftarUlang * 0.87);
    }

    // Penyesuaian Program Studi
    if (prodi && prodi !== '-- Semua Unit / Program Studi --') {
      if (prodi.startsWith('-- ')) {
        basePeminat = Math.round(basePeminat * 0.3);
        basePendaftar = Math.round(basePendaftar * 0.3);
        baseFinalisasi = Math.round(baseFinalisasi * 0.3);
        baseDiterima = Math.round(baseDiterima * 0.3);
        baseDaftarUlang = Math.round(baseDaftarUlang * 0.3);
      } else if (prodi.startsWith('--- ')) {
        basePeminat = Math.round(basePeminat * 0.08);
        basePendaftar = Math.round(basePendaftar * 0.08);
        baseFinalisasi = Math.round(baseFinalisasi * 0.08);
        baseDiterima = Math.round(baseDiterima * 0.08);
        baseDaftarUlang = Math.round(baseDaftarUlang * 0.08);
      }
    }

    // Penyesuaian Gelombang
    if (gelombang !== '-- Semua --') {
      basePeminat = Math.round(basePeminat * 0.4);
      basePendaftar = Math.round(basePendaftar * 0.4);
      baseFinalisasi = Math.round(baseFinalisasi * 0.4);
      baseDiterima = Math.round(baseDiterima * 0.4);
      baseDaftarUlang = Math.round(baseDaftarUlang * 0.4);
    }

    // Penyesuaian Jalur (disesuaikan dengan proporsi dummy tiap jalur)
    if (jalur !== '-- Semua --') {
      const jalurShares = {
        'SELEKSI MANDIRI': 0.43,
        'PPG (Guru Tertentu)': 0.19,
        'BEASISWA KIP': 0.15,
        'Jalur Afirmasi 1': 0.07,
        'Jalur Prestasi': 0.04,
        'Jalur Tahfidz': 0.03,
        'Jalur Kerjasama': 0.025,
        'Beasiswa UIKA': 0.022,
        'Jalur RPL': 0.018,
        'Beasiswa BAZNAS': 0.015,
      };
      const mult = jalurShares[jalur] || 0.35;
      basePeminat = Math.round(basePeminat * mult);
      basePendaftar = Math.round(basePendaftar * mult);
      baseFinalisasi = Math.round(baseFinalisasi * mult);
      baseDiterima = Math.round(baseDiterima * mult);
      baseDaftarUlang = Math.round(baseDaftarUlang * mult);
    }

    // Penyesuaian Jenis Pendaftaran
    if (jenisPendaftaran !== '-- Semua --') {
      const jenisShares = {
        'Peserta Didik Baru': 0.77,
        'PPG PGP/PLPG': 0.19,
        'RPL Perolehan SKS': 0.02,
        'RPL Transfer SKS': 0.02,
      };
      const mult = jenisShares[jenisPendaftaran] || 0.4;
      basePeminat = Math.round(basePeminat * mult);
      basePendaftar = Math.round(basePendaftar * mult);
      baseFinalisasi = Math.round(baseFinalisasi * mult);
      baseDiterima = Math.round(baseDiterima * mult);
      baseDaftarUlang = Math.round(baseDaftarUlang * mult);
    }

    // Penyesuaian Sistem Kuliah
    if (sistemKuliah !== '-- Semua --') {
      const sistemShares = {
        Reguler: 0.87,
        Karyawan: 0.11,
        'Karyawan RPL YAPE': 0.02,
      };
      const mult = sistemShares[sistemKuliah] || 0.5;
      basePeminat = Math.round(basePeminat * mult);
      basePendaftar = Math.round(basePendaftar * mult);
      baseFinalisasi = Math.round(baseFinalisasi * mult);
      baseDiterima = Math.round(baseDiterima * mult);
      baseDaftarUlang = Math.round(baseDaftarUlang * mult);
    }

    // Penyesuaian Jenjang
    if (jenjang !== '-- Semua --') {
      const jenjangShares = {
        'S1 - Sarjana': 0.76,
        'S2 - Magister': 0.09,
        'S3 - Doktor': 0.03,
        Profesi: 0.12,
      };
      const mult = jenjangShares[jenjang] || 0.45;
      basePeminat = Math.round(basePeminat * mult);
      basePendaftar = Math.round(basePendaftar * mult);
      baseFinalisasi = Math.round(baseFinalisasi * mult);
      baseDiterima = Math.round(baseDiterima * mult);
      baseDaftarUlang = Math.round(baseDaftarUlang * mult);
    }

    // Penyesuaian Pendidikan Asal
    if (pendidikanAsal !== '-- Semua --') {
      const pendidikanShares = {
        'SMA / Sederajat': 0.71,
        SMK: 0.16,
        MA: 0.07,
        'Perguruan Tinggi': 0.04,
        'Paket C / Lainnya': 0.02,
      };
      const mult = pendidikanShares[pendidikanAsal] || 0.4;
      basePeminat = Math.round(basePeminat * mult);
      basePendaftar = Math.round(basePendaftar * mult);
      baseFinalisasi = Math.round(baseFinalisasi * mult);
      baseDiterima = Math.round(baseDiterima * mult);
      baseDaftarUlang = Math.round(baseDaftarUlang * mult);
    }

    const akunAktif = Math.round(basePeminat * 0.92);
    const akunBelumAktif = basePeminat - akunAktif;
    const belumFinalisasi = basePendaftar - baseFinalisasi;
    const sudahDaftarUlang = Math.round(baseDaftarUlang * 0.94);
    const belumDaftarUlang = baseDaftarUlang - sudahDaftarUlang;

    return {
      peminat: basePeminat.toLocaleString('id-ID'),
      akunAktif: akunAktif.toLocaleString('id-ID'),
      akunBelumAktif: akunBelumAktif.toLocaleString('id-ID'),
      pendaftar: basePendaftar.toLocaleString('id-ID'),
      sudahFinalisasi: baseFinalisasi.toLocaleString('id-ID'),
      belumFinalisasi: belumFinalisasi.toLocaleString('id-ID'),
      diterimaProdi: baseDiterima.toLocaleString('id-ID'),
      daftarUlang: baseDaftarUlang.toLocaleString('id-ID'),
      sudahDaftarUlang: sudahDaftarUlang.toLocaleString('id-ID'),
      belumDaftarUlang: belumDaftarUlang.toLocaleString('id-ID'),
    };
  }, [periode, prodi, gelombang, jalur, jenisPendaftaran, sistemKuliah, jenjang, pendidikanAsal]);

  // Tampilkan notifikasi login dengan animasi slide-in halus (sekali saat login, tidak muncul saat refresh)
  useEffect(() => {
    const loggedInUser = sessionStorage.getItem('spmb_just_logged_in');
    if (!loggedInUser) return undefined;

    const showTimer = setTimeout(() => {
      sessionStorage.removeItem('spmb_just_logged_in');
      setToast({
        show: true,
        message: `Selamat datang kembali, ${loggedInUser}!`,
        type: 'success',
      });
    }, 120);

    const hideTimer = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3620);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="relative flex flex-col gap-5 w-full font-sans bg-[#f5f6f8] p-4 sm:p-6 min-h-screen">
      
      {/* TOAST NOTIFIKASI */}
      <div className={`fixed top-5 right-5 z-[100] transition-all duration-500 ease-in-out transform ${toast.show ? 'translate-x-0 opacity-100' : 'translate-x-[120%] opacity-0'}`}>
        <div className="bg-white rounded-lg shadow-xl border-l-4 border-emerald-500 p-4 flex items-center gap-3 min-w-[300px]">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
          </div>
          <div>
            <p className="font-bold text-gray-800 text-sm">Login Berhasil!</p>
            <p className="text-gray-500 text-xs mt-0.5">{toast.message}</p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-2 sm:px-4 flex flex-col gap-4">

        {/* ================================================================ */}
        {/* HEADER & BREADCRUMB (PERSIS SEPERTI DI GAMBAR)                  */}
        {/* ================================================================ */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-2">
              <svg className="w-4 h-4 cursor-pointer text-gray-600 hover:text-gray-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-gray-400">›</span>
              <Link to="/admin/dashboard" className="text-gray-600 hover:text-[#1b4f9c] transition-colors font-medium">Dashboard</Link>
            </div>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-[26px] font-bold text-[#1e293b] tracking-tight">Dashboard</h2>
              <span className="text-[15px] sm:text-[16px] text-gray-400 font-light">Selamat Datang di Sistem Informasi Penerimaan Mahasiswa Baru</span>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* KOTAK FILTER UTAMA (BORDER TOP HIJAU #00a65a SESUAI GAMBAR)       */}
        {/* ================================================================ */}
        <div className="w-full bg-white border-t-[3px] border-t-[#00a65a] rounded-sm p-4 sm:p-5 shadow-xs border border-gray-200/80 transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
            
            {/* Periode */}
            <div className="flex items-center gap-3">
              <label className="w-24 sm:w-28 text-[13px] font-bold text-[#1b4f9c] shrink-0">
                Periode
              </label>
              <div className="relative w-full">
                <SearchableSelect 
                  options={periodeOptions} 
                  value={periode} 
                  onChange={setPeriode} 
                  placeholder="Pilih Periode..." 
                />
              </div>
            </div>

            {/* Unit / Program Studi */}
            <div className="flex items-center gap-3">
              <label className="w-32 sm:w-36 text-[13px] font-bold text-[#1b4f9c] shrink-0">
                Unit / Program Studi
              </label>
              <div className="relative w-full">
                <SearchableSelect 
                  options={prodiOptions} 
                  value={prodi} 
                  onChange={setProdi} 
                  placeholder="-- Semua Unit / Program Studi --" 
                />
              </div>
            </div>

          </div>

          {/* Baris Bawah: Chip Filter Aktif (Kiri) & Tombol Filter Lainnya (Kanan) persis di screenshot */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 pt-3 border-t border-gray-100">
            {/* Sisi Kiri: Chip Filter Aktif */}
            <div className="flex flex-wrap items-center gap-2">
              {jalur !== '-- Semua --' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[12px] font-medium shadow-2xs">
                  <span>Jalur Pendaftaran: <strong>{jalur}</strong></span>
                  <button onClick={() => setJalur('-- Semua --')} className="hover:text-red-500 font-bold ml-0.5 cursor-pointer">&times;</button>
                </span>
              )}
              {gelombang !== '-- Semua --' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[12px] font-medium shadow-2xs">
                  <span>Gelombang: <strong>{gelombang}</strong></span>
                  <button onClick={() => setGelombang('-- Semua --')} className="hover:text-red-500 font-bold ml-0.5 cursor-pointer">&times;</button>
                </span>
              )}
              {jenisPendaftaran !== '-- Semua --' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[12px] font-medium shadow-2xs">
                  <span>Jenis Pendaftaran: <strong>{jenisPendaftaran}</strong></span>
                  <button onClick={() => setJenisPendaftaran('-- Semua --')} className="hover:text-red-500 font-bold ml-0.5 cursor-pointer">&times;</button>
                </span>
              )}
              {sistemKuliah !== '-- Semua --' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[12px] font-medium shadow-2xs">
                  <span>Sistem Kuliah: <strong>{sistemKuliah}</strong></span>
                  <button onClick={() => setSistemKuliah('-- Semua --')} className="hover:text-red-500 font-bold ml-0.5 cursor-pointer">&times;</button>
                </span>
              )}
              {jenjang !== '-- Semua --' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[12px] font-medium shadow-2xs">
                  <span>Jenjang: <strong>{jenjang}</strong></span>
                  <button onClick={() => setJenjang('-- Semua --')} className="hover:text-red-500 font-bold ml-0.5 cursor-pointer">&times;</button>
                </span>
              )}
              {pendidikanAsal !== '-- Semua --' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[12px] font-medium shadow-2xs">
                  <span>Pendidikan Asal: <strong>{pendidikanAsal}</strong></span>
                  <button onClick={() => setPendidikanAsal('-- Semua --')} className="hover:text-red-500 font-bold ml-0.5 cursor-pointer">&times;</button>
                </span>
              )}
              {activeAdvancedCount > 0 && (
                <button
                  onClick={resetAdvancedFilters}
                  className="flex items-center gap-1 text-[12px] text-red-500 hover:text-red-700 hover:underline cursor-pointer font-medium transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span>Hapus semua filter</span>
                </button>
              )}
            </div>

            {/* Sisi Kanan: Tombol Tampilkan Filter Lainnya */}
            <div className="flex items-center justify-end shrink-0">
              <button
                onClick={openFilterModal}
                className="group bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 px-3.5 py-1.5 rounded-sm text-[12.5px] font-medium flex items-center gap-2 shadow-2xs hover:shadow-xs transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 text-gray-600 transition-transform duration-300 group-hover:rotate-12" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                </svg>
                <span>Tampilkan Filter Lainnya</span>
                {activeAdvancedCount > 0 && (
                  <span className="text-gray-700 font-bold text-[12px]">
                    ({activeAdvancedCount})
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* KOTAK STATISTIK (4 KARTU WARNA SESUAI PERSIS SCREENSHOT 1)        */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          
          {/* Kartu 1: Jumlah Peminat (Biru Langit) */}
          <StatCard
            title="Jumlah Peminat"
            value={statsData.peminat}
            theme="blue"
            onClick={() => navigateToPendaftar([])}
            onLeftClick={() => navigateToPendaftar(['Akun Aktif (Pendaftar)'])}
            onRightClick={() => navigateToPendaftar(['Akun Belum Aktif (Peminat)'])}
            icon={
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            }
            leftData={{ value: statsData.akunAktif, label: 'Akun Aktif' }}
            rightData={{ value: statsData.akunBelumAktif, label: 'Akun Belum Aktif' }}
          />

          {/* Kartu 2: Jumlah Pendaftar (Hijau) */}
          <StatCard
            title="Jumlah Pendaftar"
            value={statsData.pendaftar}
            theme="green"
            onClick={() => navigateToPendaftar(['Akun Aktif (Pendaftar)'])}
            onLeftClick={() => navigateToPendaftar(['Sudah Finalisasi'])}
            onRightClick={() => navigateToPendaftar(['Belum Finalisasi'])}
            icon={
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
              </svg>
            }
            leftData={{ value: statsData.sudahFinalisasi, label: 'Sudah Finalisasi' }}
            rightData={{ value: statsData.belumFinalisasi, label: 'Belum Finalisasi' }}
          />

          {/* Kartu 3: Diterima Program Studi (Oranye / Amber) */}
          <StatCard
            title="Diterima Program Studi"
            value={statsData.diterimaProdi}
            theme="orange"
            icon={
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a10.912 10.912 0 01.35-2.008l4.4-1.885 5.5 2.357a10.94 10.94 0 01.35 2.008l2.64-1.131a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.761zm4.69 4.823v-3.77l2 1v3.77a7.001 7.001 0 01-2-1zm4 0v-3.77l2-1v3.77a7.001 7.001 0 01-2 1zm4-4.823l1.69-.723a11.115 11.115 0 01.25 3.76 1 1 0 01-.89.89 8.969 8.969 0 00-1.05.175V10.12z" />
              </svg>
            }
          />

          {/* Kartu 4: Jumlah Daftar Ulang (Merah) */}
          <StatCard
            title="Jumlah Daftar Ulang"
            value={statsData.daftarUlang}
            theme="pink"
            onClick={() => navigateToPendaftar(['Sudah Daftar Ulang'])}
            onLeftClick={() => navigateToPendaftar(['Sudah Daftar Ulang'])}
            onRightClick={() => navigateToPendaftar(['Belum Daftar Ulang'])}
            icon={
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a10.912 10.912 0 01.35-2.008l4.4-1.885 5.5 2.357a10.94 10.94 0 01.35 2.008l2.64-1.131a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.761zm4.69 4.823v-3.77l2 1v3.77a7.001 7.001 0 01-2-1zm4 0v-3.77l2-1v3.77a7.001 7.001 0 01-2 1zm4-4.823l1.69-.723a11.115 11.115 0 01.25 3.76 1 1 0 01-.89.89 8.969 8.969 0 00-1.05.175V10.12z" />
              </svg>
            }
            leftData={{ value: statsData.sudahDaftarUlang, label: 'Sudah Daftar Ul...' }}
            rightData={{ value: statsData.belumDaftarUlang, label: 'Belum Daftar Ul...' }}
          />

        </div>

        {/* ================================================================ */}
        {/* KOTAK STATISTIK & TAB NAVIGASI (GARIS BAWAH PERSIS SCREENSHOT 1) */}
        {/* ================================================================ */}
        <div
          ref={tabContainerRef}
          className="w-full bg-white rounded-sm shadow-xs border border-gray-200 mt-2 transition-all duration-300"
        >

          <div className="flex items-center gap-1 border-b border-gray-200 px-4 sm:px-6 pt-2 bg-white overflow-x-auto hide-scrollbar whitespace-nowrap">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  if (tab === 'Perusahaan') {
                    setPerusahaanMode('perusahaan');
                  }
                  setActiveTab(tab);
                }}
                className={`py-3 px-3.5 text-[13.5px] transition-all duration-200 border-b-2 font-medium cursor-pointer ${
                  activeTab === tab
                    ? 'border-[#1b4f9c] text-[#1b4f9c] font-bold'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-6 transition-all duration-300">
            {activeTab === 'Statistik' && (
              <PendaftarChart
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
                onToggleFilter={handleQuickChartFilter}
                onOpenPerusahaanTab={(mode = 'perusahaan') => {
                  setPerusahaanMode(mode);
                  setActiveTab('Perusahaan');
                  tabContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              />
            )}
            {activeTab === 'Info Grafik' && (
              <TabelInfoGrafik
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Funnel Pendaftaran' && <TabelFunnelPendaftaran periode={periode} />}
            {activeTab === 'Funnel Bulanan' && <TabelFunnelBulanan periode={periode} />}
            {activeTab === 'Mahasiswa' && <TabelMahasiswaBaru periode={periode} />}
            {activeTab === 'Wilayah' && (
              <TabelWilayah
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Sekolah' && (
              <TabelSekolah
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Perguruan Tinggi' && (
              <TabelPerguruanTinggi
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Perusahaan' && (
              <TabelPerusahaan
                key={perusahaanMode}
                initialMode={perusahaanMode}
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Seleksi' && (
              <TabelSeleksi
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Kuesioner' && (
              <TabelKuesioner
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}
            {activeTab === 'Orang Tua' && (
              <TabelOrangTua
                periode={periode}
                prodi={prodi}
                gelombang={gelombang}
                jalur={jalur}
                jenisPendaftaran={jenisPendaftaran}
                sistemKuliah={sistemKuliah}
                jenjang={jenjang}
                pendidikanAsal={pendidikanAsal}
              />
            )}

            {/* Fallback untuk tab yang belum ada kontennya */}
            {activeTab !== 'Statistik' &&
              activeTab !== 'Info Grafik' &&
              activeTab !== 'Funnel Pendaftaran' &&
              activeTab !== 'Funnel Bulanan' &&
              activeTab !== 'Mahasiswa' &&
              activeTab !== 'Wilayah' &&
              activeTab !== 'Sekolah' &&
              activeTab !== 'Perguruan Tinggi' &&
              activeTab !== 'Perusahaan' &&
              activeTab !== 'Seleksi' &&
              activeTab !== 'Kuesioner' &&
              activeTab !== 'Orang Tua' && (
                <div className="flex items-center justify-center h-[350px] text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-300 animate-fade-in">
                  <p>Konten untuk <strong>{activeTab}</strong> belum tersedia.</p>
                </div>
              )}
          </div>

        </div>

      </div>

      {/* ================================================================ */}
      {/* MODAL FILTER LANJUTAN (ANIMASI STANDAR BUKA & TUTUP CEPAT)        */}
      {/* ================================================================ */}
      {isFilterModalOpen && (
        <div 
          className={`fixed inset-0 bg-black/45 z-[100] flex items-center justify-center p-4 backdrop-blur-[1px] ${
            isFilterClosing ? 'modal-backdrop-exit' : 'modal-backdrop-enter'
          }`}
          onClick={closeFilterModal}
        >
          <div 
            className={`bg-white rounded-lg shadow-2xl w-full max-w-[760px] p-6 relative border border-gray-200 ${
              isFilterClosing ? 'modal-content-exit' : 'modal-content-enter'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-blue-50 text-[#1b4f9c]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-[19px] font-bold text-gray-800">Filter Lanjutan</h3>
              </div>
              <button
                onClick={closeFilterModal}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors cursor-pointer"
                title="Tutup"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Grid 2 Kolom Filter Sesuai Screenshot 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              
              {/* Kolom 1, Baris 1: Gelombang */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#1b4f9c] block">
                  Gelombang
                </label>
                <select
                  value={tempGelombang}
                  onChange={(e) => setTempGelombang(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 cursor-pointer"
                >
                  {gelombangOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Kolom 2, Baris 1: Jalur Pendaftaran */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#1b4f9c] block">
                  Jalur Pendaftaran
                </label>
                <select
                  value={tempJalur}
                  onChange={(e) => setTempJalur(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 cursor-pointer"
                >
                  {jalurOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Kolom 1, Baris 2: Jenis Pendaftaran */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#1b4f9c] block">
                  Jenis Pendaftaran
                </label>
                <select
                  value={tempJenisPendaftaran}
                  onChange={(e) => setTempJenisPendaftaran(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 cursor-pointer"
                >
                  {jenisPendaftaranOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Kolom 2, Baris 2: Sistem Kuliah */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#1b4f9c] block">
                  Sistem Kuliah
                </label>
                <select
                  value={tempSistemKuliah}
                  onChange={(e) => setTempSistemKuliah(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 cursor-pointer"
                >
                  {sistemKuliahOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Kolom 1, Baris 3: Jenjang */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#1b4f9c] block">
                  Jenjang
                </label>
                <select
                  value={tempJenjang}
                  onChange={(e) => setTempJenjang(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 cursor-pointer"
                >
                  {jenjangOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Kolom 2, Baris 3: Pendidikan Asal */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#1b4f9c] block">
                  Pendidikan Asal
                </label>
                <select
                  value={tempPendidikanAsal}
                  onChange={(e) => setTempPendidikanAsal(e.target.value)}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 cursor-pointer"
                >
                  {pendidikanAsalOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Footer Modal: Tombol Terapkan & Tutup */}
            <div className="flex justify-end items-center gap-3 mt-8 pt-4 border-t border-gray-100">
              <button
                onClick={handleApplyFilter}
                className="bg-[#1b4f9c] hover:bg-[#163d7a] text-white px-5 py-2 rounded-md font-semibold text-[13px] flex items-center gap-2 shadow-xs transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                </svg>
                <span>Terapkan</span>
              </button>

              <button
                onClick={closeFilterModal}
                className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 px-5 py-2 rounded-md font-semibold text-[13px] flex items-center gap-1.5 transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>&times;</span>
                <span>Tutup</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
