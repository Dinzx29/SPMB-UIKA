import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { PERIODE_PENDAFTARAN_DATA } from '../../../data/pengaturanData';
import { JadwalSeleksiFilterSection } from '../../../components/pengaturan/FilterPengaturan';
import { JadwalSeleksiTableSection } from '../../../components/pengaturan/TabelPengaturan';
import {
  ModalKonfirmasiHapus,
  ModalInformasiPeringatan,
} from '../../../components/pengaturan/ModalPengaturan';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';

/** Alamat: /admin/pengaturan/jadwal | Komponen UI: src/components/pengaturan/ */

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'JenisProgram',
  'Seleksi',
  'Ruang',
  'Jadwal Mulai',
  'Jadwal Selesai',
  'Kuota',
  'Peserta',
  'No. Ujian',
];

const makeComboKey = (periode, jalur, gelombang, sistemKuliah) =>
  `${periode}|${jalur}|${gelombang}|${sistemKuliah}`;

const buildInitialJadwalMap = () => {
  const map = {};

  PERIODE_PENDAFTARAN_DATA.forEach((p, idx) => {
    const key = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah);
    const isRpl = p.jalur.toLowerCase().includes('rpl');
    const isPasca = p.jalur.includes('(S2)') || p.jalur.includes('(S3)');
    const yearShort = (p.periode || '2026').slice(2, 4);

    if (isRpl) {
      map[key] = [
        {
          id: `${key}-1`,
          jenisProgram: 'Rekognisi Pembelajaran Lampau',
          seleksi: 'Seleksi Administrasi & Portofolio RPL',
          ruang: 'Online / Portal RPL',
          jadwalMulai: '12 Okt 2026 08:00',
          jadwalSelesai: '31 Des 2026 16:00',
          kuota: 100,
          peserta: p.funnel?.pendaftar || 0,
          noUjian: `${yearShort}2110${String(idx + 1).padStart(2, '0')}`,
        },
        {
          id: `${key}-2`,
          jenisProgram: 'Rekognisi Pembelajaran Lampau',
          seleksi: 'Wawancara Asesor RPL',
          ruang: 'Ruang Asesmen RPL 1',
          jadwalMulai: '15 Okt 2026 09:00',
          jadwalSelesai: '05 Jan 2027 15:00',
          kuota: 60,
          peserta: p.funnel?.pendaftar || 0,
          noUjian: `${yearShort}2120${String(idx + 1).padStart(2, '0')}`,
        },
      ];
    } else if (isPasca) {
      map[key] = [
        {
          id: `${key}-1`,
          jenisProgram: 'Pascasarjana',
          seleksi: 'Tes Potensi Akademik (TPA)',
          ruang: 'Lab CBT Pascasarjana',
          jadwalMulai: '02 Nov 2026 08:30',
          jadwalSelesai: '18 Mar 2027 12:00',
          kuota: 80,
          peserta: p.funnel?.pendaftar || 0,
          noUjian: `${yearShort}3110${String(idx + 1).padStart(2, '0')}`,
        },
      ];
    } else {
      map[key] = [
        {
          id: `${key}-1`,
          jenisProgram: 'Reguler',
          seleksi: 'Ujian Tulis Berbasis Komputer (CBT)',
          ruang: 'Lab Komputer Gedung A',
          jadwalMulai: `${p.waktuPelaksanaan} 08:00`,
          jadwalSelesai: `${p.waktuPelaksanaan} 11:30`,
          kuota: 150,
          peserta: p.funnel?.pendaftar || 0,
          noUjian: `${yearShort}1110${String(idx + 1).padStart(2, '0')}`,
        },
      ];
    }
  });

  return map;
};

