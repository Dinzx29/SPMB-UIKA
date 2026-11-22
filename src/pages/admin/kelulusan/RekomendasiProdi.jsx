import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  KELULUSAN_PRODI_TREE,
  KELULUSAN_STATUS_OPTIONS,
  DAFTAR_KUOTA_PRODI_DATA,
  getKelulusanPeriodeOptions,
  buildInitialRekomendasiProdiRows,
} from '../../../data/kelulusanData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';
import { RekomendasiProdiFilterSection } from '../../../components/kelulusan/FilterKelulusan';
import { RekomendasiProdiTableSection } from '../../../components/kelulusan/TabelKelulusan';
import { ModalDaftarKuotaProdi } from '../../../components/kelulusan/ModalKelulusan';

/** Alamat: /admin/kelulusan/rekomendasi-prodi | Komponen UI: src/components/kelulusan/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'PIL',
  'Program Studi',
  'Seleksi',
  'Nilai',
  'Email Terkirim?',
  'PJ Cadangan',
  'SET',
  'Nama Pendaftar',
  'Kode Pendaftar',
];

const RekomendasiProdi = () => {
  const [rows, setRows] = useState(() => buildInitialRekomendasiProdiRows());

  // Default persis gambar SIAKAD: 2026 Genap + SBMPTN + Universitas Ibn Khaldun + -- Semua Pilihan -- + Gelombang 1 + Reguler + -- Semua Status -- -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2026 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [prodiFilter, setProdiFilter] = useState('Universitas Ibn Khaldun');
  const [pilihanFilter, setPilihanFilter] = useState('-- Semua Pilihan --');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const [statusFilter, setStatusFilter] = useState('-- Semua Status --');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [selectedIds, setSelectedIds] = useState([]);
  const [isAksiOpen, setIsAksiOpen] = useState(false);
  const aksiRef = useRef(null);

  const [isKuotaOpen, setIsKuotaOpen] = useState(false);
  const [isKuotaAnimating, setIsKuotaAnimating] = useState(false);

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aksiRef.current && !aksiRef.current.contains(event.target)) {
        setIsAksiOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const periodeOptions = useMemo(() => getKelulusanPeriodeOptions(), []);
  const statusChoiceOptions = useMemo(
    () => KELULUSAN_STATUS_OPTIONS.filter((opt) => opt !== '-- Semua Status --'),
    []
  );

  const baseComboRows = useMemo(
    () =>
      rows.filter(
        (r) =>
          r.periode === periodeFilter &&
          r.jalur === jalurFilter &&
          r.gelombang === gelombangFilter &&
          r.sistemKuliah === sistemKuliahFilter
      ),
    [rows, periodeFilter, jalurFilter, gelombangFilter, sistemKuliahFilter]
  );

  // Persis gambar SIAKAD: ketika periode/jalur belum memiliki data (mis. SBMPTN), Pilihan hanya menampilkan "-- Semua Pilihan --"
  const pilihanOptions = useMemo(() => {
    if (baseComboRows.length === 0) return ['-- Semua Pilihan --'];
    const uniquePil = Array.from(new Set(baseComboRows.map((r) => r.pil))).sort();
    return ['-- Semua Pilihan --', ...uniquePil];
  }, [baseComboRows]);

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    const isAllProdi = prodiFilter === 'Universitas Ibn Khaldun';
    const isFaculty = prodiFilter.startsWith('-- ') && !prodiFilter.startsWith('--- ');
    const cleanProdi = prodiFilter
      .replace(/^---?\s*/, '')
      .replace(/\s*\(Nunggu Migrasi\)$/i, '')
      .toLowerCase();

    return baseComboRows.filter((row) => {
      if (!isAllProdi) {
        if (isFaculty) {
          const facIdx = KELULUSAN_PRODI_TREE.indexOf(prodiFilter);
          const childProdis = [];
          for (let i = facIdx + 1; i < KELULUSAN_PRODI_TREE.length; i += 1) {
            if (!KELULUSAN_PRODI_TREE[i].startsWith('--- ')) break;
            childProdis.push(
              KELULUSAN_PRODI_TREE[i]
                .replace(/^---\s*/, '')
                .replace(/\s*\(Nunggu Migrasi\)$/i, '')
                .toLowerCase()
            );
          }
          if (!childProdis.includes(row.programStudi.toLowerCase())) return false;
        } else if (row.programStudi.toLowerCase() !== cleanProdi) {
          return false;
        }
      }

      if (pilihanFilter !== '-- Semua Pilihan --' && row.pil !== pilihanFilter) return false;
      if (statusFilter !== '-- Semua Status --' && row.statusLulusan !== statusFilter) return false;

      if (!q) return true;
      if (searchCategory === 'PIL') return String(row.pilAngka).includes(q) || row.pil.toLowerCase().includes(q);
      if (searchCategory === 'Program Studi') return row.programStudi.toLowerCase().includes(q);
      if (searchCategory === 'Seleksi') return row.seleksi.toLowerCase().includes(q);
      if (searchCategory === 'Nilai') return String(row.nilai).includes(q);
      if (searchCategory === 'Email Terkirim?') {
        const label = row.emailTerkirim ? 'ya terkirim' : 'belum tidak';
        return label.includes(q);
      }
      if (searchCategory === 'PJ Cadangan') return row.pjCadangan.toLowerCase().includes(q);
      if (searchCategory === 'SET') {
        const label = row.setCadangan ? 'ya disetujui' : 'tidak belum';
        return label.includes(q);
      }
      if (searchCategory === 'Nama Pendaftar') return row.namaPendaftar.toLowerCase().includes(q);
      if (searchCategory === 'Kode Pendaftar') return row.kodePendaftar.toLowerCase().includes(q);
      return (
        row.pendaftar.toLowerCase().includes(q) ||
        row.nomorUjian.toLowerCase().includes(q) ||
        row.programStudi.toLowerCase().includes(q) ||
        row.seleksi.toLowerCase().includes(q) ||
        String(row.nilai).includes(q) ||
        row.statusLulusan.toLowerCase().includes(q)
      );
    });
  }, [
    baseComboRows,
    prodiFilter,
    pilihanFilter,
    statusFilter,
    appliedSearch,
    searchCategory,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    const pages = [];
    for (let i = 1; i <= totalPages; i += 1) pages.push(i);
    return pages;
  }, [totalPages]);

  const isAllPageSelected =
    paginatedData.length > 0 && paginatedData.every((row) => selectedIds.includes(row.id));

  const resetOnFilterChange = () => {
    setSelectedIds([]);
    setCurrentPage(1);
  };

  const handleToggleSelectAllPage = () => {
    const pageIds = paginatedData.map((r) => r.id);
    if (isAllPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleToggleSelectRow = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setAppliedSearch(searchQuery);
    setCurrentPage(1);
  };

  const handleResetSearch = () => {
    setSearchCategory('-- Semua --');
    setSearchQuery('');
    setAppliedSearch('');
    setCurrentPage(1);
  };

  const handleUpdateRowStatus = (rowId, statusLulusan) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === rowId
          ? {
              ...r,
              statusLulusan,
              setCadangan: statusLulusan === 'Cadangan Disetujui',
            }
          : r
      )
    );
    showToast(`Status kelulusan diperbarui menjadi "${statusLulusan}".`);
  };

  const handleToggleRowSet = (rowId) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== rowId) return r;
        const nextSet = !r.setCadangan;
        return {
          ...r,
          setCadangan: nextSet,
          statusLulusan: nextSet ? 'Cadangan Disetujui' : 'Cadangan',
        };
      })
    );
    showToast('Status SET (Cadangan Disetujui) diperbarui.');
  };

  const openKuotaModal = () => {
    setIsAksiOpen(false);
    setIsKuotaOpen(true);
    setIsKuotaAnimating(true);
  };

  const closeKuotaModal = () => {
    setIsKuotaAnimating(false);
    setTimeout(() => setIsKuotaOpen(false), 150);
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
            <span className="text-slate-700 font-semibold">Rekomendasi Prodi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Kelulusan</h1>
            <span className="text-[15px] text-slate-400 font-light">Rekomendasi Prodi</span>
          </div>
        </div>

        <RekomendasiProdiFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          prodiOptions={KELULUSAN_PRODI_TREE}
          pilihanOptions={pilihanOptions}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          statusOptions={KELULUSAN_STATUS_OPTIONS}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setPilihanFilter('-- Semua Pilihan --');
            resetOnFilterChange();
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setPilihanFilter('-- Semua Pilihan --');
            resetOnFilterChange();
          }}
          prodiFilter={prodiFilter}
          onProdiChange={(val) => {
            setProdiFilter(val);
            resetOnFilterChange();
          }}
          pilihanFilter={pilihanFilter}
          onPilihanChange={(val) => {
            setPilihanFilter(val);
            resetOnFilterChange();
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setPilihanFilter('-- Semua Pilihan --');
            resetOnFilterChange();
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setPilihanFilter('-- Semua Pilihan --');
            resetOnFilterChange();
          }}
          statusFilter={statusFilter}
          onStatusChange={(val) => {
            setStatusFilter(val);
            resetOnFilterChange();
          }}
        />

        <RekomendasiProdiTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          aksiRef={aksiRef}
          isAksiOpen={isAksiOpen}
          onToggleAksiMenu={() => setIsAksiOpen((prev) => !prev)}
          onOpenKuotaModal={openKuotaModal}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          startIndex={startIndex}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={handleToggleSelectAllPage}
          onToggleSelectRow={handleToggleSelectRow}
          statusChoiceOptions={statusChoiceOptions}
          onUpdateRowStatus={handleUpdateRowStatus}
          onToggleRowSet={handleToggleRowSet}
          pageSize={pageSize}
          onPageSizeChange={(val) => {
            setPageSize(val);
            setCurrentPage(1);
          }}
          safePage={safePage}
          totalPages={totalPages}
          paginationPages={paginationPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <ModalDaftarKuotaProdi
        isOpen={isKuotaOpen}
        isAnimating={isKuotaAnimating}
        onClose={closeKuotaModal}
        kuotaList={DAFTAR_KUOTA_PRODI_DATA}
      />
    </div>
  );
};

export default RekomendasiProdi;

