import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  PERIODE_PENDAFTARAN_DATA,
  SYARAT_SELEKSI_DATA,
} from '../../../data/pengaturanData';
import { SyaratSeleksiFilterSection } from '../../../components/pengaturan/FilterPengaturan';
import { SyaratSeleksiTableSection } from '../../../components/pengaturan/TabelPengaturan';
import { ModalSalinSyaratSeleksi } from '../../../components/pengaturan/ModalPengaturan';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';

/** Alamat: /admin/pengaturan/syarat | Komponen UI: src/components/pengaturan/ */

const JENIS_SYARAT_OPTIONS = [
  'Administrasi',
  'Daftar Ulang',
  'Uang Kuliah Tunggal',
];

const makeComboKey = (periode, jalur, gelombang, sistemKuliah, jenisSyarat) =>
  `${periode}|${jalur}|${gelombang}|${sistemKuliah}|${jenisSyarat}`;

const buildInitialSyaratMap = () => {
  const map = {};

  PERIODE_PENDAFTARAN_DATA.forEach((p) => {
    const isRpl = p.jalur.toLowerCase().includes('rpl');
    const isKip = p.jalur.toLowerCase().includes('kip');

    const adminKey = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah, 'Administrasi');
    if (isRpl) {
      map[adminKey] = [
        {
          id: `${adminKey}-1`,
          syarat: 'Ijazah & Transkrip Nilai Perguruan Tinggi Sebelumnya',
          wajib: true,
          unggahDokumen: true,
        },
        {
          id: `${adminKey}-2`,
          syarat: 'Portofolio Pengalaman Kerja / CV Lengkap',
          wajib: true,
          unggahDokumen: true,
        },
        {
          id: `${adminKey}-3`,
          syarat: 'Kartu Keluarga & KTP / NIK',
          wajib: true,
          unggahDokumen: true,
        },
      ];
    } else if (isKip) {
      map[adminKey] = [
        {
          id: `${adminKey}-1`,
          syarat: 'Kartu KIP Kuliah / SKTM Kelurahan',
          wajib: true,
          unggahDokumen: true,
        },
        {
          id: `${adminKey}-2`,
          syarat: 'Ijazah / Surat Keterangan Lulus (SKL)',
          wajib: true,
          unggahDokumen: true,
        },
      ];
    } else {
      map[adminKey] = [
        {
          id: `${adminKey}-1`,
          syarat: 'Ijazah / Surat Keterangan Lulus (SKL)',
          wajib: true,
          unggahDokumen: true,
        },
        {
          id: `${adminKey}-2`,
          syarat: 'Kartu Keluarga & KTP / NIK',
          wajib: true,
          unggahDokumen: true,
        },
        {
          id: `${adminKey}-3`,
          syarat: 'Pas Foto Berwarna 3x4',
          wajib: true,
          unggahDokumen: true,
        },
      ];
    }

    const duKey = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah, 'Daftar Ulang');
    map[duKey] = [
      {
        id: `${duKey}-1`,
        syarat: 'Bukti Pembayaran Daftar Ulang',
        wajib: true,
        unggahDokumen: true,
      },
      {
        id: `${duKey}-2`,
        syarat: 'Surat Pernyataan Mahasiswa Baru Bermaterai',
        wajib: true,
        unggahDokumen: true,
      },
    ];
  });

  return map;
};

