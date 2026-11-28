import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  getPengumumanList,
  savePengumumanList,
} from '../../../../data/referensiData';
import { PengumumanTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/berita/pengumuman | Komponen UI: src/components/referensi/ */

const SEARCH_CATEGORY_OPTIONS = ['-- Semua --', 'Judul', 'Jenis', 'Tanggal', 'Diposting'];

const PengumumanInformasi = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState(() => getPengumumanList());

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
      savePengumumanList(next);
      return next;
    });
  };

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => {
      const tanggalFull = `${row.tanggal} ${row.waktu}`.toLowerCase();
      if (searchCategory === 'Judul') return row.judul.toLowerCase().includes(q);
      if (searchCategory === 'Jenis') return row.jenis.toLowerCase().includes(q);
      if (searchCategory === 'Tanggal') return tanggalFull.includes(q);
      if (searchCategory === 'Diposting') return row.diposting.toLowerCase().includes(q);
      return (
        row.judul.toLowerCase().includes(q) ||
        row.jenis.toLowerCase().includes(q) ||
        tanggalFull.includes(q) ||
        row.diposting.toLowerCase().includes(q)
      );
    });
  }, [rows, appliedSearch, searchCategory]);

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
    paginatedData.length > 0 && paginatedData.every((r) => selectedIds.includes(r.id));

  const handleToggleSelectAllPage = () => {
    if (isAllPageSelected) {
      const pageIdSet = new Set(paginatedData.map((r) => r.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIdSet.has(id)));
    } else {
      const nextSet = new Set(selectedIds);
      paginatedData.forEach((r) => nextSet.add(r.id));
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

  const handleRequestDeleteSingle = (row) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      message: `Apakah anda yakin akan menghapus berita "${row.judul}"?`,
      targetIds: [row.id],
    });
  };

  const handleRequestBulkDelete = () => {
    if (selectedIds.length === 0) {
      showToast('Pilih minimal satu berita yang akan dihapus.', 'warning');
      return;
    }
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      message: `Apakah anda yakin akan menghapus ${selectedIds.length} berita terpilih?`,
      targetIds: selectedIds,
    });
  };

  const handleCloseConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal({ isOpen: false, isAnimating: false, message: '', targetIds: [] });
    }, 150);
  };

  const handleConfirmDelete = () => {
    const idSet = new Set(confirmModal.targetIds);
    updateRows((prev) => prev.filter((r) => !idSet.has(r.id)));
    setSelectedIds((prev) => prev.filter((id) => !idSet.has(id)));
    showToast(`${confirmModal.targetIds.length} berita berhasil dihapus.`);
    handleCloseConfirmModal();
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
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Berita</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Pengumuman &amp; Informasi</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Berita</h1>
            <span className="text-[15px] text-slate-400 font-light">
              Daftar Pengumuman &amp; Informasi
            </span>
          </div>
        </div>

        <PengumumanTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenAddModal={() => navigate('/admin/referensi/berita/pengumuman/tambah')}
          onBulkDelete={handleRequestBulkDelete}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={handleToggleSelectAllPage}
          onToggleSelectRow={handleToggleSelectRow}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          onOpenDetailModal={(row) =>
            navigate(`/admin/referensi/berita/pengumuman/detail/${row.id}`)
          }
          onDeleteRow={handleRequestDeleteSingle}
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

      <ModalKonfirmasiReferensi
        isOpen={confirmModal.isOpen}
        isAnimating={confirmModal.isAnimating}
        title="Konfirmasi"
        message={confirmModal.message}
        onClose={handleCloseConfirmModal}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default PengumumanInformasi;
