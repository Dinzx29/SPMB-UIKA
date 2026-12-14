import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { buildRegistrasiUlangPendaftarList } from '../../../data/kelulusanData';
import { PendaftarSearchKelulusanSection } from '../../../components/kelulusan/FilterKelulusan';
import { RegistrasiUlangDetailSection } from '../../../components/kelulusan/TabelKelulusan';

/** Alamat: /admin/kelulusan/registrasi-ulang | Komponen UI: src/components/kelulusan/ */

const RegistrasiUlang = () => {
  const [pendaftarList, setPendaftarList] = useState(() => buildRegistrasiUlangPendaftarList());
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [savedIds, setSavedIds] = useState([]);
  const [toast, setToast] = useState(null);
  const searchRef = useRef(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return pendaftarList
      .filter(
        (item) =>
          item.kode.toLowerCase().includes(q) ||
          item.nama.toLowerCase().includes(q) ||
          `${item.kode} - ${item.nama}`.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [pendaftarList, searchQuery]);

  const selectedPendaftar = useMemo(
    () => pendaftarList.find((item) => item.id === selectedId) || null,
    [pendaftarList, selectedId]
  );

  const handleSelectSuggestion = (item) => {
    setSelectedId(item.id);
    setSearchQuery(`${item.kode} - ${item.nama}`);
    setIsDropdownOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      setIsDropdownOpen(false);
      return;
    }
    const exactOrFirst =
      pendaftarList.find((item) => `${item.kode} - ${item.nama}`.toLowerCase() === q) ||
      suggestions[0];
    if (exactOrFirst) {
      handleSelectSuggestion(exactOrFirst);
    } else {
      showToast('Data pendaftar tidak ditemukan.', 'warning');
      setIsDropdownOpen(false);
    }
  };

  const handleSaveRegistrasi = () => {
    if (!selectedPendaftar) return;
    setSavedIds((prev) =>
      prev.includes(selectedPendaftar.id) ? prev : [...prev, selectedPendaftar.id]
    );
    showToast(`Data registrasi ulang untuk ${selectedPendaftar.nama} berhasil disimpan.`);
  };

  const handleGenerateNim = () => {
    if (!selectedPendaftar) return;
    if (selectedPendaftar.nim) {
      showToast(
        `${selectedPendaftar.nama} sudah memiliki NIM (${selectedPendaftar.nim}).`,
        'warning'
      );
      return;
    }
    const yearPrefix = (selectedPendaftar.informasi || '2026').slice(2, 4);
    const suffix = String(selectedPendaftar.kode || '0001').slice(-4).padStart(4, '0');
    const generatedNim = `${yearPrefix}110${suffix}`;

    setPendaftarList((prev) =>
      prev.map((p) =>
        p.id === selectedPendaftar.id ? { ...p, nim: generatedNim, isMahasiswa: true } : p
      )
    );
    showToast(`NIM ${generatedNim} berhasil di-generate untuk ${selectedPendaftar.nama}.`);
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

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Kelulusan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Registrasi Ulang</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kelulusan</h1>
            <span className="text-[15px] text-slate-400 font-light">Registrasi Ulang</span>
          </div>
        </div>

        {/* CARD PENCARIAN PENDAFTAR (KONSISTEN: MENGHAPUS TEKS TIDAK MENGHAPUS DATA TAMPIL) */}
        <PendaftarSearchKelulusanSection
          searchRef={searchRef}
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            setIsDropdownOpen(Boolean(val.trim()));
          }}
          onSearchFocus={() => {
            if (searchQuery.trim()) setIsDropdownOpen(true);
          }}
          onSearchSubmit={handleSearchSubmit}
          isDropdownOpen={isDropdownOpen}
          suggestions={suggestions}
          onSelectSuggestion={handleSelectSuggestion}
        />

        {/* CARD BIODATA, TABEL SYARAT BERKAS DAFTAR ULANG, & TOMBOL SIMPAN / GENERATE NIM */}
        <RegistrasiUlangDetailSection
          selectedPendaftar={selectedPendaftar}
          berkasRows={selectedPendaftar?.berkasDaftarUlang || []}
          canGenerateNim={Boolean(selectedPendaftar && savedIds.includes(selectedPendaftar.id))}
          onSaveRegistrasi={handleSaveRegistrasi}
          onGenerateNim={handleGenerateNim}
        />
      </div>
    </div>
  );
};

export default RegistrasiUlang;

