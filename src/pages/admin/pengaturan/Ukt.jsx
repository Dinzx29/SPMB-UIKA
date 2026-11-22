import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  PERIODE_PENDAFTARAN_DATA,
  UKT_DATA,
} from '../../../data/pengaturanData';
import { UktFilterSection } from '../../../components/pengaturan/FilterPengaturan';
import { UktTableSection } from '../../../components/pengaturan/TabelPengaturan';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';

/** Alamat: /admin/pengaturan/ukt | Komponen UI: src/components/pengaturan/ */

const KELOMPOK_UKT_OPTIONS = [
  '-- Semua Kelompok UKT --',
  'Kelompok 1 (Reguler)',
  'Kelompok 2 (Reguler)',
  'Kelompok KIP Kuliah',
  'Pascasarjana',
];

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'Unit',
  'Gelombang',
  'Kelompok UKT',
  'Nominal Tarif',
  'Kuota',
];

const ALL_UNIT_LABEL = 'Universitas Ibn Khaldun';
const ALL_KELOMPOK_LABEL = '-- Semua Kelompok UKT --';

const UNIT_UKT_OPTIONS = [
  'Universitas Ibn Khaldun',
  '-- Fakultas Keguruan Dan Ilmu Pendidikan',
  '--- S1 - Pendidikan Vokasional Desain Fashion',
  '--- S1 - Pendidikan Matematika',
  '--- S1 - Teknologi Pendidikan',
  '--- S1 - Pendidikan Masyarakat',
  '--- Prof - Pendidikan Profesi Guru',
  '--- S1 - Pendidikan Bahasa Inggris',
  '-- Fakultas Hukum',
  '--- S2 - Hukum Bisnis (S2)',
  '--- S1 - Ilmu Hukum',
  '-- Fakultas Ekonomi Dan Bisnis',
  '--- S1 - Manajemen',
  '--- S1 - Bisnis Digital',
  '--- D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
  '--- S1 - Akuntansi',
  '--- S1 - Perdagangan Internasional',
  '-- Fakultas Agama Islam',
  '--- S1 - Ekonomi Syariah',
  '--- S1 - Manajemen Haji Dan Umroh',
  '--- S1 - Bimbingan Dan Konseling Pendidikan Islam',
  '--- S1 - Komunikasi Dan Penyiaran Islam',
  '--- S1 - Hukum Keluarga Islam',
  "--- S1 - Ilmu Al-Qur'an Dan Tafsir",
  '--- S1 - Pendidikan Agama Islam',
  '--- S1 - Pendidikan Guru Madrasah Ibtidaiyah',
  '-- Fakultas Teknik Dan Sains',
  '--- S1 - Teknik Elektro',
  '--- S1 - Teknik Mesin',
  '--- S1 - Teknik Sipil',
  '--- S1 - Ilmu Lingkungan',
  '--- S1 - Rekayasa Pertanian Dan Biosistem',
  '--- S1 - Teknik Informatika',
  '--- S1 - Sistem Informasi',
  '-- Sekolah Pascasarjana',
  '--- S3 - Ekonomi Syariah (S3)',
  '--- S2 - Ekonomi Syariah (S2)',
  '--- S2 - Manajemen (S2)',
  '--- S2 - Komunikasi Dan Penyiaran Islam (S2)',
  '--- S3 - Pendidikan Agama Islam (S3)',
  '--- S2 - Teknologi Pendidikan (S2)',
  '--- S2 - Pendidikan Agama Islam (S2)',
  '-- Fakultas Ilmu Kesehatan',
  '--- S1 - Kesehatan Masyarakat',
  '--- S1 - Gizi',
];

const makeComboKey = (periode, jalur, gelombang, sistemKuliah) =>
  `${periode}|${jalur}|${gelombang}|${sistemKuliah}`;

const buildInitialUktMap = () => {
  const map = {};

  PERIODE_PENDAFTARAN_DATA.forEach((p) => {
    const key = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah);
    const isKip = p.jalur.toLowerCase().includes('kip');
    const isPasca = p.jalur.includes('(S2)') || p.jalur.includes('(S3)');

    const matchingUkt = UKT_DATA.filter((u) =>
      isPasca ? u.kelompok === 'Pascasarjana' : u.kelompok !== 'Pascasarjana'
    );
    const sourceList = matchingUkt.length > 0 ? matchingUkt : UKT_DATA;

    map[key] = sourceList.map((u, idx) => ({
      id: `${key}-${u.id}-${idx}`,
      unit: u.prodi,
      gelombang: p.gelombang,
      kelompokUkt: isKip ? 'Kelompok KIP Kuliah' : u.kelompok,
      kipKuliah: isKip,
      nominalTarif: isKip ? 'Rp 0' : u.biayaSemester,
      kuota: isPasca ? 60 : 120,
    }));
  });

  return map;
};

