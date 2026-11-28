import { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  getMataPelajaranList,
  saveMataPelajaranList,
} from '../../../../data/referensiData';
import { MataPelajaranTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/seleksi/mata-pelajaran | Komponen UI: src/components/referensi/ */

const MataPelajaran = () => {
  const [rows, setRows] = useState(() => getMataPelajaranList());

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ nama: '', minLulus: '' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ nama: '', minLulus: '' });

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
      saveMataPelajaranList(next);
      return next;
    });
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow({ nama: '', minLulus: '' });
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const nama = newRow.nama.trim();
    const minLulus = String(newRow.minLulus ?? '').trim();
    if (!nama) {
      showToast('Nama Mata Pelajaran wajib diisi.', 'warning');
      return;
    }
    if (minLulus !== '' && Number.isNaN(Number(minLulus))) {
      showToast('Min. Lulus harus berupa angka valid.', 'warning');
      return;
    }
    updateRows((prev) => [{ id: `mapel-${Date.now()}`, nama, minLulus }, ...prev]);
    setIsAdding(false);
    setNewRow({ nama: '', minLulus: '' });
    showToast(`Mata Pelajaran "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      nama: row.nama || '',
      minLulus: row.minLulus !== null && row.minLulus !== undefined ? String(row.minLulus) : '',
    });
  };

  const handleSaveEdit = () => {
    const nama = editRow.nama.trim();
    const minLulus = String(editRow.minLulus ?? '').trim();
    if (!nama) {
      showToast('Nama Mata Pelajaran wajib diisi.', 'warning');
      return;
    }
    if (minLulus !== '' && Number.isNaN(Number(minLulus))) {
      showToast('Min. Lulus harus berupa angka valid.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, nama, minLulus } : r))
    );
    setEditingId(null);
    showToast(`Data Mata Pelajaran "${nama}" berhasil diperbarui.`);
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
    showToast(`Mata Pelajaran "${deleteTarget.nama}" berhasil dihapus.`);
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_mapel */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Seleksi</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Mata Pelajaran</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Mata Pelajaran
          </h1>
        </div>

        <MataPelajaranTableSection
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
            ? `Apakah anda yakin akan menghapus Mata Pelajaran "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default MataPelajaran;

