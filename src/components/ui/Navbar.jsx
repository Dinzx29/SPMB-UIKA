import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { useAuth } from '../../context/AuthContext';
import { REFERENSI_MENU_GROUPS } from '../../data/referensiData';
import { LAPORAN_MENU_GROUPS } from '../../data/laporanData';

const LANG_STORAGE_KEY = 'spmb_uika_lang';
const PROFILE_PHOTO_KEY = 'spmb_uika_profile_photo';
const PROFILE_PHOTO_EVENT = 'spmb-profile-photo-updated';
const PROFILE_NAME_KEY = 'spmb_uika_profile_name';
const PROFILE_NAME_EVENT = 'spmb-profile-name-updated';
const DEFAULT_PROFILE_NAME = 'MUHAMMAD BAEDILLAH';
const DEFAULT_AVATAR_URL = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin';

const NAVBAR_LABELS = {
  id: {
    subtitle: 'SIM Seleksi Penerimaan Mahasiswa Baru',
    dashboard: 'Dashboard',
    pendaftar: 'Pendaftar',
    ods: 'One Day Service',
    rpl: 'Rekognisi Pembelajaran Lampau',
    pengaturan: 'Pengaturan',
    seleksi: 'Seleksi',
    kelulusan: 'Kelulusan',
    referensi: 'Referensi',
    laporan: 'Laporan',
    viewProfile: 'Lihat Profil',
    appLanguage: 'Bahasa Aplikasi',
    help: 'Bantuan',
    logout: 'Keluar',
    modalTitle: 'Pilih Bahasa',
  },
  en: {
    subtitle: 'New Student Admission Information System',
    dashboard: 'Dashboard',
    pendaftar: 'Applicants',
    ods: 'One Day Service',
    rpl: 'Recognition of Prior Learning',
    pengaturan: 'Settings',
    seleksi: 'Selection',
    kelulusan: 'Graduation',
    referensi: 'Reference',
    laporan: 'Reports',
    viewProfile: 'View Profile',
    appLanguage: 'Application Language',
    help: 'Help',
    logout: 'Logout',
    modalTitle: 'Select Language',
  },
};

const USER_GUIDE_ITEMS = [
  {
    id: 'release-notes',
    title: 'Release Notes',
    subtitle: 'Riwayat pembaruan dan fitur terbaru SEVIMA Platform',
    iconType: 'release',
    content: [
      {
        heading: 'Pembaruan Modul Laporan & Rekapitulasi SPMB',
        desc: 'Penambahan pratinjau penuh & cetak tab baru untuk Letter of Acceptance (LoA), Surat Pernyataan Mahasiswa Baru, Rekap Prodi Pendaftar, Kuota UKT, Bidikmisi, Rekomendasi Prodi, Sekolah, Kota, Daftar Kuesioner, Persentase Kuesioner, Ukuran Jas Almamater, dan Laporan Manual.',
      },
      {
        heading: 'Notifikasi Real-Time & Verifikasi Kelengkapan Syarat',
        desc: 'Halaman Daftar Notifikasi kini terhubung langsung ke verifikasi Kelengkapan Syarat pendaftar beserta filter per periode & jalur.',
      },
      {
        heading: 'Standardisasi Dropdown Pencarian Select2',
        desc: 'Seluruh filter periode, jalur, gelombang, sistem kuliah, dan program studi menggunakan komponen pencarian terpadu bergaya SIAKAD.',
      },
    ],
  },
  {
    id: 'tutorial',
    title: 'Tutorial SEVIMA Platform',
    subtitle: 'tutorial dan tips sistem informasi akademik',
    iconType: 'tutorial',
    content: [
      {
        heading: '1. Konfigurasi Periode & Jalur Pendaftaran',
        desc: 'Buka menu Pengaturan › Periode Pendaftaran untuk menambahkan periode baru, menentukan gelombang, jalur, kuota, dan jadwal seleksi.',
      },
      {
        heading: '2. Verifikasi Berkas & Penilaian Seleksi',
        desc: 'Gunakan menu Seleksi › Kelengkapan Syarat untuk memeriksa dokumen pendaftar, lalu lanjutkan ke Pengisian Nilai dan Rekomendasi Prodi.',
      },
      {
        heading: '3. Daftar Ulang & Generate NIM',
        desc: 'Setelah pendaftar dinyatakan lulus, verifikasi syarat daftar ulang dan lakukan Generate Mahasiswa / NIM pada menu Kelulusan.',
      },
    ],
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Pertanyaan yang sering diajukan',
    iconType: 'faq',
    content: [
      {
        heading: 'Bagaimana cara mencetak Letter of Acceptance (LoA)?',
        desc: 'Buka Laporan › Kelulusan › Letter of Acceptance (LoA), pilih 1 pendaftar di kolom Pendaftar (atau pilih periode/prodi), lalu klik Tampilkan atau Lihat di Tab Baru.',
      },
      {
        heading: 'Mengapa data tidak muncul pada periode 2027 Genap?',
        desc: 'Periode 2027 Genap merupakan periode mendatang yang belum memiliki pendaftar. Pilih periode 2026 Ganjil, 2026 Genap, atau -- Semua Periode -- untuk melihat data pendaftar.',
      },
      {
        heading: 'Bagaimana cara masuk sebagai pendaftar (Login As)?',
        desc: 'Buka menu Login As, cari kode/nama pendaftar, klik Cari untuk melihat detail pendaftar, lalu klik tombol hijau Login As.',
      },
    ],
  },
  {
    id: 'guide-admin',
    title: 'User Guide SIM Seleksi Penerimaan Mahasiswa Baru (Admin)',
    subtitle: 'User Guide SIM PMB untuk admin',
    iconType: 'doc',
    content: [
      {
        heading: 'Panduan Operator & Admin PMB UIKA',
        desc: 'Mencakup pengelolaan Dashboard PMB, Data Pendaftar, One Day Service (ODS), Rekognisi Pembelajaran Lampau (RPL), Pengaturan Periode, Seleksi, Kelulusan, Referensi Master, hingga pencetakan seluruh Laporan resmi.',
      },
      {
        heading: 'Alur Harian Verifikator',
        desc: 'Pantau halaman Daftar Notifikasi untuk pendaftar yang baru melakukan Pengumpulan Data atau Perbaikan Data, klik pesan untuk langsung memverifikasi berkas pada menu Kelengkapan Syarat.',
      },
    ],
  },
  {
    id: 'guide-pendaftar',
    title: 'User Guide Pendaftar',
    subtitle: 'User Guide SIM PMB untuk pendaftar',
    iconType: 'doc',
    content: [
      {
        heading: 'Panduan Calon Mahasiswa Baru UIKA',
        desc: 'Langkah registrasi akun, pemilihan jalur & program studi, pembayaran formulir, pengisian biodata & unggah berkas syarat, cetak kartu ujian, hingga daftar ulang setelah pengumuman kelulusan.',
      },
      {
        heading: 'Pengunduhan LoA & Surat Pernyataan',
        desc: 'Calon mahasiswa yang dinyatakan lulus dapat melihat jadwal daftar ulang, rincian tagihan, serta mencetak Letter of Acceptance (LoA) dan Surat Pernyataan Mahasiswa Baru.',
      },
    ],
  },
];

const FlagIndonesiaCircle = ({ sizeClass = 'w-8 h-8' }) => (
  <span
    className={`${sizeClass} rounded-full overflow-hidden border border-slate-200 flex flex-col shrink-0 shadow-2xs`}
  >
    <span className="w-full h-1/2 bg-[#dc2626] block" />
    <span className="w-full h-1/2 bg-white block" />
  </span>
);

