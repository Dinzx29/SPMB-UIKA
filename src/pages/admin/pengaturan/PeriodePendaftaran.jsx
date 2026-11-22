import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { PERIODE_PENDAFTARAN_DATA } from '../../../data/pengaturanData';
import { PeriodeFilterSection } from '../../../components/pengaturan/FilterPengaturan';
import { PeriodeTableSection } from '../../../components/pengaturan/TabelPengaturan';
import { ModalKonfirmasiHapus } from '../../../components/pengaturan/ModalPengaturan';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';

/** Alamat: /admin/pengaturan/periode | Komponen UI: src/components/pengaturan/ */

const STATUS_OPTIONS = ['-- Semua Status --', 'Aktif', 'Belum Aktif', 'Kadaluarsa'];

const SEARCH_CATEGORY_OPTIONS = [
  '-- Semua --',
  'Nama Periode Pendaftaran',
  'Jalur Pendaftaran',
  'Waktu Pelaksanaan',
  'Bayar',
  'Status',
  'Funnel Pendaftaran',
];

const PeriodePendaftaran = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const incomingNewPeriode = location.state?.newPeriode || null;

  const [dataList, setDataList] = useState(() =>
    incomingNewPeriode ? [incomingNewPeriode, ...PERIODE_PENDAFTARAN_DATA] : PERIODE_PENDAFTARAN_DATA
  );

  // Filter States (default 2026 Genap persis seperti tampilan SIAKAD)
  const gelombangOptions = useGelombangOptions('-- Semua Gelombang --');
  const jalurOptions = useJalurOptions('-- Semua Jalur Pendaftaran --');
  const sistemKuliahOptions = useSistemKuliahOptions('-- Semua Sistem Kuliah --');
  const [periodeFilter, setPeriodeFilter] = useState('2026 Genap');
  const [gelombangFilter, setGelombangFilter] = useState('-- Semua Gelombang --');
  const [jalurFilter, setJalurFilter] = useState('-- Semua Jalur Pendaftaran --');
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState('-- Semua Sistem Kuliah --');
  const [statusFilter, setStatusFilter] = useState('-- Semua Status --');

  // Search Toolbar & Pagination
  const [searchCategory, setSearchCategory] = useState('-- Semua --');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [toast, setToast] = useState(null);

  // Modal Konfirmasi Hapus
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => {
    const startYear = Math.max(2027, new Date().getFullYear());
    const opts = ['-- Semua Periode --'];
    for (let y = startYear; y >= 2020; y -= 1) {
      opts.push(`${y} Genap`);
      opts.push(`${y} Ganjil`);
    }
    return opts;
  }, []);

  const filteredData = useMemo(() => {
    return dataList.filter((item) => {
      if (periodeFilter !== '-- Semua Periode --' && item.periode !== periodeFilter) return false;

      if (gelombangFilter !== '-- Semua Gelombang --') {
        if (gelombangFilter.startsWith('KIP ')) {
          const matchKip =
            item.gelombang === gelombangFilter ||
            (item.jalur || '').toLowerCase().includes('kip');
          if (!matchKip) return false;
        } else if (item.gelombang !== gelombangFilter) {
          return false;
        }
      }

      if (jalurFilter !== '-- Semua Jalur Pendaftaran --' && item.jalur !== jalurFilter) return false;

      if (sistemKuliahFilter !== '-- Semua Sistem Kuliah --') {
        if (sistemKuliahFilter === 'Karyawan RPL YAPE') {
          const isRplKaryawan =
            item.sistemKuliah === 'Karyawan RPL YAPE' ||
            (item.sistemKuliah === 'Karyawan' && (item.jalur || '').toLowerCase().includes('rpl'));
          if (!isRplKaryawan) return false;
        } else if (sistemKuliahFilter === 'Reguler Sore') {
          if (item.sistemKuliah !== 'Reguler Sore' && item.sistemKuliah !== 'Reguler') return false;
        } else if (item.sistemKuliah !== sistemKuliahFilter) {
          return false;
        }
      }

      if (statusFilter !== '-- Semua Status --' && item.status !== statusFilter) return false;

      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;

      const jalurFull = `${item.periode} - ${item.gelombang} ${item.jalur} - ${item.sistemKuliah}`.toLowerCase();
      const waktuFull = `${item.waktuPelaksanaan} ${item.pendaftaranDibuka ? 'pendaftaran dibuka' : 'pendaftaran ditutup'}`.toLowerCase();
      const bayarText = item.bayar ? 'ya bayar berbayar aktif ✓' : 'tidak gratis x';
      const funnelText = `peminat ${item.funnel.peminat} pendaftar ${item.funnel.pendaftar} lulus ${item.funnel.lulus} daftar ulang ${item.funnel.daftarUlang} mahasiswa ${item.funnel.mahasiswa}`;

      if (searchCategory === 'Nama Periode Pendaftaran') return item.namaPeriode.toLowerCase().includes(q);
      if (searchCategory === 'Jalur Pendaftaran') return jalurFull.includes(q);
      if (searchCategory === 'Waktu Pelaksanaan') return waktuFull.includes(q);
      if (searchCategory === 'Bayar') return bayarText.includes(q);
      if (searchCategory === 'Status') return item.status.toLowerCase().includes(q);
      if (searchCategory === 'Funnel Pendaftaran') return funnelText.includes(q);

      return (
        item.namaPeriode.toLowerCase().includes(q) ||
        jalurFull.includes(q) ||
        waktuFull.includes(q) ||
        item.status.toLowerCase().includes(q) ||
        funnelText.includes(q)
      );
    });
  }, [
    dataList,
    periodeFilter,
    gelombangFilter,
    jalurFilter,
    sistemKuliahFilter,
    statusFilter,
    searchCategory,
    searchQuery,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  const paginationPages = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (safePage <= 3) return [1, 2, 3, 4, '...', totalPages];
    if (safePage >= totalPages - 2) {
      return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', safePage - 1, safePage, safePage + 1, '...', totalPages];
  }, [safePage, totalPages]);

  const pageIds = paginatedData.map((r) => r.id);
  const isAllPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

  const toggleSelectAllPage = () => {
    if (isAllPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleToggleActiveStatus = (item) => {
    const nextStatus = item.status === 'Aktif' ? 'Belum Aktif' : 'Aktif';
    setDataList((prev) =>
      prev.map((row) =>
        row.id === item.id
          ? { ...row, status: nextStatus, pendaftaranDibuka: nextStatus === 'Aktif' }
          : row
      )
    );
    showToast(`Status "${item.namaPeriode}" diubah menjadi ${nextStatus}.`);
  };

  const openConfirmDelete = (title, message, onConfirm) => {
    setConfirmModal({ isOpen: true, isAnimating: false, title, message, onConfirm });
    setTimeout(() => setConfirmModal((prev) => ({ ...prev, isAnimating: true })), 20);
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal({ isOpen: false, isAnimating: false, title: '', message: '', onConfirm: null });
    }, 200);
  };

  const handleDeleteSingle = (item) => {
    openConfirmDelete(
      'Konfirmasi Hapus Periode',
      `Apakah Anda yakin ingin menghapus "${item.namaPeriode}" (${item.periode} - ${item.gelombang})?`,
      () => {
        setDataList((prev) => prev.filter((row) => row.id !== item.id));
        setSelectedIds((prev) => prev.filter((id) => id !== item.id));
        closeConfirmModal();
        showToast(`Periode "${item.namaPeriode}" berhasil dihapus.`);
      }
    );
  };

  const handleDeleteBulk = () => {
    if (selectedIds.length === 0) {
      showToast('Pilih minimal satu data periode terlebih dahulu.');
      return;
    }
    openConfirmDelete(
      'Konfirmasi Hapus Terpilih',
      `Apakah Anda yakin ingin menghapus ${selectedIds.length} periode pendaftaran yang dipilih?`,
      () => {
        const count = selectedIds.length;
        setDataList((prev) => prev.filter((row) => !selectedIds.includes(row.id)));
        setSelectedIds([]);
        closeConfirmModal();
        showToast(`${count} periode pendaftaran berhasil dihapus.`);
      }
    );
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-5 right-5 z-[9998] bg-[#00a65a] text-white px-4 py-2.5 rounded shadow-lg text-[13.5px] flex items-center gap-2 animate-fadeIn">
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>{toast}</span>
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
            <span className="text-slate-700 font-semibold">Periode Pendaftaran</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">Daftar Periode Pendaftaran</span>
          </div>
        </div>

        <PeriodeFilterSection
          periodeOptions={periodeOptions}
          gelombangOptions={gelombangOptions}
          jalurOptions={jalurOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          statusOptions={STATUS_OPTIONS}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setCurrentPage(1);
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setCurrentPage(1);
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setCurrentPage(1);
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setCurrentPage(1);
          }}
          statusFilter={statusFilter}
          onStatusChange={(val) => {
            setStatusFilter(val);
            setCurrentPage(1);
          }}
        />

        <PeriodeTableSection
          searchCategory={searchCategory}
          searchCategoryOptions={SEARCH_CATEGORY_OPTIONS}
          onSearchCategoryChange={(val) => {
            setSearchCategory(val);
            setCurrentPage(1);
          }}
          searchQuery={searchQuery}
          onSearchQueryChange={(val) => {
            setSearchQuery(val);
            setCurrentPage(1);
          }}
          onSearchSubmit={(e) => {
            e.preventDefault();
            setCurrentPage(1);
          }}
          onResetSearch={() => {
            setSearchQuery('');
            setSearchCategory('-- Semua --');
            setCurrentPage(1);
          }}
          onAddClick={() => navigate('/admin/pengaturan/periode/tambah')}
          onBulkDeleteClick={handleDeleteBulk}
          paginatedData={paginatedData}
          filteredTotal={filteredData.length}
          selectedIds={selectedIds}
          isAllPageSelected={isAllPageSelected}
          onToggleSelectAllPage={toggleSelectAllPage}
          onToggleSelectRow={toggleSelectRow}
          onToggleActiveStatus={handleToggleActiveStatus}
          onOpenDetail={(item) =>
            navigate('/admin/pengaturan/periode/detail', { state: { periodeItem: item } })
          }
          onDeleteSingle={handleDeleteSingle}
          startIndex={startIndex}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          safePage={safePage}
          totalPages={totalPages}
          paginationPages={paginationPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <ModalKonfirmasiHapus confirmModal={confirmModal} onClose={closeConfirmModal} />
    </div>
  );
};

export default PeriodePendaftaran;
