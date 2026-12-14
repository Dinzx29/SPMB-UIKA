import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  KELULUSAN_PRODI_TREE,
  getKelulusanPeriodeOptions,
  buildInitialPembatalanNimRows,
} from '../../../data/kelulusanData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';
import { PembatalanNimFilterSection } from '../../../components/kelulusan/FilterKelulusan';
import { PembatalanNimTableSection } from '../../../components/kelulusan/TabelKelulusan';
import { ModalInformasiKelulusan } from '../../../components/kelulusan/ModalKelulusan';

/** Alamat: /admin/kelulusan/pembatalan-nim | Komponen UI: src/components/kelulusan/ */

const SEARCH_CATEGORY_OPTIONS = ['-- Semua --', 'Program Studi', 'NIM'];

const PembatalanNim = () => {
  const [rows, setRows] = useState(() => buildInitialPembatalanNimRows());

  // Default persis gambar SIAKAD ms_batalnim: 2025 Genap + SBMPTN + -- Semua -- + Gelombang 1 + Reguler + Universitas Ibn Khaldun -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2025 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [periodePendaftaranFilter, setPeriodePendaftaranFilter] = useState('-- Semua --');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const [prodiFilter, setProdiFilter] = useState('Universitas Ibn Khaldun');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalAnimating, setIsModalAnimating] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => getKelulusanPeriodeOptions(), []);

  // Opsi Periode Pendaftaran dinamis sesuai filter aktif (untuk 2025 Genap + SBMPTN hanya '-- Semua --' persis gambar SIAKAD)
  const periodePendaftaranOptions = useMemo(() => {
    const matching = new Set();
    rows.forEach((row) => {
      if (
        row.periode === periodeFilter &&
        row.jalur === jalurFilter &&
        row.gelombang === gelombangFilter &&
        row.sistemKuliah === sistemKuliahFilter &&
        row.periodePendaftaran
      ) {
        matching.add(row.periodePendaftaran);
      }
    });
    return ['-- Semua --', ...Array.from(matching)];
  }, [rows, periodeFilter, jalurFilter, gelombangFilter, sistemKuliahFilter]);

  const effectivePeriodePendaftaran = periodePendaftaranOptions.includes(periodePendaftaranFilter)
    ? periodePendaftaranFilter
    : '-- Semua --';

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    const isAllProdi = prodiFilter === 'Universitas Ibn Khaldun';
    const isFaculty = prodiFilter.startsWith('-- ') && !prodiFilter.startsWith('--- ');
    const cleanProdi = prodiFilter
      .replace(/^---?\s*/, '')
      .replace(/\s*\(Nunggu Migrasi\)$/i, '')
      .toLowerCase();

    return rows.filter((row) => {
      if (row.periode !== periodeFilter) return false;
      if (row.jalur !== jalurFilter) return false;
      if (row.gelombang !== gelombangFilter) return false;
      if (row.sistemKuliah !== sistemKuliahFilter) return false;
      if (
        effectivePeriodePendaftaran !== '-- Semua --' &&
        row.periodePendaftaran !== effectivePeriodePendaftaran
      ) {
        return false;
      }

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

      if (!q) return true;
      if (searchCategory === 'Program Studi') return row.programStudi.toLowerCase().includes(q);
      if (searchCategory === 'NIM') return row.nim.toLowerCase().includes(q);
      return (
        row.programStudi.toLowerCase().includes(q) ||
        row.nim.toLowerCase().includes(q) ||
        (row.namaPendaftar || '').toLowerCase().includes(q)
      );
    });
  }, [
    rows,
    periodeFilter,
    jalurFilter,
    gelombangFilter,
    sistemKuliahFilter,
    effectivePeriodePendaftaran,
    prodiFilter,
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

  const handleOpenDeleteModal = (row) => {
    setDeleteTarget(row);
    setIsModalOpen(true);
    setIsModalAnimating(true);
  };

  const handleCloseModal = () => {
    setIsModalAnimating(false);
    setTimeout(() => {
      setIsModalOpen(false);
      setDeleteTarget(null);
    }, 150);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setRows((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    showToast(`Data pembatalan NIM ${deleteTarget.nim} berhasil dihapus.`);
    handleCloseModal();
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-5 right-5 z-[9998] px-4 py-2.5 rounded shadow-lg bg-[#00a65a] text-white text-[13.5px] flex items-center gap-2 animate-fadeIn">
            <span>{toast}</span>
          </div>,
          document.body
        )}

      <div className="max-w-[920px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Kelulusan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Pembatalan NIM</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Daftar Batal Nim</h1>
            <span className="text-[15px] text-slate-400 font-light">Pembatalan NIM</span>
          </div>
        </div>

        <PembatalanNimFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          periodePendaftaranOptions={periodePendaftaranOptions}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          prodiOptions={KELULUSAN_PRODI_TREE}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setPeriodePendaftaranFilter('-- Semua --');
            setCurrentPage(1);
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setPeriodePendaftaranFilter('-- Semua --');
            setCurrentPage(1);
          }}
          periodePendaftaranFilter={effectivePeriodePendaftaran}
          onPeriodePendaftaranChange={(val) => {
            setPeriodePendaftaranFilter(val);
            setCurrentPage(1);
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setPeriodePendaftaranFilter('-- Semua --');
            setCurrentPage(1);
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setPeriodePendaftaranFilter('-- Semua --');
            setCurrentPage(1);
          }}
          prodiFilter={prodiFilter}
          onProdiChange={(val) => {
            setProdiFilter(val);
            setCurrentPage(1);
          }}
        />

        <PembatalanNimTableSection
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
          onDeleteRow={handleOpenDeleteModal}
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

      <ModalInformasiKelulusan
        isOpen={isModalOpen}
        isAnimating={isModalAnimating}
        mode="confirm"
        title="Konfirmasi"
        message={
          deleteTarget
            ? `Apakah anda yakin akan menghapus data batal NIM ${deleteTarget.nim} (${deleteTarget.programStudi})?`
            : ''
        }
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default PembatalanNim;