const JadwalSeleksi = () => {
  const [jadwalMap, setJadwalMap] = useState(() => buildInitialJadwalMap());

  // Default persis gambar SIAKAD: 2025 Genap + SBMPTN + Seleksi kosong + Gelombang 1 + Reguler -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2025 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [seleksiFilter, setSeleksiFilter] = useState('');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');

  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [selectedIds, setSelectedIds] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    ruang: '',
    jadwalMulai: '',
    jadwalSelesai: '',
    kuota: 0,
  });

  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    title: '',
    message: '',
    onConfirm: null,
  });
  const [infoModal, setInfoModal] = useState({
    isOpen: false,
    isAnimating: false,
    message: 'Silakan centang data yang ingin dihapus terlebih dahulu',
  });
  const [toast, setToast] = useState(null);

  const openInfoModal = (message) => {
    setInfoModal({ isOpen: true, isAnimating: true, message });
  };

  const closeInfoModal = () => {
    setInfoModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setInfoModal((prev) => ({ ...prev, isOpen: false }));
    }, 150);
  };

  const openConfirmModal = ({ title, message, onConfirm }) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: true,
      title,
      message,
      onConfirm,
    });
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal((prev) => ({ ...prev, isOpen: false, onConfirm: null }));
    }, 150);
  };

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
  const comboRows = useMemo(() => jadwalMap[activeKey] || [], [jadwalMap, activeKey]);

  const seleksiOptions = useMemo(() => {
    const uniqueSeleksi = Array.from(new Set(comboRows.map((r) => r.seleksi)));
    return ['', ...uniqueSeleksi];
  }, [comboRows]);

  const filteredData = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    return comboRows.filter((row) => {
      if (seleksiFilter && row.seleksi !== seleksiFilter) return false;
      if (!q) return true;
      if (searchCategory === 'JenisProgram') return row.jenisProgram.toLowerCase().includes(q);
      if (searchCategory === 'Seleksi') return row.seleksi.toLowerCase().includes(q);
      if (searchCategory === 'Ruang') return row.ruang.toLowerCase().includes(q);
      if (searchCategory === 'Jadwal Mulai') return row.jadwalMulai.toLowerCase().includes(q);
      if (searchCategory === 'Jadwal Selesai') return row.jadwalSelesai.toLowerCase().includes(q);
      if (searchCategory === 'Kuota') return String(row.kuota).toLowerCase().includes(q);
      if (searchCategory === 'Peserta') return String(row.peserta).toLowerCase().includes(q);
      if (searchCategory === 'No. Ujian') return row.noUjian.toLowerCase().includes(q);
      return (
        row.jenisProgram.toLowerCase().includes(q) ||
        row.seleksi.toLowerCase().includes(q) ||
        row.ruang.toLowerCase().includes(q) ||
        row.jadwalMulai.toLowerCase().includes(q) ||
        row.jadwalSelesai.toLowerCase().includes(q) ||
        String(row.kuota).toLowerCase().includes(q) ||
        String(row.peserta).toLowerCase().includes(q) ||
        row.noUjian.toLowerCase().includes(q)
      );
    });
  }, [comboRows, seleksiFilter, appliedSearch, searchCategory]);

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

  const resetFilterState = () => {
    setSelectedIds([]);
    setEditingRowId(null);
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

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      ruang: row.ruang,
      jadwalMulai: row.jadwalMulai,
      jadwalSelesai: row.jadwalSelesai,
      kuota: row.kuota,
    });
  };

  const handleSaveEdit = (rowId) => {
    setJadwalMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).map((r) =>
        r.id === rowId
          ? {
              ...r,
              ruang: editDraft.ruang,
              jadwalMulai: editDraft.jadwalMulai,
              jadwalSelesai: editDraft.jadwalSelesai,
              kuota: Number(editDraft.kuota) || 0,
            }
          : r
      ),
    }));
    setEditingRowId(null);
    showToast('Jadwal seleksi berhasil diperbarui.');
  };

  const handleDeleteSingle = (row) => {
    openConfirmModal({
      title: 'Hapus Jadwal Seleksi',
      message: `Apakah Anda yakin ingin menghapus jadwal "${row.seleksi}" (${row.ruang})?`,
      onConfirm: () => {
        setJadwalMap((prev) => ({
          ...prev,
          [activeKey]: (prev[activeKey] || []).filter((r) => r.id !== row.id),
        }));
        setSelectedIds((prev) => prev.filter((id) => id !== row.id));
        closeConfirmModal();
        showToast('Jadwal seleksi berhasil dihapus.');
      },
    });
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) {
      openInfoModal('Silakan centang data yang ingin dihapus terlebih dahulu');
      return;
    }
    openConfirmModal({
      title: 'Hapus Jadwal Terpilih',
      message: `Apakah Anda yakin ingin menghapus ${selectedIds.length} jadwal seleksi terpilih?`,
      onConfirm: () => {
        setJadwalMap((prev) => ({
          ...prev,
          [activeKey]: (prev[activeKey] || []).filter((r) => !selectedIds.includes(r.id)),
        }));
        setSelectedIds([]);
        closeConfirmModal();
        showToast('Jadwal seleksi terpilih berhasil dihapus.');
      },
    });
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
            <span className="text-slate-700 font-semibold">Jadwal Seleksi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">Jadwal</span>
          </div>
        </div>

        <JadwalSeleksiFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          seleksiOptions={seleksiOptions}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setSeleksiFilter('');
            resetFilterState();
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setSeleksiFilter('');
            resetFilterState();
          }}
          seleksiFilter={seleksiFilter}
          onSeleksiChange={(val) => {
            setSeleksiFilter(val);
            resetFilterState();
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setSeleksiFilter('');
            resetFilterState();
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setSeleksiFilter('');
            resetFilterState();
          }}
        />

        <JadwalSeleksiTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={setSearchCategory}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onResetSearch={handleResetSearch}
          onBulkDeleteClick={handleBulkDelete}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={handleToggleSelectAllPage}
          onToggleSelectRow={handleToggleSelectRow}
          editingRowId={editingRowId}
          editDraft={editDraft}
          setEditDraft={setEditDraft}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingRowId(null)}
          onDeleteSingle={handleDeleteSingle}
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

      <ModalKonfirmasiHapus confirmModal={confirmModal} onClose={closeConfirmModal} />
      <ModalInformasiPeringatan
        isOpen={infoModal.isOpen}
        isAnimating={infoModal.isAnimating}
        title="Informasi"
        message={infoModal.message}
        onClose={closeInfoModal}
      />
    </div>
  );
};

export default JadwalSeleksi;
