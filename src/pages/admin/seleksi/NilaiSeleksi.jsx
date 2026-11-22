import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { PERIODE_PENDAFTARAN_DATA } from '../../../data/pengaturanData';
import {
  SELEKSI_JENIS_PROGRAM_OPTIONS,
  SELEKSI_STATUS_KELULUSAN_OPTIONS,
  getSeleksiKomposisiLines,
  getPeriodeOptions,
  buildInitialNilaiSeleksiRows,
} from '../../../data/seleksiData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
  useJenisProgramOptions,
  useJenisSeleksiOptions,
} from '../../../hooks/useReferensi';
import { NilaiSeleksiFilterSection } from '../../../components/seleksi/FilterSeleksi';
import { NilaiSeleksiTableSection } from '../../../components/seleksi/TabelSeleksi';
import { ModalImportNilaiSeleksi } from '../../../components/seleksi/ModalSeleksi';

/** Alamat: /admin/seleksi/nilai | Komponen UI: src/components/seleksi/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'ID Pendaftar',
  'No. Ujian',
  'Nama',
  'Keterangan',
];

const NilaiSeleksi = () => {
  const jenisProgramModalOptions = useJenisProgramOptions();
  const [rows, setRows] = useState(() => buildInitialNilaiSeleksiRows());

  // Default persis gambar SIAKAD: 2026 Ganjil + SBMPTN + Jenis Program kosong + -- Semua Status -- + Gelombang 1 + Reguler + Hafalan -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2026 Ganjil');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [jenisProgramFilter, setJenisProgramFilter] = useState('');
  const [statusKelulusanFilter, setStatusKelulusanFilter] = useState('-- Semua Status --');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');
  const seleksiOptions = useJenisSeleksiOptions();
  const [seleksiFilter, setSeleksiFilter] = useState(() => seleksiOptions[0] || '');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    nilaiKomposisi: '',
    statusKelulusan: 'Belum Dinilai',
    keterangan: '',
  });

  const [isImportOpen, setIsImportOpen] = useState(false);
  const [isImportAnimating, setIsImportAnimating] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [importForm, setImportForm] = useState(() => ({
    periodeDaftar: '2025 Ganjil - Gelombang 1 - Bantuan Pendidikan UIKA - Reguler',
    jenisProgram: 'Sarjana',
    seleksi: seleksiOptions[0] || '',
  }));
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => getPeriodeOptions(), []);
  const periodeDaftarOptions = useMemo(() => {
    const base = ['2025 Ganjil - Gelombang 1 - Bantuan Pendidikan UIKA - Reguler'];
    const fromData = PERIODE_PENDAFTARAN_DATA.map(
      (p) => `${p.periode} - ${p.gelombang} - ${p.namaPeriode} - ${p.sistemKuliah}`
    );
    return Array.from(new Set([...base, ...fromData]));
  }, []);
  const komposisiHeaderLines = useMemo(
    () => getSeleksiKomposisiLines(seleksiFilter),
    [seleksiFilter]
  );

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    return rows.filter((row) => {
      if (row.periode !== periodeFilter) return false;
      if (row.jalur !== jalurFilter) return false;
      if (row.gelombang !== gelombangFilter) return false;
      if (row.sistemKuliah !== sistemKuliahFilter) return false;
      if (jenisProgramFilter && row.jenisProgram !== jenisProgramFilter) return false;
      if (
        statusKelulusanFilter !== '-- Semua Status --' &&
        row.statusKelulusan !== statusKelulusanFilter
      ) {
        return false;
      }
      if (seleksiFilter && row.seleksi !== seleksiFilter) return false;

      if (!q) return true;
      if (searchCategory === 'ID Pendaftar') return row.idPendaftar.toLowerCase().includes(q);
      if (searchCategory === 'No. Ujian') return row.noUjian.toLowerCase().includes(q);
      if (searchCategory === 'Nama') return row.nama.toLowerCase().includes(q);
      if (searchCategory === 'Keterangan') return row.keterangan.toLowerCase().includes(q);
      return (
        row.idPendaftar.toLowerCase().includes(q) ||
        row.noUjian.toLowerCase().includes(q) ||
        row.nama.toLowerCase().includes(q) ||
        row.keterangan.toLowerCase().includes(q)
      );
    });
  }, [
    rows,
    periodeFilter,
    jalurFilter,
    gelombangFilter,
    sistemKuliahFilter,
    jenisProgramFilter,
    statusKelulusanFilter,
    seleksiFilter,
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

  const resetEditAndPage = () => {
    setEditingRowId(null);
    setCurrentPage(1);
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

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      nilaiKomposisi: row.nilaiKomposisi ?? '',
      statusKelulusan: row.statusKelulusan,
      keterangan: row.keterangan === '-' ? '' : row.keterangan,
    });
  };

  const handleSaveEdit = (rowId) => {
    const parsed =
      editDraft.nilaiKomposisi === '' ? null : Math.max(0, Math.min(100, Number(editDraft.nilaiKomposisi)));
    setRows((prev) =>
      prev.map((r) =>
        r.id === rowId
          ? {
              ...r,
              nilaiKomposisi: parsed,
              nilai: parsed,
              statusKelulusan: editDraft.statusKelulusan,
              keterangan: editDraft.keterangan.trim() || '-',
            }
          : r
      )
    );
    setEditingRowId(null);
    showToast('Nilai seleksi pendaftar berhasil diperbarui.');
  };

  const openImportModal = () => {
    setSelectedFileName('');
    setImportForm({
      periodeDaftar: periodeDaftarOptions[0] || '',
      jenisProgram: jenisProgramModalOptions[0] || 'Sarjana',
      seleksi: seleksiFilter || seleksiOptions[0] || '',
    });
    setIsImportOpen(true);
    setIsImportAnimating(true);
  };

  const closeImportModal = () => {
    setIsImportAnimating(false);
    setTimeout(() => setIsImportOpen(false), 150);
  };

  const handleDownloadTemplate = () => {
    const csvContent =
      'ID Pendaftar,No. Ujian,Nama,L/P,Nilai,Status Kelulusan,Keterangan\n2621100001,UJ-2621100001,CONTOH PENDAFTAR,L,85,Lulus,Memenuhi standar\n';
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'template_nilai_seleksi.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Template CSV nilai seleksi berhasil diunduh.');
  };

  const handleSubmitImport = (e) => {
    e.preventDefault();
    if (!selectedFileName) {
      showToast('Silakan pilih file CSV/Excel terlebih dahulu.', 'warning');
      return;
    }
    closeImportModal();
    showToast(`File "${selectedFileName}" berhasil diimpor.`);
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
            <span className="text-slate-700 font-semibold">Nilai Seleksi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Seleksi</h1>
            <span className="text-[15px] text-slate-400 font-light">Nilai Seleksi</span>
          </div>
        </div>

        <NilaiSeleksiFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          jenisProgramOptions={SELEKSI_JENIS_PROGRAM_OPTIONS}
          statusKelulusanOptions={SELEKSI_STATUS_KELULUSAN_OPTIONS}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          seleksiOptions={seleksiOptions}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            resetEditAndPage();
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            resetEditAndPage();
          }}
          jenisProgramFilter={jenisProgramFilter}
          onJenisProgramChange={(val) => {
            setJenisProgramFilter(val);
            resetEditAndPage();
          }}
          statusKelulusanFilter={statusKelulusanFilter}
          onStatusKelulusanChange={(val) => {
            setStatusKelulusanFilter(val);
            resetEditAndPage();
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            resetEditAndPage();
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            resetEditAndPage();
          }}
          seleksiFilter={seleksiFilter}
          onSeleksiChange={(val) => {
            setSeleksiFilter(val);
            resetEditAndPage();
          }}
        />

        <NilaiSeleksiTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onOpenImportModal={openImportModal}
          komposisiHeaderLines={komposisiHeaderLines}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          editingRowId={editingRowId}
          editDraft={editDraft}
          setEditDraft={setEditDraft}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingRowId(null)}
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

      <ModalImportNilaiSeleksi
        isOpen={isImportOpen}
        isAnimating={isImportAnimating}
        onClose={closeImportModal}
        importForm={importForm}
        setImportForm={setImportForm}
        periodeDaftarOptions={periodeDaftarOptions}
        jenisProgramModalOptions={jenisProgramModalOptions}
        seleksiOptions={seleksiOptions}
        onFileChange={(e) => setSelectedFileName(e.target.files?.[0]?.name || '')}
        onDownloadTemplate={handleDownloadTemplate}
        onSubmitImport={handleSubmitImport}
      />
    </div>
  );
};

export default NilaiSeleksi;

