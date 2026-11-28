import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  getSekolahList,
  saveSekolahList,
} from '../../../../data/referensiData';
import { useProvinsiOptions, useKotaByProvinsiOptions } from '../../../../hooks/useReferensi';
import { SekolahFilterSection } from '../../../../components/referensi/FilterReferensi';
import { SekolahTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pendidikan/sekolah | Komponen UI: src/components/referensi/ */

const SEARCH_CATEGORY_OPTIONS = ['-- Semua --', 'NPSN', 'Nama Sekolah', 'Kota / Kabupaten', 'Provinsi'];
const ALL_PROVINSI_LABEL = '-- Semua Provinsi --';
const ALL_KOTA_LABEL = '-- Semua Kota / Kabupaten --';

const Sekolah = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState(() => getSekolahList());

  const provinsiOptions = useProvinsiOptions(ALL_PROVINSI_LABEL);
  const [provinsiFilter, setProvinsiFilter] = useState(ALL_PROVINSI_LABEL);
  const [kotaFilter, setKotaFilter] = useState(ALL_KOTA_LABEL);

  const kotaOptions = useKotaByProvinsiOptions(provinsiFilter, ALL_KOTA_LABEL);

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
      saveSekolahList(next);
      return next;
    });
  };

  const handleProvinsiChange = (val) => {
    setProvinsiFilter(val);
    setKotaFilter(ALL_KOTA_LABEL);
    setCurrentPage(1);
  };

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    return rows.filter((row) => {
      if (provinsiFilter !== ALL_PROVINSI_LABEL && (row.provinsi || '') !== provinsiFilter) {
        return false;
      }
      if (kotaFilter !== ALL_KOTA_LABEL && (row.kota || '') !== kotaFilter) {
        return false;
      }
      if (!q) return true;

      const npsnStr = (row.npsn || '').toLowerCase();
      const namaStr = (row.nama || '').toLowerCase();
      const kotaStr = (row.kota || '').toLowerCase();
      const provStr = (row.provinsi || '').toLowerCase();

      if (searchCategory === 'NPSN') return npsnStr.includes(q);
      if (searchCategory === 'Nama Sekolah') return namaStr.includes(q);
      if (searchCategory === 'Kota / Kabupaten') return kotaStr.includes(q);
      if (searchCategory === 'Provinsi') return provStr.includes(q);
      return (
        npsnStr.includes(q) ||
        namaStr.includes(q) ||
        kotaStr.includes(q) ||
        provStr.includes(q)
      );
    });
  }, [rows, provinsiFilter, kotaFilter, appliedSearch, searchCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    const maxVisible = 6;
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
      showToast('Pilih minimal satu sekolah yang akan dihapus.', 'warning');
      return;
    }
    openConfirmDelete(
      selectedIds,
      `Apakah anda yakin akan menghapus ${selectedIds.length} data sekolah yang dipilih?`
    );
  };

  const handleDeleteRow = (row) => {
    openConfirmDelete(
      [row.id],
      `Apakah anda yakin akan menghapus sekolah "${row.nama}"?`
    );
  };

  const handleConfirmDelete = () => {
    const targetSet = new Set(confirmModal.targetIds);
    updateRows((prev) => prev.filter((item) => !targetSet.has(item.id)));
    setSelectedIds((prev) => prev.filter((id) => !targetSet.has(id)));
    closeConfirmModal();
    showToast(`${confirmModal.targetIds.length} data sekolah berhasil dihapus.`);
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD list_sekolah */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pendidikan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Sekolah</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Sekolah</h1>
            <span className="text-[15px] text-slate-400 font-light">Daftar Sekolah</span>
          </div>
        </div>

        {/* FILTER PROVINSI & KOTA / KABUPATEN */}
        <SekolahFilterSection
          provinsiOptions={provinsiOptions}
          kotaOptions={kotaOptions}
          provinsiFilter={provinsiFilter}
          onProvinsiChange={handleProvinsiChange}
          kotaFilter={kotaFilter}
          onKotaChange={(val) => {
            setKotaFilter(val);
            setCurrentPage(1);
          }}
        />

        {/* TABEL DAFTAR SEKOLAH */}
        <SekolahTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenAdd={() => navigate('/admin/referensi/pendidikan/sekolah/tambah')}
          onBulkDelete={handleBulkDelete}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={handleToggleSelectAllPage}
          onToggleSelectRow={handleToggleSelectRow}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          onOpenDetail={(row) => navigate(`/admin/referensi/pendidikan/sekolah/detail/${row.id}`)}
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

export default Sekolah;

