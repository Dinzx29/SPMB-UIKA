import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  SELEKSI_PRODI_DITERIMA_TREE,
  getPeriodeOptions,
  buildInitialKipKuliahRows,
} from '../../../data/seleksiData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';
import { KipKuliahFilterSection } from '../../../components/seleksi/FilterSeleksi';
import { KipKuliahTableSection } from '../../../components/seleksi/TabelSeleksi';
import { ModalKonfirmasiSeleksi } from '../../../components/seleksi/ModalSeleksi';

/** Alamat: /admin/seleksi/kip-kuliah | Komponen UI: src/components/seleksi/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'ID Pendaftar',
  'Nama',
  'Prodi Diterima',
  'JumlahDokumen',
  'Nilai',
  'NIK / No. KTP',
];

const DEFAULT_PRODI_DITERIMA = '--- D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)';

const KipKuliah = () => {
  const [rows, setRows] = useState(() => buildInitialKipKuliahRows());

  // Default persis gambar SIAKAD: 2027 Genap + SBMPTN + D4 - Perbankan dan Keuangan Digital + Gelombang 1 + Reguler -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2027 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [prodiDiterimaFilter, setProdiDiterimaFilter] = useState(DEFAULT_PRODI_DITERIMA);
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [selectedIds, setSelectedIds] = useState([]);
  const [isAksiOpen, setIsAksiOpen] = useState(false);
  const aksiRef = useRef(null);

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    action: null,
    message: '',
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aksiRef.current && !aksiRef.current.contains(event.target)) {
        setIsAksiOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const periodeOptions = useMemo(() => getPeriodeOptions(), []);

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    const isAllProdi =
      prodiDiterimaFilter === '-- Semua Prodi Diterima --' ||
      prodiDiterimaFilter === 'Universitas Ibn Khaldun';
    const isFaculty =
      prodiDiterimaFilter.startsWith('-- ') && !prodiDiterimaFilter.startsWith('--- ');
    const cleanProdi = prodiDiterimaFilter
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
          const facIdx = SELEKSI_PRODI_DITERIMA_TREE.indexOf(prodiDiterimaFilter);
          const childProdis = [];
          for (let i = facIdx + 1; i < SELEKSI_PRODI_DITERIMA_TREE.length; i += 1) {
            if (!SELEKSI_PRODI_DITERIMA_TREE[i].startsWith('--- ')) break;
            childProdis.push(
              SELEKSI_PRODI_DITERIMA_TREE[i]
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

      if (!q) return true;
      if (searchCategory === 'ID Pendaftar') return row.idPendaftar.toLowerCase().includes(q);
      if (searchCategory === 'Nama') return row.nama.toLowerCase().includes(q);
      if (searchCategory === 'Prodi Diterima') return row.prodiDiterima.toLowerCase().includes(q);
      if (searchCategory === 'JumlahDokumen') return String(row.jumlahDokumen).includes(q);
      if (searchCategory === 'Nilai') return String(row.nilai).includes(q);
      if (searchCategory === 'NIK / No. KTP') return (row.nik || '').toLowerCase().includes(q);
      return (
        row.idPendaftar.toLowerCase().includes(q) ||
        row.nama.toLowerCase().includes(q) ||
        row.prodiDiterima.toLowerCase().includes(q) ||
        String(row.jumlahDokumen).includes(q) ||
        String(row.nilai).includes(q) ||
        (row.nik || '').toLowerCase().includes(q)
      );
    });
  }, [
    rows,
    periodeFilter,
    jalurFilter,
    gelombangFilter,
    sistemKuliahFilter,
    prodiDiterimaFilter,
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

  const isAllPageSelected =
    paginatedData.length > 0 && paginatedData.every((row) => selectedIds.includes(row.id));

  const resetOnFilterChange = () => {
    setSelectedIds([]);
    setCurrentPage(1);
  };

  const handleToggleSelectAllPage = () => {
    const pageIds = paginatedData.map((r) => r.id);
    if (isAllPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleToggleSelectRow = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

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

  const handleToggleSingleLulus = (rowId) => {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, lulus: !r.lulus } : r)));
    showToast('Status kelulusan KIP Kuliah pendaftar diperbarui.');
  };

  const handleSelectAksiOption = (action) => {
    setIsAksiOpen(false);
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      action,
      message:
        action === 'proses'
          ? 'Apakah anda yakin akan memproses kelulusan KIP Kuliah pendaftar?'
          : 'Apakah anda yakin akan membatalkan kelulusan KIP Kuliah pendaftar?',
    });
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal((prev) => ({ ...prev, isOpen: false, action: null }));
    }, 150);
  };

  const handleConfirmAction = () => {
    const targetIds =
      selectedIds.length > 0 ? new Set(selectedIds) : new Set(filteredData.map((r) => r.id));

    if (confirmModal.action === 'proses') {
      setRows((prev) => prev.map((r) => (targetIds.has(r.id) ? { ...r, lulus: true } : r)));
      showToast('Proses kelulusan KIP Kuliah berhasil dijalankan.');
    } else if (confirmModal.action === 'batalkan') {
      setRows((prev) => prev.map((r) => (targetIds.has(r.id) ? { ...r, lulus: false } : r)));
      showToast('Kelulusan KIP Kuliah berhasil dibatalkan.');
    }
    setSelectedIds([]);
    closeConfirmModal();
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
            <span className="hover:text-slate-700 cursor-pointer">Seleksi</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">KIP Kuliah</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            KIP Kuliah Pendaftar
          </h1>
        </div>

        <KipKuliahFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          prodiDiterimaOptions={SELEKSI_PRODI_DITERIMA_TREE}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            resetOnFilterChange();
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            resetOnFilterChange();
          }}
          prodiDiterimaFilter={prodiDiterimaFilter}
          onProdiDiterimaChange={(val) => {
            setProdiDiterimaFilter(val);
            resetOnFilterChange();
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            resetOnFilterChange();
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            resetOnFilterChange();
          }}
        />

        <KipKuliahTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          aksiRef={aksiRef}
          isAksiOpen={isAksiOpen}
          onToggleAksiMenu={() => setIsAksiOpen((prev) => !prev)}
          onSelectAksiOption={handleSelectAksiOption}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={handleToggleSelectAllPage}
          onToggleSelectRow={handleToggleSelectRow}
          onToggleSingleLulus={handleToggleSingleLulus}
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

      <ModalKonfirmasiSeleksi
        isOpen={confirmModal.isOpen}
        isAnimating={confirmModal.isAnimating}
        title="Konfirmasi"
        message={confirmModal.message}
        onCancel={closeConfirmModal}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
};

export default KipKuliah;

