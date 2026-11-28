import { useState } from 'react';
import { createPortal } from 'react-dom';
import { getPenghasilanList, savePenghasilanList } from '../../../../data/referensiData';
import { PenghasilanTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/biodata/penghasilan | Komponen UI: src/components/referensi/ */

const Penghasilan = () => {
  const [rows, setRows] = useState(() => getPenghasilanList());

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ kode: '', nama: '', poinKip: '0' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ kode: '', nama: '', poinKip: '0' });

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
      savePenghasilanList(next);
      return next;
    });
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow({ kode: '', nama: '', poinKip: '0' });
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim();
    const poinNum = Number(newRow.poinKip || 0);
    if (!kode || !nama) {
      showToast('Kode dan Nama Penghasilan wajib diisi.', 'warning');
      return;
    }
    if (Number.isNaN(poinNum)) {
      showToast('Poin KIP Kuliah harus berupa angka valid.', 'warning');
      return;
    }
    if (rows.some((r) => r.kode === kode)) {
      showToast(`Kode penghasilan "${kode}" sudah terdaftar.`, 'warning');
      return;
    }
    updateRows((prev) => [...prev, { id: `png-${Date.now()}`, kode, nama, poinKip: poinNum }]);
    setIsAdding(false);
    setNewRow({ kode: '', nama: '', poinKip: '0' });
    showToast(`Penghasilan "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode || '',
      nama: row.nama || '',
      poinKip: String(row.poinKip ?? 0),
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim();
    const poinNum = Number(editRow.poinKip || 0);
    if (!kode || !nama) {
      showToast('Kode dan Nama Penghasilan wajib diisi.', 'warning');
      return;
    }
    if (Number.isNaN(poinNum)) {
      showToast('Poin KIP Kuliah harus berupa angka valid.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, kode, nama, poinKip: poinNum } : r))
    );
    setEditingId(null);
    showToast(`Data Penghasilan "${nama}" berhasil diperbarui.`);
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
    showToast(`Penghasilan "${deleteTarget.nama}" berhasil dihapus.`);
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_penghasilan */}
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
            <span className="text-slate-700 font-semibold">Penghasilan</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Penghasilan</h1>
        </div>

        <PenghasilanTableSection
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
            ? `Apakah anda yakin akan menghapus Penghasilan "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Penghasilan;

