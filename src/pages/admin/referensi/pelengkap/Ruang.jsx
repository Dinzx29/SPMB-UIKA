import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { getRuangList, saveRuangList } from '../../../../data/referensiData';
import { RuangTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pelengkap/ruang | Komponen UI: src/components/referensi/ */

const SEARCH_CATEGORY_OPTIONS = ['-- Semua --', 'Kode', 'Nama', 'Daya Tampung'];

const Ruang = () => {
  const [rows, setRows] = useState(() => getRuangList());

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ kode: '', nama: '', dayaTampung: '20' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ kode: '', nama: '', dayaTampung: '20' });

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [generateForm, setGenerateForm] = useState({
    prefixKode: '',
    jumlah: '',
    panjangKarakter: '',
    dayaTampung: '',
  });

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteModalAnimating, setIsDeleteModalAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveRuangList(next);
      return next;
    });
  };

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => {
      const kodeStr = (row.kode || '').toLowerCase();
      const namaStr = (row.nama || '').toLowerCase();
      const dtStr = String(row.dayaTampung ?? '').toLowerCase();
      if (searchCategory === 'Kode') return kodeStr.includes(q);
      if (searchCategory === 'Nama') return namaStr.includes(q);
      if (searchCategory === 'Daya Tampung') return dtStr.includes(q);
      return kodeStr.includes(q) || namaStr.includes(q) || dtStr.includes(q);
    });
  }, [rows, appliedSearch, searchCategory]);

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
    setNewRow({ kode: '', nama: '', dayaTampung: '20' });
    setIsAdding(true);
    setCurrentPage(1);
  };

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim();
    const dtNum = Number(newRow.dayaTampung || 0);
    if (!kode || !nama) {
      showToast('Kode dan Nama Ruang wajib diisi.', 'warning');
      return;
    }
    if (Number.isNaN(dtNum) || dtNum <= 0) {
      showToast('Daya Tampung harus berupa angka lebih dari 0.', 'warning');
      return;
    }
    if (rows.some((r) => r.kode.toLowerCase() === kode.toLowerCase())) {
      showToast(`Kode ruang "${kode}" sudah terdaftar.`, 'warning');
      return;
    }
    updateRows((prev) => [{ id: `ruang-${Date.now()}`, kode, nama, dayaTampung: dtNum }, ...prev]);
    setIsAdding(false);
    setNewRow({ kode: '', nama: '', dayaTampung: '20' });
    showToast(`Ruang "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode || '',
      nama: row.nama || '',
      dayaTampung: String(row.dayaTampung ?? 20),
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim();
    const dtNum = Number(editRow.dayaTampung || 0);
    if (!kode || !nama) {
      showToast('Kode dan Nama Ruang wajib diisi.', 'warning');
      return;
    }
    if (Number.isNaN(dtNum) || dtNum <= 0) {
      showToast('Daya Tampung harus berupa angka lebih dari 0.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, kode, nama, dayaTampung: dtNum } : r))
    );
    setEditingId(null);
    showToast(`Data Ruang "${nama}" berhasil diperbarui.`);
  };

  const handleConfirmGenerate = (e) => {
    e.preventDefault();
    const prefix = generateForm.prefixKode.trim();
    const jumlah = Number(generateForm.jumlah);
    const panjangKarakter =
      generateForm.panjangKarakter.trim() === ''
        ? 2
        : Number(generateForm.panjangKarakter);
    const dayaTampung = Number(generateForm.dayaTampung);

    if (!Number.isInteger(jumlah) || jumlah <= 0 || jumlah > 100) {
      showToast('Jumlah Ruang wajib diisi (1 sampai 100).', 'warning');
      return;
    }
    if (!Number.isInteger(panjangKarakter) || panjangKarakter < 1 || panjangKarakter > 10) {
      showToast('Panjang Karakter harus berupa angka antara 1 sampai 10.', 'warning');
      return;
    }
    if (Number.isNaN(dayaTampung) || dayaTampung <= 0) {
      showToast('Daya Tampung wajib diisi dengan angka lebih dari 0.', 'warning');
      return;
    }

    const existingCodes = new Set(rows.map((r) => r.kode.toLowerCase()));
    const matchingNums = rows
      .filter((r) => r.kode.toLowerCase().startsWith(prefix.toLowerCase()))
      .map((r) => {
        const suffix = r.kode.slice(prefix.length);
        return /^\d+$/.test(suffix) ? parseInt(suffix, 10) : NaN;
      })
      .filter((n) => !Number.isNaN(n));

    let nextNum = matchingNums.length > 0 ? Math.max(...matchingNums) + 1 : 1;
    const generated = [];

    for (let i = 0; i < jumlah; i += 1) {
      let kodeStr = `${prefix}${String(nextNum).padStart(panjangKarakter, '0')}`;
      while (existingCodes.has(kodeStr.toLowerCase())) {
        nextNum += 1;
        kodeStr = `${prefix}${String(nextNum).padStart(panjangKarakter, '0')}`;
      }
      existingCodes.add(kodeStr.toLowerCase());
      generated.push({
        id: `ruang-gen-${Date.now()}-${i}`,
        kode: kodeStr,
        nama: `Ruang ${kodeStr}`,
        dayaTampung,
      });
      nextNum += 1;
    }

    updateRows((prev) => [...prev, ...generated]);
    setIsGenerateOpen(false);
    setGenerateForm({
      prefixKode: '',
      jumlah: '',
      panjangKarakter: '',
      dayaTampung: '',
    });
    showToast(`${jumlah} ruangan baru berhasil di-generate.`);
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
    showToast(`Ruang "${deleteTarget.nama}" berhasil dihapus.`);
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

      <div className="max-w-[820px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_ruang */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pelengkap</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Ruang</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Ruang</h1>
        </div>

        <RuangTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenGenerate={() => setIsGenerateOpen(true)}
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

      {/* MODAL GENERATE RUANGAN PERSIS GAMBAR SIAKAD ms_ruang */}
      {isGenerateOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setIsGenerateOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[6px] shadow-2xl w-full max-w-[590px] px-6 py-5 border border-slate-200"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[19px] font-bold text-slate-900 tracking-tight">
                  Generate Ruangan
                </h2>
                <button
                  type="button"
                  onClick={() => setIsGenerateOpen(false)}
                  title="Tutup"
                  className="text-[#1f3d7a] hover:text-slate-900 cursor-pointer p-1 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleConfirmGenerate} className="space-y-4 text-[13px]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                  <label className="sm:w-[175px] font-bold text-[#5c7fb8] shrink-0">
                    Prefix Kode Ruang
                  </label>
                  <input
                    type="text"
                    value={generateForm.prefixKode}
                    onChange={(e) =>
                      setGenerateForm((p) => ({ ...p, prefixKode: e.target.value }))
                    }
                    className="flex-1 h-[36px] border border-slate-300 rounded-xs px-3 text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                  <label className="sm:w-[175px] font-bold text-[#5c7fb8] shrink-0">
                    Jumlah Ruang
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={generateForm.jumlah}
                    onChange={(e) =>
                      setGenerateForm((p) => ({ ...p, jumlah: e.target.value }))
                    }
                    className="w-full sm:w-[170px] h-[36px] border border-slate-300 rounded-xs px-3 text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                  <label className="sm:w-[175px] font-bold text-[#5c7fb8] shrink-0">
                    Panjang Karakter
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={generateForm.panjangKarakter}
                    onChange={(e) =>
                      setGenerateForm((p) => ({ ...p, panjangKarakter: e.target.value }))
                    }
                    className="w-full sm:w-[170px] h-[36px] border border-slate-300 rounded-xs px-3 text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                  <label className="sm:w-[175px] font-bold text-[#5c7fb8] shrink-0">
                    Daya Tampung
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={generateForm.dayaTampung}
                    onChange={(e) =>
                      setGenerateForm((p) => ({ ...p, dayaTampung: e.target.value }))
                    }
                    className="w-full sm:w-[170px] h-[36px] border border-slate-300 rounded-xs px-3 text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                  />
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[38px] rounded-[4px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Generate</span>
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      <ModalKonfirmasiReferensi
        isOpen={isDeleteModalOpen}
        isAnimating={isDeleteModalAnimating}
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus Ruang "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Ruang;

