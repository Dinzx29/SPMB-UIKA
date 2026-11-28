import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { basePendaftarList } from '../../data/pendaftarData';

/** Alamat: /admin/login_as | Page: LoginAs.jsx | Pencarian & Login As Pendaftar (SIAKAD) */

const stripJenjangPrefix = (prodiName = '') =>
  prodiName.replace(/^(D\d|S1|S2|S3|Prof)\s*-\s*/i, '').trim();

const formatInformasiPendaftar = (jalur = '', ketJalur = '') => {
  const [periode = '', gelombang = ''] = jalur.split(' - ').map((s) => s.trim());
  const [jalurNama = '', sistemKuliah = ''] = ketJalur.split(' - ').map((s) => s.trim());
  const parts = [periode, jalurNama, gelombang, sistemKuliah].filter(Boolean);
  return parts.length > 0 ? parts.join(' - ') : '- - -';
};

// Terhubung 100% langsung ke data dummy pendaftar yang sudah tersedia (pendaftarData.js)
const ALL_LOGIN_AS_PENDAFTAR = basePendaftarList.map((p) => {
  const prodiList = (Array.isArray(p.prodi) ? p.prodi : [])
    .map(stripJenjangPrefix)
    .filter(Boolean);
  return {
    id: p.id,
    kode: String(p.kode || '').trim(),
    nama: p.nama || '-',
    inisial: p.inisial || (p.nama || 'PN').slice(0, 2).toUpperCase(),
    warna: p.warna || 'bg-sky-700',
    isFoto: Boolean(p.isFoto),
    prodiList,
    informasi: formatInformasiPendaftar(p.jalur, p.ketJalur),
  };
});

const renderHighlightedMatch = (text, query) => {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'ig'));
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <strong key={idx} className="font-bold text-slate-900">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
};

const SilhouetteAvatar = () => (
  <div className="w-[186px] h-[214px] mx-auto bg-[#f1f4f7] flex items-end justify-center overflow-hidden rounded-xs">
    <svg className="w-[172px] h-[196px] text-[#c7d3dc]" viewBox="0 0 180 205" fill="currentColor">
      <path d="M90 22c-22 0-37 16-37 40 0 16 6 29 14 36v13c-27 8-51 24-56 54l-3 22h164l-3-22c-5-30-29-46-56-54V98c8-7 14-20 14-36 0-24-15-40-37-40z" />
    </svg>
  </div>
);

// Profil pendaftar konsisten dengan tampilan profil dummy di Pendaftar.jsx & DataPendaftar.jsx
const DummyProfilAvatar = ({ pendaftar }) => (
  <div
    className={`w-[186px] h-[214px] mx-auto ${
      pendaftar.warna || 'bg-sky-700'
    } text-white flex flex-col items-center justify-center rounded-xs shadow-2xs select-none`}
  >
    <span className="text-[52px] font-semibold tracking-wider">{pendaftar.inisial}</span>
    <span className="text-[10px] uppercase tracking-widest opacity-85 mt-1.5">
      {pendaftar.isFoto ? 'Foto Pendaftar' : 'Profil Pendaftar'}
    </span>
  </div>
);

