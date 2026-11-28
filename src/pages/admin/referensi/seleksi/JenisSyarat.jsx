import { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  getJenisSyaratList,
  saveJenisSyaratList,
} from '../../../../data/referensiData';
import { JenisSyaratTableSection } from '../../../../components/referensi/TabelReferensi';

/** Alamat: /admin/referensi/seleksi/jenis-syarat | Komponen UI: src/components/referensi/ */

const JenisSyarat = () => {
  const [rows, setRows] = useState(() => getJenisSyaratList());
  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({ nama: '', kelompokText: '' });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveJenisSyaratList(next);
      return next;
    });
  };

  const handleStartEdit = (row) => {
    setEditingId(row.id);
    setEditRow({
      nama: row.nama,
      kelompokText: Array.isArray(row.kelompok) ? row.kelompok.join('\n') : '',
    });
  };

  const handleSaveEdit = () => {
    const nama = editRow.nama.trim();
    if (!nama) {
      showToast('Nama Jenis Syarat wajib diisi.', 'warning');
      return;
    }
    const kelompok = editRow.kelompokText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    updateRows((prev) =>
      prev.map((r) => (r.id === editingId ? { ...r, nama, kelompok } : r))
    );
    setEditingId(null);
    showToast(`Data Jenis Syarat "${nama}" berhasil diperbarui.`);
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

      <div className="max-w-[720px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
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
            <span className="text-slate-700 font-semibold">Jenis Syarat</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Jenis Syarat</h1>
        </div>

        <JenisSyaratTableSection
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

export default JenisSyarat;

