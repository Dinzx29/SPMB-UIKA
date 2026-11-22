import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  KELULUSAN_PRODI_TREE,
  GENERATE_MHS_STATUS_OPTIONS,
  getKelulusanPeriodeOptions,
  buildInitialGenerateMahasiswaRows,
} from '../../../data/kelulusanData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';
import { GenerateMahasiswaFilterSection } from '../../../components/kelulusan/FilterKelulusan';
import { GenerateMahasiswaTableSection } from '../../../components/kelulusan/TabelKelulusan';
import { ModalInformasiKelulusan } from '../../../components/kelulusan/ModalKelulusan';

/** Alamat: /admin/kelulusan/generate-mahasiswa | Komponen UI: src/components/kelulusan/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'ID Pendaftar',
  'Nama',
  'L/P',
  'Prodi Diterima',
  'Daftar Ulang?',
  'NIM',
  'Mahasiswa?',
];

const EMPTY_ACTION_MESSAGES = {
  'generate-nim': 'Tidak ada data Pendaftar yang akan digenerate NIM',
  'generate-mahasiswa': 'Tidak ada data Pendaftar yang akan digenerate Mahasiswa',
  'batal-nim': 'Tidak ada data Pendaftar yang akan dibatalkan NIM',
  'batal-mahasiswa': 'Tidak ada data Pendaftar yang akan dibatalkan Mahasiswa',
};

const CONFIRM_ACTION_MESSAGES = {
  'generate-nim': 'Apakah anda yakin akan menggenerate NIM untuk pendaftar yang memenuhi syarat?',
  'generate-mahasiswa':
    'Apakah anda yakin akan menggenerate Mahasiswa untuk pendaftar yang memenuhi syarat?',
  'batal-nim': 'Apakah anda yakin akan membatalkan NIM pendaftar terpilih pada daftar ini?',
  'batal-mahasiswa':
    'Apakah anda yakin akan membatalkan status Mahasiswa pendaftar pada daftar ini?',
};

const GenerateMahasiswa = () => {
  const [rows, setRows] = useState(() => buildInitialGenerateMahasiswaRows());

  // Default persis gambar SIAKAD: 2025 Genap + SBMPTN + Universitas Ibn Khaldun + Gelombang 1 + Reguler + -- Semua Status - -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2025 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [prodiFilter, setProdiFilter] = useState('Universitas Ibn Khaldun');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const [statusFilter, setStatusFilter] = useState('-- Semua Status -');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [modalState, setModalState] = useState({
    isOpen: false,
    isAnimating: false,
    mode: 'info',
    title: 'Informasi',
    message: '',
    action: null,
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => getKelulusanPeriodeOptions(), []);

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    const isAllProdi = prodiFilter === 'Universitas Ibn Khaldun';
    const isFaculty = prodiFilter.startsWith('-- ') && !prodiFilter.startsWith('--- ');
    const cleanProdi = prodiFilter
      .replace(/^---?\s*/, '')
      .replace(/\s*\(Nunggu Migrasi\)$/i, '')
      .toLowerCase();

    return rows.filter((row) => {
      if (row.periode !== periodeFilter) return false;
      if (row.jalur !== jalurFilter) return false;
      if (row.gelombang !== gelombangFilter) return false;
      if (row.sistemKuliah !== sistemKuliahFilter) return false;

      if (!isAllProdi) {
        if (isFaculty) {
          const facIdx = KELULUSAN_PRODI_TREE.indexOf(prodiFilter);
          const childProdis = [];
          for (let i = facIdx + 1; i < KELULUSAN_PRODI_TREE.length; i += 1) {
            if (!KELULUSAN_PRODI_TREE[i].startsWith('--- ')) break;
            childProdis.push(
              KELULUSAN_PRODI_TREE[i]
                .replace(/^---\s*/, '')
                .replace(/\s*\(Nunggu Migrasi\)$/i, '')
                .toLowerCase()
            );
          }
          if (!childProdis.includes(row.prodiDiterima.toLowerCase())) return false;
        } else if (row.prodiDiterima.toLowerCase() !== cleanProdi) {
          return false;
        }
      }

      if (statusFilter === 'Perlu Daftar Ulang' && row.daftarUlang) return false;
      if (statusFilter === 'Daftar Ulang' && !row.daftarUlang) return false;
      if (statusFilter === 'Perlu Generate NIM' && (!row.daftarUlang || Boolean(row.nim))) {
        return false;
      }
      if (statusFilter === 'Perlu Generate Mahasiswa' && (!row.nim || row.mahasiswa)) return false;
      if (statusFilter === 'Sudah Menjadi Mahasiswa' && !row.mahasiswa) return false;

      if (!q) return true;
      if (searchCategory === 'ID Pendaftar') return row.idPendaftar.toLowerCase().includes(q);
      if (searchCategory === 'Nama') return row.nama.toLowerCase().includes(q);
      if (searchCategory === 'L/P') return row.lp.toLowerCase().includes(q);
      if (searchCategory === 'Prodi Diterima') return row.prodiDiterima.toLowerCase().includes(q);
      if (searchCategory === 'Daftar Ulang?') {
        return (row.daftarUlang ? 'ya sudah' : 'belum tidak').includes(q);
      }
      if (searchCategory === 'NIM') return (row.nim || '').toLowerCase().includes(q);
      if (searchCategory === 'Mahasiswa?') {
        return (row.mahasiswa ? 'ya sudah' : 'belum tidak').includes(q);
      }
      return (
        row.idPendaftar.toLowerCase().includes(q) ||
        row.nama.toLowerCase().includes(q) ||
        row.prodiDiterima.toLowerCase().includes(q) ||
        (row.nim || '').toLowerCase().includes(q)
      );
    });
  }, [
    rows,
    periodeFilter,
    jalurFilter,
    gelombangFilter,
    sistemKuliahFilter,
    prodiFilter,
    statusFilter,
    appliedSearch,
    searchCategory,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    const pages = [];
    for (let i = 1; i <= totalPages; i += 1) pages.push(i);
    return pages;
  }, [totalPages]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setAppliedSearch(searchQuery);
    setCurrentPage(1);
  };

  const handleResetSearch = () => {
    setSearchCategory('-- Semua --');
    setSearchQuery('');
    setAppliedSearch('');
    setCurrentPage(1);
  };

  const getEligibleRowsForAction = (action) => {
    if (action === 'generate-nim') return filteredData.filter((r) => !r.nim);
    if (action === 'generate-mahasiswa') return filteredData.filter((r) => Boolean(r.nim) && !r.mahasiswa);
    if (action === 'batal-nim') return filteredData.filter((r) => Boolean(r.nim) && !r.mahasiswa);
    if (action === 'batal-mahasiswa') return filteredData.filter((r) => r.mahasiswa);
    return [];
  };

  const handleActionButtonClick = (action) => {
    const eligible = getEligibleRowsForAction(action);
    if (eligible.length === 0) {
      setModalState({
        isOpen: true,
        isAnimating: true,
        mode: 'info',
        title: 'Informasi',
        message: EMPTY_ACTION_MESSAGES[action],
        action: null,
      });
      return;
    }

    setModalState({
      isOpen: true,
      isAnimating: true,
      mode: 'confirm',
      title: 'Konfirmasi',
      message: CONFIRM_ACTION_MESSAGES[action],
      action,
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setModalState((prev) => ({ ...prev, isOpen: false, action: null }));
    }, 150);
  };

  const handleConfirmModalAction = () => {
    const { action } = modalState;
    const eligibleIds = new Set(getEligibleRowsForAction(action).map((r) => r.id));

    if (action === 'generate-nim') {
      setRows((prev) =>
        prev.map((r) => {
          if (!eligibleIds.has(r.id)) return r;
          const yearPrefix = (r.periode || '2026').slice(2, 4);
          const suffix = String(r.idPendaftar || '0001').slice(-4).padStart(4, '0');
          return { ...r, daftarUlang: true, nim: `${yearPrefix}110${suffix}` };
        })
      );
      showToast(`NIM berhasil di-generate untuk ${eligibleIds.size} pendaftar.`);
    } else if (action === 'generate-mahasiswa') {
      setRows((prev) =>
        prev.map((r) => (eligibleIds.has(r.id) ? { ...r, mahasiswa: true } : r))
      );
      showToast(`${eligibleIds.size} pendaftar berhasil di-generate menjadi Mahasiswa.`);
    } else if (action === 'batal-nim') {
      setRows((prev) =>
        prev.map((r) => (eligibleIds.has(r.id) ? { ...r, nim: '' } : r))
      );
      showToast(`NIM untuk ${eligibleIds.size} pendaftar berhasil dibatalkan.`);
    } else if (action === 'batal-mahasiswa') {
      setRows((prev) =>
        prev.map((r) => (eligibleIds.has(r.id) ? { ...r, mahasiswa: false } : r))
      );
      showToast(`Status Mahasiswa untuk ${eligibleIds.size} pendaftar berhasil dibatalkan.`);
    }

    closeModal();
  };

  const handleRowGenerateNim = (row) => {
    if (row.mahasiswa) {
      showToast('Batalkan status Mahasiswa terlebih dahulu sebelum membatalkan NIM.', 'warning');
      return;
    }
    const yearPrefix = (row.periode || '2026').slice(2, 4);
    const suffix = String(row.idPendaftar || '0001').slice(-4).padStart(4, '0');
    const nextNim = row.nim ? '' : `${yearPrefix}110${suffix}`;
    setRows((prev) =>
      prev.map((r) =>
        r.id === row.id ? { ...r, nim: nextNim, daftarUlang: nextNim ? true : r.daftarUlang } : r
      )
    );
    showToast(
      nextNim
        ? `NIM ${nextNim} berhasil di-generate untuk ${row.nama}.`
        : `NIM untuk ${row.nama} berhasil dibatalkan.`
    );
  };

  const handleRowGenerateMahasiswa = (row) => {
    if (!row.mahasiswa && !row.nim) {
      showToast('Generate NIM terlebih dahulu sebelum generate Mahasiswa.', 'warning');
      return;
    }
    const nextStatus = !row.mahasiswa;
    setRows((prev) =>
      prev.map((r) => (r.id === row.id ? { ...r, mahasiswa: nextStatus } : r))
    );
    showToast(
      nextStatus
        ? `${row.nama} berhasil di-generate menjadi Mahasiswa.`
        : `Status Mahasiswa untuk ${row.nama} dibatalkan.`
    );
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`fixed top-5 right-5 z-[9998] px-4 py-2.5 rounded shadow-lg text-white text-[13.5px] flex items-center gap-2 animate-fadeIn ${
              toast.type === 'warning' ? 'bg-amber-600' : 'bg-[#00a65a]'
            }`}
          >
            <span>{toast.msg}</span>
          </div>,
          document.body
        )}

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Kelulusan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Generate Mahasiswa</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kelulusan</h1>
            <span className="text-[15px] text-slate-400 font-light">Generate Mahasiswa</span>
          </div>
        </div>

        <GenerateMahasiswaFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          prodiOptions={KELULUSAN_PRODI_TREE}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          statusOptions={GENERATE_MHS_STATUS_OPTIONS}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setCurrentPage(1);
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setCurrentPage(1);
          }}
          prodiFilter={prodiFilter}
          onProdiChange={(val) => {
            setProdiFilter(val);
            setCurrentPage(1);
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setCurrentPage(1);
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setCurrentPage(1);
          }}
          statusFilter={statusFilter}
          onStatusChange={(val) => {
            setStatusFilter(val);
            setCurrentPage(1);
          }}
        />

        <GenerateMahasiswaTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onActionButtonClick={handleActionButtonClick}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          startIndex={startIndex}
          onRowGenerateNim={handleRowGenerateNim}
          onRowGenerateMahasiswa={handleRowGenerateMahasiswa}
          pageSize={pageSize}
          onPageSizeChange={(val) => {
            setPageSize(val);
            setCurrentPage(1);
          }}
          safePage={safePage}
          totalPages={totalPages}
          paginationPages={paginationPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <ModalInformasiKelulusan
        isOpen={modalState.isOpen}
        isAnimating={modalState.isAnimating}
        mode={modalState.mode}
        title={modalState.title}
        message={modalState.message}
        onClose={closeModal}
        onConfirm={handleConfirmModalAction}
      />
    </div>
  );
};

export default GenerateMahasiswa;