const SyaratSeleksi = () => {
  const [syaratMap, setSyaratMap] = useState(() => buildInitialSyaratMap());

  // Default persis gambar SIAKAD: 2026 Ganjil + SBMPTN + Administrasi + Gelombang 1 + Reguler -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2026 Ganjil');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [jenisSyaratFilter, setJenisSyaratFilter] = useState('Administrasi');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    syarat: '',
    wajib: true,
    unggahDokumen: true,
  });

  const [isSalinOpen, setIsSalinOpen] = useState(false);
  const [isSalinAnimating, setIsSalinAnimating] = useState(false);
  const [salinForm, setSalinForm] = useState({
    periodeAsal: '2027 Genap',
    jalurAsal: 'SBMPTN',
    gelombangAsal: 'Gelombang 1',
    sistemKuliahAsal: 'Reguler',
    jenisSyaratAsal: 'Administrasi',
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

  const activeKey = makeComboKey(
    periodeFilter,
    jalurFilter,
    gelombangFilter,
    sistemKuliahFilter,
    jenisSyaratFilter
  );
  const currentRows = syaratMap[activeKey] || [];

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      syarat: row.syarat,
      wajib: row.wajib,
      unggahDokumen: row.unggahDokumen,
    });
  };

  const handleSaveEdit = (rowId) => {
    setSyaratMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).map((r) =>
        r.id === rowId
          ? {
              ...r,
              syarat: editDraft.syarat.trim() || r.syarat,
              wajib: Boolean(editDraft.wajib),
              unggahDokumen: Boolean(editDraft.unggahDokumen),
            }
          : r
      ),
    }));
    setEditingRowId(null);
    showToast('Pengaturan syarat seleksi berhasil diperbarui.');
  };

  const handleDeleteRow = (row) => {
    setSyaratMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).filter((r) => r.id !== row.id),
    }));
    showToast(`Syarat "${row.syarat}" berhasil dihapus.`);
  };

  const openSalinModal = () => {
    setSalinForm({
      periodeAsal: periodeOptions[0] || '2027 Genap',
      jalurAsal: 'SBMPTN',
      gelombangAsal: 'Gelombang 1',
      sistemKuliahAsal: 'Reguler',
      jenisSyaratAsal: jenisSyaratFilter || 'Administrasi',
    });
    setIsSalinOpen(true);
    setIsSalinAnimating(true);
  };

  const closeSalinModal = () => {
    setIsSalinAnimating(false);
    setTimeout(() => setIsSalinOpen(false), 150);
  };

  const handleSubmitSalin = (e) => {
    e.preventDefault();
    const confirmMessage = `Apakah anda yakin akan menyalin data Pengaturan Syarat Seleksi Periode ${salinForm.periodeAsal} Jalur ${salinForm.jalurAsal} Gelombang ${salinForm.gelombangAsal} Sistem Kuliah ${salinForm.sistemKuliahAsal}?`;
    if (!window.confirm(confirmMessage)) return;

    const sourceKey = makeComboKey(
      salinForm.periodeAsal,
      salinForm.jalurAsal,
      salinForm.gelombangAsal,
      salinForm.sistemKuliahAsal,
      salinForm.jenisSyaratAsal
    );
    const sourceRows = syaratMap[sourceKey];

    const fallbackRows = SYARAT_SELEKSI_DATA.slice(0, 3).map((s, idx) => ({
      id: `${activeKey}-fallback-${idx}-${Date.now()}`,
      syarat: s.dokumen,
      wajib: Boolean(s.wajib),
      unggahDokumen: true,
    }));

    const rowsToCopy = (sourceRows && sourceRows.length > 0 ? sourceRows : fallbackRows).map(
      (r, idx) => ({
        ...r,
        id: `${activeKey}-copy-${idx}-${Date.now()}`,
      })
    );

    setSyaratMap((prev) => ({
      ...prev,
      [activeKey]: rowsToCopy,
    }));
    closeSalinModal();
    showToast(
      `Syarat seleksi berhasil disalin dari ${salinForm.periodeAsal} - ${salinForm.jalurAsal} (${salinForm.jenisSyaratAsal}).`
    );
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
            <span className="text-slate-700 font-semibold">Syarat Seleksi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">Syarat Seleksi</span>
          </div>
        </div>

        <SyaratSeleksiFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          jenisSyaratOptions={JENIS_SYARAT_OPTIONS}
          gelombangOptions={gelombangOptions}
          sistemKuliahOptions={sistemKuliahOptions}
          periodeFilter={periodeFilter}
          onPeriodeChange={(val) => {
            setPeriodeFilter(val);
            setEditingRowId(null);
          }}
          jalurFilter={jalurFilter}
          onJalurChange={(val) => {
            setJalurFilter(val);
            setEditingRowId(null);
          }}
          jenisSyaratFilter={jenisSyaratFilter}
          onJenisSyaratChange={(val) => {
            setJenisSyaratFilter(val);
            setEditingRowId(null);
          }}
          gelombangFilter={gelombangFilter}
          onGelombangChange={(val) => {
            setGelombangFilter(val);
            setEditingRowId(null);
          }}
          sistemKuliahFilter={sistemKuliahFilter}
          onSistemKuliahChange={(val) => {
            setSistemKuliahFilter(val);
            setEditingRowId(null);
          }}
        />

        <SyaratSeleksiTableSection
          rows={currentRows}
          editingRowId={editingRowId}
          editDraft={editDraft}
          setEditDraft={setEditDraft}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingRowId(null)}
          onDeleteRow={handleDeleteRow}
          onOpenSalinModal={openSalinModal}
        />
      </div>

      <ModalSalinSyaratSeleksi
        isOpen={isSalinOpen}
        isAnimating={isSalinAnimating}
        onClose={closeSalinModal}
        periodeOptions={periodeOptions}
        jalurOptions={jalurOptions}
        gelombangOptions={gelombangOptions}
        sistemKuliahOptions={sistemKuliahOptions}
        jenisSyaratOptions={JENIS_SYARAT_OPTIONS}
        salinForm={salinForm}
        setSalinForm={setSalinForm}
        onSubmit={handleSubmitSalin}
      />
    </div>
  );
};

export default SyaratSeleksi;
