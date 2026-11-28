import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  getKecamatanList,
  saveKecamatanList,
  getKotaByProvinsi,
} from '../../../../data/referensiData';
import {
  useProvinsiOptions,
  useKotaByProvinsiOptions,
} from '../../../../hooks/useReferensi';
import { KecamatanFilterSection } from '../../../../components/referensi/FilterReferensi';
import { KecamatanTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/wilayah/kecamatan | Komponen UI: src/components/referensi/ */

const SEARCH_CATEGORY_OPTIONS = ['-- Semua --', 'Kode', 'Nama'];

const Kecamatan = () => {
  const [allRows, setAllRows] = useState(() => getKecamatanList());

  const provinsiOptions = useProvinsiOptions(null);
  const [provinsiFilter, setProvinsiFilter] = useState('ACEH');
  const kotaOptions = useKotaByProvinsiOptions(provinsiFilter, null);
  const [kotaFilter, setKotaFilter] = useState('KABUPATEN ACEH BARAT');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ kode: '', nama: '' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ kode: '', nama: '' });

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteModalAnimating, setIsDeleteModalAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setAllRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveKecamatanList(next);
      return next;
    });
  };

  const handleProvinsiChange = (nextProv) => {
    setProvinsiFilter(nextProv);
    const nextCities = getKotaByProvinsi(nextProv, null);
    setKotaFilter(nextCities[0] || '');
    setCurrentPage(1);
    setIsAdding(false);
    setEditingId(null);
  };

  const handleKotaChange = (nextKota) => {
    setKotaFilter(nextKota);
    setCurrentPage(1);
    setIsAdding(false);
    setEditingId(null);
  };

  const filteredData = useMemo(() => {
    const byKota = allRows.filter(
      (row) =>
        (row.provinsi || '').toUpperCase() === provinsiFilter.toUpperCase() &&
        (row.kota || '').toUpperCase() === kotaFilter.toUpperCase()
    );
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return byKota;

    return byKota.filter((row) => {
      const kodeStr = (row.kode || '').toLowerCase();
      const namaStr = (row.nama || '').toLowerCase();
      if (searchCategory === 'Kode') return kodeStr.includes(q);
      if (searchCategory === 'Nama') return namaStr.includes(q);
      return kodeStr.includes(q) || namaStr.includes(q);
    });
  }, [allRows, provinsiFilter, kotaFilter, appliedSearch, searchCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    const maxVisible = 4;
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    let start = Math.max(1, safePage - 1);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    const pages = [];
    for (let i = start; i <= end; i += 1) pages.push(i);
    return pages;
  }, [totalPages, safePage]);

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

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow({ kode: '', nama: '' });
    setIsAdding(true);
    setCurrentPage(1);
  };

  const handleSaveAdd = () => {
    if (!provinsiFilter || !kotaFilter) {
      showToast('Pilih Provinsi dan Kota terlebih dahulu.', 'warning');
      return;
    }
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim().toUpperCase();
    if (!kode || !nama) {
      showToast('Kode dan Nama Kecamatan wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) => [
      {
        id: `kec-${Date.now()}`,
        kode,
        provinsi: provinsiFilter,
        kota: kotaFilter,
        nama,
      },
      ...prev,
    ]);
    setIsAdding(false);
    setNewRow({ kode: '', nama: '' });
    showToast(`Kecamatan "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({ kode: row.kode || '', nama: row.nama || '' });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim().toUpperCase();
    if (!kode || !nama) {
      showToast('Kode dan Nama Kecamatan wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, kode, nama } : r))
    );
    setEditingId(null);
    showToast(`Data Kecamatan "${nama}" berhasil diperbarui.`);
  };

  const handleOpenDelete = (row) => {
    setDeleteTarget(row);
    setIsDeleteModalOpen(true);
    setIsDeleteModalAnimating(true);
  };

  const handleCloseDelete = () => {
    setIsDeleteModalAnimating(false);
    setTimeout(() => {
      setIsDeleteModalOpen(false);
      setDeleteTarget(null);
    }, 150);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    updateRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    showToast(`Kecamatan "${deleteTarget.nama}" berhasil dihapus.`);
    handleCloseDelete();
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

      <div className="max-w-[700px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_kecamatan */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Wilayah</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Kecamatan</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kecamatan</h1>
            <span className="text-[15px] text-slate-400 font-light">Daftar Kecamatan</span>
          </div>
        </div>

        {/* FILTER PROVINSI & KOTA */}
        <KecamatanFilterSection
          provinsiOptions={provinsiOptions}
          kotaOptions={kotaOptions}
          provinsiFilter={provinsiFilter}
          onProvinsiChange={handleProvinsiChange}
          kotaFilter={kotaFilter}
          onKotaChange={handleKotaChange}
        />

        {/* TABEL DAFTAR KECAMATAN */}
        <KecamatanTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onStartAdd={handleStartAdd}
          isAdding={isAdding}
          newRow={newRow}
          onNewRowChange={(field, val) => setNewRow((prev) => ({ ...prev, [field]: val }))}
          onSaveAdd={handleSaveAdd}
          onCancelAdd={() => setIsAdding(false)}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          editingId={editingId}
          editRow={editRow}
          onEditRowChange={(field, val) => setEditRow((prev) => ({ ...prev, [field]: val }))}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingId(null)}
          onDeleteRow={handleOpenDelete}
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
        isOpen={isDeleteModalOpen}
        isAnimating={isDeleteModalAnimating}
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus Kecamatan "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Kecamatan;

