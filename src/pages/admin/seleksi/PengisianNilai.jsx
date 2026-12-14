import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { buildPengisianNilaiPendaftarMap } from '../../../data/seleksiData';
import { PengisianNilaiSearchSection } from '../../../components/seleksi/FilterSeleksi';
import { PengisianNilaiDetailSection } from '../../../components/seleksi/TabelSeleksi';

/** Alamat: /admin/seleksi/pengisian-nilai | Komponen UI: src/components/seleksi/ */

const PengisianNilai = () => {
  const [pendaftarList, setPendaftarList] = useState(() => buildPengisianNilaiPendaftarMap());
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [alertDismissed, setAlertDismissed] = useState(false);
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
    setAlertDismissed(false);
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

  const handleUpdateRowField = (rowId, field, value) => {
    if (!selectedId) return;
    setPendaftarList((prev) =>
      prev.map((p) => {
        if (p.id !== selectedId) return p;
        return {
          ...p,
          hasilSeleksi: p.hasilSeleksi.map((row) => {
            if (row.id !== rowId) return row;
            if (field === 'nilai') {
              const numVal = value === '' ? '' : Math.max(0, Math.min(100, Number(value)));
              return {
                ...row,
                nilai: numVal,
                nilaiAkhir: numVal,
                statusKelulusan:
                  numVal === '' ? 'Belum Dinilai' : numVal >= 70 ? 'Lulus' : 'Tidak Lulus',
              };
            }
            return { ...row, [field]: value };
          }),
        };
      })
    );
  };

  const handleSaveNilai = () => {
    if (!selectedPendaftar) return;
    showToast(`Nilai seleksi untuk ${selectedPendaftar.nama} berhasil disimpan.`);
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
            <span className="hover:text-slate-700 cursor-pointer">Seleksi</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Pengisian Nilai</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kelulusan</h1>
            <span className="text-[15px] text-slate-400 font-light">Hasil Seleksi</span>
          </div>
        </div>

        {/* BANNER MERAH MUDA JIKA PENDAFTAR SUDAH MENJADI MAHASISWA */}
        {selectedPendaftar?.isMahasiswa && !alertDismissed && (
          <div className="w-full bg-[#f8d7da] border border-[#f5c2c7] text-[#b02a37] rounded-xs px-5 py-3.5 text-[13.5px] flex items-center justify-between gap-3">
            <span>Pendaftar sudah menjadi mahasiswa</span>
            <button
              type="button"
              onClick={() => setAlertDismissed(true)}
              aria-label="Tutup peringatan"
              className="text-[#b02a37]/70 hover:text-[#b02a37] font-bold text-sm leading-none cursor-pointer px-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* CARD PENCARIAN PENDAFTAR */}
        <PengisianNilaiSearchSection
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

        {/* CARD BIODATA & TABEL HASIL SELEKSI */}
        <PengisianNilaiDetailSection
          selectedPendaftar={selectedPendaftar}
          hasilSeleksiRows={selectedPendaftar?.hasilSeleksi || []}
          onUpdateRowField={handleUpdateRowField}
          onSaveNilai={handleSaveNilai}
        />
      </div>
    </div>
  );
};

export default PengisianNilai;

