import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  SELEKSI_PRODI_OPTIONS,
  SELEKSI_KELOMPOK_UKT_OPTIONS,
  getPeriodeOptions,
  buildInitialUktPendaftarRows,
} from '../../../data/seleksiData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';
import { UktPendaftarFilterSection } from '../../../components/seleksi/FilterSeleksi';
import { UktPendaftarTableSection } from '../../../components/seleksi/TabelSeleksi';
import { ModalKonfirmasiSeleksi } from '../../../components/seleksi/ModalSeleksi';

/** Alamat: /admin/seleksi/ukt-pendaftar | Komponen UI: src/components/seleksi/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'ID Pendaftar',
  'Nama',
  'Prodi Diterima',
  'JumlahDokumen',
  'Nilai',
  'Kelompok UKT',
  'NIK / No. KTP',
];

const ACTION_MESSAGES = {
  generate: 'Apakah anda yakin akan generate UKT semua pendaftar?',
  batal: 'Apakah anda yakin akan membatalkan UKT semua pendaftar?',
  validasi: 'Apakah anda yakin akan memvalidasi UKT semua pendaftar?',
  'batal-validasi': 'Apakah anda yakin akan membatalkan validasi UKT semua pendaftar?',
};

const UktPendaftar = () => {
  const [rows, setRows] = useState(() => buildInitialUktPendaftarRows());

  // Default persis gambar SIAKAD: 2027 Genap + SBMPTN + D4 - Perbankan dan Keuangan Digital + Gelombang 1 + Reguler + -- Semua Kelompok UKT -- -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2027 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [prodiFilter, setProdiFilter] = useState(SELEKSI_PRODI_OPTIONS[0]);
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const [kelompokUktFilter, setKelompokUktFilter] = useState('-- Semua Kelompok UKT --');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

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

  const periodeOptions = useMemo(() => getPeriodeOptions(), []);
  const kelompokChoiceOptions = useMemo(
    () => SELEKSI_KELOMPOK_UKT_OPTIONS.filter((opt) => opt !== '-- Semua Kelompok UKT --'),
    []
  );

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    return rows.filter((row) => {
      if (row.periode !== periodeFilter) return false;
      if (row.jalur !== jalurFilter) return false;
      if (row.gelombang !== gelombangFilter) return false;
      if (row.sistemKuliah !== sistemKuliahFilter) return false;
      if (
        prodiFilter !== '-- Semua Program Studi --' &&
        row.prodiDiterima.toLowerCase() !== prodiFilter.toLowerCase()
      ) {
        return false;
      }
      if (
        kelompokUktFilter !== '-- Semua Kelompok UKT --' &&
        row.kelompokUkt !== kelompokUktFilter
      ) {
        return false;
      }

      if (!q) return true;
      if (searchCategory === 'ID Pendaftar') return row.idPendaftar.toLowerCase().includes(q);
      if (searchCategory === 'Nama') return row.nama.toLowerCase().includes(q);
      if (searchCategory === 'Prodi Diterima') return row.prodiDiterima.toLowerCase().includes(q);
      if (searchCategory === 'JumlahDokumen') return String(row.jumlahDokumen).includes(q);
      if (searchCategory === 'Nilai') return String(row.nilai).includes(q);
      if (searchCategory === 'Kelompok UKT') return row.kelompokUkt.toLowerCase().includes(q);
      if (searchCategory === 'NIK / No. KTP') return (row.nik || '').toLowerCase().includes(q);
      return (
        row.idPendaftar.toLowerCase().includes(q) ||
        row.nama.toLowerCase().includes(q) ||
        row.prodiDiterima.toLowerCase().includes(q) ||
        String(row.jumlahDokumen).includes(q) ||
        String(row.nilai).includes(q) ||
        row.kelompokUkt.toLowerCase().includes(q) ||
        (row.nik || '').toLowerCase().includes(q)
      );
    });
  }, [
    rows,
    periodeFilter,
    jalurFilter,
    gelombangFilter,
    sistemKuliahFilter,
    prodiFilter,
    kelompokUktFilter,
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

  const handleUpdateRowKelompok = (rowId, kelompokUkt) => {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, kelompokUkt } : r)));
    showToast('Kelompok UKT pendaftar diperbarui.');
  };

  const handleToggleRowValid = (rowId) => {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, valid: !r.valid } : r)));
    showToast('Status validasi UKT pendaftar diperbarui.');
  };

  const openActionModal = (action) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      action,
      message: ACTION_MESSAGES[action] || 'Apakah anda yakin melanjutkan aksi ini?',
    });
  };

  const closeActionModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal((prev) => ({ ...prev, isOpen: false, action: null }));
    }, 150);
  };

  const handleConfirmAction = () => {
    const targetIds = new Set(filteredData.map((r) => r.id));
    if (confirmModal.action === 'generate') {
      setRows((prev) =>
        prev.map((r) =>
          targetIds.has(r.id) ? { ...r, kelompokUkt: r.kelompokUkt || 'Kelompok 1 (Reguler)' } : r
        )
      );
      showToast('Generate UKT pendaftar berhasil diproses.');
    } else if (confirmModal.action === 'batal') {
      setRows((prev) =>
        prev.map((r) => (targetIds.has(r.id) ? { ...r, kelompokUkt: '', valid: false } : r))
      );
      showToast('UKT pendaftar berhasil dibatalkan.');
    } else if (confirmModal.action === 'validasi') {
      setRows((prev) => prev.map((r) => (targetIds.has(r.id) ? { ...r, valid: true } : r)));
      showToast('Validasi UKT pendaftar berhasil diproses.');
    } else if (confirmModal.action === 'batal-validasi') {
      setRows((prev) => prev.map((r) => (targetIds.has(r.id) ? { ...r, valid: false } : r)));
      showToast('Validasi UKT pendaftar berhasil dibatalkan.');
    }
    closeActionModal();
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
            <span className="text-slate-700 font-semibold">UKT Pendaftar</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">UKT Pendaftar</h1>
        </div>

        <UktPendaftarFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          prodiOptions={SELEKSI_PRODI_OPTIONS}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          kelompokUktOptions={SELEKSI_KELOMPOK_UKT_OPTIONS}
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
          kelompokUktFilter={kelompokUktFilter}
          onKelompokUktChange={(val) => {
            setKelompokUktFilter(val);
            setCurrentPage(1);
          }}
        />

        <UktPendaftarTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenActionModal={openActionModal}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          kelompokChoiceOptions={kelompokChoiceOptions}
          onUpdateRowKelompok={handleUpdateRowKelompok}
          onToggleRowValid={handleToggleRowValid}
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
        onCancel={closeActionModal}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
};

export default UktPendaftar;