const LoginAs = () => {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [pendingPendaftar, setPendingPendaftar] = useState(null);
  const [selectedPendaftar, setSelectedPendaftar] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [notFoundMsg, setNotFoundMsg] = useState('');
  const [toast, setToast] = useState(null);
  const searchBoxRef = useRef(null);

  useEffect(() => {
    document.title = 'Login As - SPMB UIKA';
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchKeyword.trim().toLowerCase();
    if (!q) return [];
    return ALL_LOGIN_AS_PENDAFTAR.filter(
      (item) =>
        item.kode.toLowerCase().includes(q) ||
        item.nama.toLowerCase().includes(q) ||
        `${item.kode} - ${item.nama}`.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchKeyword]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSelectPendaftar = (item) => {
    setPendingPendaftar(item);
    setSearchKeyword(`${item.kode} - ${item.nama}`);
    setIsDropdownOpen(false);
    setActiveIndex(-1);
    setNotFoundMsg('');
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setSearchKeyword(val);
    setPendingPendaftar(null);
    setNotFoundMsg('');
    setActiveIndex(-1);

    if (val.trim().length > 0) {
      setIsDropdownOpen(true);
    } else {
      setIsDropdownOpen(false);
      setSelectedPendaftar(null);
    }
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const q = searchKeyword.trim().toLowerCase();
    setIsDropdownOpen(false);
    setActiveIndex(-1);

    if (!q) {
      setPendingPendaftar(null);
      setSelectedPendaftar(null);
      setNotFoundMsg('');
      return;
    }

    if (
      pendingPendaftar &&
      `${pendingPendaftar.kode} - ${pendingPendaftar.nama}`.toLowerCase() === q
    ) {
      setSelectedPendaftar(pendingPendaftar);
      setNotFoundMsg('');
      return;
    }

    const exact = ALL_LOGIN_AS_PENDAFTAR.find(
      (item) =>
        `${item.kode} - ${item.nama}`.toLowerCase() === q ||
        item.kode.toLowerCase() === q
    );
    const found =
      exact ||
      ALL_LOGIN_AS_PENDAFTAR.find(
        (item) =>
          item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q)
      );

    if (found) {
      setPendingPendaftar(found);
      setSelectedPendaftar(found);
      setSearchKeyword(`${found.kode} - ${found.nama}`);
      setNotFoundMsg('');
    } else {
      setSelectedPendaftar(null);
      setNotFoundMsg(`Data pendaftar "${searchKeyword}" tidak ditemukan.`);
    }
  };

  const handleKeyDown = (e) => {
    if (!isDropdownOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelectPendaftar(suggestions[activeIndex]);
    } else if (e.key === 'Escape') {
      setIsDropdownOpen(false);
      setActiveIndex(-1);
    }
  };

  const handleLoginAsUser = () => {
    if (!selectedPendaftar) return;
    showToast(
      `Berhasil Login As sebagai "${selectedPendaftar.nama}" (ID: ${selectedPendaftar.kode}).`
    );
  };

  return (
    <div className="relative flex flex-col gap-5 w-full font-sans bg-[#f5f6f8] p-5 sm:p-6 min-h-screen text-slate-800">
      {/* Toast Notifikasi */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-[100] px-4 py-3 rounded-md shadow-lg text-white text-[13.5px] font-medium flex items-center gap-2 transition-all duration-300 ${
            toast.type === 'info' ? 'bg-[#0f3b66]' : 'bg-[#00a65a]'
          }`}
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>{toast.msg}</span>
        </div>
      )}

      <div className="max-w-[1440px] w-full mx-auto flex flex-col gap-5">
        {/* BREADCRUMB & JUDUL */}
        <div>
          <div className="flex items-center gap-2 text-[12.5px] text-slate-500 mb-1.5 font-medium">
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="text-slate-700 hover:text-[#00a65a] transition-colors cursor-pointer"
              title="Dashboard"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-slate-400">›</span>
            <span className="text-slate-600">Login As</span>
          </div>

          <h2 className="text-[26px] font-bold text-[#0f172a] tracking-tight">Login As</h2>
        </div>

        {/* KOTAK 1: PENCARIAN NAMA / ID PENDAFTAR (GARIS ATAS ORANYE) */}
        <div className="w-full bg-white border-t-[2.5px] border-t-[#f39c12] rounded-sm px-6 py-7 shadow-xs border border-slate-200/80">
          <form
            onSubmit={handleSearch}
            className="flex flex-col items-center justify-center max-w-[660px] mx-auto"
          >
            <label
              htmlFor="login-as-search"
              className="text-[#f39c12] font-bold text-[13.5px] mb-2.5 text-center"
            >
              Nama / ID Pendaftar
            </label>

            {/* Input Group dengan Autocomplete Type-to-Open sejajar lebar input */}
            <div ref={searchBoxRef} className="flex w-full items-stretch">
              <div className="relative flex-1 min-w-0">
                <input
                  id="login-as-search"
                  type="text"
                  autoComplete="off"
                  placeholder="Cari Nama / ID Pendaftar"
                  value={searchKeyword}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  className={`w-full h-[38px] px-3.5 text-[13.5px] rounded-l-xs bg-white text-slate-700 placeholder-slate-400 outline-none border border-r-0 transition-colors ${
                    isDropdownOpen
                      ? 'border-[#00a65a] ring-1 ring-[#00a65a]/25'
                      : 'border-slate-300 focus:border-[#00a65a]'
                  }`}
                />

                {/* Dropdown Autocomplete — HANYA muncul setelah user mengetik */}
                {isDropdownOpen && searchKeyword.trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-full bg-white border border-slate-200 rounded-b-sm shadow-lg z-40 py-1.5 max-h-[260px] overflow-y-auto">
                    {suggestions.length > 0 ? (
                      suggestions.map((item, idx) => {
                        const label = `${item.kode} - ${item.nama}`;
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={item.id || item.kode}
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handleSelectPendaftar(item);
                            }}
                            onMouseEnter={() => setActiveIndex(idx)}
                            className={`w-full text-left px-4 py-2 text-[13px] cursor-pointer transition-colors block truncate ${
                              isActive
                                ? 'bg-slate-100 text-slate-900'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {renderHighlightedMatch(label, searchKeyword)}
                          </button>
                        );
                      })
                    ) : (
                      <div className="px-4 py-2.5 text-[12.5px] text-slate-500">
                        Pendaftar tidak ditemukan
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="bg-[#2c4eb0] hover:bg-[#234096] text-white px-4 h-[38px] rounded-r-xs font-semibold text-[13px] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span>Cari</span>
              </button>
            </div>

            {notFoundMsg && (
              <p className="mt-2.5 text-[12.5px] text-amber-600 font-medium text-center">
                {notFoundMsg}
              </p>
            )}
          </form>
        </div>

        {/* KOTAK 2: DETAIL HASIL PENDAFTAR (GARIS ATAS HIJAU) */}
        <div className="w-full bg-white border-t-[2.5px] border-t-[#00a65a] rounded-sm p-5 sm:p-6 shadow-xs border border-slate-200/80">
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse border border-slate-200 border-b-[3px] border-b-[#1a5286] text-[13px]">
              <tbody>
                {/* Baris 1: Profil (rowSpan=4) + ID Pendaftar */}
                <tr className="bg-[#f4f5f7] border-b border-slate-200">
                  <td
                    rowSpan={4}
                    className="w-[210px] p-3 border-r border-slate-200 bg-[#f8f9fa] align-top"
                  >
                    {selectedPendaftar ? (
                      <DummyProfilAvatar pendaftar={selectedPendaftar} />
                    ) : (
                      <SilhouetteAvatar />
                    )}
                  </td>
                  <td className="w-[155px] px-4 py-3 text-slate-700 border-r border-slate-200 align-middle">
                    ID Pendaftar
                  </td>
                  <td className="w-[28px] px-2 py-3 text-center text-slate-600 border-r border-slate-200 align-middle">
                    :
                  </td>
                  <td className="px-4 py-3 font-bold text-[#00a65a] align-middle">
                    {selectedPendaftar ? selectedPendaftar.kode : ''}
                  </td>
                </tr>

                {/* Baris 2: Nama */}
                <tr className="bg-white border-b border-slate-200">
                  <td className="px-4 py-3 text-slate-700 border-r border-slate-200 align-middle">
                    Nama
                  </td>
                  <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200 align-middle">
                    :
                  </td>
                  <td className="px-4 py-3 text-slate-700 align-middle">
                    {selectedPendaftar ? selectedPendaftar.nama : ''}
                  </td>
                </tr>

                {/* Baris 3: Prodi Pilihan */}
                <tr className="bg-[#f4f5f7] border-b border-slate-200">
                  <td className="px-4 py-3 text-slate-700 border-r border-slate-200 align-top">
                    Prodi Pilihan
                  </td>
                  <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200 align-top">
                    :
                  </td>
                  <td className="px-4 py-3 text-slate-700 align-top leading-6">
                    {selectedPendaftar && selectedPendaftar.prodiList.length > 0 ? (
                      <div className="space-y-0.5">
                        {selectedPendaftar.prodiList.map((prodi, idx) => (
                          <div key={`${prodi}-${idx}`}>
                            Pilihan {idx + 1} : {prodi}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </td>
                </tr>

                {/* Baris 4: Informasi */}
                <tr className="bg-white">
                  <td className="px-4 py-3 text-slate-700 border-r border-slate-200 align-middle">
                    Informasi
                  </td>
                  <td className="px-2 py-3 text-center text-slate-600 border-r border-slate-200 align-middle">
                    :
                  </td>
                  <td className="px-4 py-3 text-slate-700 align-middle">
                    {selectedPendaftar ? selectedPendaftar.informasi : '- - -'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tombol Hijau "✓ Login As" di Tengah Bawah (hanya muncul setelah klik Cari) */}
          {selectedPendaftar && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={handleLoginAsUser}
                className="w-full max-w-[340px] bg-[#00a65a] hover:bg-[#008d4c] text-white font-semibold text-[13.5px] py-2.5 px-6 rounded-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.8"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Login As</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginAs;
