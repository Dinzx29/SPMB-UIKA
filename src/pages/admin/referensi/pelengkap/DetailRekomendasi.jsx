import { useState, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import {
  getRekomendasiList,
  saveRekomendasiList,
  getSekolahList,
} from '../../../../data/referensiData';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pelengkap/rekomendasi/tambah, /detail/:id, & /edit/:id | Komponen UI: Detail Pemberi Rekomendasi */

const createInitialDraft = (item) => ({
  nama: item?.nama || '',
  kodeReferral: item?.kodeReferral || '',
  nik: item?.nik || '',
  nimNip: item?.nimNip || '',
  nomorHp: item?.nomorHp || '',
  sekolah: item?.sekolah || '',
  sekolahLabel: item?.sekolahLabel || item?.sekolah || '',
  namaBank: item?.namaBank || '',
  atasNamaRekening: item?.atasNamaRekening || '',
  nomorRekening: item?.nomorRekening || '',
  ktp: item?.ktp || '',
  keterangan: item?.keterangan || '',
});

const DetailRekomendasi = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isAddMode = !id;
  const isEditRoute = location.pathname.includes('/edit/');

  const [allList, setAllList] = useState(() => getRekomendasiList());
  const sekolahList = useMemo(() => getSekolahList(), []);
  const fileInputRef = useRef(null);

  const currentItem = useMemo(() => {
    if (isAddMode) return null;
    return allList.find((item) => item.id === id) || null;
  }, [allList, id, isAddMode]);

  const [isEditing, setIsEditing] = useState(isAddMode || isEditRoute);
  const [draft, setDraft] = useState(() => createInitialDraft(currentItem));

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [isSekolahDropdownOpen, setIsSekolahDropdownOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleteAnimating, setIsDeleteAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const isFormMode = isAddMode || isEditing;

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allList
      .filter(
        (item) =>
          (item.nama || '').toLowerCase().includes(q) ||
          (item.kodeReferral || '').toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [allList, searchQuery]);

  const sekolahSuggestions = useMemo(() => {
    const q = (draft.sekolahLabel || '').trim().toLowerCase();
    if (!q) return sekolahList.slice(0, 8);
    return sekolahList
      .filter(
        (s) =>
          (s.npsn || '').toLowerCase().includes(q) ||
          (s.nama || '').toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [sekolahList, draft.sekolahLabel]);

  const handleSelectSuggestion = (item) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setIsEditing(false);
    setDraft(createInitialDraft(item));
    navigate(`/admin/referensi/pelengkap/rekomendasi/detail/${item.id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      handleSelectSuggestion(searchSuggestions[0]);
    } else if (searchQuery.trim()) {
      showToast(`Pemberi Rekomendasi "${searchQuery.trim()}" tidak ditemukan.`, 'warning');
    }
  };

  const handleGoToAddNew = () => {
    setIsEditing(true);
    setDraft(createInitialDraft(null));
    navigate('/admin/referensi/pelengkap/rekomendasi/tambah');
  };

  const handleStartEdit = () => {
    if (!currentItem) return;
    setDraft(createInitialDraft(currentItem));
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (isAddMode) {
      navigate('/admin/referensi/pelengkap/rekomendasi');
      return;
    }
    setDraft(createInitialDraft(currentItem));
    setIsEditing(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran file KTP maksimal 2 MB.', 'warning');
      e.target.value = '';
      return;
    }
    setDraft((prev) => ({ ...prev, ktp: file.name }));
  };

  const handleSave = () => {
    const nama = draft.nama.trim();
    const kodeReferral = draft.kodeReferral.trim();
    const nik = draft.nik.trim();

    if (!nama) {
      showToast('Nama wajib diisi.', 'warning');
      return;
    }
    if (!kodeReferral) {
      showToast('Kode Referral wajib diisi.', 'warning');
      return;
    }
    if (!nik) {
      showToast('NIK wajib diisi.', 'warning');
      return;
    }

    const sekolahLabel = draft.sekolahLabel.trim();
    const sekolahNama = draft.sekolah.trim() || (
      sekolahLabel.includes(' - ')
        ? sekolahLabel.split(' - ').slice(1).join(' - ').trim()
        : sekolahLabel
    );

    const payload = {
      nama,
      kodeReferral,
      nik,
      nimNip: draft.nimNip.trim(),
      nomorHp: draft.nomorHp.trim(),
      sekolah: sekolahNama,
      sekolahLabel,
      namaBank: draft.namaBank.trim(),
      atasNamaRekening: draft.atasNamaRekening.trim(),
      nomorRekening: draft.nomorRekening.trim(),
      ktp: draft.ktp.trim(),
      keterangan: draft.keterangan.trim(),
    };

    if (isAddMode) {
      const newId = String(Date.now());
      const created = { id: newId, ...payload };
      const nextList = [created, ...allList];
      setAllList(nextList);
      saveRekomendasiList(nextList);
      setIsEditing(false);
      showToast(`Pemberi Rekomendasi "${nama}" berhasil ditambahkan.`);
      navigate(`/admin/referensi/pelengkap/rekomendasi/detail/${newId}`, { replace: true });
      return;
    }

    if (!currentItem) return;
    const nextList = allList.map((item) =>
      item.id === currentItem.id ? { ...item, ...payload } : item
    );
    setAllList(nextList);
    saveRekomendasiList(nextList);
    setIsEditing(false);
    showToast(`Data Pemberi Rekomendasi "${nama}" berhasil disimpan.`);
  };

  const handleConfirmDelete = () => {
    if (!currentItem) return;
    const nextList = allList.filter((item) => item.id !== currentItem.id);
    saveRekomendasiList(nextList);
    setIsDeleteAnimating(false);
    setTimeout(() => {
      setIsDeleteOpen(false);
      navigate('/admin/referensi/pelengkap/rekomendasi');
    }, 150);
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR 2, 3, 4 SIAKAD data_pemberirekomendasi */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pelengkap</span>
            <span className="text-slate-400">›</span>
            <Link
              to="/admin/referensi/pelengkap/rekomendasi"
              className="text-slate-700 font-semibold hover:underline"
            >
              Rekomendasi
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Pemberi Rekomendasi</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Pemberi Rekomendasi
          </h1>
        </div>

        {/* CARD UTAMA DETAIL / FORM PEMBERI REKOMENDASI */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-5">
          {/* TOOLBAR ATAS */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 pb-4 border-b border-slate-100">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center h-[36px] max-w-[360px] w-full"
            >
              <input
                type="text"
                placeholder="Cari Pemberi Rekomendasi"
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
                title="Cari Pemberi Rekomendasi"
                className="h-full px-3.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {isSearchOpen && searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-40 py-1 max-h-[240px] overflow-y-auto">
                  {searchSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => handleSelectSuggestion(item)}
                      className="w-full text-left px-3 py-2 text-[12.5px] text-slate-700 hover:bg-[#0088cc] hover:text-white transition-colors cursor-pointer truncate block"
                    >
                      {item.kodeReferral} - {item.nama}
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* TOMBOL AKSI KANAN PERSIS GAMBAR 2 (VIEW), GAMBAR 3 (TAMBAH), GAMBAR 4 (EDIT) */}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/referensi/pelengkap/rekomendasi')}
                className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Kembali ke Daftar</span>
              </button>

              {isFormMode ? (
                <>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    <span>Simpan</span>
                  </button>
                  {!isAddMode && (
                    <>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Batal</span>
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
              Data pemberi rekomendasi tidak ditemukan.{' '}
              <Link
                to="/admin/referensi/pelengkap/rekomendasi"
                className="text-[#337ab7] font-semibold hover:underline"
              >
                Kembali ke daftar pemberi rekomendasi
              </Link>
            </div>
          ) : (
            /* FORM / DETAIL 2 KOLOM (11 FIELD PERSIS GAMBAR 2, 3, 4 SIAKAD) */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 text-[13px]">
              {/* Kolom Kiri (6 Field) */}
              <div className="divide-y divide-slate-100">
                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Nama
                    {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                  </label>
                  <div className="flex-1 text-slate-800">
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
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Kode Referral
                    {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.kodeReferral}
                        onChange={(e) => setDraft((p) => ({ ...p, kodeReferral: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.kodeReferral || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    NIK
                    {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                  </label>
                  <div className="flex-1 text-slate-800 tabular-nums">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.nik}
                        onChange={(e) => setDraft((p) => ({ ...p, nik: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.nik || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    NIM/NIP
                  </label>
                  <div className="flex-1 text-slate-800 tabular-nums">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.nimNip}
                        onChange={(e) => setDraft((p) => ({ ...p, nimNip: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.nimNip || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Nomor HP
                  </label>
                  <div className="flex-1 text-slate-800 tabular-nums">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.nomorHp}
                        onChange={(e) => setDraft((p) => ({ ...p, nomorHp: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.nomorHp || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Sekolah
                  </label>
                  <div className="flex-1 text-slate-800 relative">
                    {isFormMode ? (
                      <>
                        <input
                          type="text"
                          placeholder="Cari Sekolah"
                          value={draft.sekolahLabel}
                          onChange={(e) => {
                            setDraft((p) => ({
                              ...p,
                              sekolahLabel: e.target.value,
                              sekolah: '',
                            }));
                            setIsSekolahDropdownOpen(true);
                          }}
                          onFocus={() => setIsSekolahDropdownOpen(true)}
                          onBlur={() => setTimeout(() => setIsSekolahDropdownOpen(false), 160)}
                          className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white placeholder-slate-400 outline-none focus:border-[#00a65a]"
                        />
                        {isSekolahDropdownOpen && sekolahSuggestions.length > 0 && (
                          <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-40 py-1 max-h-[210px] overflow-y-auto">
                            {sekolahSuggestions.map((s) => (
                              <button
                                key={s.id}
                                type="button"
                                onMouseDown={() => {
                                  setDraft((p) => ({
                                    ...p,
                                    sekolah: s.nama,
                                    sekolahLabel: `${s.npsn} - ${s.nama}`,
                                  }));
                                  setIsSekolahDropdownOpen(false);
                                }}
                                className="w-full text-left px-3 py-1.5 text-[12.5px] text-slate-700 hover:bg-[#0088cc] hover:text-white transition-colors cursor-pointer truncate block"
                              >
                                {s.npsn} - {s.nama}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="pt-1">
                        {currentItem?.sekolahLabel || currentItem?.sekolah || ''}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Kolom Kanan (5 Field) */}
              <div className="divide-y divide-slate-100">
                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Nama Bank
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.namaBank}
                        onChange={(e) => setDraft((p) => ({ ...p, namaBank: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.namaBank || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Atas Nama Rekening
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.atasNamaRekening}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, atasNamaRekening: e.target.value }))
                        }
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.atasNamaRekening || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Nomor Rekening
                  </label>
                  <div className="flex-1 text-slate-800 tabular-nums">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.nomorRekening}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, nomorRekening: e.target.value }))
                        }
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.nomorRekening || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">KTP</label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <div className="space-y-1.5 pt-0.5">
                        {draft.ktp && (
                          <div className="flex items-center gap-2 text-[12.5px] text-[#00a65a] font-medium">
                            <span className="truncate">{draft.ktp}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setDraft((p) => ({ ...p, ktp: '' }));
                                if (fileInputRef.current) fileInputRef.current.value = '';
                              }}
                              className="text-[#f15a4a] hover:underline text-[12px] font-semibold cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleFileChange}
                          className="block w-full text-[12.5px] text-slate-600 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-xs file:border file:border-slate-300 file:text-[12.5px] file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
                        />
                        <div className="text-[12px] text-[#337ab7]">
                          pdf, jpg, jpeg, png (maxsize: 2 MB)
                        </div>
                      </div>
                    ) : (
                      <div className="pt-1">
                        {currentItem?.ktp ? (
                          <span className="text-[#00a65a] font-medium hover:underline cursor-pointer">
                            {currentItem.ktp}
                          </span>
                        ) : (
                          ''
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                  <label className="w-[175px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Keterangan
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <textarea
                        rows={3}
                        value={draft.keterangan}
                        onChange={(e) => setDraft((p) => ({ ...p, keterangan: e.target.value }))}
                        className="w-full border border-slate-300 rounded-xs p-2.5 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1 whitespace-pre-line">{currentItem?.keterangan || ''}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteOpen}
        isAnimating={isDeleteAnimating}
        title="Konfirmasi"
        message={
          currentItem
            ? `Apakah anda yakin akan menghapus Pemberi Rekomendasi "${currentItem.nama}"?`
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

export default DetailRekomendasi;

