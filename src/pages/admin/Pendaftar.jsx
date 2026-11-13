import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchableSelect from '../../components/ui/SearchableSelect';

const Pendaftar = () => {
  const navigate = useNavigate();

  // STATE UNTUK SEMUA FILTER 
  const [periode, setPeriode] = useState('-- Semua Periode --');
  const [gelombang, setGelombang] = useState('-- Semua Gelombang --');
  const [jalur, setJalur] = useState('-- Semua Jalur Pendaftaran --');
  const [sistemKuliah, setSistemKuliah] = useState('-- Semua Sistem Kuliah --');
  const [prodi, setProdi] = useState('-- Semua Unit / Program Studi --');
  const [pilihan, setPilihan] = useState('-- Semua Pilihan --');
  const [statusPendaftar, setStatusPendaftar] = useState([]);

  // STATE UNTUK PENCARIAN & TOOLBAR FILTER
  const [searchQuery, setSearchQuery] = useState('');
  const [toolbarFilterValue, setToolbarFilterValue] = useState('-- Semua --');

  // STATE UNTUK KONTROL DROPDOWN KUSTOM
  const [isPilihanOpen, setIsPilihanOpen] = useState(false);
  const pilihanRef = useRef(null);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const statusRef = useRef(null);
  const [isAksiOpen, setIsAksiOpen] = useState(false);
  const aksiRef = useRef(null);

  // STATE UNTUK MODAL REVIEW & ANIMASI
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isReviewAnimating, setIsReviewAnimating] = useState(false);

  // STATE UNTUK MODAL KONFIRMASI SET KIP KULIAH
  const [isKipModalOpen, setIsKipModalOpen] = useState(false);
  const [isKipAnimating, setIsKipAnimating] = useState(false);

  // STATE UNTUK MODAL KONFIRMASI SET FINALISASI
  const [isFinalisasiModalOpen, setIsFinalisasiModalOpen] = useState(false);
  const [isFinalisasiAnimating, setIsFinalisasiAnimating] = useState(false);

  // STATE UNTUK MODAL UPDATE DATA PENDAFTAR
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isUpdateAnimating, setIsUpdateAnimating] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // STATE UNTUK MODAL RESET PASSWORD PENDAFTAR
  const [isResetPassModalOpen, setIsResetPassModalOpen] = useState(false);
  const [isResetPassAnimating, setIsResetPassAnimating] = useState(false);

  // STATE UNTUK MODAL IMPORT PENDAFTAR
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isImportAnimating, setIsImportAnimating] = useState(false);
  const [importFile, setImportFile] = useState(null);
  const [importPeriode, setImportPeriode] = useState('-- Semua Periode --');
  const [importJalur, setImportJalur] = useState('-- Pilih Jalur Pendaftaran --');
  const [importGelombang, setImportGelombang] = useState('-- Pilih Gelombang --');
  const [importSistemKuliah, setImportSistemKuliah] = useState('-- Pilih Sistem Kuliah --');
  const [importPeriodeDaftar, setImportPeriodeDaftar] = useState('-- Pilih Periode Daftar --');

  // STATE UNTUK CUSTOM ALERT POPUP (MENGGANTIKAN BROWSER ALERT "localhost:xxxx says")
  const [alertModal, setAlertModal] = useState({
    isOpen: false,
    isAnimating: false,
    title: 'Berhasil',
    message: '',
    type: 'success', // 'success' | 'warning' | 'info'
  });

  const showAlert = (message, title = 'Berhasil', type = 'success') => {
    setAlertModal({ isOpen: true, isAnimating: false, title, message, type });
    setTimeout(() => {
      setAlertModal(prev => ({ ...prev, isAnimating: true }));
    }, 40);
  };

  const closeAlert = () => {
    setAlertModal(prev => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setAlertModal(prev => ({ ...prev, isOpen: false }));
    }, 250);
  };

  const toolbarFilterOptions = [
    '-- Semua --', 'Foto Pendaftar', 'Nama & Kode Pendaftar', 'Jalur Pendaftaran',
    'Program Studi', 'Kontak', 'NIK / No. KTP', 'NIM', 'NIM Mahasiswa'
  ];

  // Menutup dropdown jika klik di luar area
  useEffect(() => {
    function handleClickOutside(event) {
      if (pilihanRef.current && !pilihanRef.current.contains(event.target)) setIsPilihanOpen(false);
      if (statusRef.current && !statusRef.current.contains(event.target)) setIsStatusOpen(false);
      if (aksiRef.current && !aksiRef.current.contains(event.target)) setIsAksiOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // LOGIKA BUKA/TUTUP MODAL REVIEW DENGAN ANIMASI SMOOTH
  const openReviewModal = () => {
    setIsReviewModalOpen(true);
    setTimeout(() => setIsReviewAnimating(true), 50);
  };

  const closeReviewModal = () => {
    setIsReviewAnimating(false);
    setTimeout(() => setIsReviewModalOpen(false), 500);
  };

  // LOGIKA BUKA/TUTUP MODAL SET KIP KULIAH
  const openKipModal = () => {
    setIsKipModalOpen(true);
    setTimeout(() => setIsKipAnimating(true), 50);
  };

  const closeKipModal = () => {
    setIsKipAnimating(false);
    setTimeout(() => setIsKipModalOpen(false), 300);
  };

  // LOGIKA BUKA/TUTUP MODAL SET FINALISASI
  const openFinalisasiModal = () => {
    setIsFinalisasiModalOpen(true);
    setTimeout(() => setIsFinalisasiAnimating(true), 50);
  };

  const closeFinalisasiModal = () => {
    setIsFinalisasiAnimating(false);
    setTimeout(() => setIsFinalisasiModalOpen(false), 300);
  };

  // LOGIKA BUKA/TUTUP MODAL UPDATE DATA PENDAFTAR
  const openUpdateModal = () => {
    setIsUpdateModalOpen(true);
    setTimeout(() => setIsUpdateAnimating(true), 50);
  };

  const closeUpdateModal = () => {
    setIsUpdateAnimating(false);
    setTimeout(() => setIsUpdateModalOpen(false), 300);
  };

  // LOGIKA BUKA/TUTUP MODAL RESET PASSWORD PENDAFTAR
  const openResetPassModal = () => {
    setIsResetPassModalOpen(true);
    setTimeout(() => setIsResetPassAnimating(true), 50);
  };

  const closeResetPassModal = () => {
    setIsResetPassAnimating(false);
    setTimeout(() => setIsResetPassModalOpen(false), 300);
  };

  // LOGIKA BUKA/TUTUP MODAL IMPORT PENDAFTAR
  const openImportModal = () => {
    setIsImportModalOpen(true);
    setTimeout(() => setIsImportAnimating(true), 50);
  };

  const closeImportModal = () => {
    setIsImportAnimating(false);
    setTimeout(() => {
      setIsImportModalOpen(false);
      setImportFile(null);
    }, 300);
  };

  const handleExecuteImport = () => {
    if (!importFile) {
      showAlert('Silakan pilih berkas Excel terlebih dahulu!', 'Perhatian', 'warning');
      return;
    }
    const fileName = importFile.name;
    closeImportModal();
    setTimeout(() => {
      showAlert(`Data pendaftar dari file "${fileName}" berhasil di-import ke sistem!`, 'Berhasil', 'success');
    }, 350);
  };

  const handleProdiChange = (value) => {
    setProdi(value);
    if (value === '-- Semua Unit / Program Studi --' || value === 'Universitas Ibn Khaldun') {
      setPilihan('-- Semua Pilihan --');
    }
  };

  const isPilihanDisabled = prodi === '-- Semua Unit / Program Studi --' || prodi === 'Universitas Ibn Khaldun';

  const handleStatusSelect = (value) => {
    if (statusPendaftar.includes(value)) {
      setStatusPendaftar(statusPendaftar.filter((v) => v !== value));
    } else {
      setStatusPendaftar([...statusPendaftar, value]);
    }
  };

  const handleRemoveStatusChip = (e, value) => {
    e.stopPropagation();
    setStatusPendaftar(statusPendaftar.filter((v) => v !== value));
  };

  // DATA OPSI FILTER
  const generatePeriodeOptions = () => {
    const currentYear = new Date().getFullYear();
    const options = ['-- Semua Periode --'];
    for (let year = currentYear; year >= 1990; year--) {
      options.push(`${year} Genap`);
      options.push(`${year} Ganjil`);
    }
    return options;
  };

  const periodeOptions = generatePeriodeOptions();
  const gelombangOptions = ["-- Semua Gelombang --", "Gelombang 1", "Gelombang 2", "Gelombang 3", "KIP A", "KIP B", "KIP C"];
  const jalurOptions = ["-- Semua Jalur Pendaftaran --", "Jalur Reguler (Ujian Mandiri)", "Jalur Beasiswa KIP", "Jalur Prestasi", "Jalur Alih Jenjang / Pindahan", "Jalur Pascasarjana & Profesi"];
  const sistemKuliahOptions = ["-- Semua Sistem Kuliah --", "Reguler", "Karyawan", "Karyawan RPL YAPE"];
  const pilihanOptions = ["-- Semua Pilihan --", "Pilihan 1"];

  const prodiOptions = [
    "-- Semua Unit / Program Studi --", "Universitas Ibn Khaldun", "-- Fakultas Keguruan Dan Ilmu Pendidikan",
    "--- S1 - Pendidikan Vokasional Desain Fashion", "--- S1 - Pendidikan Matematika", "--- S1 - Teknologi Pendidikan", "--- S1 - Pendidikan Masyarakat", "--- Prof - Pendidikan Profesi Guru", "--- S1 - Pendidikan Bahasa Inggris",
    "-- Fakultas Hukum", "--- S2 - Hukum Bisnis (2)", "--- S1 - Ilmu Hukum",
    "-- Fakultas Ekonomi Dan Bisnis", "--- S1 - Manajemen", "--- S1 - Bisnis Digital", "--- S1 - Akuntansi", "--- S1 - Perdangan Internasional",
    "-- Fakultas Agama Islam", "--- S1 - Ekonomi Syariah", "--- S1 - Manajemen Haji Dan Umroh", "--- S1 - Bimbingan Dan Konseling Pendidikan Islam", "--- S1 - Komunikasi Dan Penyiaran Islam", "--- S1 - Hukum Keluarga Islam", "--- S1 - Ilmu Al-Qur'an Dan Tafsir", "--- S1 - Pendidikan Agama Islam", "--- S1 - Pendidikan Guru Madrasah Ibtidaiyah",
    "-- Fakultas Teknik Dan Sains", "--- S1 - Teknik Elektro", "--- S1 - Teknik Mesin", "--- S1 - Teknik Sipil", "--- S1 - Ilmu Lingkungan", "--- S1 - Rekayasa Pertanian Dan Biosistem", "--- S1 - Teknik Informatika", "--- S1 - Sistem Informasi",
    "-- Sekolah Pascasarjana", "--- S3 - Ekonomi Syariah (S3)", "--- S2 - Ekonomi Syariah (S2)", "--- S2 - Manajemen (S2)", "--- S2 - Komunikasi Dan Penyiaran Islam (S2)", "--- S3 - Pendidikan Agama Islam (S3)", "--- S2 - Teknologi Pendidikan(S2)", "--- S2 - Pendidikan Agama Islam (S2)",
    "-- Fakultas Ilmu Kesehatan", "--- S1 - Kesehatan Masyarakat", "--- S1 - Gizi",
  ];

  const statusPendaftarGroups = [
    { label: 'Status Akun', isGroupHeader: true },
    { label: 'Akun Aktif (Pendaftar)', value: 'Akun Aktif (Pendaftar)' },
    { label: 'Akun Belum Aktif (Peminat)', value: 'Akun Belum Aktif (Peminat)' },
    { label: 'Finalisasi Pendaftaran', isGroupHeader: true },
    { label: 'Sudah Finalisasi', value: 'Sudah Finalisasi' },
    { label: 'Belum Finalisasi', value: 'Belum Finalisasi' },
    { label: 'Hasil Kelulusan', isGroupHeader: true },
    { label: 'Lulus', value: 'Lulus' },
    { label: 'Tidak Lulus', value: 'Tidak Lulus' },
    { label: 'Belum Diterima Prodi', value: 'Belum Diterima Prodi' },
    { label: 'Direkomendasikan', value: 'Direkomendasikan' },
    { label: 'Cadangan', value: 'Cadangan' },
    { label: 'Status Daftar Ulang', isGroupHeader: true },
    { label: 'Sudah Daftar Ulang', value: 'Sudah Daftar Ulang' },
    { label: 'Belum Daftar Ulang', value: 'Belum Daftar Ulang' },
    { label: 'Status Mahasiswa', isGroupHeader: true },
    { label: 'Sudah Memiliki NIM', value: 'Sudah Memiliki NIM' },
    { label: 'Belum Memiliki NIM', value: 'Belum Memiliki NIM' },
    { label: 'NIM Tidak Sama Dengan PMB', value: 'NIM Tidak Sama Dengan PMB' },
    { label: 'Belum Memiliki Prodi', value: 'Belum Memiliki Prodi' },
  ];

  // DUMMY DATA UNTUK MODAL REVIEW
  const reviewData = [
    { no: 1, status: 'Akun Aktif (Pendaftar)', jumlah: '', ket: '' },
    { no: 2, status: 'Akun Belum Aktif (Peminat)', jumlah: '', ket: '' },
    { no: 3, status: 'Sudah Finalisasi', jumlah: '', ket: '' },
    { no: 4, status: 'Belum Finalisasi', jumlah: '', ket: '' },
    { no: 5, status: 'Lulus', jumlah: '', ket: '' },
    { no: 6, status: 'Tidak Lulus', jumlah: '', ket: '' },
    { no: 7, status: 'Rekomendasi', jumlah: '', ket: '' },
    { no: 8, status: 'Belum Daftar Ulang', jumlah: '', ket: '' },
    { no: 9, status: 'Belum Diterima Prodi', jumlah: '', ket: '' },
    { no: 10, status: 'Cadangan', jumlah: '', ket: '' },
    { no: 11, status: 'Daftar Ulang', jumlah: '', ket: '' },
    { no: 12, status: 'Sudah Memiliki NIM', jumlah: '', ket: '' },
    { no: 13, status: 'Belum Memiliki NIM', jumlah: '', ket: '' },
    { no: 14, status: 'NIM Tidak Sama dengan PMB', jumlah: '', ket: '' },
    { no: 15, status: 'Tidak Memiliki Prodi', jumlah: '', ket: '' },
  ];

  // DUMMY DATA PENDAFTAR (TABEL UTAMA)
  const pendaftarData = [
    {
      id: 1,
      inisial: 'UB',
      warna: 'bg-stone-700',
      isFoto: false,
      nama: 'UBAIDILLAH',
      kode: '4112560008',
      jalur: '2025 Ganjil - Gelombang 1',
      ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
      prodi: ['S2 - Pendidikan Agama Islam (S2)'],
      status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
      email: 'ud659454@gmail.com',
      telepon: '085810582733'
    },
    {
      id: 2,
      inisial: 'RK',
      warna: 'bg-emerald-800',
      isFoto: false,
      nama: 'RICKA KRISNAWATI',
      kode: '4112560007',
      jalur: '2025 Ganjil - Gelombang 1',
      ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
      prodi: ['S2 - Ekonomi Syariah (S2)'],
      status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
      email: 'rickakrisnawati42@gmail.com',
      telepon: '081380576099'
    },
    {
      id: 3,
      inisial: 'AS',
      warna: 'bg-teal-800',
      isFoto: false,
      nama: 'AHMAD SOGI',
      kode: '4112560006',
      jalur: '2025 Ganjil - Gelombang 1',
      ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
      prodi: ['S2 - Pendidikan Agama Islam (S2)'],
      status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
      email: 'ahmadsogi58@gmail.com',
      telepon: '085959516263'
    },
    {
      id: 4,
      inisial: '',
      warna: '',
      isFoto: true,
      nama: 'AENUL YAKIN',
      kode: '4112560005',
      jalur: '2025 Ganjil - Gelombang 1',
      ketJalur: 'PASCASARJANA (S2) - Karyawan',
      prodi: ['S2 - Manajemen (S2)', 'S2 - Ekonomi Syariah (S2)', 'S2 - Teknologi Pendidikan (S2)'],
      status: ['Lulus', 'Sudah Daftar Ulang', 'Belum Memiliki NIM'],
      email: 'intanbariyah@gmail.com',
      telepon: '081382058641'
    },
    {
      id: 5,
      inisial: 'DD',
      warna: 'bg-rose-800',
      isFoto: false,
      nama: 'DIORA DICKY FAURILIO',
      kode: '4112560004',
      jalur: '2025 Ganjil - Gelombang 1',
      ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
      prodi: ['S2 - Pendidikan Agama Islam (S2)'],
      status: ['Belum Diterima Prodi'],
      email: 'dioradiodf@gmail.com',
      telepon: '081931710836'
    },
    {
      id: 6,
      inisial: 'AI',
      warna: 'bg-blue-900',
      isFoto: false,
      nama: 'ASEP IRVAN SOPANDI',
      kode: '4112560003',
      jalur: '2025 Ganjil - Gelombang 1',
      ketJalur: 'RPL PEROLEHAN SKS (S2) - Karyawan',
      prodi: ['S2 - Teknologi Pendidikan (S2)'],
      status: ['Belum Finalisasi', 'Belum Diterima Prodi'],
      email: 'afessirfan@gmail.com',
      telepon: '085794077317'
    },
  ];

  // Helper Penentu Warna Badge Status yang Formal dan Kontras
  const getStatusBadgeStyle = (st) => {
    if (st === 'Belum Finalisasi' || st.includes('Tidak Lulus') || st.includes('Batal')) {
      return 'bg-red-600 text-white'; // Merah formal
    }
    if (st.includes('Lulus') || st.includes('Sudah')) {
      return 'bg-emerald-600 text-white'; // Hijau formal
    }
    // Belum Diterima Prodi, Belum Memiliki NIM, Cadangan, Rekomendasi
    return 'bg-amber-600 text-white'; // Amber/Oranye formal
  };

  const filteredData = pendaftarData.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;

    if (toolbarFilterValue === 'Nama & Kode Pendaftar') {
      return item.nama.toLowerCase().includes(query) || item.kode.toLowerCase().includes(query);
    }
    if (toolbarFilterValue === 'Jalur Pendaftaran') {
      return item.jalur.toLowerCase().includes(query) || item.ketJalur.toLowerCase().includes(query);
    }
    if (toolbarFilterValue === 'Program Studi') {
      return item.prodi.join(' ').toLowerCase().includes(query);
    }
    if (toolbarFilterValue === 'Kontak') {
      return item.email.toLowerCase().includes(query) || (item.telepon && item.telepon.toLowerCase().includes(query));
    }

    return (
      item.nama.toLowerCase().includes(query) ||
      item.kode.toLowerCase().includes(query) ||
      item.prodi.join(' ').toLowerCase().includes(query) ||
      item.email.toLowerCase().includes(query) ||
      item.jalur.toLowerCase().includes(query) ||
      item.ketJalur.toLowerCase().includes(query) ||
      (item.telepon && item.telepon.toLowerCase().includes(query))
    );
  });

  return (
    <div className="relative flex flex-col gap-5 w-full font-sans bg-[#f8fafc] p-4 sm:p-6 min-h-screen text-slate-800">

      <div className="max-w-[1700px] w-full mx-auto flex flex-col gap-5">

        {/* HEADER & BREADCRUMB */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-[13px] text-gray-600 mb-2">
              <svg className="w-4 h-4 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-gray-400">›</span>
              <span className="hover:text-emerald-600 transition-colors font-medium">Pendaftar</span>
            </div>
            <div className="flex items-baseline gap-3">
              <h2 className="text-[26px] font-bold text-gray-900">Pendaftar</h2>
              <span className="text-[16px] text-gray-400 font-thin">Daftar Biodata Pendaftar</span>
            </div>
          </div>
        </div>

        {/* KOTAK FILTER (KONSISTEN PERSIS SEPERTI DI DASHBOARD) */}
        <div className="w-full bg-white border-t-2 border-t-[#f59e0b] rounded-md p-5 shadow-sm relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">

            {/* Kolom Kiri */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 relative z-50">
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Periode</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect options={periodeOptions} value={periode} onChange={setPeriode} placeholder="Pilih Periode..." />
                </div>
              </div>

              <div className="flex items-center gap-3 relative z-40">
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Gelombang</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect options={gelombangOptions} value={gelombang} onChange={setGelombang} placeholder="Pilih Gelombang..." />
                </div>
              </div>

              <div className="flex items-center gap-3 relative z-30">
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Unit / Program Studi</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect options={prodiOptions} value={prodi} onChange={handleProdiChange} placeholder="Pilih Program Studi..." />
                </div>
              </div>

              <div className="flex items-center gap-3 relative z-20">
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Pilihan</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect
                    options={pilihanOptions}
                    value={pilihan}
                    onChange={setPilihan}
                    placeholder="Pilih Pilihan..."
                    disabled={isPilihanDisabled}
                  />
                </div>
              </div>
            </div>

            {/* Kolom Kanan */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 relative z-20">
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Jalur Pendaftaran</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect options={jalurOptions} value={jalur} onChange={setJalur} placeholder="Pilih Jalur..." />
                </div>
              </div>

              <div className="flex items-center gap-3 relative z-10">
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Sistem Kuliah</label>
                <div className="relative w-full max-w-[360px]">
                  <SearchableSelect options={sistemKuliahOptions} value={sistemKuliah} onChange={setSistemKuliah} placeholder="Pilih Sistem Kuliah..." />
                </div>
              </div>

              <div className="flex items-center gap-3 relative z-0" ref={statusRef}>
                <label className="w-36 text-[13px] font-bold text-[#f59e0b] shrink-0">Status Pendaftar</label>
                <div className="relative w-full max-w-[360px]">
                  <div
                    className="w-full appearance-none border border-gray-400 rounded-sm py-1.5 px-3 text-[13px] text-gray-700 bg-white cursor-pointer flex justify-between items-center transition-colors hover:border-gray-500 h-[34px]"
                    onClick={() => setIsStatusOpen(!isStatusOpen)}
                  >
                    <span className={`${statusPendaftar.length > 0 ? 'text-gray-700 font-medium' : 'text-gray-400'} truncate pr-2`}>
                      {statusPendaftar.length === 0
                        ? '-- Semua Status Pendaftar --'
                        : statusPendaftar.length === 1
                        ? statusPendaftar[0]
                        : `${statusPendaftar.length} Status Dipilih (${statusPendaftar.join(', ')})`}
                    </span>
                    <svg className={`w-3.5 h-3.5 text-gray-600 transition-transform shrink-0 ${isStatusOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  {isStatusOpen && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-sm shadow-xl max-h-60 overflow-y-auto py-1">
                      <div
                        onClick={() => { setStatusPendaftar([]); setIsStatusOpen(false); }}
                        className={`px-3 py-2 text-[13px] cursor-pointer hover:bg-blue-50 flex items-center justify-between ${
                          statusPendaftar.length === 0 ? 'bg-blue-100 font-semibold text-blue-900' : 'text-gray-700'
                        }`}
                      >
                        <span>-- Semua Status Pendaftar --</span>
                        {statusPendaftar.length === 0 && <span className="text-blue-600 font-bold">✓</span>}
                      </div>

                      {statusPendaftarGroups.map((item, idx) => {
                        if (item.isGroupHeader) {
                          return (
                            <div key={idx} className="px-3 py-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-gray-100 border-y border-gray-200">
                              {item.label}
                            </div>
                          );
                        }
                        const isSelected = statusPendaftar.includes(item.value);
                        return (
                          <div
                            key={idx}
                            onClick={() => handleStatusSelect(item.value)}
                            className={`px-3 py-2 text-[13px] cursor-pointer hover:bg-blue-50 flex items-center justify-between ${
                              isSelected ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
                            }`}
                          >
                            <span>{item.label}</span>
                            {isSelected && <span className="text-blue-600 font-bold">✓</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* TABEL PENDAFTAR (FORMAL CARD DENGAN ACCENT TOP HIJAU UIKA) */}
        <div className="w-full bg-white border border-slate-200/90 border-t-4 border-t-emerald-600 rounded-lg p-5 shadow-xs relative z-10 transition-all">

          {/* TOOLBAR ATAS: FILTER SEARCH & BUTTONS */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3.5 mb-5 pb-4 border-b border-slate-100">

            {/* Bagian Kiri: Dropdown Filter Kategori & Search Input Terpadu */}
            <div className="flex flex-wrap items-center gap-2.5">

              <div className="relative">
                <select
                  value={toolbarFilterValue}
                  onChange={(e) => setToolbarFilterValue(e.target.value)}
                  className="appearance-none border border-slate-300 rounded-md h-[36px] pl-3 pr-8 text-[13px] font-medium outline-none bg-white min-w-[190px] text-slate-700 cursor-pointer shadow-2xs hover:border-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                >
                  {toolbarFilterOptions.map((opt, idx) => (
                    <option key={idx} value={opt}>{opt}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>

              {/* Input Group Pencarian Terpadu dengan Tombol Cari & Reset */}
              <div className="flex items-center h-[36px] rounded-md border border-slate-300 bg-white overflow-hidden shadow-2xs focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                <div className="pl-3 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Ketik kata kunci pencarian..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-full pl-2.5 pr-3 text-[13px] outline-none w-[200px] sm:w-[260px] text-slate-700 bg-transparent placeholder-slate-400"
                />
                <div className="flex items-center h-full border-l border-slate-200 shrink-0">
                  <button
                    type="button"
                    title="Cari Data"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    title="Reset Pencarian"
                    onClick={() => { setSearchQuery(''); setToolbarFilterValue('-- Semua --'); }}
                    className="bg-[#0f3b66] hover:bg-[#0a2745] text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </div>

            </div>

            {/* Bagian Kanan: 4 Tombol Aksi (Tambah, Hapus, Aksi, Leads Maukuliah) */}
            <div className="flex flex-wrap items-center gap-2">

              {/* Tombol Tambah (Hijau) */}
              <button
                onClick={() => navigate('/admin/data_pendaftar')}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 h-[36px] rounded-md text-[13px] font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-[0.98] cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                </svg>
                Tambah
              </button>

              {/* Tombol Hapus (Merah) */}
              <button className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white px-3.5 h-[36px] rounded-md text-[13px] font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-[0.98]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Hapus
              </button>

              {/* Tombol Aksi (Kuning/Oranye) */}
              <div className="relative" ref={aksiRef}>
                <button
                  onClick={() => setIsAksiOpen(!isAksiOpen)}
                  className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white px-3.5 h-[36px] rounded-md text-[13px] font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-[0.98]"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Aksi
                  <svg className="w-3.5 h-3.5 ml-0.5 opacity-80" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {isAksiOpen && (
                  <div className="absolute z-50 mt-1.5 right-0 w-[240px] bg-white border border-slate-200 rounded-lg shadow-xl py-1.5 divide-y divide-slate-100">
                    <div className="py-1">
                      <button onClick={() => { openReviewModal(); setIsAksiOpen(false); }} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">Review Data Pendaftar</button>
                      <button onClick={() => { openKipModal(); setIsAksiOpen(false); }} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">Set KIP Kuliah</button>
                      <button onClick={() => { openFinalisasiModal(); setIsAksiOpen(false); }} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">Set Finalisasi</button>
                    </div>
                    <div className="py-1">
                      <button onClick={() => { openUpdateModal(); setIsAksiOpen(false); }} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">Update Data Pendaftar</button>
                      <button onClick={() => { openResetPassModal(); setIsAksiOpen(false); }} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">Reset Password Pendaftar</button>
                    </div>
                    <div className="py-1">
                      <button onClick={() => { openImportModal(); setIsAksiOpen(false); }} className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors">Import</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Tombol Leads Maukuliah (Biru Cyan) */}
              <button
                onClick={() => navigate('/admin/list_leads')}
                className="flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white px-3.5 h-[36px] rounded-md text-[13px] font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
                Leads Maukuliah
              </button>
            </div>
          </div>

          {/* TABEL DATA PENDAFTAR ELEGAN & FORMAL */}
          <div className="overflow-x-auto border border-slate-200 rounded-md shadow-2xs">
            <table className="w-full text-left text-[13px] text-slate-700 border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-[#0f3b66] text-white">
                  <th className="px-3 py-3.5 font-semibold border-r border-[#1a4e80] w-[4%] text-center">
                    <input type="checkbox" className="w-4 h-4 cursor-pointer accent-blue-600 rounded" />
                  </th>
                  <th className="px-3 py-3.5 font-semibold text-xs tracking-wider uppercase border-r border-[#1a4e80] w-[9%] text-center">
                    Foto<br />Pendaftar
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-xs tracking-wider uppercase border-r border-[#1a4e80] w-[18%] text-left">
                    Nama & Kode Pendaftar
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-xs tracking-wider uppercase border-r border-[#1a4e80] w-[18%] text-left">
                    Jalur Pendaftaran
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-xs tracking-wider uppercase border-r border-[#1a4e80] w-[18%] text-left">
                    Program Studi
                  </th>
                  <th className="px-3 py-3.5 font-semibold text-xs tracking-wider uppercase border-r border-[#1a4e80] w-[13%] text-center">
                    Status<br />Pendaftar
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-xs tracking-wider uppercase border-r border-[#1a4e80] w-[14%] text-left">
                    Kontak
                  </th>
                  <th className="px-3 py-3.5 font-semibold text-xs tracking-wider uppercase text-center w-[8%]">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`transition-colors ${index % 2 === 0 ? 'bg-white hover:bg-slate-50/80' : 'bg-[#fafbfc] hover:bg-slate-50/80'
                        }`}
                    >
                      {/* Checkbox */}
                      <td className="px-3 py-3.5 text-center border-r border-slate-200/70 align-top">
                        <input type="checkbox" className="w-4 h-4 cursor-pointer accent-blue-600 rounded mt-1" />
                      </td>

                      {/* Foto / Inisial */}
                      <td className="px-3 py-3.5 border-r border-slate-200/70 align-top">
                        <div className="flex justify-center items-center">
                          {item.isFoto ? (
                            <div className="w-[52px] h-[52px] bg-slate-100 flex items-center justify-center overflow-hidden rounded-md border border-slate-200 shadow-2xs">
                              <span className="text-slate-400 text-[9px] text-center font-bold leading-tight uppercase tracking-tight">FOTO<br />PENDAFTAR</span>
                            </div>
                          ) : (
                            <div className={`w-[52px] h-[52px] ${item.warna} text-white flex items-center justify-center rounded-md font-bold text-xl tracking-tight shadow-2xs border border-white/20`}>
                              {item.inisial}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Nama & Kode */}
                      <td className="px-4 py-3.5 border-r border-slate-200/70 align-top">
                        <button
                          type="button"
                          onClick={() => navigate('/admin/data_pendaftar')}
                          className="text-[#0f3b66] hover:text-blue-700 hover:underline font-bold text-[13.5px] leading-tight mb-1 text-left tracking-tight uppercase transition-colors"
                        >
                          {item.nama}
                        </button>
                        <div>
                          <span className="font-mono text-slate-500 text-[11.5px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200/70 inline-block">
                            {item.kode}
                          </span>
                        </div>
                      </td>

                      {/* Jalur Pendaftaran */}
                      <td className="px-4 py-3.5 border-r border-slate-200/70 align-top">
                        <p className="font-bold text-slate-900 text-[13px] leading-snug mb-1">{item.jalur}</p>
                        <p className="text-slate-600 text-[12px] leading-relaxed">{item.ketJalur}</p>
                      </td>

                      {/* Program Studi dengan Nomor Lingkaran Hitam */}
                      <td className="px-4 py-3.5 border-r border-slate-200/70 align-top">
                        <div className="flex flex-col gap-1.5">
                          {item.prodi.map((prd, i) => (
                            <div key={i} className="flex items-start gap-1.5">
                              <span className="bg-slate-700 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                                {i + 1}
                              </span>
                              <span className="text-slate-900 text-[12.5px] font-medium leading-tight">{prd}</span>
                            </div>
                          ))}
                        </div>
                      </td>

                      {/* Status Pendaftar (Badge Warna Formal) */}
                      <td className="px-3 py-3.5 text-center border-r border-slate-200/70 align-top">
                        <div className="flex flex-col items-center gap-1.5">
                          {item.status.map((st, idx) => (
                            <span
                              key={idx}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-md w-full max-w-[135px] text-center shadow-2xs tracking-tight ${getStatusBadgeStyle(st)}`}
                            >
                              {st}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Kontak (Ikon Email & Telepon Biru) */}
                      <td className="px-4 py-3.5 border-r border-slate-200/70 align-top">
                        <div className="flex flex-col gap-1.5 text-[12.5px]">
                          <a href={`mailto:${item.email}`} className="flex items-center gap-1.5 text-blue-700 hover:text-blue-900 hover:underline transition-colors">
                            <svg className="w-3.5 h-3.5 shrink-0 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            <span className="truncate">{item.email}</span>
                          </a>
                          {item.telepon && (
                            <a href={`tel:${item.telepon}`} className="flex items-center gap-1.5 text-slate-700 hover:text-blue-800 hover:underline transition-colors">
                              <svg className="w-3.5 h-3.5 shrink-0 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                              </svg>
                              <span className="font-mono text-xs">{item.telepon}</span>
                            </a>
                          )}
                        </div>
                      </td>

                      {/* Aksi (Tombol Mata Cyan & Tombol Tempat Sampah Merah) */}
                      <td className="px-3 py-3.5 text-center align-top">
                        <div className="flex justify-center items-center gap-1.5">
                          <button
                            title="Detail Pendaftar"
                            onClick={() => navigate('/admin/data_pendaftar')}
                            className="bg-sky-600 hover:bg-sky-700 text-white p-2 rounded-md transition-all shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button
                            title="Hapus Pendaftar"
                            className="bg-rose-600 hover:bg-rose-700 text-white p-2 rounded-md transition-all shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="px-4 py-12 text-center text-slate-500 bg-white">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm font-medium text-slate-600">Tidak ada data pendaftar yang cocok dengan pencarian.</p>
                        <p className="text-xs text-slate-400">Silakan ubah filter atau kata kunci pencarian Anda.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION BAWAH TABEL FORMAL */}
          {filteredData.length > 0 && (
            <div className="flex flex-col sm:flex-row justify-between items-center mt-5 pt-3 border-t border-slate-100 gap-3.5">

              <div className="text-xs text-slate-600 font-medium">
                Menampilkan <span className="font-semibold text-slate-900">1 - {filteredData.length}</span> dari{' '}
                <span className="font-semibold text-[#0f3b66]">5.078 data</span>{' '}
                <span className="text-slate-400">(0.296 detik)</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select className="border border-slate-300 rounded-md py-1.5 px-2.5 text-xs font-medium outline-none bg-white text-slate-700 cursor-pointer hover:border-slate-400 focus:ring-1 focus:ring-blue-500">
                  <option value="10">10 baris</option>
                  <option value="25">25 baris</option>
                  <option value="50">50 baris</option>
                  <option value="100">100 baris</option>
                </select>

                <div className="inline-flex rounded-md shadow-2xs">
                  <button className="px-2.5 py-1.5 border border-slate-300 bg-white text-slate-500 hover:bg-slate-50 rounded-l-md text-xs font-semibold">«</button>
                  <button className="px-2.5 py-1.5 border-t border-b border-r border-slate-300 bg-white text-slate-500 hover:bg-slate-50 text-xs font-semibold">‹</button>

                  <button className="px-3 py-1.5 border-t border-b border-r border-[#0f3b66] bg-[#0f3b66] text-white font-semibold text-xs">1</button>
                  <button className="px-3 py-1.5 border-t border-b border-r border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium">2</button>
                  <button className="px-3 py-1.5 border-t border-b border-r border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium">3</button>
                  <button className="px-3 py-1.5 border-t border-b border-r border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium">4</button>

                  <button className="px-2.5 py-1.5 border-t border-b border-r border-slate-300 bg-white text-slate-500 hover:bg-slate-50 text-xs font-semibold">›</button>
                  <button className="px-2.5 py-1.5 border border-slate-300 bg-white text-slate-500 hover:bg-slate-50 rounded-r-md text-xs font-semibold">»</button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* MODAL REVIEW DATA PENDAFTAR ELEGAN */}
      {isReviewModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isReviewAnimating ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={closeReviewModal}
        >
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-[900px] overflow-hidden flex flex-col border border-slate-200 transform transition-all duration-300 max-h-[85vh] ${isReviewAnimating ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-6 opacity-0 scale-98'
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-[#0f3b66]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 leading-tight">Review Data Pendaftaran</h3>
                  <p className="text-xs text-slate-500">Ringkasan status seluruh data pendaftar</p>
                </div>
              </div>
              <button onClick={closeReviewModal} className="text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Body Modal */}
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left text-[13.5px] text-slate-700 border-collapse">
                <thead className="bg-[#0f3b66] text-white sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3.5 font-semibold text-xs uppercase tracking-wider border-r border-[#1a4e80] w-[10%] text-center">No</th>
                    <th className="px-6 py-3.5 font-semibold text-xs uppercase tracking-wider border-r border-[#1a4e80] w-[40%]">Status Pendaftar</th>
                    <th className="px-4 py-3.5 font-semibold text-xs uppercase tracking-wider border-r border-[#1a4e80] w-[20%] text-center">Jumlah Pendaftar</th>
                    <th className="px-6 py-3.5 font-semibold text-xs uppercase tracking-wider w-[30%] text-center">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {reviewData.map((row, index) => (
                    <tr
                      key={index}
                      className={`transition-colors ${index % 2 === 0 ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/60 hover:bg-slate-50'
                        }`}
                    >
                      <td className="px-4 py-2.5 text-center text-slate-500 border-r border-slate-200 font-mono text-xs">{row.no}</td>
                      <td className="px-6 py-2.5 font-semibold text-slate-800 border-r border-slate-200">{row.status}</td>
                      <td className="px-4 py-2.5 text-center font-bold text-[#0f3b66] border-r border-slate-200">{row.jumlah || '-'}</td>
                      <td className="px-6 py-2.5 text-slate-500 text-xs">{row.ket || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer Modal */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
              <button
                onClick={closeReviewModal}
                className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs rounded-md transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL KONFIRMASI SET KIP KULIAH ===== */}
      {isKipModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isKipAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeKipModal}
        >
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-[440px] overflow-hidden border border-slate-200 transform transition-all duration-300 ${isKipAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-7 flex flex-col items-center text-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-amber-600 shadow-2xs">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Konfirmasi Set KIP Kuliah</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Apakah Anda yakin akan melakukan <strong>Set KIP Kuliah All</strong> untuk semua pendaftar?</p>
            </div>

            <div className="px-6 pb-6 flex justify-center gap-3">
              <button
                onClick={closeKipModal}
                className="px-5 py-2.5 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50 font-semibold text-xs transition-colors"
              >
                Batalkan
              </button>
              <button
                onClick={() => {
                  closeKipModal();
                  setTimeout(() => {
                    showAlert('Semua pendaftar berhasil di-set KIP Kuliah!', 'Berhasil', 'success');
                  }, 300);
                }}
                className="px-6 py-2.5 bg-[#0f3b66] hover:bg-[#0a2745] text-white rounded-md font-semibold text-xs transition-colors shadow-2xs"
              >
                Ya, Konfirmasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL KONFIRMASI SET FINALISASI ===== */}
      {isFinalisasiModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isFinalisasiAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeFinalisasiModal}
        >
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-[440px] overflow-hidden border border-slate-200 transform transition-all duration-300 ${isFinalisasiAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-7 flex flex-col items-center text-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-amber-600 shadow-2xs">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Konfirmasi Set Finalisasi</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Apakah Anda yakin akan melakukan <strong>Set Finalisasi All</strong> untuk seluruh pendaftar?</p>
            </div>

            <div className="px-6 pb-6 flex justify-center gap-3">
              <button
                onClick={closeFinalisasiModal}
                className="px-5 py-2.5 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50 font-semibold text-xs transition-colors"
              >
                Batalkan
              </button>
              <button
                onClick={() => {
                  closeFinalisasiModal();
                  setTimeout(() => {
                    showAlert('Semua pendaftar berhasil di-set finalisasi!', 'Berhasil', 'success');
                  }, 300);
                }}
                className="px-6 py-2.5 bg-[#0f3b66] hover:bg-[#0a2745] text-white rounded-md font-semibold text-xs transition-colors shadow-2xs"
              >
                Ya, Konfirmasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL UPDATE DATA PENDAFTAR ===== */}
      {isUpdateModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isUpdateAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeUpdateModal}
        >
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-[620px] overflow-hidden border border-slate-200 transform transition-all duration-300 ${isUpdateAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Update Data Pendaftar</h3>
                <p className="text-xs text-slate-500">Unggah berkas Excel data pendaftar terkini</p>
              </div>
              <button
                onClick={closeUpdateModal}
                className="text-slate-400 hover:text-slate-700 text-xl font-bold leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Body Modal */}
            <div className="p-6 space-y-4 text-[13px] text-slate-700">
              {/* File Upload Row */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                <label className="sm:w-28 font-semibold text-[#0f3b66] pt-1 shrink-0">Berkas Excel</label>
                <div className="space-y-1.5 flex-1">
                  <input
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border file:border-slate-300 file:bg-white file:text-xs file:font-semibold file:text-slate-700 file:cursor-pointer hover:file:bg-slate-50 cursor-pointer"
                  />
                  <p className="text-[11.5px] text-sky-700 font-medium">Format: .xlsx, .xls (Ukuran maks: 5 MB)</p>
                </div>
              </div>

              {/* Ketentuan Update Excel */}
              <div className="space-y-2 p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-lg">
                <p className="font-semibold text-amber-900 text-xs uppercase tracking-wider">Ketentuan Update Excel:</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 text-xs leading-relaxed">
                  <li>Pastikan susunan data file excel yang akan diupload sesuai dengan template resmi.</li>
                  <li>Ketika melakukan download template, pastikan filter sudah sesuai kebutuhan.</li>
                  <li>Sel Excel yang berwarna merah adalah proteksi dan tidak boleh diubah.</li>
                </ul>
              </div>

              <div className="flex items-center justify-between pt-1">
                <p className="text-xs text-slate-500">Format template dapat diunduh melalui tombol di samping:</p>
                <button
                  type="button"
                  onClick={() => showAlert('Template update excel pendaftar sedang diunduh.', 'Informasi', 'info')}
                  className="bg-sky-600 hover:bg-sky-700 text-white px-3.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-colors shrink-0"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 13H11V9.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                    <path d="M9 13h2v5a1 1 0 11-2 0v-5z" />
                  </svg>
                  <span>Unduh Template</span>
                </button>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={closeUpdateModal}
                className="px-4 py-2 border border-slate-300 rounded-md text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!selectedFile) {
                    showAlert('Silakan pilih file excel terlebih dahulu!', 'Perhatian', 'warning');
                  } else {
                    const fileName = selectedFile.name;
                    closeUpdateModal();
                    setTimeout(() => {
                      showAlert(`Data pendaftar dari file "${fileName}" berhasil diupdate!`, 'Berhasil', 'success');
                    }, 300);
                  }
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 13H11V9.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                  <path d="M9 13h2v5a1 1 0 11-2 0v-5z" />
                </svg>
                <span>Update Data</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL KONFIRMASI RESET PASSWORD PENDAFTAR ===== */}
      {isResetPassModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isResetPassAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeResetPassModal}
        >
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-[440px] overflow-hidden border border-slate-200 transform transition-all duration-300 ${isResetPassAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-7 flex flex-col items-center text-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-amber-600 shadow-2xs">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Konfirmasi Reset Password</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Apakah Anda yakin akan melakukan <strong>Reset Password Pendaftar All</strong>?</p>
            </div>

            <div className="px-6 pb-6 flex justify-center gap-3">
              <button
                onClick={closeResetPassModal}
                className="px-5 py-2.5 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50 font-semibold text-xs transition-colors"
              >
                Batalkan
              </button>
              <button
                onClick={() => {
                  closeResetPassModal();
                  setTimeout(() => {
                    showAlert('Password semua pendaftar berhasil di-reset!', 'Berhasil', 'success');
                  }, 300);
                }}
                className="px-6 py-2.5 bg-[#0f3b66] hover:bg-[#0a2745] text-white rounded-md font-semibold text-xs transition-colors shadow-2xs"
              >
                Ya, Konfirmasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL IMPORT PENDAFTAR SESUAI TAMPILAN SIAKAD ===== */}
      {isImportModalOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isImportAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeImportModal}
        >
          <div
            className={`bg-white rounded-lg shadow-2xl w-full max-w-[620px] p-6 border border-slate-200 transform transition-all duration-300 ${isImportAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-transparent">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">Import Pendaftar</h2>
              <button
                type="button"
                onClick={closeImportModal}
                className="text-slate-400 hover:text-slate-700 text-lg leading-none cursor-pointer transition-colors p-1"
                aria-label="Tutup Modal"
              >
                ✕
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-3.5">
              {/* File Upload */}
              <div className="grid grid-cols-[140px_1fr] items-start gap-3">
                <label className="text-[13px] font-semibold text-[#0073b7] pt-1.5">File Upload</label>
                <div>
                  <input
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                    className="text-[13px] text-slate-700 file:mr-3 file:py-1 file:px-3 file:rounded file:border file:border-slate-300 file:text-[13px] file:bg-slate-50 hover:file:bg-slate-100 cursor-pointer w-full"
                  />
                  <div className="text-[11.5px] text-[#00c0ef] mt-1 font-normal">
                    xlsx, xls (maxsize: 5 MB)
                  </div>
                </div>
              </div>

              {/* Periode */}
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <label className="text-[13px] font-semibold text-[#0073b7]">Periode</label>
                <select
                  value={importPeriode}
                  onChange={(e) => setImportPeriode(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  {periodeOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Jalur Pendaftaran */}
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <label className="text-[13px] font-semibold text-[#0073b7] leading-tight">
                  Jalur Pendaftaran
                </label>
                <select
                  value={importJalur}
                  onChange={(e) => setImportJalur(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="-- Pilih Jalur Pendaftaran --">-- Pilih Jalur Pendaftaran --</option>
                  {jalurOptions.filter(o => !o.startsWith('--')).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Gelombang */}
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <label className="text-[13px] font-semibold text-[#0073b7]">Gelombang</label>
                <select
                  value={importGelombang}
                  onChange={(e) => setImportGelombang(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="-- Pilih Gelombang --">-- Pilih Gelombang --</option>
                  {gelombangOptions.filter(o => !o.startsWith('--')).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Sistem Kuliah */}
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <label className="text-[13px] font-semibold text-[#0073b7]">Sistem Kuliah</label>
                <select
                  value={importSistemKuliah}
                  onChange={(e) => setImportSistemKuliah(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="-- Pilih Sistem Kuliah --">-- Pilih Sistem Kuliah --</option>
                  {sistemKuliahOptions.filter(o => !o.startsWith('--')).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Periode Daftar */}
              <div className="grid grid-cols-[140px_1fr] items-center gap-3">
                <label className="text-[13px] font-semibold text-[#0073b7]">Periode Daftar</label>
                <select
                  value={importPeriodeDaftar}
                  onChange={(e) => setImportPeriodeDaftar(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded text-[13px] text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="-- Pilih Periode Daftar --">-- Pilih Periode Daftar --</option>
                  {periodeOptions.filter(o => !o.startsWith('--')).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Catatan / Template Download */}
            <div className="text-[12.5px] text-slate-600 mt-5 mb-6 leading-relaxed">
              Pastikan susunan data file excel yang akan diupload sesuai dengan template yang bisa di-download. Download template{' '}
              <button
                type="button"
                onClick={() => showAlert('Template Excel Import Pendaftar sedang diunduh.', 'Informasi', 'info')}
                className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3 py-0.5 rounded text-xs font-normal inline-block ml-1 transition-colors cursor-pointer shadow-2xs"
              >
                download
              </button>
            </div>

            {/* Footer Aksi */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleExecuteImport}
                className="bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 py-2 rounded text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 13H11V9.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                  <path d="M9 13h2v5a1 1 0 11-2 0v-5z" />
                </svg>
                <span>Import</span>
              </button>
              <button
                type="button"
                onClick={closeImportModal}
                className="bg-[#f56954] hover:bg-[#d73925] text-white px-4 py-2 rounded text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Batal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== CUSTOM ALERT MODAL ELEGAN ===== */}
      {alertModal.isOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[120] flex items-center justify-center p-4 transition-opacity duration-300 ${alertModal.isAnimating ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeAlert}
        >
          <div
            className={`bg-white rounded-2xl shadow-2xl w-full max-w-[380px] overflow-hidden border border-slate-200 transform transition-all duration-300 flex flex-col items-center text-center p-6 ${alertModal.isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ikon Berdasarkan Tipe */}
            {alertModal.type === 'success' && (
              <div className="w-14 h-14 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 mb-3 shadow-2xs">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}

            {alertModal.type === 'warning' && (
              <div className="w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-500 flex items-center justify-center text-amber-600 mb-3 shadow-2xs">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
              </div>
            )}

            {alertModal.type === 'info' && (
              <div className="w-14 h-14 rounded-full bg-sky-50 border-2 border-sky-500 flex items-center justify-center text-sky-600 mb-3 shadow-2xs">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            )}

            <h3 className="text-lg font-bold text-slate-900 mb-1">{alertModal.title}</h3>
            <p className="text-xs text-slate-600 mb-5 leading-relaxed max-w-[300px]">{alertModal.message}</p>

            <button
              onClick={closeAlert}
              className="w-full py-2.5 bg-[#0f3b66] hover:bg-[#0a2745] text-white rounded-lg font-semibold text-xs transition-all shadow-xs active:scale-[0.98]"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Pendaftar;