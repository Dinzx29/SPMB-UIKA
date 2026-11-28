import { useState, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getSyaratList, saveSyaratList } from '../../../../data/referensiData';
import { useKelompokSyaratOptions } from '../../../../hooks/useReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/seleksi/syarat/tambah & /admin/referensi/seleksi/syarat/detail/:id | Komponen UI: Detail Syarat Seleksi */

const createInitialDraft = (item) => ({
  kode: item?.kode || '',
  nama: item?.nama || '',
  tipeSyarat: item?.tipeSyarat || 'Upload Berkas',
  kelompokSyarat: item?.kelompokSyarat || '',
  poin: item ? String(item.poin ?? 0) : '',
  fileTemplate: item?.fileTemplate || '',
  pilihanSyarat: Array.isArray(item?.pilihanSyarat) ? item.pilihanSyarat : [],
});

const DetailSyarat = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isAddMode = !id;

  const [allList, setAllList] = useState(() => getSyaratList());
  const kelompokOptions = useKelompokSyaratOptions();
  const fileInputRef = useRef(null);

  const currentItem = useMemo(() => {
    if (isAddMode) return null;
    return allList.find((item) => item.id === id) || null;
  }, [allList, id, isAddMode]);

  const [isEditing, setIsEditing] = useState(isAddMode);
  const [draft, setDraft] = useState(() => createInitialDraft(currentItem));

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // State baris tambah & edit inline untuk sub-tabel Detail Pilihan Syarat
  const [newPilihanNama, setNewPilihanNama] = useState('');
  const [newPilihanPoin, setNewPilihanPoin] = useState('0');
  const [editingPilihanId, setEditingPilihanId] = useState(null);
  const [editPilihanNama, setEditPilihanNama] = useState('');
  const [editPilihanPoin, setEditPilihanPoin] = useState('0');

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleteAnimating, setIsDeleteAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const isFormMode = isAddMode || isEditing;

  const activePilihanList = isFormMode
    ? draft.pilihanSyarat
    : Array.isArray(currentItem?.pilihanSyarat)
      ? currentItem.pilihanSyarat
      : [];

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allList
      .filter(
        (item) =>
          (item.kode || '').toLowerCase().includes(q) ||
          (item.nama || '').toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allList, searchQuery]);

  const handleSelectSuggestion = (item) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setIsEditing(false);
    setDraft(createInitialDraft(item));
    setEditingPilihanId(null);
    navigate(`/admin/referensi/seleksi/syarat/detail/${item.id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      handleSelectSuggestion(searchSuggestions[0]);
    } else if (searchQuery.trim()) {
      showToast(`Syarat "${searchQuery.trim()}" tidak ditemukan.`, 'warning');
    }
  };

  const handleGoToAddNew = () => {
    setIsEditing(true);
    setDraft(createInitialDraft(null));
    setNewPilihanNama('');
    setNewPilihanPoin('0');
    setEditingPilihanId(null);
    navigate('/admin/referensi/seleksi/syarat/tambah');
  };

  const handleStartEdit = () => {
    if (!currentItem) return;
    setDraft(createInitialDraft(currentItem));
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (isAddMode) {
      navigate('/admin/referensi/seleksi/syarat');
      return;
    }
    setDraft(createInitialDraft(currentItem));
    setIsEditing(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran File Template maksimal 2 MB.', 'warning');
      e.target.value = '';
      return;
    }
    setDraft((prev) => ({ ...prev, fileTemplate: file.name }));
  };

  const handleSaveSyarat = () => {
    const kode = draft.kode.trim();
    const nama = draft.nama.trim();
    const poinStr = String(draft.poin ?? '').trim();
    const poinNum = Number(poinStr);

    if (!kode) {
      showToast('Kode Syarat Seleksi wajib diisi.', 'warning');
      return;
    }
    if (!nama) {
      showToast('Nama Syarat Seleksi wajib diisi.', 'warning');
      return;
    }
    if (poinStr === '' || Number.isNaN(poinNum)) {
      showToast('Poin Syarat Seleksi wajib diisi dengan angka valid.', 'warning');
      return;
    }

    if (isAddMode) {
      const newId = String(Date.now());
      const created = {
        id: newId,
        kode,
        nama,
        tipeSyarat: draft.tipeSyarat || 'Upload Berkas',
        kelompokSyarat: draft.kelompokSyarat || '',
        poin: poinNum,
        fileTemplate: draft.fileTemplate || '',
        pilihanSyarat: draft.pilihanSyarat,
      };
      const nextList = [created, ...allList];
      setAllList(nextList);
      saveSyaratList(nextList);
      setIsEditing(false);
      showToast(`Syarat "${nama}" berhasil ditambahkan.`);
      navigate(`/admin/referensi/seleksi/syarat/detail/${newId}`, { replace: true });
      return;
    }

    if (!currentItem) return;
    const nextList = allList.map((item) =>
      item.id === currentItem.id
        ? {
            ...item,
            kode,
            nama,
            tipeSyarat: draft.tipeSyarat || 'Upload Berkas',
            kelompokSyarat: draft.kelompokSyarat || '',
            poin: poinNum,
            fileTemplate: draft.fileTemplate || '',
            pilihanSyarat: draft.pilihanSyarat,
          }
        : item
    );
    setAllList(nextList);
    saveSyaratList(nextList);
    setIsEditing(false);
    showToast(`Detail Syarat "${nama}" berhasil disimpan.`);
  };

  const handleConfirmDelete = () => {
    if (!currentItem) return;
    const nextList = allList.filter((item) => item.id !== currentItem.id);
    saveSyaratList(nextList);
    setIsDeleteAnimating(false);
    setTimeout(() => {
      setIsDeleteOpen(false);
      navigate('/admin/referensi/seleksi/syarat');
    }, 150);
  };

  // Helper sinkronisasi Detail Pilihan Syarat (langsung persist saat View Mode, atau ke draft saat Form Mode)
  const commitPilihanList = (nextPilihan) => {
    if (isFormMode) {
      setDraft((prev) => ({ ...prev, pilihanSyarat: nextPilihan }));
      return;
    }
    if (!currentItem) return;
    const nextList = allList.map((item) =>
      item.id === currentItem.id ? { ...item, pilihanSyarat: nextPilihan } : item
    );
    setAllList(nextList);
    saveSyaratList(nextList);
  };

  const handleAddPilihan = () => {
    const nama = newPilihanNama.trim();
    const poinNum = Number(newPilihanPoin || 0);
    if (!nama) {
      showToast('Nama Pilihan Syarat wajib diisi.', 'warning');
      return;
    }
    if (Number.isNaN(poinNum)) {
      showToast('Poin Pilihan harus berupa angka.', 'warning');
      return;
    }
    const created = {
      id: `pil-${Date.now()}`,
      nama,
      poin: poinNum,
    };
    commitPilihanList([...activePilihanList, created]);
    setNewPilihanNama('');
    setNewPilihanPoin('0');
    showToast(`Pilihan syarat "${nama}" berhasil ditambahkan.`);
  };

  const handleResetNewPilihan = () => {
    setNewPilihanNama('');
    setNewPilihanPoin('0');
  };

  const handleStartEditPilihan = (pil) => {
    setEditingPilihanId(pil.id);
    setEditPilihanNama(pil.nama);
    setEditPilihanPoin(String(pil.poin ?? 0));
  };

  const handleSaveEditPilihan = () => {
    const nama = editPilihanNama.trim();
    const poinNum = Number(editPilihanPoin || 0);
    if (!nama) {
      showToast('Nama Pilihan Syarat tidak boleh kosong.', 'warning');
      return;
    }
    if (Number.isNaN(poinNum)) {
      showToast('Poin Pilihan harus berupa angka.', 'warning');
      return;
    }
    const nextPilihan = activePilihanList.map((pil) =>
      pil.id === editingPilihanId ? { ...pil, nama, poin: poinNum } : pil
    );
    commitPilihanList(nextPilihan);
    setEditingPilihanId(null);
    showToast('Pilihan syarat berhasil diperbarui.');
  };

  const handleDeletePilihan = (pilId) => {
    const nextPilihan = activePilihanList.filter((pil) => pil.id !== pilId);
    commitPilihanList(nextPilihan);
    if (editingPilihanId === pilId) setEditingPilihanId(null);
    showToast('Pilihan syarat berhasil dihapus.');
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR 4 & 5 SIAKAD */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Seleksi</span>
            <span className="text-slate-400">›</span>
            <Link
              to="/admin/referensi/seleksi/syarat"
              className="text-slate-700 font-semibold hover:underline"
            >
              Syarat Seleksi
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Detail Syarat Seleksi</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Syarat</h1>
            <span className="text-[15px] text-slate-400 font-light">Detail Syarat Seleksi</span>
          </div>
        </div>

        {/* CARD UTAMA DETAIL / FORM SYARAT */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-5">
          {/* TOOLBAR ATAS */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 pb-4 border-b border-slate-100">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center h-[36px] max-w-[360px] w-full"
            >
              <input
                type="text"
                placeholder="Cari Syarat"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setTimeout(() => setIsSearchOpen(false), 160)}
                className="flex-1 h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none placeholder-slate-400 focus:border-[#00a65a]"
              />
              <button
                type="submit"
                title="Cari Syarat"
                className="h-full px-3.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {isSearchOpen && searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-40 py-1 max-h-[220px] overflow-y-auto">
                  {searchSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => handleSelectSuggestion(item)}
                      className="w-full text-left px-3 py-2 text-[12.5px] text-slate-700 hover:bg-[#0088cc] hover:text-white transition-colors cursor-pointer truncate block"
                    >
                      {item.kode ? `${item.kode} - ${item.nama}` : item.nama}
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* TOMBOL AKSI KANAN PERSIS GAMBAR 4 (VIEW) & GAMBAR 5 (TAMBAH/EDIT) */}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/referensi/seleksi/syarat')}
                className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Kembali ke daftar</span>
              </button>

              {isFormMode ? (
                <>
                  <button
                    type="button"
                    onClick={handleSaveSyarat}
                    className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    <span>Simpan</span>
                  </button>
                  {!isAddMode && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                    >
                      <span>Batal</span>
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleGoToAddNew}
                    className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <span className="text-[16px] leading-none font-bold">+</span>
                    <span>Tambah Baru</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartEdit}
                    className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDeleteOpen(true);
                      setIsDeleteAnimating(true);
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span>Hapus</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {!isAddMode && !currentItem ? (
            <div className="py-10 text-center text-slate-500 text-[13.5px]">
              Data syarat tidak ditemukan.{' '}
              <Link
                to="/admin/referensi/seleksi/syarat"
                className="text-[#337ab7] font-semibold hover:underline"
              >
                Kembali ke daftar syarat
              </Link>
            </div>
          ) : (
            <>
              {/* FORM / DETAIL 2 KOLOM PERSIS GAMBAR 4 & 5 SIAKAD */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 text-[13px]">
                {/* Kolom Kiri */}
                <div className="divide-y divide-slate-100">
                  <div className="py-2.5 flex items-start gap-4">
                    <label className="w-[180px] font-bold text-[#5271a8] shrink-0 pt-1">
                      Kode Syarat Seleksi
                      {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                    </label>
                    <div className="flex-1 text-slate-800">
                      {isFormMode ? (
                        <input
                          type="text"
                          value={draft.kode}
                          onChange={(e) => setDraft((p) => ({ ...p, kode: e.target.value }))}
                          className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                        />
                      ) : (
                        <div className="pt-1">{currentItem?.kode || ''}</div>
                      )}
                    </div>
                  </div>

                  <div className="py-2.5 flex items-start gap-4">
                    <label className="w-[180px] font-bold text-[#5271a8] shrink-0 pt-1">
                      Nama Syarat Seleksi
                      {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                    </label>
                    <div className="flex-1 text-slate-800 leading-snug">
                      {isFormMode ? (
                        <input
                          type="text"
                          value={draft.nama}
                          onChange={(e) => setDraft((p) => ({ ...p, nama: e.target.value }))}
                          className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                        />
                      ) : (
                        <div className="pt-1">{currentItem?.nama || ''}</div>
                      )}
                    </div>
                  </div>

                  <div className="py-2.5 flex items-start gap-4">
                    <label className="w-[180px] font-bold text-[#5271a8] shrink-0 pt-1">
                      Tipe Syarat
                      {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                    </label>
                    <div className="flex-1 text-slate-800">
                      {isFormMode ? (
                        <div className="space-y-2 pt-1">
                          <div className="flex flex-wrap items-center gap-5">
                            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                              <input
                                type="radio"
                                name="tipeSyarat"
                                value="Upload Berkas"
                                checked={draft.tipeSyarat === 'Upload Berkas'}
                                onChange={(e) =>
                                  setDraft((p) => ({ ...p, tipeSyarat: e.target.value }))
                                }
                                className="w-4 h-4 accent-[#004b87] cursor-pointer"
                              />
                              <span>Upload Berkas</span>
                            </label>
                            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                              <input
                                type="radio"
                                name="tipeSyarat"
                                value="Link"
                                checked={draft.tipeSyarat === 'Link'}
                                onChange={(e) =>
                                  setDraft((p) => ({ ...p, tipeSyarat: e.target.value }))
                                }
                                className="w-4 h-4 accent-[#004b87] cursor-pointer"
                              />
                              <span>Link</span>
                            </label>
                          </div>
                          <p className="text-[12px] italic text-slate-500 leading-relaxed">
                            Upload Berkas: pendaftar hanya bisa mengunggah file dengan format jpg,
                            jpeg, pdf, doc, atau docx. Link: gunakan untuk syarat berupa tautan
                            eksternal (mis. sertifikat digital atau portofolio daring) yang tidak
                            dapat diunggah sebagai file.
                          </p>
                        </div>
                      ) : (
                        <div className="pt-1">{currentItem?.tipeSyarat || 'Upload Berkas'}</div>
                      )}
                    </div>
                  </div>

                  <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                    <label className="w-[180px] font-bold text-[#5271a8] shrink-0 pt-1">
                      Kelompok Syarat
                    </label>
                    <div className="flex-1 space-y-1.5">
                      {isFormMode ? (
                        <div className="relative">
                          <select
                            value={draft.kelompokSyarat}
                            onChange={(e) =>
                              setDraft((p) => ({ ...p, kelompokSyarat: e.target.value }))
                            }
                            className="w-full appearance-none h-[34px] border border-slate-300 rounded-xs pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
                          >
                            <option value="">-- Pilih Kelompok Syarat --</option>
                            {kelompokOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      ) : (
                        currentItem?.kelompokSyarat && (
                          <div className="pt-1 text-slate-800">{currentItem.kelompokSyarat}</div>
                        )
                      )}

                      <div className="flex items-start gap-1.5 text-[12px] text-[#5c7fb8] pt-0.5 leading-snug">
                        <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#5c7fb8] text-white text-[10px] font-bold shrink-0 mt-0.5">
                          i
                        </span>
                        <span>Wajib diisi jika syarat ini digunakan untuk RPL (Portofolio)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kolom Kanan */}
                <div className="divide-y divide-slate-100">
                  <div className="py-2.5 flex items-start gap-4">
                    <label className="w-[180px] font-bold text-[#5271a8] shrink-0 pt-1">
                      Poin Syarat Seleksi
                      {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                    </label>
                    <div className="flex-1 text-slate-800">
                      {isFormMode ? (
                        <input
                          type="number"
                          step="any"
                          value={draft.poin}
                          onChange={(e) => setDraft((p) => ({ ...p, poin: e.target.value }))}
                          className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                        />
                      ) : (
                        <div className="pt-1 tabular-nums">{currentItem?.poin ?? 0}</div>
                      )}
                    </div>
                  </div>

                  <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                    <label className="w-[180px] font-bold text-[#5271a8] shrink-0 pt-1">
                      File Template
                    </label>
                    <div className="flex-1 text-slate-800">
                      {isFormMode ? (
                        <div className="space-y-1.5 pt-0.5">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.xlsx,.docx,.png"
                            onChange={handleFileChange}
                            className="block w-full text-[12.5px] text-slate-600 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-xs file:border file:border-slate-300 file:text-[12.5px] file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
                          />
                          {draft.fileTemplate && (
                            <div className="flex items-center gap-2 text-[12px] text-emerald-700">
                              <span className="truncate">Terpilih: {draft.fileTemplate}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  setDraft((p) => ({ ...p, fileTemplate: '' }));
                                  if (fileInputRef.current) fileInputRef.current.value = '';
                                }}
                                className="text-[#f15a4a] hover:underline font-semibold cursor-pointer"
                              >
                                Hapus
                              </button>
                            </div>
                          )}
                          <div className="text-[12px] text-[#337ab7]">
                            pdf, xlsx, docx, png (maxsize: 2 MB)
                          </div>
                        </div>
                      ) : (
                        <div className="pt-1">
                          {currentItem?.fileTemplate ? (
                            <span className="inline-flex items-center gap-1.5 text-[#337ab7] font-medium">
                              {currentItem.fileTemplate}
                            </span>
                          ) : (
                            ''
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* SUB-CARD: DETAIL PILIHAN SYARAT PERSIS GAMBAR 4 & 5 SIAKAD */}
              <div className="border border-slate-200 rounded-sm bg-white p-4 sm:p-5 shadow-2xs space-y-3">
                <h2 className="text-[15px] font-medium text-slate-800">Detail Pilihan Syarat</h2>

                <div className="overflow-x-auto border-b-2 border-[#004b87]">
                  <table className="w-full text-left text-[13px] border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-[#004b87] text-white font-semibold">
                        <th className="py-2.5 px-3 w-[64px] text-center border-r border-white">
                          No.
                        </th>
                        <th className="py-2.5 px-4 text-center border-r border-white">
                          Nama Pilihan Syarat
                        </th>
                        <th className="py-2.5 px-4 w-[195px] text-center border-r border-white">
                          Poin Pilihan
                        </th>
                        <th className="py-2.5 px-3 w-[92px] text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {/* BARIS TAMBAH INLINE (*) PERSIS GAMBAR 4 SIAKAD */}
                      <tr className="bg-[#f5f6f8]">
                        <td className="py-2 px-3 text-center text-slate-700 font-semibold">*</td>
                        <td className="py-2 px-3">
                          <input
                            type="text"
                            value={newPilihanNama}
                            onChange={(e) => setNewPilihanNama(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddPilihan();
                              }
                            }}
                            placeholder="Masukkan Nama Pilihan Syarat"
                            className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            step="any"
                            value={newPilihanPoin}
                            onChange={(e) => setNewPilihanPoin(e.target.value)}
                            className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                          />
                        </td>
                        <td className="py-2 px-3 text-center">
                          <div className="inline-flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={handleAddPilihan}
                              title="Simpan Pilihan Syarat"
                              className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              onClick={handleResetNewPilihan}
                              title="Reset Input"
                              className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* DAFTAR PILIHAN SYARAT YANG SUDAH ADA */}
                      {activePilihanList.map((pil, idx) => {
                        const isEditingPil = editingPilihanId === pil.id;
                        return (
                          <tr
                            key={pil.id || idx}
                            className={`${
                              idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                            } hover:bg-blue-50/40 transition-colors`}
                          >
                            <td className="py-2.5 px-3 text-center text-slate-700 tabular-nums">
                              {idx + 1}
                            </td>
                            <td className="py-2.5 px-4 text-slate-700">
                              {isEditingPil ? (
                                <input
                                  type="text"
                                  value={editPilihanNama}
                                  onChange={(e) => setEditPilihanNama(e.target.value)}
                                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                                />
                              ) : (
                                pil.nama
                              )}
                            </td>
                            <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                              {isEditingPil ? (
                                <input
                                  type="number"
                                  step="any"
                                  value={editPilihanPoin}
                                  onChange={(e) => setEditPilihanPoin(e.target.value)}
                                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                                />
                              ) : (
                                pil.poin ?? 0
                              )}
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              {isEditingPil ? (
                                <div className="inline-flex items-center justify-center gap-1">
                                  <button
                                    type="button"
                                    onClick={handleSaveEditPilihan}
                                    title="Simpan Perubahan"
                                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                                  >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                                    </svg>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingPilihanId(null)}
                                    title="Batal"
                                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                                  >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                  </button>
                                </div>
                              ) : (
                                <div className="inline-flex items-center justify-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleStartEditPilihan(pil)}
                                    title="Edit Pilihan"
                                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                                  >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeletePilihan(pil.id)}
                                    title="Hapus Pilihan"
                                    className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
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
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteOpen}
        isAnimating={isDeleteAnimating}
        title="Konfirmasi"
        message={
          currentItem
            ? `Apakah anda yakin akan menghapus syarat "${currentItem.nama}"?`
            : ''
        }
        onClose={() => {
          setIsDeleteAnimating(false);
          setTimeout(() => setIsDeleteOpen(false), 150);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default DetailSyarat;

