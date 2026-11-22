import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  SELEKSI_STATUS_DOKUMEN_OPTIONS,
  getPeriodeOptions,
  buildInitialSyaratSeleksiRows,
} from '../../../data/seleksiData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';
import { SyaratSeleksiFilterSection } from '../../../components/seleksi/FilterSeleksi';
import { SyaratSeleksiTableSection } from '../../../components/seleksi/TabelSeleksi';
import { ModalKonfirmasiSeleksi } from '../../../components/seleksi/ModalSeleksi';

/** Alamat: /admin/seleksi/syarat | Komponen UI: src/components/seleksi/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'Pendaftar',
  'Syarat',
  'Dokumen',
  'Keterangan',
  'Status',
];

const SyaratSeleksiPage = () => {
  const [rows, setRows] = useState(() => buildInitialSyaratSeleksiRows());

  // Default persis gambar SIAKAD: 2026 Ganjil + SBMPTN + Jenis Syarat kosong + -- Semua Status -- + Gelombang 1 + Reguler + Syarat kosong -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2026 Ganjil');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [jenisSyaratFilter, setJenisSyaratFilter] = useState('');
  const [statusDokumenFilter, setStatusDokumenFilter] = useState('-- Semua Status --');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const [syaratFilter, setSyaratFilter] = useState('');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    keterangan: '',
    status: 'Sesuai',
    poinPilihan: 0,
  });

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    mode: null,
    message: '',
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => getPeriodeOptions(), []);

  const baseComboRows = useMemo(
    () =>
      rows.filter(
        (r) =>
          r.periode === periodeFilter &&
          r.jalur === jalurFilter &&
          r.gelombang === gelombangFilter &&
          r.sistemKuliah === sistemKuliahFilter
      ),
    [rows, periodeFilter, jalurFilter, gelombangFilter, sistemKuliahFilter]
  );

  const jenisSyaratOptions = useMemo(
    () => Array.from(new Set(baseComboRows.map((r) => r.jenisSyarat))),
    [baseComboRows]
  );

  const syaratOptions = useMemo(() => {
    const source = jenisSyaratFilter
      ? baseComboRows.filter((r) => r.jenisSyarat === jenisSyaratFilter)
      : baseComboRows;
    return Array.from(new Set(source.map((r) => r.syarat)));
  }, [baseComboRows, jenisSyaratFilter]);

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    return baseComboRows.filter((row) => {
      if (jenisSyaratFilter && row.jenisSyarat !== jenisSyaratFilter) return false;
      if (syaratFilter && row.syarat !== syaratFilter) return false;
      if (
        statusDokumenFilter !== '-- Semua Status --' &&
        row.status !== statusDokumenFilter
      ) {
        return false;
      }

      if (!q) return true;
      if (searchCategory === 'Pendaftar') return row.pendaftar.toLowerCase().includes(q);
      if (searchCategory === 'Syarat') return row.syarat.toLowerCase().includes(q);
      if (searchCategory === 'Dokumen') return row.dokumen.toLowerCase().includes(q);
      if (searchCategory === 'Keterangan') return row.keterangan.toLowerCase().includes(q);
      if (searchCategory === 'Status') return row.status.toLowerCase().includes(q);
      return (
        row.pendaftar.toLowerCase().includes(q) ||
        row.syarat.toLowerCase().includes(q) ||
        row.dokumen.toLowerCase().includes(q) ||
        row.keterangan.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q)
      );
    });
  }, [
    baseComboRows,
    jenisSyaratFilter,
    syaratFilter,
    statusDokumenFilter,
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

  const resetOnFilterChange = () => {
    setEditingRowId(null);
    setCurrentPage(1);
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

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      keterangan: row.keterangan === '-' ? '' : row.keterangan,
      status: row.status,
      poinPilihan: row.poinPilihan,
    });
  };

  const handleSaveEdit = (rowId) => {
    const poinPilihan = Math.max(0, Number(editDraft.poinPilihan) || 0);
    setRows((prev) =>
      prev.map((r) =>
        r.id === rowId
          ? {
              ...r,
              keterangan: editDraft.keterangan.trim() || '-',
              status: editDraft.status,
              poinPilihan,
              nilai: editDraft.status === 'Sesuai' ? r.poinSyarat * poinPilihan : null,
            }
          : r
      )
    );
    setEditingRowId(null);
    showToast('Data syarat seleksi pendaftar berhasil diperbarui.');
  };

  const openConfirmModal = (mode) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      mode,
      message:
        mode === 'generate'
          ? 'Apakah anda yakin akan generate nilai semua pendaftar?'
          : 'Apakah anda yakin akan membatalkan nilai semua pendaftar?',
    });
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal((prev) => ({ ...prev, isOpen: false, mode: null }));
    }, 150);
  };

  const handleConfirmAction = () => {
    const targetIds = new Set(filteredData.map((r) => r.id));
    if (confirmModal.mode === 'generate') {
      setRows((prev) =>
        prev.map((r) =>
          targetIds.has(r.id) ? { ...r, nilai: r.poinSyarat * (r.poinPilihan || 1) } : r
        )
      );
      closeConfirmModal();
      showToast('Generate nilai semua pendaftar berhasil diproses.');
    } else if (confirmModal.mode === 'batal') {
      setRows((prev) =>
        prev.map((r) => (targetIds.has(r.id) ? { ...r, nilai: null } : r))
      );
      closeConfirmModal();
      showToast('Nilai semua pendaftar berhasil dibatalkan.');
    }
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
            <span className="text-slate-700 font-semibold">Syarat Seleksi</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Syarat Seleksi</h1>
        </div>

        <SyaratSeleksiFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          jenisSyaratOptions={jenisSyaratOptions}
          statusDokumenOptions={SELEKSI_STATUS_DOKUMEN_OPTIONS}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          syaratOptions={syaratOptions}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setJenisSyaratFilter('');
            setSyaratFilter('');
            resetOnFilterChange();
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setJenisSyaratFilter('');
            setSyaratFilter('');
            resetOnFilterChange();
          }}
          jenisSyaratFilter={jenisSyaratFilter}
          onJenisSyaratChange={(val) => {
            setJenisSyaratFilter(val);
            setSyaratFilter('');
            resetOnFilterChange();
          }}
          statusDokumenFilter={statusDokumenFilter}
          onStatusDokumenChange={(val) => {
            setStatusDokumenFilter(val);
            resetOnFilterChange();
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setJenisSyaratFilter('');
            setSyaratFilter('');
            resetOnFilterChange();
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setJenisSyaratFilter('');
            setSyaratFilter('');
            resetOnFilterChange();
          }}
          syaratFilter={syaratFilter}
          onSyaratChange={(val) => {
            setSyaratFilter(val);
            resetOnFilterChange();
          }}
        />

        <SyaratSeleksiTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenGenerateModal={() => openConfirmModal('generate')}
          onOpenBatalModal={() => openConfirmModal('batal')}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          editingRowId={editingRowId}
          editDraft={editDraft}
          setEditDraft={setEditDraft}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingRowId(null)}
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

export default SyaratSeleksiPage;

