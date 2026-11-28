import { useState } from 'react';
import { createPortal } from 'react-dom';
import { getTautanList, saveTautanList } from '../../../../data/referensiData';
import { TautanLinkTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/berita/tautan | Komponen UI: src/components/referensi/ */

const TautanLink = () => {
  const [rows, setRows] = useState(() => getTautanList());

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ nama: '', url: '', urutan: '' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ nama: '', url: '', urutan: '' });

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
      saveTautanList(next);
      return next;
    });
  };

  const handleStartAdd = () => {
    const maxUrutan = rows.reduce((max, r) => {
      const n = Number.parseInt(r.urutan, 10);
      return Number.isNaN(n) ? max : Math.max(max, n);
    }, 0);
    setEditingId(null);
    setNewRow({ nama: '', url: '', urutan: String(maxUrutan + 1) });
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const nama = newRow.nama.trim();
    const url = newRow.url.trim();
    const urutan = newRow.urutan.trim();
    if (!nama || !url) {
      showToast('Nama dan URL tautan wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) => [
      ...prev,
      { id: `link-${Date.now()}`, nama, url, urutan: urutan || String(prev.length + 1) },
    ]);
    setIsAdding(false);
    setNewRow({ nama: '', url: '', urutan: '' });
    showToast(`Tautan "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({ nama: row.nama, url: row.url, urutan: row.urutan });
  };

  const handleSaveEdit = () => {
    const nama = editRow.nama.trim();
    const url = editRow.url.trim();
    const urutan = editRow.urutan.trim();
    if (!nama || !url) {
      showToast('Nama dan URL tautan wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, nama, url, urutan: urutan || r.urutan } : r))
    );
    setEditingId(null);
    showToast(`Tautan "${nama}" berhasil diperbarui.`);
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
    showToast(`Tautan "${deleteTarget.nama}" berhasil dihapus.`);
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
            <span className="text-slate-700 font-semibold">Tautan (Link)</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Informasi</h1>
            <span className="text-[15px] text-slate-400 font-light">Tautan Terkait</span>
          </div>
        </div>

        <TautanLinkTableSection
          onStartAdd={handleStartAdd}
          isAdding={isAdding}
          newRow={newRow}
          onNewRowChange={(field, val) => setNewRow((prev) => ({ ...prev, [field]: val }))}
          onSaveAdd={handleSaveAdd}
          onCancelAdd={() => setIsAdding(false)}
          rows={rows}
          editingId={editingId}
          editRow={editRow}
          onEditRowChange={(field, val) => setEditRow((prev) => ({ ...prev, [field]: val }))}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingId(null)}
          onDeleteRow={handleOpenDelete}
        />
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteModalOpen}
        isAnimating={isDeleteModalAnimating}
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus Tautan "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TautanLink;

