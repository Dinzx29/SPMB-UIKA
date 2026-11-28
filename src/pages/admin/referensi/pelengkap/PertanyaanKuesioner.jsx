import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { getKuesionerList, saveKuesionerList } from '../../../../data/referensiData';
import { KuesionerTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pelengkap/pertanyaan-kuesioner | Komponen UI: src/components/referensi/ */

const SEARCH_CATEGORY_OPTIONS = ['-- Semua --', 'Kode', 'Pertanyaan', 'Wajib?', 'Poin'];

const PertanyaanKuesioner = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState(() => getKuesionerList());

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [selectedIds, setSelectedIds] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    message: '',
    targetIds: [],
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveKuesionerList(next);
      return next;
    });
  };

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => {
      const kodeStr = (row.kode || '').toLowerCase();
      const namaStr = `${row.nama || ''}${row.isDefault ? ' [default]' : ''}`.toLowerCase();
      const jenisStr = (row.jenis || '').toLowerCase();
      const wajibStr = row.wajib ? 'ya wajib true 1' : 'tidak non wajib false 0';
      const poinStr = String(row.poin ?? '').toLowerCase();

      if (searchCategory === 'Kode') return kodeStr.includes(q);
      if (searchCategory === 'Pertanyaan') return namaStr.includes(q);
      if (searchCategory === 'Wajib?') return wajibStr.includes(q);
      if (searchCategory === 'Poin') return poinStr.includes(q);
      return (
        kodeStr.includes(q) ||
        namaStr.includes(q) ||
        jenisStr.includes(q) ||
        poinStr.includes(q)
      );
    });
  }, [rows, appliedSearch, searchCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    const maxVisible = 5;
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    let start = Math.max(1, safePage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    const pages = [];
    for (let i = start; i <= end; i += 1) pages.push(i);
    return pages;
  }, [totalPages, safePage]);

  const selectablePageRows = paginatedData.filter((r) => !r.isDefault);
  const isAllPageSelected =
    selectablePageRows.length > 0 && selectablePageRows.every((r) => selectedIds.includes(r.id));

  const handleToggleSelectAllPage = () => {
    if (isAllPageSelected) {
      const pageIdSet = new Set(selectablePageRows.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIdSet.has(id)));
    } else {
      const nextSet = new Set(selectedIds);
      selectablePageRows.forEach((r) => nextSet.add(r.id));
      setSelectedIds(Array.from(nextSet));
    }
  };

  const handleToggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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

  const openConfirmDelete = (targetIds, message) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      message,
      targetIds,
    });
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal({ isOpen: false, isAnimating: false, message: '', targetIds: [] });
    }, 150);
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) {
      showToast('Pilih minimal satu pertanyaan kuesioner yang akan dihapus.', 'warning');
      return;
    }
    openConfirmDelete(
      selectedIds,
      `Apakah anda yakin akan menghapus ${selectedIds.length} pertanyaan kuesioner yang dipilih?`
    );
  };

  const handleDeleteRow = (row) => {
    if (row.isDefault) {
      showToast('Pertanyaan default tidak dapat dihapus.', 'warning');
      return;
    }
    openConfirmDelete(
      [row.id],
      `Apakah anda yakin akan menghapus pertanyaan "${row.nama}"?`
    );
  };

  const handleConfirmDelete = () => {
    const targetSet = new Set(confirmModal.targetIds);
    updateRows((prev) => prev.filter((item) => item.isDefault || !targetSet.has(item.id)));
    setSelectedIds((prev) => prev.filter((id) => !targetSet.has(id)));
    closeConfirmModal();
    showToast(`${confirmModal.targetIds.length} pertanyaan kuesioner berhasil dihapus.`);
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

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD list_pertanyaan */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pelengkap</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Pertanyaan Kuesioner</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kuesioner</h1>
            <span className="text-[14px] text-slate-400 font-normal">Daftar Pertanyaan</span>
          </div>
        </div>

        <KuesionerTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenAdd={() => navigate('/admin/referensi/pelengkap/pertanyaan-kuesioner/tambah')}
          onBulkDelete={handleBulkDelete}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={handleToggleSelectAllPage}
          onToggleSelectRow={handleToggleSelectRow}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          onOpenDetail={(row) =>
            navigate(`/admin/referensi/pelengkap/pertanyaan-kuesioner/detail/${row.id}`)
          }
          onDeleteRow={handleDeleteRow}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          safePage={safePage}
          totalPages={totalPages}
          paginationPages={paginationPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <ModalKonfirmasiReferensi
        isOpen={confirmModal.isOpen}
        isAnimating={confirmModal.isAnimating}
        title="Konfirmasi"
        message={confirmModal.message}
        onClose={closeConfirmModal}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default PertanyaanKuesioner;

