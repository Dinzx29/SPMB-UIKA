import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import {
  KUESIONER_JENIS_OPTIONS,
  getKuesionerList,
  saveKuesionerList,
} from '../../../../data/referensiData';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pelengkap/pertanyaan-kuesioner/tambah, /detail/:id, /edit/:id, & /jawaban/:id | Komponen UI: Detail & Jawaban Pertanyaan Kuesioner */

const createInitialDraft = (item) => ({
  kode: item?.kode || '',
  nama: item?.nama || '',
  poin: item?.poin ?? '',
  jenis: item?.jenis || 'Single Answer',
});

const DetailKuesioner = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isAddMode = !id;
  const isEditRoute = location.pathname.includes('/edit/');
  const isJawabanRoute =
    location.pathname.includes('/jawaban/') || location.pathname.includes('/ms_jawaban/');

  const [allList, setAllList] = useState(() => getKuesionerList());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const currentItem = useMemo(() => {
    if (isAddMode) return null;
    return allList.find((item) => item.id === id || item.kode === id) || null;
  }, [allList, id, isAddMode]);

  const [isEditing, setIsEditing] = useState(isAddMode || isEditRoute);
  const [draft, setDraft] = useState(() => createInitialDraft(currentItem));

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // State CRUD inline Jawaban Pertanyaan (persis gambar 4 SIAKAD ms_jawaban)
  const [newAnswer, setNewAnswer] = useState({ kode: '', nama: '', poin: '' });
  const [editingAnswerId, setEditingAnswerId] = useState(null);
  const [editAnswerDraft, setEditAnswerDraft] = useState({ kode: '', nama: '', poin: '' });

  const routeKey = `${id || 'new'}-${isEditRoute ? 'edit' : 'view'}-${isJawabanRoute ? 'jaw' : 'data'}`;
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey);
  if (prevRouteKey !== routeKey) {
    setPrevRouteKey(routeKey);
    setIsEditing(isAddMode || isEditRoute);
    setDraft(createInitialDraft(currentItem));
    setEditingAnswerId(null);
  }

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    message: '',
    action: null,
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const isFormMode = isAddMode || isEditing;
  const activeTab = isJawabanRoute && !isAddMode ? 'jawaban' : 'data';

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allList
      .filter(
        (item) =>
          (item.kode || '').toLowerCase().includes(q) ||
          (item.nama || '').toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [allList, searchQuery]);

  const persistList = (nextList) => {
    setAllList(nextList);
    saveKuesionerList(nextList);
  };

  const handleSelectSuggestion = (item) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setIsEditing(false);
    setEditingAnswerId(null);
    setDraft(createInitialDraft(item));
    if (activeTab === 'jawaban') {
      navigate(`/admin/referensi/pelengkap/pertanyaan-kuesioner/jawaban/${item.id}`);
    } else {
      navigate(`/admin/referensi/pelengkap/pertanyaan-kuesioner/detail/${item.id}`);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      handleSelectSuggestion(searchSuggestions[0]);
    } else if (searchQuery.trim()) {
      showToast(`Pertanyaan Kuesioner "${searchQuery.trim()}" tidak ditemukan.`, 'warning');
    }
  };

  const handleGoToAddNew = () => {
    setIsEditing(true);
    setDraft(createInitialDraft(null));
    navigate('/admin/referensi/pelengkap/pertanyaan-kuesioner/tambah');
  };

  const handleStartEdit = () => {
    if (!currentItem) return;
    setDraft(createInitialDraft(currentItem));
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (isAddMode) {
      navigate('/admin/referensi/pelengkap/pertanyaan-kuesioner');
      return;
    }
    setDraft(createInitialDraft(currentItem));
    setIsEditing(false);
  };

  const handleSavePertanyaan = () => {
    const kode = draft.kode.trim();
    const nama = draft.nama.trim();
    const poin = String(draft.poin ?? '').trim();
    const jenis = draft.jenis || 'Single Answer';

    if (!kode) {
      showToast('Kode Pertanyaan wajib diisi.', 'warning');
      return;
    }
    if (!nama) {
      showToast('Nama Pertanyaan wajib diisi.', 'warning');
      return;
    }

    const isDuplicateKode = allList.some(
      (item) =>
        item.kode.toLowerCase() === kode.toLowerCase() &&
        (!currentItem || item.id !== currentItem.id)
    );
    if (isDuplicateKode) {
      showToast(`Kode Pertanyaan "${kode}" sudah digunakan.`, 'warning');
      return;
    }

    if (isAddMode) {
      const created = {
        id: kode,
        kode,
        nama,
        jenis,
        wajib: true,
        poin,
        isDefault: false,
        jawaban: [],
      };
      const nextList = [...allList, created];
      persistList(nextList);
      setIsEditing(false);
      showToast(`Pertanyaan "${nama}" berhasil ditambahkan.`);
      navigate(`/admin/referensi/pelengkap/pertanyaan-kuesioner/detail/${created.id}`, {
        replace: true,
      });
      return;
    }

    if (!currentItem) return;
    const nextList = allList.map((item) =>
      item.id === currentItem.id
        ? {
            ...item,
            kode,
            nama,
            poin,
            jenis,
          }
        : item
    );
    persistList(nextList);
    setIsEditing(false);
    showToast(`Data pertanyaan "${nama}" berhasil disimpan.`);
  };

  const openConfirmModal = (message, action) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      message,
      action,
    });
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal({ isOpen: false, isAnimating: false, message: '', action: null });
    }, 150);
  };

  const handleConfirmModalAction = () => {
    const action = confirmModal.action;
    closeConfirmModal();
    if (typeof action === 'function') {
      action();
    }
  };

  const handleRequestDeletePertanyaan = () => {
    if (!currentItem || currentItem.isDefault) return;
    openConfirmModal(
      `Apakah anda yakin akan menghapus pertanyaan "${currentItem.nama}"?`,
      () => {
        const nextList = allList.filter((item) => item.id !== currentItem.id);
        persistList(nextList);
        navigate('/admin/referensi/pelengkap/pertanyaan-kuesioner');
      }
    );
  };

  // === HANDLER JAWABAN PERTANYAAN ===
  const jawabanList = useMemo(
    () => (Array.isArray(currentItem?.jawaban) ? currentItem.jawaban : []),
    [currentItem]
  );

  const updateCurrentJawaban = (updater) => {
    if (!currentItem) return;
    const nextList = allList.map((item) => {
      if (item.id !== currentItem.id) return item;
      const prevJawaban = Array.isArray(item.jawaban) ? item.jawaban : [];
      const nextJawaban = typeof updater === 'function' ? updater(prevJawaban) : updater;
      return { ...item, jawaban: nextJawaban };
    });
    persistList(nextList);
  };

  const handleAddAnswer = () => {
    const kode = newAnswer.kode.trim();
    const nama = newAnswer.nama.trim();
    const poin = String(newAnswer.poin ?? '').trim();

    if (!kode) {
      showToast('Kode Jawaban wajib diisi.', 'warning');
      return;
    }
    if (!nama) {
      showToast('Nama Jawaban wajib diisi.', 'warning');
      return;
    }
    if (jawabanList.some((j) => j.kode.toLowerCase() === kode.toLowerCase())) {
      showToast(`Kode Jawaban "${kode}" sudah ada.`, 'warning');
      return;
    }

    updateCurrentJawaban((prev) => [
      ...prev,
      {
        id: `jaw-${currentItem.id}-${Date.now()}`,
        kode,
        nama,
        poin,
      },
    ]);
    setNewAnswer({ kode: '', nama: '', poin: '' });
    showToast(`Jawaban "${nama}" berhasil ditambahkan.`);
  };

  const handleStartEditAnswer = (row) => {
    setEditingAnswerId(row.id);
    setEditAnswerDraft({
      kode: row.kode || '',
      nama: row.nama || '',
      poin: row.poin ?? '',
    });
  };

  const handleSaveEditAnswer = () => {
    const kode = editAnswerDraft.kode.trim();
    const nama = editAnswerDraft.nama.trim();
    const poin = String(editAnswerDraft.poin ?? '').trim();

    if (!kode || !nama) {
      showToast('Kode Jawaban dan Nama Jawaban wajib diisi.', 'warning');
      return;
    }
    if (
      jawabanList.some(
        (j) => j.id !== editingAnswerId && j.kode.toLowerCase() === kode.toLowerCase()
      )
    ) {
      showToast(`Kode Jawaban "${kode}" sudah digunakan.`, 'warning');
      return;
    }

    updateCurrentJawaban((prev) =>
      prev.map((item) =>
        item.id === editingAnswerId ? { ...item, kode, nama, poin } : item
      )
    );
    setEditingAnswerId(null);
    showToast(`Jawaban "${nama}" berhasil diperbarui.`);
  };

  const handleRequestDeleteAnswer = (row) => {
    openConfirmModal(`Apakah anda yakin akan menghapus jawaban "${row.nama}"?`, () => {
      updateCurrentJawaban((prev) => prev.filter((item) => item.id !== row.id));
      if (editingAnswerId === row.id) setEditingAnswerId(null);
      showToast(`Jawaban "${row.nama}" berhasil dihapus.`);
    });
  };

  const subtitleText = activeTab === 'jawaban' ? 'Jawaban Pertanyaan' : 'Detail Pertanyaan';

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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR 3, 4, 5 SIAKAD */}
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
              to="/admin/referensi/pelengkap/pertanyaan-kuesioner"
              className="text-slate-700 font-semibold hover:underline"
            >
              Pertanyaan Kuesioner
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">{subtitleText}</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kuesioner</h1>
            <span className="text-[14px] text-slate-400 font-normal">{subtitleText}</span>
          </div>
        </div>

        {/* CARD UTAMA */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-5">
          {/* TOOLBAR ATAS: TOGGLE SIDEBAR + AUTOCOMPLETE + TOMBOL KANAN */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 pb-4 border-b border-slate-100">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center h-[36px] max-w-[380px] w-full"
            >
              <button
                type="button"
                onClick={() => setIsSidebarOpen((prev) => !prev)}
                title={isSidebarOpen ? 'Sembunyikan Menu Kiri' : 'Tampilkan Menu Kiri'}
                className="h-full px-3 bg-[#f39c12] hover:bg-[#e08e0b] text-white rounded-l-sm flex items-center justify-center transition-colors cursor-pointer font-bold text-[13px] shrink-0"
              >
                {isSidebarOpen ? '«' : '»'}
              </button>
              <input
                type="text"
                placeholder="Cari Pertanyaan Kuesioner"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setTimeout(() => setIsSearchOpen(false), 160)}
                className="flex-1 h-full border-y border-slate-300 px-3 text-[13px] text-slate-700 bg-white outline-none placeholder-slate-400 focus:border-[#00a65a]"
              />
              <button
                type="submit"
                title="Cari Pertanyaan Kuesioner"
                className="h-full px-3.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer shrink-0"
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
                      {item.kode} - {item.nama}
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* TOMBOL AKSI KANAN */}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/referensi/pelengkap/pertanyaan-kuesioner')}
                className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Kembali ke Daftar</span>
              </button>

              {activeTab === 'data' &&
                (isFormMode ? (
                  <>
                    <button
                      type="button"
                      onClick={handleSavePertanyaan}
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
                        {!currentItem?.isDefault && (
                          <button
                            type="button"
                            onClick={handleRequestDeletePertanyaan}
                            className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            <span>Hapus</span>
                          </button>
                        )}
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

                    {!currentItem?.isDefault && (
                      <button
                        type="button"
                        onClick={handleRequestDeletePertanyaan}
                        className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>Hapus</span>
                      </button>
                    )}
                  </>
                ))}
            </div>
          </div>

          {/* KONTEN UTAMA: SIDEBAR KIRI + PANEL KANAN */}
          <div className="flex flex-col md:flex-row gap-6">
            {isSidebarOpen && (
              <div className="w-full md:w-[175px] shrink-0 md:border-r md:border-slate-100 md:pr-4">
                <div className="flex md:flex-col gap-1">
                  <button
                    type="button"
                    disabled={isAddMode}
                    onClick={() => {
                      if (!currentItem) return;
                      setIsEditing(false);
                      navigate(
                        `/admin/referensi/pelengkap/pertanyaan-kuesioner/detail/${currentItem.id}`
                      );
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-[13px] rounded-xs transition-colors ${
                      activeTab === 'data'
                        ? isAddMode
                          ? 'bg-[#eef6fb] border-l-[3px] border-[#00a6e8] text-[#7fb7d6] font-medium cursor-default'
                          : 'bg-[#eef6fb] border-l-[3px] border-[#00a6e8] text-[#0088cc] font-semibold cursor-pointer'
                        : 'bg-[#f6f8fa] text-slate-600 hover:bg-[#eef6fb] hover:text-[#0088cc] cursor-pointer'
                    }`}
                  >
                    Data Pertanyaan
                  </button>
                  <button
                    type="button"
                    disabled={isAddMode || !currentItem}
                    onClick={() => {
                      if (!currentItem) return;
                      setIsEditing(false);
                      setEditingAnswerId(null);
                      navigate(
                        `/admin/referensi/pelengkap/pertanyaan-kuesioner/jawaban/${currentItem.id}`
                      );
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-[13px] rounded-xs transition-colors ${
                      activeTab === 'jawaban'
                        ? 'bg-[#eef6fb] border-l-[3px] border-[#00a6e8] text-[#0088cc] font-semibold cursor-pointer'
                        : isAddMode || !currentItem
                          ? 'bg-[#f6f8fa] text-slate-400 cursor-not-allowed'
                          : 'bg-[#f6f8fa] text-slate-600 hover:bg-[#eef6fb] hover:text-[#0088cc] cursor-pointer'
                    }`}
                  >
                    Jawaban
                  </button>
                </div>
              </div>
            )}

            <div className="flex-1 min-w-0">
              {!isAddMode && !currentItem ? (
                <div className="py-10 text-center text-slate-500 text-[13.5px]">
                  Data pertanyaan kuesioner tidak ditemukan.{' '}
                  <Link
                    to="/admin/referensi/pelengkap/pertanyaan-kuesioner"
                    className="text-[#337ab7] font-semibold hover:underline"
                  >
                    Kembali ke daftar pertanyaan
                  </Link>
                </div>
              ) : activeTab === 'jawaban' ? (
                /* TAB JAWABAN PERTANYAAN (PERSIS GAMBAR 4 SIAKAD ms_jawaban) */
                <div className="space-y-4">
                  <div className="bg-[#f0f7fc] border-l-[3px] border-[#3c8dbc] px-4 py-3 text-[13px] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-10">
                    <span className="font-bold text-[#5271a8] min-w-[115px]">Pertanyaan</span>
                    <span className="text-slate-800">{currentItem?.nama}</span>
                  </div>

                  <div className="overflow-x-auto border-b-2 border-[#004b87]">
                    <table className="w-full text-left text-[13px] border-collapse min-w-[600px]">
                      <thead>
                        <tr className="bg-[#004b87] text-white font-semibold">
                          <th className="py-2.5 px-4 w-[135px] text-center border-r border-white">
                            Kode Jawaban
                          </th>
                          <th className="py-2.5 px-4 text-center border-r border-white">
                            Nama Jawaban
                          </th>
                          <th className="py-2.5 px-4 w-[130px] text-center border-r border-white">
                            Poin Jawaban
                          </th>
                          <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {/* BARIS TAMBAH JAWABAN INLINE (SELALU TAMPIL DI ATAS PERSIS GAMBAR 4) */}
                        <tr className="bg-white">
                          <td className="py-2 px-2.5">
                            <input
                              type="text"
                              value={newAnswer.kode}
                              onChange={(e) =>
                                setNewAnswer((p) => ({ ...p, kode: e.target.value }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleAddAnswer();
                                }
                              }}
                              className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                            />
                          </td>
                          <td className="py-2 px-2.5">
                            <input
                              type="text"
                              value={newAnswer.nama}
                              onChange={(e) =>
                                setNewAnswer((p) => ({ ...p, nama: e.target.value }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleAddAnswer();
                                }
                              }}
                              className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                            />
                          </td>
                          <td className="py-2 px-2.5">
                            <input
                              type="text"
                              value={newAnswer.poin}
                              onChange={(e) =>
                                setNewAnswer((p) => ({ ...p, poin: e.target.value }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleAddAnswer();
                                }
                              }}
                              className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                            />
                          </td>
                          <td className="py-2 px-2.5 text-left">
                            <button
                              type="button"
                              onClick={handleAddAnswer}
                              title="Simpan Jawaban"
                              className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                              </svg>
                            </button>
                          </td>
                        </tr>

                        {jawabanList.length > 0 ? (
                          jawabanList.map((row, idx) => {
                            const isRowEditing = editingAnswerId === row.id;
                            return (
                              <tr
                                key={row.id}
                                className={`${
                                  idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                                } hover:bg-blue-50/40 transition-colors`}
                              >
                                <td className="py-2.5 px-4 text-slate-700 tabular-nums">
                                  {isRowEditing ? (
                                    <input
                                      type="text"
                                      value={editAnswerDraft.kode}
                                      onChange={(e) =>
                                        setEditAnswerDraft((p) => ({ ...p, kode: e.target.value }))
                                      }
                                      className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                                    />
                                  ) : (
                                    row.kode
                                  )}
                                </td>
                                <td className="py-2.5 px-4 text-slate-700">
                                  {isRowEditing ? (
                                    <input
                                      type="text"
                                      value={editAnswerDraft.nama}
                                      onChange={(e) =>
                                        setEditAnswerDraft((p) => ({ ...p, nama: e.target.value }))
                                      }
                                      className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                                    />
                                  ) : (
                                    row.nama
                                  )}
                                </td>
                                <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                                  {isRowEditing ? (
                                    <input
                                      type="text"
                                      value={editAnswerDraft.poin}
                                      onChange={(e) =>
                                        setEditAnswerDraft((p) => ({ ...p, poin: e.target.value }))
                                      }
                                      className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                                    />
                                  ) : row.poin !== '' &&
                                    row.poin !== null &&
                                    row.poin !== undefined ? (
                                    row.poin
                                  ) : (
                                    ''
                                  )}
                                </td>
                                <td className="py-2.5 px-2.5 text-left">
                                  {isRowEditing ? (
                                    <div className="inline-flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={handleSaveEditAnswer}
                                        title="Simpan Perubahan"
                                        className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                                      >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                                        </svg>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setEditingAnswerId(null)}
                                        title="Batal Edit"
                                        className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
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
                                        onClick={() => handleStartEditAnswer(row)}
                                        title="Edit Jawaban"
                                        className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                                      >
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleRequestDeleteAnswer(row)}
                                        title="Hapus Jawaban"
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
                          })
                        ) : (
                          <tr>
                            <td colSpan={4} className="py-3.5 text-center text-slate-500 bg-[#f9fafb]">
                              Data kosong
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                /* TAB DATA PERTANYAAN: DETAIL / TAMBAH / EDIT (PERSIS GAMBAR 3 & 5 SIAKAD) */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 text-[13px]">
                  {/* Kolom Kiri */}
                  <div className="divide-y divide-slate-100">
                    <div className="py-2.5 flex items-start gap-4">
                      <label className="w-[155px] font-bold text-[#5271a8] shrink-0 pt-1">
                        Kode Pertanyaan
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
                          <div className="pt-1 tabular-nums">{currentItem?.kode || ''}</div>
                        )}
                      </div>
                    </div>

                    <div className="py-2.5 flex items-start gap-4">
                      <label className="w-[155px] font-bold text-[#5271a8] shrink-0 pt-1">
                        Nama Pertanyaan
                        {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                      </label>
                      <div className="flex-1 text-slate-800">
                        {isFormMode ? (
                          <textarea
                            rows={7}
                            value={draft.nama}
                            onChange={(e) => setDraft((p) => ({ ...p, nama: e.target.value }))}
                            className="w-full border border-slate-300 rounded-xs p-2.5 bg-white outline-none focus:border-[#00a65a]"
                          />
                        ) : (
                          <div className="pt-1 leading-relaxed">{currentItem?.nama || ''}</div>
                        )}
                      </div>
                    </div>

                    <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                      <label className="w-[155px] font-bold text-[#5271a8] shrink-0 pt-1">
                        Poin Pertanyaan
                      </label>
                      <div className="flex-1 text-slate-800">
                        {isFormMode ? (
                          <input
                            type="text"
                            value={draft.poin}
                            onChange={(e) => setDraft((p) => ({ ...p, poin: e.target.value }))}
                            className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                          />
                        ) : (
                          <div className="pt-1 tabular-nums">{currentItem?.poin || ''}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Kolom Kanan */}
                  <div className="divide-y divide-slate-100">
                    <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                      <label className="w-[155px] font-bold text-[#5271a8] shrink-0 pt-1">
                        Jenis Pertanyaan
                        {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                      </label>
                      <div className="flex-1 text-slate-800">
                        {isFormMode ? (
                          <div className="space-y-2 pt-1">
                            {KUESIONER_JENIS_OPTIONS.map((opt) => (
                              <label
                                key={opt}
                                className="flex items-center gap-2.5 cursor-pointer text-slate-700"
                              >
                                <input
                                  type="radio"
                                  name="jenisPertanyaan"
                                  value={opt}
                                  checked={draft.jenis === opt}
                                  onChange={() => setDraft((p) => ({ ...p, jenis: opt }))}
                                  className="w-4 h-4 accent-[#004b87] cursor-pointer"
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        ) : (
                          <div className="pt-1">{currentItem?.jenis || ''}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ModalKonfirmasiReferensi
        isOpen={confirmModal.isOpen}
        isAnimating={confirmModal.isAnimating}
        title="Konfirmasi"
        message={confirmModal.message}
        onClose={closeConfirmModal}
        onConfirm={handleConfirmModalAction}
      />
    </div>
  );
};

export default DetailKuesioner;