const FlagUkCircle = ({ sizeClass = 'w-8 h-8' }) => (
  <span
    className={`${sizeClass} rounded-full overflow-hidden border border-slate-200 inline-flex items-center justify-center shrink-0 shadow-2xs`}
  >
    <svg viewBox="0 0 60 60" className="w-full h-full">
      <rect width="60" height="60" fill="#012169" />
      <path d="M0,0 L60,60 M60,0 L0,60" stroke="#ffffff" strokeWidth="11" />
      <path d="M0,0 L60,60 M60,0 L0,60" stroke="#C8102E" strokeWidth="6" />
      <path d="M30,0 L30,60 M0,30 L60,30" stroke="#ffffff" strokeWidth="16" />
      <path d="M30,0 L30,60 M0,30 L60,30" stroke="#C8102E" strokeWidth="9" />
    </svg>
  </span>
);

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [guidePos, setGuidePos] = useState({ top: 72, right: 100 });
  const [activeGuideDoc, setActiveGuideDoc] = useState(null);
  const guideRef = useRef(null);
  const profileRef = useRef(null);
  const [profilePos, setProfilePos] = useState({ top: 0, right: 0 });
  const [avatarUrl, setAvatarUrl] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_AVATAR_URL;
    const saved = window.localStorage.getItem(PROFILE_PHOTO_KEY);
    if (saved === '__removed__') return '';
    return saved || DEFAULT_AVATAR_URL;
  });
  const [profileName, setProfileName] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_PROFILE_NAME;
    return window.localStorage.getItem(PROFILE_NAME_KEY) || DEFAULT_PROFILE_NAME;
  });

  useEffect(() => {
    const syncPhoto = () => {
      const saved = window.localStorage.getItem(PROFILE_PHOTO_KEY);
      if (saved === '__removed__') setAvatarUrl('');
      else setAvatarUrl(saved || DEFAULT_AVATAR_URL);
    };
    const syncName = () => {
      const savedName = window.localStorage.getItem(PROFILE_NAME_KEY);
      setProfileName(savedName || DEFAULT_PROFILE_NAME);
    };
    const handleStorage = () => {
      syncPhoto();
      syncName();
    };
    window.addEventListener(PROFILE_PHOTO_EVENT, syncPhoto);
    window.addEventListener(PROFILE_NAME_EVENT, syncName);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PROFILE_PHOTO_EVENT, syncPhoto);
      window.removeEventListener(PROFILE_NAME_EVENT, syncName);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // 🔥 STATE BAHASA APLIKASI & MODAL PILIH BAHASA
  const [appLang, setAppLang] = useState(() => {
    if (typeof window === 'undefined') return 'id';
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'id';
  });
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isLangModalAnimating, setIsLangModalAnimating] = useState(false);
  const [langToast, setLangToast] = useState(null);
  const t = NAVBAR_LABELS[appLang] || NAVBAR_LABELS.id;

  // 🔥 STATE UNTUK DROPDOWN REKOGNISI PEMBELAJARAN LAMPAU (RPL)
  const [isRplOpen, setIsRplOpen] = useState(false);
  const [isRplAnimating, setIsRplAnimating] = useState(false);
  const rplRef = useRef(null);
  const [rplPos, setRplPos] = useState({ top: 0, left: 0 });
  const [isLaporanOpen, setIsLaporanOpen] = useState(false);

  // 🔥 STATE UNTUK DROPDOWN PENGATURAN (PERSIS SEPERTI STRUKTUR RPL)
  const [isPengaturanOpen, setIsPengaturanOpen] = useState(false);
  const [isPengaturanAnimating, setIsPengaturanAnimating] = useState(false);
  const pengaturanRef = useRef(null);
  const [pengaturanPos, setPengaturanPos] = useState({ top: 0, left: 0 });

  // 🔥 STATE UNTUK DROPDOWN SELEKSI
  const [isSeleksiOpen, setIsSeleksiOpen] = useState(false);
  const [isSeleksiAnimating, setIsSeleksiAnimating] = useState(false);
  const seleksiRef = useRef(null);
  const [seleksiPos, setSeleksiPos] = useState({ top: 0, left: 0 });

  // 🔥 STATE UNTUK DROPDOWN KELULUSAN
  const [isKelulusanOpen, setIsKelulusanOpen] = useState(false);
  const [isKelulusanAnimating, setIsKelulusanAnimating] = useState(false);
  const kelulusanRef = useRef(null);
  const [kelulusanPos, setKelulusanPos] = useState({ top: 0, left: 0 });

  // 🔥 STATE UNTUK DROPDOWN REFERENSI
  const [isReferensiOpen, setIsReferensiOpen] = useState(false);
  const [isReferensiAnimating, setIsReferensiAnimating] = useState(false);
  const referensiRef = useRef(null);
  const [referensiPos, setReferensiPos] = useState({ top: 0, left: 0 });
  const [activeReferensiGroup, setActiveReferensiGroup] = useState(null);

  // 🔥 STATE UNTUK DROPDOWN LAPORAN
  const [isLaporanMenuOpen, setIsLaporanMenuOpen] = useState(false);
  const [isLaporanMenuAnimating, setIsLaporanMenuAnimating] = useState(false);
  const laporanMenuRef = useRef(null);
  const [laporanMenuPos, setLaporanMenuPos] = useState({ top: 0, left: 0 });
  const [activeLaporanGroup, setActiveLaporanGroup] = useState(null);

  const handleProfileClick = () => {
    if (profileRef.current) {
      const rect = profileRef.current.getBoundingClientRect();
      setProfilePos({
        top: rect.bottom + 12,
        right: window.innerWidth - rect.right
      });
    }
    
    // Tutup dropdown RPL & Pengaturan jika profil dibuka
    if (isRplOpen) {
      setIsRplAnimating(false);
      setIsRplOpen(false);
      setIsLaporanOpen(false);
    }
    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setIsPengaturanOpen(false);
    }
    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setIsSeleksiOpen(false);
    }
    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setIsKelulusanOpen(false);
    }
    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setIsReferensiOpen(false);
    }
    if (isLaporanMenuOpen) {
      setIsLaporanMenuAnimating(false);
      setIsLaporanMenuOpen(false);
      setActiveLaporanGroup(null);
    }

    if (isProfileOpen) {
      setIsAnimating(false);
      setTimeout(() => setIsProfileOpen(false), 200);
    } else {
      setIsProfileOpen(true);
      setTimeout(() => setIsAnimating(true), 10);
    }
  };

  const handleRplClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (rplRef.current) {
      const rect = rplRef.current.getBoundingClientRect();
      setRplPos({
        top: rect.bottom + 6,
        left: Math.max(16, rect.left)
      });
    }

    // Tutup profil & Pengaturan jika RPL dibuka
    if (isProfileOpen) {
      setIsAnimating(false);
      setIsProfileOpen(false);
    }
    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setIsPengaturanOpen(false);
    }
    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setIsSeleksiOpen(false);
    }
    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setIsKelulusanOpen(false);
    }
    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setIsReferensiOpen(false);
    }
    if (isLaporanMenuOpen) {
      setIsLaporanMenuAnimating(false);
      setIsLaporanMenuOpen(false);
      setActiveLaporanGroup(null);
    }

    if (isRplOpen) {
      setIsRplAnimating(false);
      setTimeout(() => setIsRplOpen(false), 200);
      setIsLaporanOpen(false);
    } else {
      setIsRplOpen(true);
      setTimeout(() => setIsRplAnimating(true), 10);
    }
  };

  const handlePengaturanClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (pengaturanRef.current) {
      const rect = pengaturanRef.current.getBoundingClientRect();
      setPengaturanPos({
        top: rect.bottom + 6,
        left: Math.max(16, rect.left)
      });
    }

    // Tutup profil & RPL jika Pengaturan dibuka
    if (isProfileOpen) {
      setIsAnimating(false);
      setIsProfileOpen(false);
    }
    if (isRplOpen) {
      setIsRplAnimating(false);
      setIsRplOpen(false);
      setIsLaporanOpen(false);
    }
    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setIsSeleksiOpen(false);
    }
    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setIsKelulusanOpen(false);
    }
    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setIsReferensiOpen(false);
    }
    if (isLaporanMenuOpen) {
      setIsLaporanMenuAnimating(false);
      setIsLaporanMenuOpen(false);
      setActiveLaporanGroup(null);
    }

    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setTimeout(() => setIsPengaturanOpen(false), 200);
    } else {
      setIsPengaturanOpen(true);
      setTimeout(() => setIsPengaturanAnimating(true), 10);
    }
  };

  const handleSeleksiClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (seleksiRef.current) {
      const rect = seleksiRef.current.getBoundingClientRect();
      setSeleksiPos({
        top: rect.bottom + 6,
        left: Math.max(16, rect.left)
      });
    }

    // Tutup profil, RPL, & Pengaturan jika Seleksi dibuka
    if (isProfileOpen) {
      setIsAnimating(false);
      setIsProfileOpen(false);
    }
    if (isRplOpen) {
      setIsRplAnimating(false);
      setIsRplOpen(false);
      setIsLaporanOpen(false);
    }
    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setIsPengaturanOpen(false);
    }
    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setIsKelulusanOpen(false);
    }
    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setIsReferensiOpen(false);
    }
    if (isLaporanMenuOpen) {
      setIsLaporanMenuAnimating(false);
      setIsLaporanMenuOpen(false);
      setActiveLaporanGroup(null);
    }

    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setTimeout(() => setIsSeleksiOpen(false), 200);
    } else {
      setIsSeleksiOpen(true);
      setTimeout(() => setIsSeleksiAnimating(true), 10);
    }
  };

  const handleKelulusanClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (kelulusanRef.current) {
      const rect = kelulusanRef.current.getBoundingClientRect();
      setKelulusanPos({
        top: rect.bottom + 6,
        left: Math.max(16, rect.left)
      });
    }

    // Tutup profil, RPL, Pengaturan, & Seleksi jika Kelulusan dibuka
    if (isProfileOpen) {
      setIsAnimating(false);
      setIsProfileOpen(false);
    }
    if (isRplOpen) {
      setIsRplAnimating(false);
      setIsRplOpen(false);
      setIsLaporanOpen(false);
    }
    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setIsPengaturanOpen(false);
    }
    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setIsSeleksiOpen(false);
    }
    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setIsReferensiOpen(false);
    }
    if (isLaporanMenuOpen) {
      setIsLaporanMenuAnimating(false);
      setIsLaporanMenuOpen(false);
      setActiveLaporanGroup(null);
    }

    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setTimeout(() => setIsKelulusanOpen(false), 200);
    } else {
      setIsKelulusanOpen(true);
      setTimeout(() => setIsKelulusanAnimating(true), 10);
    }
  };

  const computeReferensiPosition = () => {
    if (!referensiRef.current) return;
    const rect = referensiRef.current.getBoundingClientRect();
    const totalPanelWidth = 530;
    const maxLeft = Math.max(16, window.innerWidth - totalPanelWidth - 16);
    setReferensiPos({
      top: rect.bottom + 6,
      left: Math.min(Math.max(16, rect.left - 130), maxLeft),
    });
  };

  const handleReferensiClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    computeReferensiPosition();

    // Tutup dropdown lain jika Referensi dibuka
    if (isProfileOpen) {
      setIsAnimating(false);
      setIsProfileOpen(false);
    }
    if (isRplOpen) {
      setIsRplAnimating(false);
      setIsRplOpen(false);
      setIsLaporanOpen(false);
    }
    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setIsPengaturanOpen(false);
    }
    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setIsSeleksiOpen(false);
    }
    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setIsKelulusanOpen(false);
    }

    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setTimeout(() => setIsReferensiOpen(false), 200);
      setActiveReferensiGroup(null);
    } else {
      if (isLaporanMenuOpen) {
        setIsLaporanMenuAnimating(false);
        setIsLaporanMenuOpen(false);
        setActiveLaporanGroup(null);
      }
      setActiveReferensiGroup(null);
      setIsReferensiOpen(true);
      setTimeout(() => setIsReferensiAnimating(true), 10);
    }
  };

  const computeLaporanMenuPosition = () => {
    if (!laporanMenuRef.current) return;
    const rect = laporanMenuRef.current.getBoundingClientRect();
    const totalPanelWidth = 530;
    const maxLeft = Math.max(16, window.innerWidth - totalPanelWidth - 16);
    setLaporanMenuPos({
      top: rect.bottom + 6,
      left: Math.min(Math.max(16, rect.left - 180), maxLeft),
    });
  };

  const handleLaporanMenuClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    computeLaporanMenuPosition();

    // Tutup dropdown lain jika Laporan dibuka
    if (isProfileOpen) {
      setIsAnimating(false);
      setIsProfileOpen(false);
    }
    if (isRplOpen) {
      setIsRplAnimating(false);
      setIsRplOpen(false);
      setIsLaporanOpen(false);
    }
    if (isPengaturanOpen) {
      setIsPengaturanAnimating(false);
      setIsPengaturanOpen(false);
    }
    if (isSeleksiOpen) {
      setIsSeleksiAnimating(false);
      setIsSeleksiOpen(false);
    }
    if (isKelulusanOpen) {
      setIsKelulusanAnimating(false);
      setIsKelulusanOpen(false);
    }
    if (isReferensiOpen) {
      setIsReferensiAnimating(false);
      setIsReferensiOpen(false);
      setActiveReferensiGroup(null);
    }

    if (isLaporanMenuOpen) {
      setIsLaporanMenuAnimating(false);
      setTimeout(() => setIsLaporanMenuOpen(false), 200);
      setActiveLaporanGroup(null);
    } else {
      setActiveLaporanGroup(null);
      setIsLaporanMenuOpen(true);
      setTimeout(() => setIsLaporanMenuAnimating(true), 10);
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        const dropdownElement = document.getElementById('profile-dropdown-portal');
        const langModalElement = document.getElementById('language-modal-portal');
        if (
          dropdownElement &&
          !dropdownElement.contains(event.target) &&
          (!langModalElement || !langModalElement.contains(event.target))
        ) {
          setIsAnimating(false);
          setTimeout(() => setIsProfileOpen(false), 200);
        }
      }

      if (rplRef.current && !rplRef.current.contains(event.target)) {
        const rplElement = document.getElementById('rpl-dropdown-portal');
        if (rplElement && !rplElement.contains(event.target)) {
          setIsRplAnimating(false);
          setTimeout(() => setIsRplOpen(false), 200);
          setIsLaporanOpen(false);
        }
      }

      if (pengaturanRef.current && !pengaturanRef.current.contains(event.target)) {
        const pengaturanElement = document.getElementById('pengaturan-dropdown-portal');
        if (pengaturanElement && !pengaturanElement.contains(event.target)) {
          setIsPengaturanAnimating(false);
          setTimeout(() => setIsPengaturanOpen(false), 200);
        }
      }

      if (seleksiRef.current && !seleksiRef.current.contains(event.target)) {
        const seleksiElement = document.getElementById('seleksi-dropdown-portal');
        if (seleksiElement && !seleksiElement.contains(event.target)) {
          setIsSeleksiAnimating(false);
          setTimeout(() => setIsSeleksiOpen(false), 200);
        }
      }

      if (kelulusanRef.current && !kelulusanRef.current.contains(event.target)) {
        const kelulusanElement = document.getElementById('kelulusan-dropdown-portal');
        if (kelulusanElement && !kelulusanElement.contains(event.target)) {
          setIsKelulusanAnimating(false);
          setTimeout(() => setIsKelulusanOpen(false), 200);
        }
      }

      if (referensiRef.current && !referensiRef.current.contains(event.target)) {
        const referensiElement = document.getElementById('referensi-dropdown-portal');
        if (referensiElement && !referensiElement.contains(event.target)) {
          setIsReferensiAnimating(false);
          setTimeout(() => setIsReferensiOpen(false), 200);
          setActiveReferensiGroup(null);
        }
      }

      if (laporanMenuRef.current && !laporanMenuRef.current.contains(event.target)) {
        const laporanElement = document.getElementById('laporan-dropdown-portal');
        if (laporanElement && !laporanElement.contains(event.target)) {
          setIsLaporanMenuAnimating(false);
          setTimeout(() => setIsLaporanMenuOpen(false), 200);
          setActiveLaporanGroup(null);
        }
      }
    }

    function handleWindowChange() {
      if (isRplOpen && rplRef.current) {
        const rect = rplRef.current.getBoundingClientRect();
        setRplPos({
          top: rect.bottom + 6,
          left: Math.max(16, rect.left)
        });
      }

      if (isPengaturanOpen && pengaturanRef.current) {
        const rect = pengaturanRef.current.getBoundingClientRect();
        setPengaturanPos({
          top: rect.bottom + 6,
          left: Math.max(16, rect.left)
        });
      }

      if (isSeleksiOpen && seleksiRef.current) {
        const rect = seleksiRef.current.getBoundingClientRect();
        setSeleksiPos({
          top: rect.bottom + 6,
          left: Math.max(16, rect.left)
        });
      }

      if (isKelulusanOpen && kelulusanRef.current) {
        const rect = kelulusanRef.current.getBoundingClientRect();
        setKelulusanPos({
          top: rect.bottom + 6,
          left: Math.max(16, rect.left)
        });
      }

      if (isReferensiOpen && referensiRef.current) {
        computeReferensiPosition();
      }

      if (isLaporanMenuOpen && laporanMenuRef.current) {
        computeLaporanMenuPosition();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleWindowChange, { passive: true });
    window.addEventListener("resize", handleWindowChange);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleWindowChange);
      window.removeEventListener("resize", handleWindowChange);
    };
  }, [isRplOpen, isPengaturanOpen, isSeleksiOpen, isKelulusanOpen, isReferensiOpen, isLaporanMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleOpenLangModal = () => {
    setIsLangModalOpen(true);
    setTimeout(() => setIsLangModalAnimating(true), 10);
  };

  const handleCloseLangModal = () => {
    setIsLangModalAnimating(false);
    setTimeout(() => setIsLangModalOpen(false), 180);
  };

  const handleSelectLanguage = (nextLang) => {
    setAppLang(nextLang);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      document.documentElement.lang = nextLang;
    }
    setIsLangModalAnimating(false);
    setIsAnimating(false);
    setTimeout(() => {
      setIsLangModalOpen(false);
      setIsProfileOpen(false);
    }, 180);
    setLangToast(
      nextLang === 'en'
        ? 'Application language switched to English'
        : 'Bahasa aplikasi diubah ke Bahasa Indonesia'
    );
    setTimeout(() => setLangToast(null), 2400);
  };

  const isActive = (path) => {
    if (path === '/admin/dashboard') return currentPath === path;
    // Halaman Leads Maukuliah (/admin/list_leads) & Data Pendaftar (/admin/data_pendaftar) merupakan bagian dari menu Pendaftar
    if (path === '/admin/pendaftar') {
      return currentPath.startsWith('/admin/pendaftar') || currentPath.startsWith('/admin/list_leads') || currentPath.startsWith('/admin/data_pendaftar');
    }
    // Halaman Pencarian Pendaftar (/admin/ods_pencarianpendaftar) merupakan bagian dari One Day Service
    if (path === '/admin/one_day_service') {
      return currentPath.startsWith('/admin/one_day_service') || currentPath.startsWith('/admin/ods_pencarianpendaftar');
    }
    if (path === '/admin/rpl') {
      return (
        currentPath.startsWith('/admin/rpl') ||
        currentPath.startsWith('/admin/list_kesiapan_rpl') ||
        currentPath.startsWith('/admin/seleksi_rpl') ||
        currentPath.startsWith('/admin/repp_penerimaanrpl') ||
        currentPath.startsWith('/admin/repp_hasilseleksirpl')
      );
    }
    if (path === '/admin/pengaturan') {
      return (
        currentPath.startsWith('/admin/pengaturan') ||
        currentPath.startsWith('/admin/periode_pendaftaran') ||
        currentPath.startsWith('/admin/program_studi') ||
        currentPath.startsWith('/admin/seleksi_pendaftaran') ||
        currentPath.startsWith('/admin/syarat_seleksi') ||
        currentPath.startsWith('/admin/jadwal_seleksi') ||
        currentPath.startsWith('/admin/ukt') ||
        currentPath.startsWith('/admin/pengaturan_pmb')
      );
    }
    if (path === '/admin/seleksi') {
      return (
        currentPath.startsWith('/admin/seleksi') ||
        currentPath.startsWith('/admin/list_nilaiseleksi') ||
        currentPath.startsWith('/admin/list_syaratseleksi') ||
        currentPath.startsWith('/admin/set_nilaiseleksi') ||
        currentPath.startsWith('/admin/set_syaratseleksi') ||
        currentPath.startsWith('/admin/set_uktpendaftar') ||
        currentPath.startsWith('/admin/set_bidikmisi')
      );
    }
    if (path === '/admin/kelulusan') {
      return (
        currentPath.startsWith('/admin/kelulusan') ||
        currentPath.startsWith('/admin/list_kelulusan') ||
        currentPath.startsWith('/admin/set_registrasi') ||
        currentPath.startsWith('/admin/set_mahasiswa') ||
        currentPath.startsWith('/admin/ms_batalnim')
      );
    }
    if (path === '/admin/referensi') {
      return (
        currentPath.startsWith('/admin/referensi') ||
        currentPath.startsWith('/admin/ms_gelombang') ||
        currentPath.startsWith('/admin/ms_jalurpendaftaran') ||
        currentPath.startsWith('/admin/ms_sistemkuliah') ||
        currentPath.startsWith('/admin/ms_jenisprogram') ||
        currentPath.startsWith('/admin/ms_jenispendaftaran') ||
        currentPath.startsWith('/admin/list_pengumuman') ||
        currentPath.startsWith('/admin/data_pengumuman') ||
        currentPath.startsWith('/admin/ms_linkterkait') ||
        currentPath.startsWith('/admin/list_broadcast') ||
        currentPath.startsWith('/admin/data_broadcast') ||
        currentPath.startsWith('/admin/ms_jenisseleksi') ||
        currentPath.startsWith('/admin/data_jenisseleksi') ||
        currentPath.startsWith('/admin/ms_komposisi') ||
        currentPath.startsWith('/admin/ms_jenissyarat') ||
        currentPath.startsWith('/admin/ms_syarat') ||
        currentPath.startsWith('/admin/data_syarat') ||
        currentPath.startsWith('/admin/ms_mapel') ||
        currentPath.startsWith('/admin/ms_penilaian') ||
        currentPath.startsWith('/admin/ms_jenisinstitusi') ||
        currentPath.startsWith('/admin/list_sekolah') ||
        currentPath.startsWith('/admin/data_sekolah') ||
        currentPath.startsWith('/admin/ms_universitas') ||
        currentPath.startsWith('/admin/ms_universitasprodi') ||
        currentPath.startsWith('/admin/ms_negara') ||
        currentPath.startsWith('/admin/ms_propinsi') ||
        currentPath.startsWith('/admin/ms_kota') ||
        currentPath.startsWith('/admin/ms_kecamatan') ||
        currentPath.startsWith('/admin/ms_agama') ||
        currentPath.startsWith('/admin/ms_pekerjaan') ||
        currentPath.startsWith('/admin/ms_penghasilan') ||
        currentPath.startsWith('/admin/ms_almamater') ||
        currentPath.startsWith('/admin/ms_ruang') ||
        currentPath.startsWith('/admin/list_pemberirekomendasi') ||
        currentPath.startsWith('/admin/data_pemberirekomendasi') ||
        currentPath.startsWith('/admin/list_pertanyaan') ||
        currentPath.startsWith('/admin/data_pertanyaan') ||
        currentPath.startsWith('/admin/ms_jawaban') ||
        currentPath.startsWith('/admin/ms_refwebsite') ||
        currentPath.startsWith('/admin/ms_dokumenrpl')
      );
    }
    if (path === '/admin/laporan') {
      return (
        currentPath.startsWith('/admin/laporan') ||
        currentPath.startsWith('/admin/list_laporanmanual') ||
        (currentPath.startsWith('/admin/repp_') &&
          !currentPath.startsWith('/admin/repp_penerimaanrpl') &&
          !currentPath.startsWith('/admin/repp_hasilseleksirpl'))
      );
    }
    if (path === '/admin/login_as') {
      return currentPath.startsWith('/admin/login_as') || currentPath.startsWith('/admin/login-as');
    }
    return currentPath.startsWith(path);
  };

  const getLinkClass = (path) => {
    return isActive(path)
      ? 'text-white border-b-[2px] border-white pb-1 font-medium'
      : 'text-white/95 border-b-[2px] border-transparent hover:text-white pb-1';
  };

  return (
    <div className="bg-gradient-to-r from-[#056950] via-[#0d8668] to-[#1aa086] text-white shadow-sm relative z-40 font-sans w-full">
      
      {/* OVERLAY GELAP */}
      {isProfileOpen && createPortal(
        <div 
          className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ease-in-out ${
            isAnimating ? 'opacity-100' : 'opacity-0'
          }`} 
          onClick={handleProfileClick}
        ></div>,
        document.body
      )}

      {/* Ornamen Batik Geometris (Belah Ketupat & Bintang) */}
      <div 
        className="absolute top-0 right-0 h-full w-1/2 opacity-[0.13] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1.2' stroke-opacity='0.85'%3E%3Cpath d='M32 4 L60 32 L32 60 L4 32 Z'/%3E%3Cpath d='M32 14 L50 32 L32 50 L14 32 Z' stroke-opacity='0.6'/%3E%3Cpath d='M0 0 L14 14 M64 0 L50 14 M0 64 L14 50 M64 64 L50 50' stroke-opacity='0.55'/%3E%3Cpath d='M32 22 L38 32 L32 42 L26 32 Z' stroke-opacity='0.75'/%3E%3Cpath d='M22 32 L32 26 L42 32 L32 38 Z' stroke-opacity='0.75'/%3E%3C/g%3E%3Cg fill='%23ffffff' fill-opacity='0.55'%3E%3Cpolygon points='32,29 35,32 32,35 29,32'/%3E%3Cpolygon points='0,30 2,32 0,34'/%3E%3Cpolygon points='64,30 62,32 64,34'/%3E%3Cpolygon points='30,0 32,2 34,0'/%3E%3Cpolygon points='30,64 32,62 34,64'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to left, black 20%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, black 20%, transparent 100%)'
        }}
      />

      {/* BAGIAN ATAS */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-8 py-6 flex justify-between items-center">
        
        {/* Logo & Teks */}
        <div className="flex items-center gap-4">
          <div className="bg-white p-1 rounded-xl shadow-sm shrink-0">
            <img src={logoUika} alt="Logo UIKA" className="w-14 h-14 rounded-lg object-contain" />
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[15px] text-white/90 font-normal mb-1">
              {t.subtitle}
            </span>
            <h1 className="text-[26px] font-bold leading-none tracking-wide">
              Universitas Ibn Khaldun
            </h1>
          </div>
        </div>

        {/* Kanan: Ikon & Profil */}
        <div className="flex items-center gap-8">
          
          <div className="flex items-center gap-2 text-white/90">
            
            <button
              type="button"
              title="Notifikasi"
              onClick={() => {
                setIsProfileOpen(false);
                setIsAnimating(false);
                setIsGuideOpen(false);
                setIsNotifOpen((prev) => !prev);
              }}
              className={`p-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                isNotifOpen
                  ? 'bg-white/25 text-white ring-2 ring-white/30'
                  : 'hover:bg-white/20 hover:text-white'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
              </svg>
            </button>

            {/*
              🔗 Home Icon → Halaman Pendaftar Publik
              Dibuka di TAB BARU (target="_blank") supaya sesi admin di tab ini tetap utuh,
              dan dengan rel="noopener" tab baru memakai sessionStorage baru (Chrome 89+),
              sehingga di sana user dianggap publik/camaba, bukan admin.
            */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              title="Halaman Pendaftar Publik"
              aria-label="Buka halaman pendaftar publik di tab baru"
              className="p-2.5 rounded-full hover:bg-white/20 hover:text-white transition-all duration-200 cursor-pointer inline-flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
              </svg>
            </a>

            <button
              ref={guideRef}
              type="button"
              title="User Guide & Dokumen Pendukung"
              onClick={() => {
                if (guideRef.current) {
                  const rect = guideRef.current.getBoundingClientRect();
                  setGuidePos({
                    top: rect.bottom + 12,
                    right: Math.max(16, window.innerWidth - rect.right - 20),
                  });
                }
                setIsProfileOpen(false);
                setIsAnimating(false);
                setIsNotifOpen(false);
                setIsGuideOpen((prev) => !prev);
              }}
              className={`p-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                isGuideOpen
                  ? 'bg-white/25 text-white ring-2 ring-white/30'
                  : 'hover:bg-white/20 hover:text-white'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
                <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
              </svg>
            </button>

            <button className="p-2.5 rounded-full hover:bg-white/20 hover:text-white transition-all duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M3 6a3 3 0 013-3h2.25a3 3 0 013 3v2.25a3 3 0 01-3 3H6a3 3 0 01-3-3V6zm9.75 0a3 3 0 013-3H18a3 3 0 013 3v2.25a3 3 0 01-3 3h-2.25a3 3 0 01-3-3V6zM3 15.75a3 3 0 013-3h2.25a3 3 0 013 3V18a3 3 0 01-3 3H6a3 3 0 01-3-3v-2.25zm9.75 0a3 3 0 013-3H18a3 3 0 013 3V18a3 3 0 01-3 3h-2.25a3 3 0 01-3-3v-2.25z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          <div 
            ref={profileRef}
            className="flex items-center gap-2 cursor-pointer p-1 rounded-full hover:bg-white/20 transition-all duration-200"
            onClick={handleProfileClick}
          >
            <div className="w-[40px] h-[40px] bg-white rounded-full p-[2px] overflow-hidden border-2 border-white shadow-sm shrink-0 flex items-center justify-center">
              {avatarUrl ? (
                <img src={avatarUrl} alt="User" className="w-full h-full object-cover rounded-full bg-[#e5e7eb]" />
              ) : (
                <svg className="w-6 h-6 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              )}
            </div>
            <svg className={`w-4 h-4 text-white transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* BAGIAN BAWAH: MENU NAVIGASI */}
      <div className="relative z-10 pt-2 pb-4">
        <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center text-[14px] font-light tracking-wide overflow-x-auto whitespace-nowrap hide-scrollbar h-[48px]">
          
          <Link to="/admin/dashboard" className={`flex items-center ${getLinkClass('/admin/dashboard')}`}>
            <div className="h-[36px] flex items-center">{t.dashboard}</div>
          </Link>
          
          <Link to="/admin/pendaftar" className={`flex items-center ${getLinkClass('/admin/pendaftar')}`}>
            <div className="h-[36px] flex items-center">{t.pendaftar}</div>
          </Link>
          
          {/* 🔥 LINK ONE DAY SERVICE DISAMBUNGKAN KE RUTE */}
          <Link to="/admin/one_day_service" className={`flex items-center ${getLinkClass('/admin/one_day_service')}`}>
            <div className="h-[36px] flex flex-col justify-center text-center leading-[1.15]">
              <span>{t.ods}</span>
            </div>
          </Link>
          
          {/* 🔥 REKOGNISI PEMBELAJARAN LAMPAU DENGAN DROPDOWN & IKON BERGERAK */}
          <div ref={rplRef} className="relative flex items-center">
            <button 
              onClick={handleRplClick} 
              className={`flex items-center gap-1.5 cursor-pointer outline-none ${getLinkClass('/admin/rpl')}`}
            >
              <div className="h-[36px] flex flex-col justify-center leading-[1.15] text-left">
                <span>{t.rpl}</span>
              </div>
              <svg 
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-300 ${isRplOpen ? 'rotate-180' : ''}`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          {/* 🔥 PENGATURAN DENGAN DROPDOWN PERSIS SEPERTI STRUKTUR RPL */}
          <div ref={pengaturanRef} className="relative flex items-center">
            <button 
              onClick={handlePengaturanClick} 
              className={`flex items-center gap-1.5 cursor-pointer outline-none ${getLinkClass('/admin/pengaturan')}`}
            >
              <div className="h-[36px] flex flex-col justify-center leading-[1.15] text-left">
                <span>{t.pengaturan}</span>
              </div>
              <svg 
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-300 ${isPengaturanOpen ? 'rotate-180' : ''}`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          {/* 🔥 SELEKSI DENGAN DROPDOWN PERSIS SEPERTI GAMBAR SIAKAD */}
          <div ref={seleksiRef} className="relative flex items-center">
            <button
              onClick={handleSeleksiClick}
              className={`flex items-center gap-1.5 cursor-pointer outline-none ${getLinkClass('/admin/seleksi')}`}
            >
              <div className="h-[36px] flex flex-col justify-center leading-[1.15] text-left">
                <span>{t.seleksi}</span>
              </div>
              <svg
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-300 ${isSeleksiOpen ? 'rotate-180' : ''}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          {/* 🔥 KELULUSAN DENGAN DROPDOWN PERSIS SEPERTI GAMBAR SIAKAD */}
          <div ref={kelulusanRef} className="relative flex items-center">
            <button
              onClick={handleKelulusanClick}
              className={`flex items-center gap-1.5 cursor-pointer outline-none ${getLinkClass('/admin/kelulusan')}`}
            >
              <div className="h-[36px] flex flex-col justify-center leading-[1.15] text-left">
                <span>{t.kelulusan}</span>
              </div>
              <svg
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-300 ${isKelulusanOpen ? 'rotate-180' : ''}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          {/* 🔥 REFERENSI DENGAN DROPDOWN + FLYOUT SUBMENU PERSIS GAMBAR SIAKAD */}
          <div ref={referensiRef} className="relative flex items-center">
            <button
              onClick={handleReferensiClick}
              className={`flex items-center gap-1.5 cursor-pointer outline-none ${getLinkClass('/admin/referensi')}`}
            >
              <div className="h-[36px] flex flex-col justify-center leading-[1.15] text-left">
                <span>{t.referensi}</span>
              </div>
              <svg
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-300 ${isReferensiOpen ? 'rotate-180' : ''}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          {/* 🔥 LAPORAN DENGAN DROPDOWN + FLYOUT SUBMENU PERSIS GAMBAR SIAKAD */}
          <div ref={laporanMenuRef} className="relative flex items-center">
            <button
              onClick={handleLaporanMenuClick}
              className={`flex items-center gap-1.5 cursor-pointer outline-none ${getLinkClass('/admin/laporan')}`}
            >
              <div className="h-[36px] flex flex-col justify-center leading-[1.15] text-left">
                <span>{t.laporan}</span>
              </div>
              <svg
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-300 ${isLaporanMenuOpen ? 'rotate-180' : ''}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <Link to="/admin/login_as" className={`flex items-center ${getLinkClass('/admin/login_as')}`}>
            <div className="h-[36px] flex flex-col justify-center text-right leading-[1.15]">
              <span>Login</span>
              <span>As</span>
            </div>
          </Link>

        </div>
      </div>

      {/* DROPDOWN PROFIL (DIRENDER KE PORTAL) */}
      {isProfileOpen && createPortal(
        <div 
          id="profile-dropdown-portal"
          className={`fixed w-[340px] bg-white rounded-xl shadow-2xl border border-gray-100 z-[100] text-gray-800 overflow-hidden origin-top-right transition-all duration-300 ease-out ${
            isAnimating ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
          }`}
          style={{
            top: `${profilePos.top}px`,
            right: `${profilePos.right}px`,
          }}
        >
          <div className="p-6 flex items-center gap-4 bg-white">
            <div className="w-[56px] h-[56px] rounded-full border border-gray-200 overflow-hidden shrink-0 bg-gray-50 p-0.5 flex items-center justify-center">
              {avatarUrl ? (
                <img src={avatarUrl} alt="User" className="w-full h-full object-cover rounded-full" />
              ) : (
                <svg className="w-8 h-8 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              )}
            </div>
            <div className="flex flex-col">
              <h3 className="text-[16px] font-bold text-gray-900 uppercase leading-tight mb-1">
                {profileName}
              </h3>
              <Link
                to="/admin/profil"
                onClick={() => {
                  setIsAnimating(false);
                  setIsProfileOpen(false);
                }}
                className="text-[13px] text-blue-600 font-semibold hover:underline flex items-center gap-1"
              >
                {t.viewProfile} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-100 mx-6"></div>

          <div className="p-4 space-y-1 bg-white">
            <button
              type="button"
              onClick={handleOpenLangModal}
              className="w-full flex items-center justify-between px-3 py-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
            >
              <div className="flex items-center gap-4 text-gray-600 group-hover:text-gray-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span className="text-[14px] font-medium">{t.appLanguage}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] text-gray-400 font-medium uppercase">
                  {appLang}
                </span>
                {appLang === 'en' ? (
                  <div className="w-[22px] h-[14px] rounded-[2px] overflow-hidden border border-gray-200">
                    <svg viewBox="0 0 60 36" className="w-full h-full">
                      <rect width="60" height="36" fill="#012169" />
                      <path d="M0,0 L60,36 M60,0 L0,36" stroke="#ffffff" strokeWidth="7" />
                      <path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" strokeWidth="3.5" />
                      <path d="M30,0 L30,36 M0,18 L60,18" stroke="#ffffff" strokeWidth="10" />
                      <path d="M30,0 L30,36 M0,18 L60,18" stroke="#C8102E" strokeWidth="6" />
                    </svg>
                  </div>
                ) : (
                  <div className="w-[22px] h-[14px] bg-red-600 rounded-[2px] border border-gray-200 flex flex-col justify-between overflow-hidden">
                    <div className="w-full h-1/2 bg-red-600"></div>
                    <div className="w-full h-1/2 bg-white"></div>
                  </div>
                )}
              </div>
            </button>

            <div className="flex items-center gap-4 px-3 py-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors text-gray-600 group">
              <svg className="w-5 h-5 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[14px] font-medium group-hover:text-gray-900">{t.help}</span>
            </div>

            <div className="border-t border-gray-100 my-2"></div>

            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-3 py-3 hover:bg-red-50 rounded-lg cursor-pointer transition-colors text-red-600 group"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="text-[14px] font-semibold">{t.logout}</span>
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* 🔥 MODAL PILIH BAHASA PERSIS GAMBAR SIAKAD */}
      {isLangModalOpen && createPortal(
        <div id="language-modal-portal" className="fixed inset-0 z-[120]">
          <div
            onClick={handleCloseLangModal}
            className={`fixed inset-0 bg-black/50 transition-opacity duration-200 ${
              isLangModalAnimating ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div
            className={`fixed left-1/2 -translate-x-1/2 top-[110px] w-[calc(100%-32px)] max-w-[390px] bg-white rounded-xl shadow-2xl border border-slate-100 p-6 transition-all duration-200 ease-out ${
              isLangModalAnimating
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-95 -translate-y-2'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[18px] font-bold text-slate-800 mb-4">{t.modalTitle}</h3>

            <div className="divide-y divide-slate-100">
              <button
                type="button"
                onClick={() => handleSelectLanguage('id')}
                className={`w-full flex items-center justify-between gap-3.5 py-3 px-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                  appLang === 'id' ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <FlagIndonesiaCircle />
                  <div className="flex flex-col">
                    <span className="text-[14px] font-semibold text-slate-800 leading-tight">
                      Bahasa Indonesia
                    </span>
                    <span className="text-[12.5px] text-slate-500 mt-0.5">Indonesia</span>
                  </div>
                </div>
                {appLang === 'id' && (
                  <span className="text-[#047857] font-bold text-sm">✓</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectLanguage('en')}
                className={`w-full flex items-center justify-between gap-3.5 py-3 px-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                  appLang === 'en' ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <FlagUkCircle />
                  <div className="flex flex-col">
                    <span className="text-[14px] font-semibold text-slate-800 leading-tight">
                      English
                    </span>
                    <span className="text-[12.5px] text-slate-500 mt-0.5">United Kingdom</span>
                  </div>
                </div>
                {appLang === 'en' && (
                  <span className="text-[#047857] font-bold text-sm">✓</span>
                )}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {langToast && createPortal(
        <div className="fixed top-5 right-5 z-[9999] px-4 py-2.5 rounded shadow-lg bg-[#047857] text-white text-[13.5px] flex items-center gap-2 animate-fadeIn">
          <span>{langToast}</span>
        </div>,
        document.body
      )}

      {/* 🔥 DROPDOWN REKOGNISI PEMBELAJARAN LAMPAU (TEMA IJO PURE PERSIS NAVBAR) */}
      {isRplOpen && createPortal(
        <div 
          id="rpl-dropdown-portal"
          onMouseLeave={() => setIsLaporanOpen(false)}
          className={`fixed w-[310px] bg-[#047857] text-white rounded-xl shadow-2xl z-[90] overflow-visible origin-top-left transition-all duration-200 ease-out border border-white/20 ${
            isRplAnimating ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
          }`}
          style={{
            top: `${rplPos.top}px`,
            left: `${rplPos.left}px`,
          }}
        >
          {/* Header Judul Kategori */}
          <div 
            className="px-6 pt-5 pb-3"
            onMouseEnter={() => setIsLaporanOpen(false)}
          >
            <h4 className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
              REKOGNISI PEMBELAJARAN LAMPAU
            </h4>
          </div>

          <div className="border-t border-white/15 mx-6 mb-1"></div>

          {/* Daftar Menu Items */}
          <div className="py-1 text-[13.5px]">
            <Link 
              to="/admin/rpl/kesiapan" 
              onMouseEnter={() => setIsLaporanOpen(false)}
              onClick={() => { setIsRplAnimating(false); setIsRplOpen(false); setIsLaporanOpen(false); }}
              className="flex items-center px-6 py-3 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Kesiapan RPL dan Generate Mahasiswa
            </Link>

            <Link 
              to="/admin/rpl/asesor" 
              onMouseEnter={() => setIsLaporanOpen(false)}
              onClick={() => { setIsRplAnimating(false); setIsRplOpen(false); setIsLaporanOpen(false); }}
              className="flex items-center px-6 py-3 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Master Asesor RPL
            </Link>

            <Link 
              to="/admin/rpl/seleksi" 
              onMouseEnter={() => setIsLaporanOpen(false)}
              onClick={() => { setIsRplAnimating(false); setIsRplOpen(false); setIsLaporanOpen(false); }}
              className="flex items-center px-6 py-3 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Seleksi RPL
            </Link>

            {/* Menu Laporan dengan Submenu Flyout */}
            <div 
              className="relative"
              onMouseEnter={() => setIsLaporanOpen(true)}
            >
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsLaporanOpen(prev => !prev);
                }}
                className={`w-full flex items-center justify-between px-6 py-3 text-white/95 hover:text-white transition-colors text-left cursor-pointer ${
                  isLaporanOpen ? 'bg-white/15 text-white font-medium' : 'hover:bg-white/10 font-normal'
                }`}
              >
                <span>Laporan</span>
                <svg className={`w-4 h-4 text-white/80 transition-transform ${isLaporanOpen ? 'translate-x-0.5' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* 🔥 SUBMENU FLYOUT LAPORAN (PANEL PUTIH SESUAI PERSIS FOTO SIAKAD UIKA) */}
          <div 
            className={`absolute left-[calc(100%-1px)] top-[42px] w-[340px] bg-white text-gray-800 rounded-xl shadow-2xl border border-gray-100 origin-top-left transition-all duration-200 ease-out z-[95] overflow-hidden before:absolute before:-left-3 before:top-0 before:w-3 before:h-full before:content-[''] ${
              isLaporanOpen 
                ? 'opacity-100 scale-100 translate-x-0 visible pointer-events-auto' 
                : 'opacity-0 scale-95 -translate-x-1 invisible pointer-events-none'
            }`}
            onMouseEnter={() => setIsLaporanOpen(true)}
            onMouseLeave={() => setIsLaporanOpen(false)}
          >
            {/* Header Judul Kategori Laporan */}
            <div className="px-6 pt-5 pb-3">
              <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                LAPORAN
              </h5>
            </div>

            <div className="border-t border-gray-100 mx-6 mb-1"></div>

            {/* Daftar 4 Menu Laporan */}
            <div className="py-1 text-[13px]">
              <Link 
                to="/admin/rpl/rekap-pendaftar"
                onClick={() => { 
                  setIsRplAnimating(false); 
                  setIsRplOpen(false); 
                  setIsLaporanOpen(false); 
                }}
                className="block px-6 py-3.5 text-gray-700 hover:text-[#047857] hover:bg-gray-50/80 font-normal transition-colors border-b border-gray-100/80"
              >
                Rekapitulasi Pendaftar RPL
              </Link>

              <Link 
                to="/admin/rpl/sierra"
                onClick={() => { 
                  setIsRplAnimating(false); 
                  setIsRplOpen(false); 
                  setIsLaporanOpen(false); 
                }}
                className="block px-6 py-3.5 text-gray-700 hover:text-[#047857] hover:bg-gray-50/80 font-normal transition-colors border-b border-gray-100/80"
              >
                Formulir Penyelenggaraan RPL ke SIERRA
              </Link>

              <Link 
                to="/admin/rpl/sk-penerimaan"
                onClick={() => { 
                  setIsRplAnimating(false); 
                  setIsRplOpen(false); 
                  setIsLaporanOpen(false); 
                }}
                className="block px-6 py-3.5 text-gray-700 hover:text-[#047857] hover:bg-gray-50/80 font-normal transition-colors border-b border-gray-100/80"
              >
                SK Penerimaan Mahasiswa RPL
              </Link>

              <Link 
                to="/admin/rpl/hasil-penilaian"
                onClick={() => { 
                  setIsRplAnimating(false); 
                  setIsRplOpen(false); 
                  setIsLaporanOpen(false); 
                }}
                className="block px-6 py-3.5 text-gray-700 hover:text-[#047857] hover:bg-gray-50/80 font-normal transition-colors"
              >
                Hasil Penilaian Seleksi RPL
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 🔥 DROPDOWN PENGATURAN (TEMA IJO PURE PERSIS NAVBAR & RPL) */}
      {isPengaturanOpen && createPortal(
        <div 
          id="pengaturan-dropdown-portal"
          className={`fixed w-[280px] bg-[#047857] text-white rounded-xl shadow-2xl z-[90] overflow-visible origin-top-left transition-all duration-200 ease-out border border-white/20 ${
            isPengaturanAnimating ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
          }`}
          style={{
            top: `${pengaturanPos.top}px`,
            left: `${pengaturanPos.left}px`,
          }}
        >
          {/* Header Judul Kategori */}
          <div className="px-6 pt-5 pb-3">
            <h4 className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
              PENGATURAN
            </h4>
          </div>

          <div className="border-t border-white/15 mx-6 mb-1"></div>

          {/* Daftar Menu Items Pengaturan */}
          <div className="py-1 text-[13.5px]">
            <Link 
              to="/admin/pengaturan/periode" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Periode Pendaftaran
            </Link>

            <Link 
              to="/admin/pengaturan/prodi" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Program Studi
            </Link>

            <div className="border-t border-white/15 mx-6 my-1"></div>

            <Link 
              to="/admin/pengaturan/seleksi" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Seleksi Pendaftaran
            </Link>

            <Link 
              to="/admin/pengaturan/syarat" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Syarat Seleksi
            </Link>

            <div className="border-t border-white/15 mx-6 my-1"></div>

            <Link 
              to="/admin/pengaturan/jadwal" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Jadwal Seleksi
            </Link>

            <Link 
              to="/admin/pengaturan/ukt" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              UKT (Uang Kuliah Tunggal)
            </Link>

            <div className="border-t border-white/15 mx-6 my-1"></div>

            <Link 
              to="/admin/pengaturan/pmb" 
              onClick={() => { setIsPengaturanAnimating(false); setIsPengaturanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Pengaturan PMB
            </Link>
          </div>
        </div>,
        document.body
      )}

      {/* 🔥 DROPDOWN SELEKSI (SESUAI STRUKTUR & URUTAN GAMBAR SIAKAD) */}
      {isSeleksiOpen && createPortal(
        <div
          id="seleksi-dropdown-portal"
          className={`fixed w-[280px] bg-[#047857] text-white rounded-xl shadow-2xl z-[90] overflow-visible origin-top-left transition-all duration-200 ease-out border border-white/20 ${
            isSeleksiAnimating ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
          }`}
          style={{
            top: `${seleksiPos.top}px`,
            left: `${seleksiPos.left}px`,
          }}
        >
          {/* Header Judul Kategori */}
          <div className="px-6 pt-5 pb-3">
            <h4 className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
              SELEKSI
            </h4>
          </div>

          <div className="border-t border-white/15 mx-6 mb-1"></div>

          {/* Daftar Menu Items Seleksi */}
          <div className="py-1 text-[13.5px]">
            <Link
              to="/admin/seleksi/nilai"
              onClick={() => { setIsSeleksiAnimating(false); setIsSeleksiOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Nilai Seleksi
            </Link>

            <Link
              to="/admin/seleksi/syarat"
              onClick={() => { setIsSeleksiAnimating(false); setIsSeleksiOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Syarat Seleksi
            </Link>

            <div className="border-t border-white/15 mx-6 my-1"></div>

            <Link
              to="/admin/seleksi/pengisian-nilai"
              onClick={() => { setIsSeleksiAnimating(false); setIsSeleksiOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Pengisian Nilai
            </Link>

            <Link
              to="/admin/seleksi/kelengkapan-syarat"
              onClick={() => { setIsSeleksiAnimating(false); setIsSeleksiOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Kelengkapan Syarat
            </Link>

            <Link
              to="/admin/seleksi/ukt-pendaftar"
              onClick={() => { setIsSeleksiAnimating(false); setIsSeleksiOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              UKT Pendaftar
            </Link>

            <Link
              to="/admin/seleksi/kip-kuliah"
              onClick={() => { setIsSeleksiAnimating(false); setIsSeleksiOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              KIP Kuliah
            </Link>
          </div>
        </div>,
        document.body
      )}

      {/* 🔥 DROPDOWN KELULUSAN (SESUAI STRUKTUR & URUTAN GAMBAR SIAKAD) */}
      {isKelulusanOpen && createPortal(
        <div
          id="kelulusan-dropdown-portal"
          className={`fixed w-[280px] bg-[#047857] text-white rounded-xl shadow-2xl z-[90] overflow-visible origin-top-left transition-all duration-200 ease-out border border-white/20 ${
            isKelulusanAnimating ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'
          }`}
          style={{
            top: `${kelulusanPos.top}px`,
            left: `${kelulusanPos.left}px`,
          }}
        >
          {/* Header Judul Kategori */}
          <div className="px-6 pt-5 pb-3">
            <h4 className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
              KELULUSAN
            </h4>
          </div>

          <div className="border-t border-white/15 mx-6 mb-1"></div>

          {/* Daftar Menu Items Kelulusan */}
          <div className="py-1 text-[13.5px]">
            <Link
              to="/admin/kelulusan/rekomendasi-prodi"
              onClick={() => { setIsKelulusanAnimating(false); setIsKelulusanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Rekomendasi Prodi
            </Link>

            <Link
              to="/admin/kelulusan/registrasi-ulang"
              onClick={() => { setIsKelulusanAnimating(false); setIsKelulusanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Registrasi Ulang
            </Link>

            <Link
              to="/admin/kelulusan/generate-mahasiswa"
              onClick={() => { setIsKelulusanAnimating(false); setIsKelulusanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Generate Mahasiswa
            </Link>

            <Link
              to="/admin/kelulusan/pembatalan-nim"
              onClick={() => { setIsKelulusanAnimating(false); setIsKelulusanOpen(false); }}
              className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
            >
              Pembatalan NIM
            </Link>
          </div>
        </div>,
        document.body
      )}

      {/* 🔥 DROPDOWN REFERENSI (KONSISTEN DENGAN FLYOUT RPL: SUBMENU PUTIH HANYA TAMPIL SAAT DI-HOVER & HILANG SAAT KURSOR PINDAH) */}
      {isReferensiOpen && createPortal(
        (() => {
          const activeGroupObj = REFERENSI_MENU_GROUPS.find(
            (g) => g.key === activeReferensiGroup
          );
          return (
            <div
              id="referensi-dropdown-portal"
              onMouseLeave={() => setActiveReferensiGroup(null)}
              className={`fixed w-[265px] bg-[#047857] text-white rounded-xl shadow-2xl z-[90] overflow-visible origin-top-left transition-all duration-200 ease-out border border-white/20 ${
                isReferensiAnimating
                  ? 'opacity-100 scale-100 translate-y-0 visible'
                  : 'opacity-0 scale-95 -translate-y-2 invisible'
              }`}
              style={{
                top: `${referensiPos.top}px`,
                left: `${referensiPos.left}px`,
              }}
            >
              {/* Header Judul Kategori */}
              <div
                className="px-6 pt-5 pb-3"
                onMouseEnter={() => setActiveReferensiGroup(null)}
              >
                <h4 className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
                  REFERENSI
                </h4>
              </div>

              <div className="border-t border-white/15 mx-6 mb-1"></div>

              {/* Daftar Menu Items Referensi */}
              <div className="py-1 text-[13.5px]">
                {REFERENSI_MENU_GROUPS.map((group) => {
                  const isSelected = activeReferensiGroup === group.key;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      onMouseEnter={() => setActiveReferensiGroup(group.key)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setActiveReferensiGroup((prev) =>
                          prev === group.key ? null : group.key
                        );
                      }}
                      className={`w-full flex items-center justify-between px-6 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white/15 text-white font-medium'
                          : 'text-white/95 hover:text-white hover:bg-white/10 font-normal'
                      }`}
                    >
                      <span>{group.label}</span>
                      <svg
                        className={`w-4 h-4 text-white/80 shrink-0 transition-transform ${
                          isSelected ? 'translate-x-0.5' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  );
                })}

                <Link
                  to="/admin/referensi/jenis-dokumen-rpl"
                  onMouseEnter={() => setActiveReferensiGroup(null)}
                  onClick={() => {
                    setIsReferensiAnimating(false);
                    setIsReferensiOpen(false);
                    setActiveReferensiGroup(null);
                  }}
                  className="flex items-center px-6 py-2.5 text-white/95 hover:text-white hover:bg-white/10 font-normal transition-colors"
                >
                  Jenis Dokumen RPL
                </Link>
              </div>

              {/* SUBMENU FLYOUT KANAN PUTIH (MUNCUL SAAT HOVER & HILANG SAAT KURSOR PINDAH) */}
              <div
                className={`absolute left-[calc(100%-1px)] top-0 w-[265px] min-h-full bg-white text-gray-800 rounded-xl shadow-2xl border border-gray-100 origin-top-left transition-all duration-200 ease-out z-[95] overflow-hidden before:absolute before:-left-3 before:top-0 before:w-3 before:h-full before:content-[''] ${
                  activeGroupObj
                    ? 'opacity-100 scale-100 translate-x-0 visible pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-x-1 invisible pointer-events-none'
                }`}
                onMouseLeave={() => setActiveReferensiGroup(null)}
              >
                {activeGroupObj && (
                  <>
                    <div className="px-6 pt-5 pb-3">
                      <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        {activeGroupObj.heading}
                      </h5>
                    </div>

                    <div className="border-t border-gray-100 mx-6 mb-1"></div>

                    <div className="py-1 text-[13px]">
                      {activeGroupObj.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => {
                            setIsReferensiAnimating(false);
                            setIsReferensiOpen(false);
                            setActiveReferensiGroup(null);
                          }}
                          className="block px-6 py-3 text-gray-700 hover:text-[#047857] hover:bg-gray-50/80 font-normal transition-colors border-b border-gray-100/80 last:border-b-0"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })(),
        document.body
      )}

      {/* 🔥 DROPDOWN LAPORAN (KONSISTEN DENGAN FLYOUT REFERENSI & RPL) */}
      {isLaporanMenuOpen && createPortal(
        (() => {
          const activeGroupObj = LAPORAN_MENU_GROUPS.find(
            (g) => g.key === activeLaporanGroup
          );
          return (
            <div
              id="laporan-dropdown-portal"
              onMouseLeave={() => setActiveLaporanGroup(null)}
              className={`fixed w-[265px] bg-[#047857] text-white rounded-xl shadow-2xl z-[90] overflow-visible origin-top-left transition-all duration-200 ease-out border border-white/20 ${
                isLaporanMenuAnimating
                  ? 'opacity-100 scale-100 translate-y-0 visible'
                  : 'opacity-0 scale-95 -translate-y-2 invisible'
              }`}
              style={{
                top: `${laporanMenuPos.top}px`,
                left: `${laporanMenuPos.left}px`,
              }}
            >
              {/* Header Judul Kategori */}
              <div
                className="px-6 pt-5 pb-3"
                onMouseEnter={() => setActiveLaporanGroup(null)}
              >
                <h4 className="text-[11px] font-bold text-white/80 uppercase tracking-wider">
                  LAPORAN
                </h4>
              </div>

              <div className="border-t border-white/15 mx-6 mb-1"></div>

              {/* Daftar Menu Items Laporan */}
              <div className="py-1 text-[13.5px]">
                {LAPORAN_MENU_GROUPS.map((group) => {
                  const isSelected = activeLaporanGroup === group.key;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      onMouseEnter={() => setActiveLaporanGroup(group.key)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setActiveLaporanGroup((prev) =>
                          prev === group.key ? null : group.key
                        );
                      }}
                      className={`w-full flex items-center justify-between px-6 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white/15 text-white font-medium'
                          : 'text-white/95 hover:text-white hover:bg-white/10 font-normal'
                      }`}
                    >
                      <span>{group.label}</span>
                      <svg
                        className={`w-4 h-4 text-white/80 shrink-0 transition-transform ${
                          isSelected ? 'translate-x-0.5' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  );
                })}
              </div>

              {/* SUBMENU FLYOUT KANAN PUTIH */}
              <div
                className={`absolute left-[calc(100%-1px)] top-0 w-[265px] min-h-full bg-white text-gray-800 rounded-xl shadow-2xl border border-gray-100 origin-top-left transition-all duration-200 ease-out z-[95] overflow-hidden before:absolute before:-left-3 before:top-0 before:w-3 before:h-full before:content-[''] ${
                  activeGroupObj
                    ? 'opacity-100 scale-100 translate-x-0 visible pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-x-1 invisible pointer-events-none'
                }`}
                onMouseLeave={() => setActiveLaporanGroup(null)}
              >
                {activeGroupObj && (
                  <>
                    <div className="px-6 pt-5 pb-3">
                      <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        {activeGroupObj.heading}
                      </h5>
                    </div>

                    <div className="border-t border-gray-100 mx-6 mb-1"></div>

                    <div className="py-1 text-[13px]">
                      {activeGroupObj.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => {
                            setIsLaporanMenuAnimating(false);
                            setIsLaporanMenuOpen(false);
                            setActiveLaporanGroup(null);
                          }}
                          className="block px-6 py-3 text-gray-700 hover:text-[#047857] hover:bg-gray-50/80 font-normal transition-colors border-b border-gray-100/80 last:border-b-0"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })(),
        document.body
      )}
      {/* 🔥 PORTAL POPUP NOTIFIKASI SIAKAD */}
      {isNotifOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] bg-slate-900/40 flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setIsNotifOpen(false)}
          >
            <div
              className="w-full max-w-[430px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 pt-5 pb-2 flex items-center justify-between">
                <h3 className="text-[15px] font-bold text-slate-800">Notifikasi</h3>
              </div>

              <div className="px-8 pt-4 pb-7 flex flex-col items-center text-center">
                {/* ILUSTRASI INBOX + LONCENG + AMPLOP PERSIS SIAKAD */}
                <svg
                  viewBox="0 0 180 140"
                  className="w-[165px] h-[130px] mb-4"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="88" cy="70" r="52" fill="#E8EAF6" opacity="0.7" />
                  <rect x="64" y="34" width="48" height="44" rx="4" fill="#D5DAEB" />
                  <rect x="58" y="42" width="60" height="44" rx="4" fill="#E2E6F3" />
                  <rect x="52" y="52" width="72" height="42" rx="4" fill="#EEF1FA" />
                  <path
                    d="M44 68 H70 C72 76 78 80 88 80 C98 80 104 76 106 68 H132 V112 C132 115 129.5 118 126 118 H50 C46.5 118 44 115 44 112 V68 Z"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                    strokeWidth="2"
                  />
                  {/* Amplop Merah Muda */}
                  <rect x="38" y="96" width="38" height="26" rx="4" fill="#EC407A" />
                  <path
                    d="M40 99 L57 112 L74 99"
                    stroke="#F8BBD0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Lingkaran Lonceng Biru */}
                  <circle cx="122" cy="46" r="22" fill="#3B6998" />
                  <path
                    d="M122 36 C117.8 36 114.5 39.3 114.5 43.5 V48 L112.5 51 H131.5 L129.5 48 V43.5 C129.5 39.3 126.2 36 122 36 Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="122" cy="54" r="2.4" fill="#FFFFFF" />
                </svg>

                <h4 className="text-[16px] font-bold text-slate-900">
                  Hooray! You&apos;re up to date
                </h4>
                <p className="text-[13.5px] text-slate-600 mt-1.5 leading-relaxed max-w-[280px]">
                  Kami akan segera memberi tahu Anda apabila ada informasi baru
                </p>
              </div>

              <div className="border-t border-slate-100 py-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsNotifOpen(false);
                    navigate('/admin/daftar-notifikasi');
                  }}
                  className="text-[13px] font-semibold text-[#1d5b96] hover:text-[#003b6f] hover:underline transition-colors cursor-pointer"
                >
                  Lihat semua notifikasi
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 🔥 PORTAL POPOVER USER GUIDE & DOKUMEN PENDUKUNG PERSIS SIAKAD */}
      {isGuideOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] bg-slate-900/40 animate-fadeIn"
            onClick={() => setIsGuideOpen(false)}
          >
            <div
              style={{ top: `${guidePos.top}px`, right: `${guidePos.right}px` }}
              className="fixed w-[385px] max-w-[calc(100vw-24px)] bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 pt-5 pb-3">
                <h3 className="text-[14.5px] font-bold text-slate-800">
                  User Guide &amp; Dokumen Pendukung
                </h3>
              </div>

              <div className="divide-y divide-slate-100 px-2 pb-2">
                {USER_GUIDE_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsGuideOpen(false);
                      setActiveGuideDoc(item);
                    }}
                    className="w-full flex items-center gap-3.5 px-3 py-3.5 text-left hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    {/* IKON LINGKARAN PERSIS GAMBAR SIAKAD */}
                    {item.iconType === 'release' && (
                      <span className="w-10 h-10 rounded-full bg-[#6d8ce8] text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                          />
                        </svg>
                      </span>
                    )}
                    {item.iconType === 'tutorial' && (
                      <span className="w-10 h-10 rounded-full bg-[#fee2e2] flex items-center justify-center shrink-0">
                        <span className="w-5 h-5 rounded-full bg-[#ef4444] text-white flex items-center justify-center">
                          <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </span>
                    )}
                    {item.iconType === 'faq' && (
                      <span className="w-10 h-10 rounded-full bg-[#f3e8ff] text-[#9333ea] flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path
                            fillRule="evenodd"
                            d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM12 7.5a2.25 2.25 0 00-2.25 2.25.75.75 0 01-1.5 0 3.75 3.75 0 115.656 3.226c-.626.37-.906.79-.906 1.274a.75.75 0 01-1.5 0c0-1.15.66-2.022 1.642-2.602A2.25 2.25 0 0012 7.5zm0 9a1 1 0 100-2 1 1 0 000 2z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    )}
                    {item.iconType === 'doc' && (
                      <span className="w-10 h-10 rounded-full bg-[#dcfce7] text-[#16a34a] flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
                          <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
                        </svg>
                      </span>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-bold text-slate-900 leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[12px] text-slate-500 mt-0.5 leading-snug">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 🔥 MODAL BACA DOKUMEN PANDUAN SAAT SALAH SATU ITEM DIKLIK */}
      {activeGuideDoc &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] bg-slate-900/50 flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setActiveGuideDoc(null)}
          >
            <div
              className="w-full max-w-[560px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-3 bg-[#f8fafc]">
                <div>
                  <h3 className="text-[16px] font-bold text-slate-900">{activeGuideDoc.title}</h3>
                  <p className="text-[12.5px] text-slate-500 mt-0.5">{activeGuideDoc.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGuideDoc(null)}
                  className="text-slate-400 hover:text-slate-700 text-lg font-bold leading-none cursor-pointer px-1"
                  aria-label="Tutup"
                >
                  ×
                </button>
              </div>

              <div className="px-6 py-5 space-y-4 max-h-[65vh] overflow-y-auto">
                {activeGuideDoc.content.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80"
                  >
                    <h4 className="text-[13.5px] font-bold text-[#004b87]">{sec.heading}</h4>
                    <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">{sec.desc}</p>
                  </div>
                ))}
              </div>

              <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end bg-white">
                <button
                  type="button"
                  onClick={() => setActiveGuideDoc(null)}
                  className="px-4 py-2 rounded-md bg-[#004b87] hover:bg-[#003b6b] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Navbar;