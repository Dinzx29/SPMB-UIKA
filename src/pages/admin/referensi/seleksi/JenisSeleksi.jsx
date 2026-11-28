import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  getJenisSeleksiList,
  saveJenisSeleksiList,
} from '../../../../data/referensiData';
import { JenisSeleksiTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/seleksi/jenis-seleksi | Komponen UI: src/components/referensi/ */

const EMPTY_NEW_ROW = {
  kode: '',
  nama: '',
  kelulusan: 'Nilai',
  wajibMengikuti: false,
  menggunakanRuangan: false,
  bebasTes: false,
  cbt: false,
  uploadBerkas: false,
};

const JenisSeleksi = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState(() => getJenisSeleksiList());

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState(EMPTY_NEW_ROW);

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState(EMPTY_NEW_ROW);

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
      saveJenisSeleksiList(next);
      return next;
    });
  };

  const handleStartAdd = () => {
    setEditingId(null);
    setNewRow(EMPTY_NEW_ROW);
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Jenis Seleksi wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) => [
      {
        id: String(Date.now()),
        kode,
        nama,
        kelulusan: newRow.kelulusan || 'Nilai',
        wajibMengikuti: Boolean(newRow.wajibMengikuti),
        wajibLulus: false,
        menggunakanRuangan: Boolean(newRow.menggunakanRuangan),
        bebasTes: Boolean(newRow.bebasTes),
        cbt: Boolean(newRow.cbt),
        uploadBerkas: Boolean(newRow.uploadBerkas),
        keterangan: '',
        dayaTampung: '',
        jenisAkun: '',
      },
      ...prev,
    ]);
    setIsAdding(false);
    setNewRow(EMPTY_NEW_ROW);
    showToast(`Jenis Seleksi "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode,
      nama: row.nama,
      kelulusan: row.kelulusan || 'Nilai',
      wajibMengikuti: Boolean(row.wajibMengikuti),
      menggunakanRuangan: Boolean(row.menggunakanRuangan),
      bebasTes: Boolean(row.bebasTes),
      cbt: Boolean(row.cbt),
      uploadBerkas: Boolean(row.uploadBerkas),
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Jenis Seleksi wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) =>
        r.id === editingId
          ? {
              ...r,
              kode,
              nama,
              kelulusan: editRow.kelulusan || 'Nilai',
              wajibMengikuti: Boolean(editRow.wajibMengikuti),
              menggunakanRuangan: Boolean(editRow.menggunakanRuangan),
              bebasTes: Boolean(editRow.bebasTes),
              cbt: Boolean(editRow.cbt),
              uploadBerkas: Boolean(editRow.uploadBerkas),
            }
          : r
      )
    );
    setEditingId(null);
    showToast(`Data Jenis Seleksi "${nama}" berhasil diperbarui.`);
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
    showToast(`Jenis Seleksi "${deleteTarget.nama}" berhasil dihapus.`);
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
        {/* BREADCRUMB & HEADER */}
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
            <span className="text-slate-700 font-semibold">Jenis Seleksi</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Referensi</h1>
            <span className="text-[15px] text-slate-400 font-light">Daftar Jenis Seleksi</span>
          </div>
        </div>

        <JenisSeleksiTableSection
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
          onOpenDetail={(row) => navigate(`/admin/referensi/seleksi/jenis-seleksi/detail/${row.id}`)}
          onDeleteRow={handleOpenDelete}
        />
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteModalOpen}
        isAnimating={isDeleteModalAnimating}
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus Jenis Seleksi "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default JenisSeleksi;

