import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  JENJANG_PENDIDIKAN_OPTIONS,
  getJenisInstitusiList,
  saveJenisInstitusiList,
} from '../../../../data/referensiData';
import { JenisInstitusiFilterSection } from '../../../../components/referensi/FilterReferensi';
import { JenisInstitusiTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pendidikan/jenis-institusi | Komponen UI: src/components/referensi/ */

const JenisInstitusi = () => {
  const [allRows, setAllRows] = useState(() => getJenisInstitusiList());
  const [jenjangFilter, setJenjangFilter] = useState('Diploma 1');

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({ nama: '' });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ nama: '' });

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
      saveJenisInstitusiList(next);
      return next;
    });
  };

  const filteredRows = useMemo(
    () => allRows.filter((row) => row.jenjang === jenjangFilter),
    [allRows, jenjangFilter]
  );

  const handleJenjangChange = (val) => {
    setJenjangFilter(val);
    setIsAdding(false);
    setEditingId(null);
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow({ nama: '' });
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const nama = newRow.nama.trim();
    if (!nama) {
      showToast('Nama Jenis Institusi wajib diisi.', 'warning');
      return;
    }
    const isDuplicate = filteredRows.some(
      (r) => r.nama.toLowerCase() === nama.toLowerCase()
    );
    if (isDuplicate) {
      showToast(`Jenis Institusi "${nama}" sudah ada pada jenjang ${jenjangFilter}.`, 'warning');
      return;
    }
    updateRows((prev) => [
      { id: `jins-${Date.now()}`, jenjang: jenjangFilter, nama },
      ...prev,
    ]);
    setIsAdding(false);
    setNewRow({ nama: '' });
    showToast(`Jenis Institusi "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({ nama: row.nama || '' });
  };

  const handleSaveEdit = () => {
    const nama = editRow.nama.trim();
    if (!nama) {
      showToast('Nama Jenis Institusi wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, nama } : r))
    );
    setEditingId(null);
    showToast(`Data Jenis Institusi "${nama}" berhasil diperbarui.`);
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
    showToast(`Jenis Institusi "${deleteTarget.nama}" berhasil dihapus.`);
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR SIAKAD ms_jenisinstitusi */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pendidikan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Jenis Institusi</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Referensi</h1>
            <span className="text-[15px] text-slate-400 font-light">Daftar Jenis Institusi</span>
          </div>
        </div>

        {/* FILTER JENJANG PENDIDIKAN */}
        <JenisInstitusiFilterSection
          jenjangOptions={JENJANG_PENDIDIKAN_OPTIONS}
          jenjangFilter={jenjangFilter}
          onJenjangChange={handleJenjangChange}
        />

        {/* TABEL DAFTAR JENIS INSTITUSI */}
        <JenisInstitusiTableSection
          onStartAdd={handleStartAdd}
          isAdding={isAdding}
          newRow={newRow}
          onNewRowChange={(field, val) => setNewRow((prev) => ({ ...prev, [field]: val }))}
          onSaveAdd={handleSaveAdd}
          onCancelAdd={() => setIsAdding(false)}
          rows={filteredRows}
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
            ? `Apakah anda yakin akan menghapus Jenis Institusi "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default JenisInstitusi;

