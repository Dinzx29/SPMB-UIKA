import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  getJalurList,
  saveJalurList,
} from '../../../../data/referensiData';
import { useJenisPendaftaranOptions } from '../../../../hooks/useReferensi';
import { JalurPendaftaranTableSection } from '../../../../components/referensi/TabelReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pendaftaran/jalur-pendaftaran | Komponen UI: src/components/referensi/ */

const JalurPendaftaran = () => {
  const jenisPendaftaranOptions = useJenisPendaftaranOptions();
  const [rows, setRows] = useState(() => getJalurList());
  const [selectedIds, setSelectedIds] = useState([]);
  const [isKelompokOpen, setIsKelompokOpen] = useState(false);
  const kelompokRef = useRef(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({
    kode: '',
    nama: '',
    jenisPendaftaran: 'Peserta Didik Baru',
    keterangan: '',
  });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({
    kode: '',
    nama: '',
    jenisPendaftaran: 'Peserta Didik Baru',
    keterangan: '',
  });

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteModalAnimating, setIsDeleteModalAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (kelompokRef.current && !kelompokRef.current.contains(event.target)) {
        setIsKelompokOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updateRows = (updater) => {
    setRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveJalurList(next);
      return next;
    });
  };

  // Kelompokkan baris berdasarkan Jenis Pendaftaran (Peserta Didik Baru selalu pertama persis SIAKAD)
  const groupedRows = useMemo(() => {
    const map = new Map();
    rows.forEach((row) => {
      const key = row.jenisPendaftaran || 'Peserta Didik Baru';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(row);
    });
    const orderedKeys = [
      ...jenisPendaftaranOptions.filter((k) => map.has(k)),
      ...Array.from(map.keys()).filter((k) => !jenisPendaftaranOptions.includes(k)),
    ];
    return orderedKeys.map((label) => ({
      label,
      rows: map.get(label),
    }));
  }, [rows, jenisPendaftaranOptions]);

  const isAllSelected = rows.length > 0 && selectedIds.length === rows.length;

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(rows.map((r) => r.id));
    }
  };

  const handleToggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleKelompok = () => {
    if (selectedIds.length === 0) return;
    setIsKelompokOpen((prev) => !prev);
  };

  const handleApplyKelompok = (targetGroup) => {
    const selectedSet = new Set(selectedIds);
    updateRows((prev) =>
      prev.map((row) =>
        selectedSet.has(row.id) ? { ...row, jenisPendaftaran: targetGroup } : row
      )
    );
    showToast(
      `${selectedIds.length} jalur berhasil dikelompokkan ke "${targetGroup}".`
    );
    setSelectedIds([]);
    setIsKelompokOpen(false);
  };

  const handleStartAdd = () => {
    const maxKode = rows.reduce((max, r) => {
      const n = Number.parseInt(r.kode, 10);
      return Number.isNaN(n) ? max : Math.max(max, n);
    }, 0);
    setEditingId(null);
    setNewRow({
      kode: String(maxKode + 1),
      nama: '',
      jenisPendaftaran: 'Peserta Didik Baru',
      keterangan: '',
    });
    setIsAdding(true);
  };

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim();
    const nama = newRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Jalur wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) => [
      ...prev,
      {
        id: `jp-${Date.now()}`,
        kode,
        nama,
        jenisPendaftaran: newRow.jenisPendaftaran || 'Peserta Didik Baru',
        keterangan: newRow.keterangan.trim(),
      },
    ]);
    setIsAdding(false);
    setNewRow({
      kode: '',
      nama: '',
      jenisPendaftaran: 'Peserta Didik Baru',
      keterangan: '',
    });
    showToast(`Jalur Pendaftaran "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode,
      nama: row.nama,
      jenisPendaftaran: row.jenisPendaftaran || 'Peserta Didik Baru',
      keterangan: row.keterangan || '',
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim();
    const nama = editRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Jalur wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) =>
        r.id === editingId
          ? {
              ...r,
              kode,
              nama,
              jenisPendaftaran: editRow.jenisPendaftaran || 'Peserta Didik Baru',
              keterangan: editRow.keterangan.trim(),
            }
          : r
      )
    );
    setEditingId(null);
    showToast(`Data Jalur Pendaftaran "${nama}" berhasil diperbarui.`);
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
    setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.id));
    showToast(`Jalur Pendaftaran "${deleteTarget.nama}" berhasil dihapus.`);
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
            <span className="hover:text-slate-700 cursor-pointer">Pendaftaran</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Jalur Pendaftaran</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Jalur Pendaftaran
          </h1>
        </div>

        <JalurPendaftaranTableSection
          kelompokRef={kelompokRef}
          isKelompokOpen={isKelompokOpen}
          onToggleKelompok={handleToggleKelompok}
          jenisPendaftaranOptions={jenisPendaftaranOptions}
          onApplyKelompok={handleApplyKelompok}
          selectedIds={selectedIds}
          isAllSelected={isAllSelected}
          onToggleSelectAll={handleToggleSelectAll}
          onToggleSelectRow={handleToggleSelectRow}
          onStartAdd={handleStartAdd}
          isAdding={isAdding}
          newRow={newRow}
          onNewRowChange={(field, val) => setNewRow((prev) => ({ ...prev, [field]: val }))}
          onSaveAdd={handleSaveAdd}
          onCancelAdd={() => setIsAdding(false)}
          groupedRows={groupedRows}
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
            ? `Apakah anda yakin akan menghapus Jalur Pendaftaran "${deleteTarget.nama}"?`
            : ''
        }
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default JalurPendaftaran;

