import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  getSekolahList,
  saveSekolahList,
  SEKOLAH_AKREDITASI_OPTIONS,
} from '../../../../data/referensiData';
import {
  useJenisInstitusiOptions,
  useProvinsiOptions,
  useKotaByProvinsiOptions,
} from '../../../../hooks/useReferensi';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/pendidikan/sekolah/tambah & /admin/referensi/pendidikan/sekolah/detail/:id | Komponen UI: Detail Sekolah */

const createInitialDraft = (item) => ({
  npsn: item?.npsn || '',
  provinsi: item?.provinsi || '',
  kota: item?.kota || '',
  jenisSekolah: item?.jenisSekolah || '',
  nama: item?.nama || '',
  alamat: item?.alamat || '',
  rt: item?.rt || '',
  rw: item?.rw || '',
  kodePos: item?.kodePos || '',
  telepon: item?.telepon || '',
  email: item?.email || '',
  website: item?.website || '',
  akreditasi: item?.akreditasi || '',
});

const DetailSekolah = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isAddMode = !id;

  const [allList, setAllList] = useState(() => getSekolahList());
  const provinsiOptions = useProvinsiOptions(null);
  const smaJenisOptions = useJenisInstitusiOptions(null, 'SMA / Sederajat');
  const smpJenisOptions = useJenisInstitusiOptions(null, 'SMP / Sederajat');
  const jenisSekolahOptions = useMemo(
    () => Array.from(new Set([...smaJenisOptions, ...smpJenisOptions])),
    [smaJenisOptions, smpJenisOptions]
  );

  const currentItem = useMemo(() => {
    if (isAddMode) return null;
    return allList.find((item) => item.id === id || item.npsn === id) || null;
  }, [allList, id, isAddMode]);

  const [isEditing, setIsEditing] = useState(isAddMode);
  const [draft, setDraft] = useState(() => createInitialDraft(currentItem));

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleteAnimating, setIsDeleteAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const isFormMode = isAddMode || isEditing;

  const kotaFormOptions = useKotaByProvinsiOptions(draft.provinsi, null);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allList
      .filter(
        (item) =>
          (item.npsn || '').toLowerCase().includes(q) ||
          (item.nama || '').toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [allList, searchQuery]);

  const handleSelectSuggestion = (item) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setIsEditing(false);
    setDraft(createInitialDraft(item));
    navigate(`/admin/referensi/pendidikan/sekolah/detail/${item.id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      handleSelectSuggestion(searchSuggestions[0]);
    } else if (searchQuery.trim()) {
      showToast(`Sekolah "${searchQuery.trim()}" tidak ditemukan.`, 'warning');
    }
  };

  const handleGoToAddNew = () => {
    setIsEditing(true);
    setDraft(createInitialDraft(null));
    navigate('/admin/referensi/pendidikan/sekolah/tambah');
  };

  const handleStartEdit = () => {
    if (!currentItem) return;
    setDraft(createInitialDraft(currentItem));
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (isAddMode) {
      navigate('/admin/referensi/pendidikan/sekolah');
      return;
    }
    setDraft(createInitialDraft(currentItem));
    setIsEditing(false);
  };

  const handleSaveSekolah = () => {
    const npsn = draft.npsn.trim();
    const nama = draft.nama.trim();
    const provinsi = draft.provinsi.trim();
    const kota = draft.kota.trim();

    if (!npsn) {
      showToast('NPSN wajib diisi.', 'warning');
      return;
    }
    if (!provinsi || !kota) {
      showToast('Provinsi dan Kota / Kabupaten wajib dipilih.', 'warning');
      return;
    }
    if (!nama) {
      showToast('Nama Sekolah wajib diisi.', 'warning');
      return;
    }

    const payload = {
      npsn,
      provinsi,
      kota,
      jenisSekolah: draft.jenisSekolah,
      nama,
      alamat: draft.alamat.trim(),
      rt: draft.rt.trim(),
      rw: draft.rw.trim(),
      kodePos: draft.kodePos.trim(),
      telepon: draft.telepon.trim(),
      email: draft.email.trim(),
      website: draft.website.trim(),
      akreditasi: draft.akreditasi,
    };

    if (isAddMode) {
      const isDuplicate = allList.some((item) => item.npsn === npsn);
      if (isDuplicate) {
        showToast(`Sekolah dengan NPSN "${npsn}" sudah terdaftar.`, 'warning');
        return;
      }
      const created = { id: npsn, ...payload };
      const nextList = [created, ...allList];
      setAllList(nextList);
      saveSekolahList(nextList);
      setIsEditing(false);
      showToast(`Sekolah "${nama}" berhasil ditambahkan.`);
      navigate(`/admin/referensi/pendidikan/sekolah/detail/${created.id}`, { replace: true });
      return;
    }

    if (!currentItem) return;
    const nextList = allList.map((item) =>
      item.id === currentItem.id ? { ...item, ...payload } : item
    );
    setAllList(nextList);
    saveSekolahList(nextList);
    setIsEditing(false);
    showToast(`Detail Sekolah "${nama}" berhasil disimpan.`);
  };

  const handleConfirmDelete = () => {
    if (!currentItem) return;
    const nextList = allList.filter((item) => item.id !== currentItem.id);
    saveSekolahList(nextList);
    setIsDeleteAnimating(false);
    setTimeout(() => {
      setIsDeleteOpen(false);
      navigate('/admin/referensi/pendidikan/sekolah');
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
        {/* BREADCRUMB & HEADER PERSIS GAMBAR 4 SIAKAD data_sekolah/detail */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pendidikan</span>
            <span className="text-slate-400">›</span>
            <Link
              to="/admin/referensi/pendidikan/sekolah"
              className="text-slate-700 font-semibold hover:underline"
            >
              Sekolah
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Detail Sekolah</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Sekolah</h1>
            <span className="text-[15px] text-slate-400 font-light">Detail Sekolah</span>
          </div>
        </div>

        {/* CARD DETAIL / FORM SEKOLAH */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-5">
          {/* TOOLBAR ATAS */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 pb-4 border-b border-slate-100">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center h-[36px] max-w-[360px] w-full"
            >
              <input
                type="text"
                placeholder="Cari Sekolah"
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
                title="Cari Sekolah"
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
                      {item.npsn} - {item.nama}
                    </button>
                  ))}
                </div>
              )}
            </form>

            {/* TOMBOL AKSI KANAN */}
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/referensi/pendidikan/sekolah')}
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
                    onClick={handleSaveSekolah}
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
              Data sekolah tidak ditemukan.{' '}
              <Link
                to="/admin/referensi/pendidikan/sekolah"
                className="text-[#337ab7] font-semibold hover:underline"
              >
                Kembali ke daftar sekolah
              </Link>
            </div>
          ) : (
            /* FORM / DETAIL 2 KOLOM (13 FIELD PERSIS GAMBAR 4 SIAKAD) */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 text-[13px]">
              {/* Kolom Kiri (7 Field) */}
              <div className="divide-y divide-slate-100">
                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    NPSN
                    {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                  </label>
                  <div className="flex-1 text-slate-800 tabular-nums">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.npsn}
                        onChange={(e) => setDraft((p) => ({ ...p, npsn: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.npsn || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Provinsi
                    {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <select
                        value={draft.provinsi}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, provinsi: e.target.value, kota: '' }))
                        }
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      >
                        <option value="">-- Pilih Provinsi --</option>
                        {provinsiOptions.map((prov) => (
                          <option key={prov} value={prov}>
                            {prov}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="pt-1">{currentItem?.provinsi || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Kota
                    {isFormMode && <span className="text-[#f15a4a] ml-0.5">*</span>}
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <select
                        value={draft.kota}
                        onChange={(e) => setDraft((p) => ({ ...p, kota: e.target.value }))}
                        disabled={!draft.provinsi}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-2.5 bg-white disabled:bg-slate-50 outline-none focus:border-[#00a65a]"
                      >
                        <option value="">-- Pilih Kota / Kabupaten --</option>
                        {kotaFormOptions.map((kota) => (
                          <option key={kota} value={kota}>
                            {kota}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="pt-1">{currentItem?.kota || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Jenis Sekolah
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <select
                        value={draft.jenisSekolah}
                        onChange={(e) => setDraft((p) => ({ ...p, jenisSekolah: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      >
                        <option value="">-- Pilih Jenis Sekolah --</option>
                        {jenisSekolahOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="pt-1">{currentItem?.jenisSekolah || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Nama Sekolah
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
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">Alamat</label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.alamat}
                        onChange={(e) => setDraft((p) => ({ ...p, alamat: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.alamat || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">RT</label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.rt}
                        onChange={(e) => setDraft((p) => ({ ...p, rt: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.rt || ''}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Kolom Kanan (6 Field) */}
              <div className="divide-y divide-slate-100">
                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">RW</label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.rw}
                        onChange={(e) => setDraft((p) => ({ ...p, rw: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.rw || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Kode Pos
                  </label>
                  <div className="flex-1 text-slate-800 tabular-nums">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.kodePos}
                        onChange={(e) => setDraft((p) => ({ ...p, kodePos: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.kodePos || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Telepon
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.telepon}
                        onChange={(e) => setDraft((p) => ({ ...p, telepon: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.telepon || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">E-Mail</label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="email"
                        value={draft.email}
                        onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.email || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Website
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <input
                        type="text"
                        value={draft.website}
                        onChange={(e) => setDraft((p) => ({ ...p, website: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-3 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      <div className="pt-1">{currentItem?.website || ''}</div>
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4 border-b border-slate-100">
                  <label className="w-[165px] font-bold text-[#5271a8] shrink-0 pt-1">
                    Akreditasi
                  </label>
                  <div className="flex-1 text-slate-800">
                    {isFormMode ? (
                      <select
                        value={draft.akreditasi}
                        onChange={(e) => setDraft((p) => ({ ...p, akreditasi: e.target.value }))}
                        className="w-full h-[34px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      >
                        <option value="">-- Pilih Akreditasi --</option>
                        {SEKOLAH_AKREDITASI_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="pt-1">{currentItem?.akreditasi || ''}</div>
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
            ? `Apakah anda yakin akan menghapus sekolah "${currentItem.nama}"?`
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

export default DetailSekolah;

