import { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  getJenisPendaftaranList,
  saveJenisPendaftaranList,
} from '../../../../data/referensiData';
import { JenisPendaftaranTableSection } from '../../../../components/referensi/TabelReferensi';

/** Alamat: /admin/referensi/pendaftaran/jenis-pendaftaran | Komponen UI: src/components/referensi/ */

const JenisPendaftaran = () => {
  const [rows, setRows] = useState(() => getJenisPendaftaranList());
  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({
    nama: '',
    tanggalAwal: '',
    tanggalAkhir: '',
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveJenisPendaftaranList(next);
      return next;
    });
  };

  const handleStartEdit = (row) => {
    setEditingId(row.id);
    setEditRow({
      nama: row.nama,
      tanggalAwal: row.tanggalAwal || '',
      tanggalAkhir: row.tanggalAkhir || '',
    });
  };

  const handleSaveEdit = () => {
    const nama = editRow.nama.trim();
    if (!nama) {
      showToast('Nama Jenis Pendaftaran wajib diisi.', 'warning');
      return;
    }
    updateRows((prev) =>
      prev.map((r) =>
        r.id === editingId
          ? {
              ...r,
              nama,
              tanggalAwal: editRow.tanggalAwal.trim(),
              tanggalAkhir: editRow.tanggalAkhir.trim(),
            }
          : r
      )
    );
    setEditingId(null);
    showToast(`Data Jenis Pendaftaran "${nama}" berhasil diperbarui.`);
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
            <span className="text-slate-700 font-semibold">Jenis Pendaftaran</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
              Jenis Pendaftaran
            </h1>
            <span className="text-[15px] text-slate-400 font-light">
              Panduan Pendaftaran &amp; Petunjuk Teknis per Jenis Pendaftaran
            </span>
          </div>
        </div>

        <JenisPendaftaranTableSection
          rows={rows}
          editingId={editingId}
          editRow={editRow}
          onEditRowChange={(field, val) => setEditRow((prev) => ({ ...prev, [field]: val }))}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingId(null)}
        />
      </div>
    </div>
  );
};

export default JenisPendaftaran;

