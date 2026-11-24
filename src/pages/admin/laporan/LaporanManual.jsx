import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  getLaporanManualList,
  saveLaporanManualList,
  LAPORAN_CONFIGS,
} from '../../../data/laporanData';
import { ModalKonfirmasiReferensi } from '../../../components/referensi/ModalReferensi';
import PreviewLaporan from '../../../components/laporan/PreviewLaporan';

/** Alamat: /admin/laporan/manual | Komponen UI: Manajemen & Eksekusi Laporan Manual */

const KATEGORI_OPTIONS = ['Pendaftar', 'Seleksi', 'Kelulusan', 'Rekapitulasi'];

const LaporanManual = () => {
  const [rows, setRows] = useState(() => getLaporanManualList());
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [isAdding, setIsAdding] = useState(false);
  const [newRow, setNewRow] = useState({
    kode: '',
    nama: '',
    kategori: 'Pendaftar',
    keterangan: '',
    aktif: true,
  });

  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState({
    kode: '',
    nama: '',
    kategori: 'Pendaftar',
    keterangan: '',
    aktif: true,
  });

  const [previewTarget, setPreviewTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleteAnimating, setIsDeleteAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const updateRows = (updater) => {
    setRows((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveLaporanManualList(next);
      return next;
    });
  };

  const filteredRows = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        (r.kode || '').toLowerCase().includes(q) ||
        (r.nama || '').toLowerCase().includes(q) ||
        (r.kategori || '').toLowerCase().includes(q) ||
        (r.keterangan || '').toLowerCase().includes(q)
    );
  }, [rows, appliedSearch]);

  const handleSaveAdd = () => {
    const kode = newRow.kode.trim().toUpperCase();
    const nama = newRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Laporan Manual wajib diisi.', 'warning');
      return;
    }
    if (rows.some((r) => r.kode.toLowerCase() === kode.toLowerCase())) {
      showToast(`Kode "${kode}" sudah terdaftar.`, 'warning');
      return;
    }
    const today = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    updateRows((prev) => [
      ...prev,
      {
        id: `lm-${Date.now()}`,
        kode,
        nama,
        kategori: newRow.kategori,
        keterangan: newRow.keterangan.trim(),
        aktif: newRow.aktif,
        diperbarui: today,
      },
    ]);
    setIsAdding(false);
    setNewRow({ kode: '', nama: '', kategori: 'Pendaftar', keterangan: '', aktif: true });
    showToast(`Laporan Manual "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEdit = (row) => {
    setIsAdding(false);
    setEditingId(row.id);
    setEditRow({
      kode: row.kode,
      nama: row.nama,
      kategori: row.kategori || 'Pendaftar',
      keterangan: row.keterangan || '',
      aktif: Boolean(row.aktif),
    });
  };

  const handleSaveEdit = () => {
    const kode = editRow.kode.trim().toUpperCase();
    const nama = editRow.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Laporan Manual wajib diisi.', 'warning');
      return;
    }
    const today = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    updateRows((prev) =>
      prev.map((r) =>
        r.id === editingId
          ? {
              ...r,
              kode,
              nama,
              kategori: editRow.kategori,
              keterangan: editRow.keterangan.trim(),
              aktif: editRow.aktif,
              diperbarui: today,
            }
          : r
      )
    );
    setEditingId(null);
    showToast(`Laporan Manual "${nama}" berhasil diperbarui.`);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    updateRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    if (previewTarget?.id === deleteTarget.id) setPreviewTarget(null);
    showToast(`Laporan Manual "${deleteTarget.nama}" berhasil dihapus.`);
    setIsDeleteAnimating(false);
    setTimeout(() => {
      setIsDeleteOpen(false);
      setDeleteTarget(null);
    }, 150);
  };

  const previewConfig = useMemo(() => {
    if (!previewTarget) return null;
    if (previewTarget.kategori === 'Seleksi') return LAPORAN_CONFIGS['seleksi/nilai-seleksi'];
    if (previewTarget.kategori === 'Kelulusan') return LAPORAN_CONFIGS['kelulusan/kelulusan-pendaftar'];
    if (previewTarget.kategori === 'Rekapitulasi') return LAPORAN_CONFIGS['rekapitulasi/rekap-rekomendasi'];
    return LAPORAN_CONFIGS['pendaftar/biodata'];
  }, [previewTarget]);

  const previewRows = useMemo(() => {
    if (!previewConfig) return [];
    return previewConfig.buildRows({}).slice(0, 15);
  }, [previewConfig]);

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
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Laporan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Laporan Manual</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Laporan Manual</h1>
        </div>

        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAppliedSearch(searchQuery);
              }}
              className="flex items-center h-[34px]"
            >
              <input
                type="text"
                placeholder="Cari Laporan Manual"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[220px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
              />
              <button
                type="submit"
                title="Cari"
                className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button
                type="button"
                title="Reset"
                onClick={() => {
                  setSearchQuery('');
                  setAppliedSearch('');
                }}
                className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setIsAdding(true);
              }}
              disabled={isAdding}
              className="inline-flex items-center justify-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
            >
              <span className="text-[16px] leading-none font-bold">+</span>
              <span>Tambah</span>
            </button>
          </div>

          <div className="overflow-x-auto border-b-2 border-[#004b87]">
            <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#004b87] text-white font-semibold">
                  <th className="py-2.5 px-4 w-[105px] text-center border-r border-white">Kode</th>
                  <th className="py-2.5 px-4 min-w-[240px] text-center border-r border-white">
                    Nama Laporan
                  </th>
                  <th className="py-2.5 px-4 w-[135px] text-center border-r border-white">
                    Kategori
                  </th>
                  <th className="py-2.5 px-4 text-center border-r border-white">Keterangan</th>
                  <th className="py-2.5 px-3 w-[80px] text-center border-r border-white">Aktif</th>
                  <th className="py-2.5 px-3 w-[115px] text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {isAdding && (
                  <tr className="bg-[#eef7f2]">
                    <td className="py-2 px-2.5">
                      <input
                        type="text"
                        placeholder="LM004"
                        value={newRow.kode}
                        onChange={(e) => setNewRow((p) => ({ ...p, kode: e.target.value }))}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    </td>
                    <td className="py-2 px-2.5">
                      <input
                        type="text"
                        placeholder="Nama Laporan Manual"
                        value={newRow.nama}
                        onChange={(e) => setNewRow((p) => ({ ...p, nama: e.target.value }))}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    </td>
                    <td className="py-2 px-2.5">
                      <select
                        value={newRow.kategori}
                        onChange={(e) => setNewRow((p) => ({ ...p, kategori: e.target.value }))}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      >
                        {KATEGORI_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 px-2.5">
                      <input
                        type="text"
                        placeholder="Deskripsi singkat laporan"
                        value={newRow.keterangan}
                        onChange={(e) => setNewRow((p) => ({ ...p, keterangan: e.target.value }))}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    </td>
                    <td className="py-2 px-2.5 text-center">
                      <input
                        type="checkbox"
                        checked={newRow.aktif}
                        onChange={(e) => setNewRow((p) => ({ ...p, aktif: e.target.checked }))}
                        className="w-4 h-4 accent-[#00a65a] cursor-pointer"
                      />
                    </td>
                    <td className="py-2 px-2.5 text-center">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={handleSaveAdd}
                          title="Simpan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsAdding(false)}
                          title="Batal"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                )}

                {filteredRows.length > 0 ? (
                  filteredRows.map((row, idx) => {
                    const isEditing = editingId === row.id;
                    return (
                      <tr
                        key={row.id}
                        className={`${
                          idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                        } hover:bg-blue-50/40 transition-colors`}
                      >
                        <td className="py-2.5 px-4 text-slate-700 font-medium">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editRow.kode}
                              onChange={(e) => setEditRow((p) => ({ ...p, kode: e.target.value }))}
                              className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                            />
                          ) : (
                            row.kode
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-slate-800">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editRow.nama}
                              onChange={(e) => setEditRow((p) => ({ ...p, nama: e.target.value }))}
                              className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                            />
                          ) : (
                            row.nama
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-slate-700 text-center">
                          {isEditing ? (
                            <select
                              value={editRow.kategori}
                              onChange={(e) =>
                                setEditRow((p) => ({ ...p, kategori: e.target.value }))
                              }
                              className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                            >
                              {KATEGORI_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            row.kategori
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editRow.keterangan}
                              onChange={(e) =>
                                setEditRow((p) => ({ ...p, keterangan: e.target.value }))
                              }
                              className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                            />
                          ) : (
                            row.keterangan
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {isEditing ? (
                            <input
                              type="checkbox"
                              checked={editRow.aktif}
                              onChange={(e) =>
                                setEditRow((p) => ({ ...p, aktif: e.target.checked }))
                              }
                              className="w-4 h-4 accent-[#00a65a] cursor-pointer"
                            />
                          ) : row.aktif ? (
                            <span className="text-[#00a65a] font-bold">✓</span>
                          ) : (
                            <span className="text-[#f15a4a] font-bold">×</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {isEditing ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={handleSaveEdit}
                                title="Simpan"
                                className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                                </svg>
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                title="Batal"
                                className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                              </button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setPreviewTarget(row)}
                                title="Tampilkan Laporan"
                                className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStartEdit(row)}
                                title="Edit Laporan"
                                className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setDeleteTarget(row);
                                  setIsDeleteOpen(true);
                                  setIsDeleteAnimating(true);
                                }}
                                title="Hapus Laporan"
                                className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                      Data kosong
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {previewTarget && previewConfig && (
          <PreviewLaporan
            title={`${previewTarget.kode} - ${previewTarget.nama}`}
            columns={previewConfig.columns}
            rows={previewRows}
            metaItems={[
              { label: 'Kategori', value: previewTarget.kategori },
              { label: 'Terakhir Diperbarui', value: previewTarget.diperbarui },
            ]}
            gunakanKop
            onClose={() => setPreviewTarget(null)}
          />
        )}
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteOpen}
        isAnimating={isDeleteAnimating}
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus Laporan Manual "${deleteTarget.nama}"?`
            : ''
        }
        onClose={() => {
          setIsDeleteAnimating(false);
          setTimeout(() => {
            setIsDeleteOpen(false);
            setDeleteTarget(null);
          }, 150);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default LaporanManual;