const Ukt = () => {
  const [uktMap, setUktMap] = useState(() => buildInitialUktMap());

  // Default persis gambar SIAKAD: 2025 Genap + SBMPTN + Universitas Ibn Khaldun + Gelombang 1 + Reguler + -- Semua Kelompok UKT -- -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2025 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [unitFilter, setUnitFilter] = useState(ALL_UNIT_LABEL);
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const [kelompokUktFilter, setKelompokUktFilter] = useState(ALL_KELOMPOK_LABEL);

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    kipKuliah: false,
    nominalTarif: '',
    kuota: 0,
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => {
    const startYear = Math.max(2027, new Date().getFullYear());
    const opts = [];
    for (let y = startYear; y >= 2020; y -= 1) {
      opts.push(`${y} Genap`);
      opts.push(`${y} Ganjil`);
    }
    return opts;
  }, []);

  const activeKey = makeComboKey(periodeFilter, jalurFilter, gelombangFilter, sistemKuliahFilter);
  const comboRows = useMemo(() => uktMap[activeKey] || [], [uktMap, activeKey]);

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    const isFacultySelection = unitFilter.startsWith('-- ') && !unitFilter.startsWith('--- ');
    const cleanUnit = unitFilter.replace(/^---?\s*/, '').replace(/\s*\(S[23]\)$/, '').toLowerCase();

    return comboRows.filter((row) => {
      if (unitFilter !== ALL_UNIT_LABEL) {
        if (isFacultySelection) {
          const facIdx = UNIT_UKT_OPTIONS.indexOf(unitFilter);
          const childUnits = [];
          for (let i = facIdx + 1; i < UNIT_UKT_OPTIONS.length; i += 1) {
            if (!UNIT_UKT_OPTIONS[i].startsWith('--- ')) break;
            childUnits.push(
              UNIT_UKT_OPTIONS[i].replace(/^---\s*/, '').replace(/\s*\(S[23]\)$/, '').toLowerCase()
            );
          }
          if (!childUnits.includes(row.unit.toLowerCase())) return false;
        } else if (row.unit.toLowerCase() !== cleanUnit) {
          return false;
        }
      }
      if (kelompokUktFilter !== ALL_KELOMPOK_LABEL && row.kelompokUkt !== kelompokUktFilter) {
        return false;
      }
      if (!q) return true;
      if (searchCategory === 'Unit') return row.unit.toLowerCase().includes(q);
      if (searchCategory === 'Gelombang') return row.gelombang.toLowerCase().includes(q);
      if (searchCategory === 'Kelompok UKT') return row.kelompokUkt.toLowerCase().includes(q);
      if (searchCategory === 'Nominal Tarif') return row.nominalTarif.toLowerCase().includes(q);
      if (searchCategory === 'Kuota') return String(row.kuota).toLowerCase().includes(q);
      return (
        row.unit.toLowerCase().includes(q) ||
        row.gelombang.toLowerCase().includes(q) ||
        row.kelompokUkt.toLowerCase().includes(q) ||
        row.nominalTarif.toLowerCase().includes(q) ||
        String(row.kuota).toLowerCase().includes(q)
      );
    });
  }, [comboRows, unitFilter, kelompokUktFilter, appliedSearch, searchCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    const pages = [];
    for (let i = 1; i <= totalPages; i += 1) pages.push(i);
    return pages;
  }, [totalPages]);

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

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      kipKuliah: row.kipKuliah,
      nominalTarif: row.nominalTarif,
      kuota: row.kuota,
    });
  };

  const handleSaveEdit = (rowId) => {
    setUktMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).map((r) =>
        r.id === rowId
          ? {
              ...r,
              kipKuliah: Boolean(editDraft.kipKuliah),
              nominalTarif: editDraft.nominalTarif,
              kuota: Number(editDraft.kuota) || 0,
            }
          : r
      ),
    }));
    setEditingRowId(null);
    showToast('Kelompok & Tarif UKT berhasil diperbarui.');
  };

  const handleDeleteRow = (row) => {
    setUktMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).filter((r) => r.id !== row.id),
    }));
    showToast(`Tarif UKT "${row.unit}" berhasil dihapus.`);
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
            <span className="hover:text-slate-700 cursor-pointer">Pengaturan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">UKT (Uang Kuliah Tunggal)</span>
          </div>

          <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">
            Kelompok &amp; Tarif UKT
          </h1>
        </div>

        <UktFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          unitOptions={UNIT_UKT_OPTIONS}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          kelompokUktOptions={KELOMPOK_UKT_OPTIONS}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setEditingRowId(null);
            setCurrentPage(1);
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setEditingRowId(null);
            setCurrentPage(1);
          }}
          unitFilter={unitFilter}
          onUnitChange={(val) => {
            setUnitFilter(val);
            setEditingRowId(null);
            setCurrentPage(1);
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setEditingRowId(null);
            setCurrentPage(1);
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setEditingRowId(null);
            setCurrentPage(1);
          }}
          kelompokUktFilter={kelompokUktFilter}
          onKelompokUktChange={(val) => {
            setKelompokUktFilter(val);
            setEditingRowId(null);
            setCurrentPage(1);
          }}
        />

        <UktTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          startIndex={startIndex}
          editingRowId={editingRowId}
          editDraft={editDraft}
          setEditDraft={setEditDraft}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingRowId(null)}
          onDeleteRow={handleDeleteRow}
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
    </div>
  );
};

export default Ukt;
