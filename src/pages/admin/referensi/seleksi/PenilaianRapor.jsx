import { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  getPenilaianRaporList,
  savePenilaianRaporList,
  PENILAIAN_RAPOR_JENIS_OPTIONS,
  PENILAIAN_RAPOR_DEFAULT_KETERANGAN,
} from '../../../../data/referensiData';
import { useMataPelajaranOptions } from '../../../../hooks/useReferensi';
import { PenilaianRaporTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/seleksi/penilaian-rapor | Komponen UI: src/components/referensi/ */

const createEmptyRow = () => ({
  kode: '',
  nama: '',
  penilaian: 'Nilai Rata-rata',
  mataPelajaran: '',
  keterangan: PENILAIAN_RAPOR_DEFAULT_KETERANGAN['Nilai Rata-rata'],
});

const PenilaianRapor = () => {
  const [rows, setRows] = useState(() => getPenilaianRaporList());
  const mataPelajaranOptions = useMataPelajaranOptions();

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState(createEmptyRow);

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState(createEmptyRow);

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
      savePenilaianRaporList(next);
      return next;
    });
  };

  const handleRowFieldChange = (setter) => (field, val) => {
    setter((prev) => {
      if (field === 'penilaian') {
        const defaultValues = Object.values(PENILAIAN_RAPOR_DEFAULT_KETERANGAN);
        const shouldAutoFill =
          !prev.keterangan.trim() || defaultValues.includes(prev.keterangan.trim());
        return {
          ...prev,
          penilaian: val,
          keterangan: shouldAutoFill
            ? PENILAIAN_RAPOR_DEFAULT_KETERANGAN[val] || ''
            : prev.keterangan,
        };
      }
      return { ...prev, [field]: val };
    });
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow(createEmptyRow());
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Penilaian wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) => [
      {
        id: `pen-${Date.now()}`,
        kode,
        nama,
        penilaian: newRow.penilaian || 'Nilai Rata-rata',
        mataPelajaran: newRow.mataPelajaran || '',
        keterangan: newRow.keterangan.trim(),
      },
      ...prev,
    ]);
    setIsAdding(false);
    setNewRow(createEmptyRow());
    showToast(`Penilaian Rapor "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode || '',
      nama: row.nama || '',
      penilaian: row.penilaian || 'Nilai Rata-rata',
      mataPelajaran: row.mataPelajaran || '',
      keterangan: row.keterangan || '',
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Penilaian wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) =>
        r.id === editingId
          ? {
              ...r,
              kode,
              nama,
              penilaian: editRow.penilaian || 'Nilai Rata-rata',
              mataPelajaran: editRow.mataPelajaran || '',
              keterangan: editRow.keterangan.trim(),
            }
          : r
      )
    );
    setEditingId(null);
    showToast(`Data Penilaian Rapor "${nama}" berhasil diperbarui.`);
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
    showToast(`Penilaian Rapor "${deleteTarget.nama}" berhasil dihapus.`);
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_penilaian */}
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
            <span className="text-slate-700 font-semibold">Penilaian Rapor</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Penilaian Rapor
          </h1>
        </div>

        <PenilaianRaporTableSection
          onStartAdd={handleStartAdd}
          isAdding={isAdding}
          newRow={newRow}
          onNewRowChange={handleRowFieldChange(setNewRow)}
          onSaveAdd={handleSaveAdd}
          onCancelAdd={() => setIsAdding(false)}
          rows={rows}
          editingId={editingId}
          editRow={editRow}
          onEditRowChange={handleRowFieldChange(setEditRow)}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingId(null)}
          onDeleteRow={handleOpenDelete}
          jenisPenilaianOptions={PENILAIAN_RAPOR_JENIS_OPTIONS}
          mataPelajaranOptions={mataPelajaranOptions}
        />
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteModalOpen}
        isAnimating={isDeleteModalAnimating}
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus Penilaian Rapor "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default PenilaianRapor;

