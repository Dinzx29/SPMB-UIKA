import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  getJenisSeleksiList,
  saveJenisSeleksiList,
} from '../../../../data/referensiData';
import { ModalKonfirmasiReferensi } from '../../../../components/referensi/ModalReferensi';

/** Alamat: /admin/referensi/seleksi/jenis-seleksi/detail/:id | Komponen UI: Detail Jenis Seleksi */

const JENIS_AKUN_OPTIONS = [
  '',
  'Biaya Pendaftaran',
  'Biaya Seleksi',
  'Biaya Tes Kesehatan',
  'Biaya Tes Wawancara',
];

const DetailJenisSeleksi = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [allList, setAllList] = useState(() => getJenisSeleksiList());
  const currentItem = useMemo(
    () => allList.find((item) => item.id === id) || allList[0] || null,
    [allList, id]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(() => ({
    kode: currentItem?.kode || '',
    nama: currentItem?.nama || '',
    keterangan: currentItem?.keterangan || '',
    wajibMengikuti: Boolean(currentItem?.wajibMengikuti),
    wajibLulus: Boolean(currentItem?.wajibLulus),
    dayaTampung: currentItem?.dayaTampung || '',
    menggunakanRuangan: Boolean(currentItem?.menggunakanRuangan),
    bebasTes: Boolean(currentItem?.bebasTes),
    cbt: Boolean(currentItem?.cbt),
    jenisAkun: currentItem?.jenisAkun || '',
  }));

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleteAnimating, setIsDeleteAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allList
      .filter(
        (item) =>
          item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allList, searchQuery]);

  const handleSelectItem = (item) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setIsEditing(false);
    navigate(`/admin/referensi/seleksi/jenis-seleksi/detail/${item.id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      handleSelectItem(searchSuggestions[0]);
    } else if (searchQuery.trim()) {
      showToast(`Jenis Seleksi "${searchQuery.trim()}" tidak ditemukan.`, 'warning');
    }
  };

  const handleStartEdit = () => {
    if (!currentItem) return;
    setDraft({
      kode: currentItem.kode || '',
      nama: currentItem.nama || '',
      keterangan: currentItem.keterangan || '',
      wajibMengikuti: Boolean(currentItem.wajibMengikuti),
      wajibLulus: Boolean(currentItem.wajibLulus),
      dayaTampung: currentItem.dayaTampung || '',
      menggunakanRuangan: Boolean(currentItem.menggunakanRuangan),
      bebasTes: Boolean(currentItem.bebasTes),
      cbt: Boolean(currentItem.cbt),
      jenisAkun: currentItem.jenisAkun || '',
    });
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!currentItem) return;
    const kode = draft.kode.trim();
    const nama = draft.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Jenis Seleksi wajib diisi.', 'warning');
      return;
    }
    const nextList = allList.map((item) =>
      item.id === currentItem.id
        ? {
            ...item,
            kode,
            nama,
            keterangan: draft.keterangan.trim(),
            wajibMengikuti: Boolean(draft.wajibMengikuti),
            wajibLulus: Boolean(draft.wajibLulus),
            dayaTampung: draft.dayaTampung.trim(),
            menggunakanRuangan: Boolean(draft.menggunakanRuangan),
            bebasTes: Boolean(draft.bebasTes),
            cbt: Boolean(draft.cbt),
            jenisAkun: draft.jenisAkun,
          }
        : item
    );
    setAllList(nextList);
    saveJenisSeleksiList(nextList);
    setIsEditing(false);
    showToast(`Detail Jenis Seleksi "${nama}" berhasil disimpan.`);
  };

  const handleConfirmDelete = () => {
    if (!currentItem) return;
    const nextList = allList.filter((item) => item.id !== currentItem.id);
    saveJenisSeleksiList(nextList);
    setIsDeleteAnimating(false);
    setTimeout(() => {
      setIsDeleteOpen(false);
      navigate('/admin/referensi/seleksi/jenis-seleksi');
    }, 150);
  };

  const renderCheckIcon = (val) =>
    val ? (
      <span className="text-[#00a65a] font-bold text-sm">✓</span>
    ) : (
      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
    );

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
              to="/admin/referensi/seleksi/jenis-seleksi"
              className="text-slate-700 font-semibold hover:underline"
            >
              Jenis Seleksi
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Detail Jenis Seleksi</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Jenis Seleksi</h1>
            <span className="text-[15px] text-slate-400 font-light">Detail Jenis Seleksi</span>
          </div>
        </div>

        {/* CARD DETAIL JENIS SELEKSI PERSIS GAMBAR 4 SIAKAD */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-5">
          {/* TOOLBAR ATAS */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pb-4 border-b border-slate-100">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center h-[36px] max-w-[360px] w-full"
            >
              <input
                type="text"
                placeholder="Cari Jenis Seleksi"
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
                title="Cari Jenis Seleksi"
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
                      onMouseDown={() => handleSelectItem(item)}
                      className="w-full text-left px-3 py-2 text-[12.5px] text-slate-700 hover:bg-[#0088cc] hover:text-white transition-colors cursor-pointer truncate block"
                    >
                      {item.kode} - {item.nama}
                    </button>
                  ))}
                </div>
              )}
            </form>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/referensi/seleksi/jenis-seleksi')}
                className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Kembali ke Daftar</span>
              </button>

              {isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={handleSaveEdit}
                    className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <span>Simpan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <span>Batal</span>
                  </button>
                </>
              ) : (
                <>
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

          {/* 2 KOLOM DETAIL FIELDS */}
          {currentItem && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 text-[13px]">
              {/* Kolom Kiri */}
              <div className="divide-y divide-slate-100">
                <div className="py-2.5 flex items-start gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Kode</span>
                  <div className="flex-1 text-slate-800">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.kode}
                        onChange={(e) => setDraft((p) => ({ ...p, kode: e.target.value }))}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      currentItem.kode
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Nama</span>
                  <div className="flex-1 text-slate-800 leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.nama}
                        onChange={(e) => setDraft((p) => ({ ...p, nama: e.target.value }))}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      currentItem.nama
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-start gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Keterangan</span>
                  <div className="flex-1 text-slate-800">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.keterangan}
                        onChange={(e) => setDraft((p) => ({ ...p, keterangan: e.target.value }))}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      currentItem.keterangan || ''
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">
                    Wajib Mengikuti?
                  </span>
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={draft.wajibMengikuti}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, wajibMengikuti: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#004b87] cursor-pointer"
                      />
                    ) : (
                      renderCheckIcon(currentItem.wajibMengikuti)
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-4 border-b border-slate-100">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Wajib Lulus?</span>
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={draft.wajibLulus}
                        onChange={(e) => setDraft((p) => ({ ...p, wajibLulus: e.target.checked }))}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer"
                      />
                    ) : (
                      renderCheckIcon(currentItem.wajibLulus)
                    )}
                  </div>
                </div>
              </div>

              {/* Kolom Kanan */}
              <div className="divide-y divide-slate-100">
                <div className="py-2.5 flex items-start gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Daya Tampung</span>
                  <div className="flex-1 text-slate-800">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.dayaTampung}
                        onChange={(e) => setDraft((p) => ({ ...p, dayaTampung: e.target.value }))}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      currentItem.dayaTampung || ''
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">
                    Menggunakan Ruangan?
                  </span>
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={draft.menggunakanRuangan}
                        onChange={(e) =>
                          setDraft((p) => ({ ...p, menggunakanRuangan: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#004b87] cursor-pointer"
                      />
                    ) : (
                      renderCheckIcon(currentItem.menggunakanRuangan)
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Bebas Tes?</span>
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={draft.bebasTes}
                        onChange={(e) => setDraft((p) => ({ ...p, bebasTes: e.target.checked }))}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer"
                      />
                    ) : (
                      renderCheckIcon(currentItem.bebasTes)
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-4">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">CBT?</span>
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={draft.cbt}
                        onChange={(e) => setDraft((p) => ({ ...p, cbt: e.target.checked }))}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer"
                      />
                    ) : (
                      renderCheckIcon(currentItem.cbt)
                    )}
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-4 border-b border-slate-100">
                  <span className="w-[180px] font-bold text-[#5271a8] shrink-0">Jenis Akun</span>
                  <div className="flex-1 text-slate-800">
                    {isEditing ? (
                      <select
                        value={draft.jenisAkun}
                        onChange={(e) => setDraft((p) => ({ ...p, jenisAkun: e.target.value }))}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2 bg-white outline-none focus:border-[#00a65a]"
                      >
                        {JENIS_AKUN_OPTIONS.map((opt) => (
                          <option key={opt || 'empty'} value={opt}>
                            {opt || '-- Pilih Jenis Akun --'}
                          </option>
                        ))}
                      </select>
                    ) : (
                      currentItem.jenisAkun || ''
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BOX KETERANGAN BIRU MUDA PERSIS GAMBAR 4 SIAKAD */}
          <div className="bg-[#eef5fb] px-4 py-3.5 rounded-xs text-[13px] text-slate-700 leading-relaxed">
            <div className="font-bold text-slate-900">Keterangan:</div>
            <div>
              Jenis Akun digunakan untuk generate tagihan seleksi sesuai jenis akun yang dipilih
            </div>
          </div>
        </div>
      </div>

      <ModalKonfirmasiReferensi
        isOpen={isDeleteOpen}
        isAnimating={isDeleteAnimating}
        title="Konfirmasi"
        message={
          currentItem
            ? `Apakah anda yakin akan menghapus Jenis Seleksi "${currentItem.nama}"?`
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

export default DetailJenisSeleksi;

