import { useState } from 'react';
import { createPortal } from 'react-dom';
import { getJasAlmamaterList, saveJasAlmamaterList } from '../../../../data/referensiData';
import { JasAlmamaterTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/biodata/jas-almamater | Komponen UI: src/components/referensi/ */

const JasAlmamater = () => {
  const [rows, setRows] = useState(() => getJasAlmamaterList());

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ kode: '', nama: '' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ kode: '', nama: '' });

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
      saveJasAlmamaterList(next);
      return next;
    });
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow({ kode: '', nama: '' });
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim().toUpperCase();
    const nama = newRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Ukuran Jas Almamater wajib diisi.', 'warning');
      return;
    }
    if (rows.some((r) => r.kode.toUpperCase() === kode)) {
      showToast(`Kode Jas Almamater "${kode}" sudah terdaftar.`, 'warning');
      return;
    }
    updateRows((prev) => [...prev, { id: `jas-${Date.now()}`, kode, nama }]);
    setIsAdding(false);
    setNewRow({ kode: '', nama: '' });
    showToast(`Jas Almamater "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({ kode: row.kode || '', nama: row.nama || '' });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim().toUpperCase();
    const nama = editRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Ukuran Jas Almamater wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, kode, nama } : r))
    );
    setEditingId(null);
    showToast(`Data Jas Almamater "${nama}" berhasil diperbarui.`);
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
    showToast(`Jas Almamater "${deleteTarget.nama}" berhasil dihapus.`);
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

      <div className="max-w-[660px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_almamater */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Biodata</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Jas Almamater</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Jas Almamater</h1>
        </div>

        <JasAlmamaterTableSection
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
            ? `Apakah anda yakin akan menghapus Jas Almamater "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default JasAlmamater;

