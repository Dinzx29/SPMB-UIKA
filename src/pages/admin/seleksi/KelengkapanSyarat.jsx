import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { buildKelengkapanSyaratPendaftarList } from '../../../data/seleksiData';
import { PengisianNilaiSearchSection } from '../../../components/seleksi/FilterSeleksi';
import { KelengkapanSyaratDetailSection } from '../../../components/seleksi/TabelSeleksi';

/** Alamat: /admin/seleksi/kelengkapan-syarat | Komponen UI: src/components/seleksi/ */

const KelengkapanSyarat = () => {
  const location = useLocation();
  const [pendaftarList, setPendaftarList] = useState(() => buildKelengkapanSyaratPendaftarList());

  const initialMatched = useMemo(() => {
    const st = location.state;
    if (!st?.pendaftarId && !st?.pendaftarKode) return null;
    return (
      pendaftarList.find(
        (item) =>
          (st.pendaftarId && item.id === st.pendaftarId) ||
          (st.pendaftarKode && item.kode === st.pendaftarKode)
      ) || null
    );
  }, [location.state, pendaftarList]);

  const [searchQuery, setSearchQuery] = useState(() =>
    initialMatched ? `${initialMatched.kode} - ${initialMatched.nama}` : ''
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(() => initialMatched?.id || null);
  const [lastNavKey, setLastNavKey] = useState(location.key);
  const [jenisSyaratFilter, setJenisSyaratFilter] = useState('--Semua Jenis Syarat');
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [toast, setToast] = useState(null);
  const searchRef = useRef(null);

  if (lastNavKey !== location.key) {
    setLastNavKey(location.key);
    if (initialMatched) {
      setSelectedId(initialMatched.id);
      setSearchQuery(`${initialMatched.kode} - ${initialMatched.nama}`);
      setJenisSyaratFilter('--Semua Jenis Syarat');
      setAlertDismissed(false);
      setIsDropdownOpen(false);
    }
  }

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

  const visibleBerkasRows = useMemo(() => {
    if (!selectedPendaftar) return [];
    if (jenisSyaratFilter === '--Semua Jenis Syarat') return selectedPendaftar.berkasList;
    return selectedPendaftar.berkasList.filter((b) => b.jenisSyarat === jenisSyaratFilter);
  }, [selectedPendaftar, jenisSyaratFilter]);

  const handleSelectSuggestion = (item) => {
    setSelectedId(item.id);
    setSearchQuery(`${item.kode} - ${item.nama}`);
    setJenisSyaratFilter('--Semua Jenis Syarat');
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

  const updateBerkasRow = (berkasId, updater) => {
    if (!selectedId) return;
    setPendaftarList((prev) =>
      prev.map((p) => {
        if (p.id !== selectedId) return p;
        return {
          ...p,
          berkasList: p.berkasList.map((b) => (b.id === berkasId ? updater(b) : b)),
          extraSections: (p.extraSections || []).map((sec) => ({
            ...sec,
            rows: sec.rows.map((r) => (r.id === berkasId ? updater(r) : r)),
          })),
        };
      })
    );
  };

  const handleUpdateSubOption = (berkasId, selectedSubOption) => {
    updateBerkasRow(berkasId, (b) => ({ ...b, selectedSubOption }));
  };

  const handleDeleteFile = (berkasId) => {
    updateBerkasRow(berkasId, (b) => ({ ...b, fileName: '' }));
    showToast('File syarat berhasil dihapus.');
  };

  const handleUploadFile = (berkasId, fileName) => {
    updateBerkasRow(berkasId, (b) => ({ ...b, fileName }));
    showToast(`File "${fileName}" berhasil diunggah.`);
  };

  const handleUpdateKeterangan = (berkasId, keterangan) => {
    updateBerkasRow(berkasId, (b) => ({ ...b, keterangan }));
  };

  const handleUpdateStatus = (berkasId, status) => {
    updateBerkasRow(berkasId, (b) => ({ ...b, status }));
    showToast(`Status syarat diperbarui menjadi "${status}".`);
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
            <span className="text-slate-700 font-semibold">Kelengkapan Syarat</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kelulusan</h1>
            <span className="text-[15px] text-slate-400 font-light">Administrasi</span>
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

        {/* CARD PENCARIAN PENDAFTAR (KONSISTEN: MENGHAPUS TEKS TIDAK MENGHAPUS DATA TAMPIL) */}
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

        {/* CARD BIODATA, TABEL SYARAT BERKAS, & PENDIDIKAN */}
        <KelengkapanSyaratDetailSection
          selectedPendaftar={selectedPendaftar}
          jenisSyaratFilter={jenisSyaratFilter}
          onJenisSyaratChange={setJenisSyaratFilter}
          berkasRows={visibleBerkasRows}
          onDeleteFile={handleDeleteFile}
          onUploadFile={handleUploadFile}
          onUpdateKeterangan={handleUpdateKeterangan}
          onUpdateStatus={handleUpdateStatus}
          onUpdateSubOption={handleUpdateSubOption}
        />
      </div>
    </div>
  );
};

export default KelengkapanSyarat;

