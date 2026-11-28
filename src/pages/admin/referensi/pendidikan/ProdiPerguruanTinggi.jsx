import { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  getPerguruanTinggiList,
  PERGURUAN_TINGGI_STORAGE_KEY,
  PERGURUAN_TINGGI_UPDATED_EVENT,
  PRODI_PT_JENJANG_OPTIONS,
  getProdiPtList,
  saveProdiPtList,
} from '../../../../data/referensiData';
import { ProdiPerguruanTinggiFilterSection } from '../../../../components/referensi/FilterReferensi';
import { ProdiPerguruanTinggiTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pendidikan/prodi-perguruan-tinggi | Komponen UI: src/components/referensi/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'Kode',
  'Nama Prodi',
  'Jenjang',
  'Alamat',
  'No Telp.',
];

const createEmptyRow = (selectedPt = null) => ({
  kode: '',
  nama: '',
  jenjang: 'Diploma 1',
  alamat: selectedPt?.alamat || '',
  noTelp: selectedPt?.noTelp || '',
});

const ProdiPerguruanTinggi = () => {
  const [ptList, setPtList] = useState(() => getPerguruanTinggiList());
  const [allRows, setAllRows] = useState(() => getProdiPtList());

  // Default kosong persis gambar SIAKAD ms_universitasprodi -> tampil "Data kosong" sampai Perguruan Tinggi dipilih
  const [selectedPt, setSelectedPt] = useState(null);
  const [ptQuery, setPtQuery] = useState('');
  const [isPtDropdownOpen, setIsPtDropdownOpen] = useState(false);

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState(() => createEmptyRow(null));

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState(() => createEmptyRow(null));

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteModalAnimating, setIsDeleteModalAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  // Sinkronisasi daftar Perguruan Tinggi secara real-time jika ditambah/ubah di menu Perguruan Tinggi
  useEffect(() => {
    const syncPt = () => setPtList(getPerguruanTinggiList());
    const handleStorage = (e) => {
      if (!e.key || e.key === PERGURUAN_TINGGI_STORAGE_KEY) syncPt();
    };
    window.addEventListener(PERGURUAN_TINGGI_UPDATED_EVENT, syncPt);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PERGURUAN_TINGGI_UPDATED_EVENT, syncPt);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setAllRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveProdiPtList(next);
      return next;
    });
  };

  const ptSuggestions = useMemo(() => {
    const q = ptQuery.trim().toLowerCase();
    if (!q) return ptList.slice(0, 12);
    return ptList
      .filter(
        (pt) =>
          (pt.kode || '').toLowerCase().includes(q) ||
          (pt.nama || '').toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [ptList, ptQuery]);

  const handleSelectPt = (pt) => {
    setSelectedPt(pt);
    setPtQuery(`${pt.kode} - ${pt.nama}`);
    setIsPtDropdownOpen(false);
    setCurrentPage(1);
    setEditingId(null);
  };

  const handleClearPt = () => {
    setSelectedPt(null);
    setPtQuery('');
    setCurrentPage(1);
    setEditingId(null);
  };

  const handlePtQueryChange = (val) => {
    setPtQuery(val);
    setIsPtDropdownOpen(true);
    if (!val.trim()) {
      setSelectedPt(null);
    }
  };

  const filteredData = useMemo(() => {
    if (!selectedPt) return [];
    const byPt = allRows.filter(
      (row) => row.ptId === selectedPt.id || row.ptId === selectedPt.kode
    );
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return byPt;

    return byPt.filter((row) => {
      const kodeStr = (row.kode || '').toLowerCase();
      const namaStr = (row.nama || '').toLowerCase();
      const jenjangStr = (row.jenjang || '').toLowerCase();
      const alamatStr = (row.alamat || '').toLowerCase();
      const telpStr = (row.noTelp || '').toLowerCase();

      if (searchCategory === 'Kode') return kodeStr.includes(q);
      if (searchCategory === 'Nama Prodi') return namaStr.includes(q);
      if (searchCategory === 'Jenjang') return jenjangStr.includes(q);
      if (searchCategory === 'Alamat') return alamatStr.includes(q);
      if (searchCategory === 'No Telp.') return telpStr.includes(q);

      return (
        kodeStr.includes(q) ||
        namaStr.includes(q) ||
        jenjangStr.includes(q) ||
        alamatStr.includes(q) ||
        telpStr.includes(q)
      );
    });
  }, [allRows, selectedPt, appliedSearch, searchCategory]);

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
    setNewRow(createEmptyRow(selectedPt));
    setIsAdding(true);
    setCurrentPage(1);
  };

  const handleSaveAdd = () => {
    if (!selectedPt) {
      showToast('Pilih Perguruan Tinggi terlebih dahulu sebelum menyimpan prodi.', 'warning');
      return;
    }
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Prodi wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) => [
      {
        id: `prodipt-${Date.now()}`,
        ptId: selectedPt.id,
        ptNama: selectedPt.nama,
        kode,
        nama,
        jenjang: newRow.jenjang || 'Diploma 1',
        alamat: newRow.alamat.trim(),
        noTelp: newRow.noTelp.trim(),
      },
      ...prev,
    ]);
    setIsAdding(false);
    setNewRow(createEmptyRow(selectedPt));
    showToast(`Prodi "${nama}" berhasil ditambahkan pada ${selectedPt.nama}.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode || '',
      nama: row.nama || '',
      jenjang: row.jenjang || 'Diploma 1',
      alamat: row.alamat || '',
      noTelp: row.noTelp || '',
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Prodi wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) =>
        r.id === editingId
          ? {
              ...r,
              kode,
              nama,
              jenjang: editRow.jenjang || 'Diploma 1',
              alamat: editRow.alamat.trim(),
              noTelp: editRow.noTelp.trim(),
            }
          : r
      )
    );
    setEditingId(null);
    showToast(`Data Prodi "${nama}" berhasil diperbarui.`);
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
    showToast(`Prodi "${deleteTarget.nama}" berhasil dihapus.`);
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

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_universitasprodi */}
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
            <span className="text-slate-700 font-semibold">Prodi Perguruan Tinggi</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Prodi Perguruan Tinggi
          </h1>
        </div>

        {/* FILTER AUTOCOMPLETE PERGURUAN TINGGI */}
        <ProdiPerguruanTinggiFilterSection
          ptQuery={ptQuery}
          onPtQueryChange={handlePtQueryChange}
          isPtDropdownOpen={isPtDropdownOpen}
          onPtFocus={() => setIsPtDropdownOpen(true)}
          onPtBlur={() => setTimeout(() => setIsPtDropdownOpen(false), 160)}
          ptSuggestions={ptSuggestions}
          selectedPt={selectedPt}
          onSelectPt={handleSelectPt}
          onClearPt={handleClearPt}
        />

        {/* TABEL PRODI PERGURUAN TINGGI */}
        <ProdiPerguruanTinggiTableSection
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
          jenjangOptions={PRODI_PT_JENJANG_OPTIONS}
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
            ? `Apakah anda yakin akan menghapus Prodi "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default ProdiPerguruanTinggi;

