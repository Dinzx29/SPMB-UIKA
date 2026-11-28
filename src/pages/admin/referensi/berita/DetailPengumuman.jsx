import { useState, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  getPengumumanList,
  savePengumumanList,
} from '../../../../data/referensiData';

/** Alamat: /admin/referensi/berita/pengumuman/tambah & /detail/:id | Komponen UI: Detail Berita Pengumuman & Informasi */

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const formatNowDateParts = () => {
  const now = new Date();
  const day = now.getDate();
  const month = MONTHS_ID[now.getMonth()];
  const year = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return {
    tanggal: `${day} ${month} ${year},`,
    waktu: `${hh}:${mm}:${ss}`,
  };
};

const countWords = (text) => {
  const trimmed = (text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
};

const EDITOR_MENUS = ['File', 'Edit', 'Insert', 'View', 'Format', 'Table', 'Tools'];

const DetailPengumuman = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const existingList = useMemo(() => getPengumumanList(), []);
  const existingItem = useMemo(
    () => (id ? existingList.find((item) => item.id === id) || null : null),
    [existingList, id]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);

  const [gambarName, setGambarName] = useState(existingItem?.gambar || '');
  const [judul, setJudul] = useState(existingItem?.judul || '');
  const [jenis, setJenis] = useState(existingItem?.jenis || 'Pengumuman');
  const [informasi, setInformasi] = useState(existingItem?.isi || '');
  const [tampilBeranda, setTampilBeranda] = useState(
    existingItem ? Boolean(existingItem.tampilBeranda) : false
  );
  const [tampilPendaftaran, setTampilPendaftaran] = useState(
    existingItem ? Boolean(existingItem.tampilPendaftaran) : false
  );
  const [aktif, setAktif] = useState(existingItem ? Boolean(existingItem.aktif) : true);
  const [lampiranList, setLampiranList] = useState(() =>
    Array.isArray(existingItem?.lampiran) && existingItem.lampiran.length > 0
      ? existingItem.lampiran.map((name, idx) => ({ id: `lamp-${idx}`, fileName: name }))
      : [{ id: 'lamp-0', fileName: '' }]
  );

  const [historyStack, setHistoryStack] = useState([existingItem?.isi || '']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const editorRef = useRef(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const wordCount = useMemo(() => countWords(informasi), [informasi]);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return existingList.filter((item) => item.judul.toLowerCase().includes(q)).slice(0, 6);
  }, [existingList, searchQuery]);

  const updateInformasiWithHistory = (nextValue) => {
    setInformasi(nextValue);
    setHistoryStack((prev) => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, nextValue];
    });
    setHistoryIndex((prev) => prev + 1);
  };

  const handleUndo = () => {
    if (historyIndex <= 0) return;
    const nextIdx = historyIndex - 1;
    setHistoryIndex(nextIdx);
    setInformasi(historyStack[nextIdx]);
  };

  const handleRedo = () => {
    if (historyIndex >= historyStack.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setInformasi(historyStack[nextIdx]);
  };

  const wrapSelection = (before, after = '') => {
    const el = editorRef.current;
    if (!el) return;
    const start = el.selectionStart ?? informasi.length;
    const end = el.selectionEnd ?? informasi.length;
    const selected = informasi.slice(start, end);
    const nextValue =
      informasi.slice(0, start) + before + (selected || 'teks') + after + informasi.slice(end);
    updateInformasiWithHistory(nextValue);
    requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + before.length + (selected || 'teks').length + after.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const handleSelectBerita = (item) => {
    setIsSearchDropdownOpen(false);
    setSearchQuery('');
    navigate(`/admin/referensi/berita/pengumuman/detail/${item.id}`);
    setGambarName(item.gambar || '');
    setJudul(item.judul || '');
    setJenis(item.jenis || 'Informasi');
    setInformasi(item.isi || '');
    setTampilBeranda(Boolean(item.tampilBeranda));
    setTampilPendaftaran(Boolean(item.tampilPendaftaran));
    setAktif(Boolean(item.aktif));
    setLampiranList(
      Array.isArray(item.lampiran) && item.lampiran.length > 0
        ? item.lampiran.map((name, idx) => ({ id: `lamp-${idx}`, fileName: name }))
        : [{ id: 'lamp-0', fileName: '' }]
    );
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      handleSelectBerita(searchSuggestions[0]);
    } else if (searchQuery.trim()) {
      showToast(`Berita "${searchQuery.trim()}" tidak ditemukan.`, 'warning');
    }
  };

  const handleGambarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setGambarName('');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 5 MB.', 'warning');
      e.target.value = '';
      return;
    }
    setGambarName(file.name);
  };

  const handleLampiranChange = (lampId, e) => {
    const file = e.target.files?.[0];
    if (file && file.size > 2 * 1024 * 1024) {
      showToast('Ukuran lampiran maksimal 2 MB.', 'warning');
      e.target.value = '';
      return;
    }
    setLampiranList((prev) =>
      prev.map((item) => (item.id === lampId ? { ...item, fileName: file ? file.name : '' } : item))
    );
  };

  const handleAddLampiran = () => {
    setLampiranList((prev) => [...prev, { id: `lamp-${Date.now()}`, fileName: '' }]);
  };

  const handleRemoveLampiran = (lampId) => {
    setLampiranList((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== lampId) : prev));
  };

  const handleSave = () => {
    const cleanJudul = judul.trim();
    const cleanInfo = informasi.trim();
    if (!cleanJudul) {
      showToast('Judul wajib diisi.', 'warning');
      return;
    }
    if (!cleanInfo) {
      showToast('Informasi wajib diisi.', 'warning');
      return;
    }

    const currentList = getPengumumanList();
    const lampiranNames = lampiranList.map((l) => l.fileName).filter(Boolean);

    if (existingItem) {
      const updated = currentList.map((item) =>
        item.id === existingItem.id
          ? {
              ...item,
              judul: cleanJudul,
              jenis,
              isi: cleanInfo,
              gambar: gambarName,
              lampiran: lampiranNames,
              tampilBeranda,
              tampilPendaftaran,
              aktif,
            }
          : item
      );
      savePengumumanList(updated);
      showToast(`Berita "${cleanJudul}" berhasil diperbarui.`);
    } else {
      const { tanggal, waktu } = formatNowDateParts();
      const newItem = {
        id: `peng-${Date.now()}`,
        judul: cleanJudul,
        jenis,
        tanggal,
        waktu,
        diposting: 'Aulia Rahman Syah, S.Kom.',
        isi: cleanInfo,
        gambar: gambarName,
        lampiran: lampiranNames,
        tampilBeranda,
        tampilPendaftaran,
        aktif,
      };
      savePengumumanList([newItem, ...currentList]);
      showToast(`Berita "${cleanJudul}" berhasil disimpan.`);
    }

    setTimeout(() => {
      navigate('/admin/referensi/berita/pengumuman');
    }, 650);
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

      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Berita</span>
            <span className="text-slate-400">›</span>
            <Link
              to="/admin/referensi/berita/pengumuman"
              className="text-slate-700 font-semibold hover:underline"
            >
              Pengumuman &amp; Informasi
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Detail Pengumuman &amp; Informasi</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Berita</h1>
            <span className="text-[15px] text-slate-400 font-light">
              Detail Pengumuman &amp; Informasi
            </span>
          </div>
        </div>

        {/* CARD FORM DETAIL PENGUMUMAN & INFORMASI */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a]">
          {/* TOOLBAR ATAS: CARI BERITA + KEMBALI KE DAFTAR + SIMPAN */}
          <div className="px-5 py-4 border-b border-slate-200/80 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center h-[36px] max-w-[360px] w-full">
              <input
                type="text"
                placeholder="Cari Berita"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchDropdownOpen(true);
                }}
                onFocus={() => setIsSearchDropdownOpen(true)}
                onBlur={() => setTimeout(() => setIsSearchDropdownOpen(false), 160)}
                className="flex-1 h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none placeholder-slate-400 focus:border-[#00a65a]"
              />
              <button
                type="submit"
                title="Cari Berita"
                className="h-full px-3.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {isSearchDropdownOpen && searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-40 py-1 max-h-[220px] overflow-y-auto">
                  {searchSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => handleSelectBerita(item)}
                      className="w-full text-left px-3 py-2 text-[12.5px] text-slate-700 hover:bg-[#0088cc] hover:text-white transition-colors cursor-pointer truncate block"
                    >
                      {item.judul}
                    </button>
                  ))}
                </div>
              )}
            </form>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/referensi/berita/pengumuman')}
                className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Kembali ke Daftar</span>
              </button>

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
            </div>
          </div>

          {/* FORM FIELDS VERTIKAL PERSIS GAMBAR SIAKAD data_pengumuman */}
          <div className="divide-y divide-slate-100 px-5 py-2 text-[13px]">
            {/* GAMBAR */}
            <div className="py-3.5 flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0 pt-1">Gambar</label>
              <div className="flex-1 space-y-1">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleGambarChange}
                  className="block text-[13px] text-slate-700 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-xs file:border file:border-slate-300 file:bg-slate-100 file:text-slate-700 file:text-[12.5px] file:cursor-pointer hover:file:bg-slate-200"
                />
                {gambarName && (
                  <div className="text-[12px] text-emerald-700 font-medium">
                    File terpilih: {gambarName}
                  </div>
                )}
                <div className="text-[12px] text-[#337ab7] pl-1">
                  jpg, jpeg, png (maxsize: 5 MB)
                </div>
              </div>
            </div>

            {/* JUDUL */}
            <div className="py-3.5 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0">
                Judul<span className="text-red-500">*</span>
              </label>
              <div className="flex-1">
                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full h-[36px] border border-slate-300 rounded-xs px-3 text-[13px] text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                />
              </div>
            </div>

            {/* JENIS */}
            <div className="py-3.5 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0">Jenis</label>
              <div className="flex-1 relative">
                <select
                  value={jenis}
                  onChange={(e) => setJenis(e.target.value)}
                  className="w-full appearance-none h-[36px] border border-slate-300 rounded-xs pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none cursor-pointer focus:border-[#00a65a]"
                >
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Informasi">Informasi</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* INFORMASI (TINYMCE RICH TEXT EDITOR PERSIS GAMBAR SIAKAD) */}
            <div className="py-3.5 flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0 pt-1">
                Informasi <span className="text-red-500">*</span>
              </label>
              <div className="flex-1">
                <div className="border border-slate-300 rounded-xs overflow-hidden bg-white">
                  {/* Menu bar */}
                  <div className="bg-[#f3f4f6] border-b border-slate-200 px-3 py-1.5 flex flex-wrap items-center gap-3 text-[12px] text-slate-700 select-none">
                    {EDITOR_MENUS.map((menu) => (
                      <span
                        key={menu}
                        className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-default"
                      >
                        <span>{menu}</span>
                        <span className="text-[9px] text-slate-500">▾</span>
                      </span>
                    ))}
                  </div>

                  {/* Toolbar row 1 */}
                  <div className="bg-[#f3f4f6] border-b border-slate-200 px-2.5 py-1.5 flex flex-wrap items-center gap-1 text-slate-700">
                    <button
                      type="button"
                      onClick={handleUndo}
                      disabled={historyIndex <= 0}
                      title="Undo"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 disabled:opacity-40 cursor-pointer text-[13px]"
                    >
                      ↩
                    </button>
                    <button
                      type="button"
                      onClick={handleRedo}
                      disabled={historyIndex >= historyStack.length - 1}
                      title="Redo"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 disabled:opacity-40 cursor-pointer text-[13px]"
                    >
                      ↪
                    </button>
                    <span className="w-px h-4 bg-slate-300 mx-1" />
                    <button
                      type="button"
                      onClick={() => wrapSelection('\n', '')}
                      title="Sisipkan"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer text-[12px] font-bold"
                    >
                      + ▾
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('## ', '')}
                      title="Formats"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer text-[12px]"
                    >
                      Formats ▾
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('**', '**')}
                      title="Bold"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer font-serif font-bold text-[13px]"
                    >
                      B
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('*', '*')}
                      title="Italic"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer font-serif italic text-[13px]"
                    >
                      I
                    </button>
                    <span className="w-px h-4 bg-slate-300 mx-1" />
                    <button
                      type="button"
                      onClick={() => wrapSelection('\n- ', '')}
                      title="Bullet List"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer text-[12px]"
                    >
                      ≡ •
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('\n1. ', '')}
                      title="Numbered List"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer text-[12px]"
                    >
                      1.≡
                    </button>
                  </div>

                  {/* Toolbar row 2 */}
                  <div className="bg-[#f3f4f6] border-b border-slate-200 px-2.5 py-1 flex flex-wrap items-center gap-2 text-slate-700 text-[12px]">
                    <button
                      type="button"
                      onClick={() => wrapSelection('[', '](https://)')}
                      title="Sisipkan Tautan"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer"
                    >
                      🔗
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('![gambar](', ')')}
                      title="Sisipkan Gambar"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer"
                    >
                      🖼
                    </button>
                    <span className="w-px h-4 bg-slate-300 mx-0.5" />
                    <button
                      type="button"
                      onClick={() => window.print()}
                      title="Cetak"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer"
                    >
                      🖨
                    </button>
                    <button
                      type="button"
                      onClick={() => wrapSelection('`', '`')}
                      title="Kode"
                      className="px-2 py-1 rounded-xs hover:bg-slate-200 cursor-pointer font-mono"
                    >
                      {'{;}'}
                    </button>
                  </div>

                  {/* Editable Area */}
                  <textarea
                    ref={editorRef}
                    rows={11}
                    value={informasi}
                    onChange={(e) => updateInformasiWithHistory(e.target.value)}
                    placeholder="Tulis isi pengumuman atau informasi di sini..."
                    className="w-full p-3.5 text-[13.5px] text-slate-800 bg-white outline-none resize-y min-h-[250px] leading-relaxed"
                  />

                  {/* Status Bar */}
                  <div className="bg-[#f3f4f6] border-t border-slate-200 px-3 py-1.5 flex items-center justify-between text-[12px] text-slate-600 select-none">
                    <span>p</span>
                    <span>Words: {wordCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TAMPIL DI BERANDA? */}
            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0">
                Tampil di Beranda?
              </label>
              <div className="flex-1">
                <input
                  type="checkbox"
                  checked={tampilBeranda}
                  onChange={(e) => setTampilBeranda(e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </div>
            </div>

            {/* TAMPIL DI PENDAFTARAN? */}
            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0">
                Tampil di Pendaftaran?
              </label>
              <div className="flex-1">
                <input
                  type="checkbox"
                  checked={tampilPendaftaran}
                  onChange={(e) => setTampilPendaftaran(e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </div>
            </div>

            {/* AKTIF? */}
            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0">Aktif?</label>
              <div className="flex-1">
                <input
                  type="checkbox"
                  checked={aktif}
                  onChange={(e) => setAktif(e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </div>
            </div>

            {/* LAMPIRAN */}
            <div className="py-3.5 flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
              <label className="md:w-[220px] font-bold text-[#5271a8] shrink-0 pt-1">
                Lampiran
              </label>
              <div className="flex-1 space-y-2.5">
                {lampiranList.map((lamp, idx) => (
                  <div key={lamp.id} className="space-y-1">
                    <div className="border border-slate-300 rounded-xs p-2 bg-white flex items-center justify-between gap-2">
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                        onChange={(e) => handleLampiranChange(lamp.id, e)}
                        className="block text-[13px] text-slate-700 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-xs file:border file:border-slate-300 file:bg-slate-100 file:text-slate-700 file:text-[12.5px] file:cursor-pointer hover:file:bg-slate-200 flex-1 min-w-0"
                      />
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveLampiran(lamp.id)}
                          title="Hapus Lampiran"
                          className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1 cursor-pointer shrink-0"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    {lamp.fileName && (
                      <div className="text-[12px] text-emerald-700 font-medium pl-1">
                        Lampiran: {lamp.fileName}
                      </div>
                    )}
                    <div className="text-[12px] text-[#337ab7] pl-1">
                      pdf, png, jpg, jpeg, doc, docx (maxsize: 2 MB)
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddLampiran}
                  className="text-[13px] font-medium text-[#00a65a] hover:text-[#008d4c] hover:underline cursor-pointer pt-0.5 inline-block"
                >
                  Tambah lampiran
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPengumuman;

