import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  PERIODE_PENDAFTARAN_DATA,
  PROGRAM_STUDI_PENGATURAN_DATA,
} from '../../../data/pengaturanData';
import { SeleksiPendaftaranFilterSection } from '../../../components/pengaturan/FilterPengaturan';
import { SeleksiPendaftaranTableSection } from '../../../components/pengaturan/TabelPengaturan';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';

/** Alamat: /admin/pengaturan/seleksi | Komponen UI: src/components/pengaturan/ */

const ALL_PRODI_LABEL = '-- Semua Seleksi Program Studi --';

const makeComboKey = (periode, jalur, gelombang, sistemKuliah) =>
  `${periode}|${jalur}|${gelombang}|${sistemKuliah}`;

const buildInitialSeleksiMap = () => {
  const map = {};

  PERIODE_PENDAFTARAN_DATA.forEach((p) => {
    const key = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah);
    const isRpl = p.jalur.toLowerCase().includes('rpl');
    const isPasca = p.jalur.includes('(S2)') || p.jalur.includes('(S3)');

    if (isRpl) {
      map[key] = [
        {
          id: `${key}-1`,
          seleksiPenerimaan: 'Seleksi Administrasi & Portofolio RPL',
          programStudi: ALL_PRODI_LABEL,
          urutan: 1,
          wajibMengikuti: true,
          persentase: 60,
          tglMulai: '12 Okt 2026',
          tglSelesai: '31 Des 2026',
        },
        {
          id: `${key}-2`,
          seleksiPenerimaan: 'Wawancara Asesor RPL',
          programStudi: ALL_PRODI_LABEL,
          urutan: 2,
          wajibMengikuti: true,
          persentase: 40,
          tglMulai: '15 Okt 2026',
          tglSelesai: '05 Jan 2027',
        },
      ];
    } else if (isPasca) {
      map[key] = [
        {
          id: `${key}-1`,
          seleksiPenerimaan: 'Tes Potensi Akademik (TPA)',
          programStudi: ALL_PRODI_LABEL,
          urutan: 1,
          wajibMengikuti: true,
          persentase: 50,
          tglMulai: '02 Nov 2026',
          tglSelesai: '18 Mar 2027',
        },
        {
          id: `${key}-2`,
          seleksiPenerimaan: 'Wawancara Program Pascasarjana',
          programStudi: ALL_PRODI_LABEL,
          urutan: 2,
          wajibMengikuti: true,
          persentase: 50,
          tglMulai: '05 Nov 2026',
          tglSelesai: '20 Mar 2027',
        },
      ];
    } else {
      map[key] = [
        {
          id: `${key}-1`,
          seleksiPenerimaan: 'Ujian Tulis Berbasis Komputer (CBT)',
          programStudi: ALL_PRODI_LABEL,
          urutan: 1,
          wajibMengikuti: true,
          persentase: 70,
          tglMulai: p.waktuPelaksanaan,
          tglSelesai: p.waktuPelaksanaan,
        },
        {
          id: `${key}-2`,
          seleksiPenerimaan: 'Wawancara & Baca Tulis Al-Quran',
          programStudi: ALL_PRODI_LABEL,
          urutan: 2,
          wajibMengikuti: true,
          persentase: 30,
          tglMulai: p.waktuPelaksanaan,
          tglSelesai: p.waktuPelaksanaan,
        },
      ];
    }
  });

  return map;
};

const SeleksiPendaftaran = () => {
  const [seleksiMap, setSeleksiMap] = useState(() => buildInitialSeleksiMap());

  // Default persis gambar SIAKAD: 2026 Ganjil + SBMPTN + -- Semua Seleksi Program Studi -- + Gelombang 1 + Reguler -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2026 Ganjil');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [prodiFilter, setProdiFilter] = useState(ALL_PRODI_LABEL);
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    urutan: 1,
    wajibMengikuti: true,
    persentase: 0,
    tglMulai: '',
    tglSelesai: '',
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

  const prodiOptions = useMemo(
    () => [ALL_PRODI_LABEL, ...PROGRAM_STUDI_PENGATURAN_DATA.map((p) => p.nama)],
    []
  );

  const activeKey = makeComboKey(periodeFilter, jalurFilter, gelombangFilter, sistemKuliahFilter);
  const currentRows = useMemo(() => {
    const rows = seleksiMap[activeKey] || [];
    if (prodiFilter === ALL_PRODI_LABEL) return rows;
    return rows.filter(
      (r) => r.programStudi === ALL_PRODI_LABEL || r.programStudi === prodiFilter
    );
  }, [seleksiMap, activeKey, prodiFilter]);

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      urutan: row.urutan,
      wajibMengikuti: row.wajibMengikuti,
      persentase: row.persentase,
      tglMulai: row.tglMulai,
      tglSelesai: row.tglSelesai,
    });
  };

  const handleSaveEdit = (rowId) => {
    setSeleksiMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).map((r) =>
        r.id === rowId
          ? {
              ...r,
              urutan: Number(editDraft.urutan) || 1,
              wajibMengikuti: Boolean(editDraft.wajibMengikuti),
              persentase: Number(editDraft.persentase) || 0,
              tglMulai: editDraft.tglMulai,
              tglSelesai: editDraft.tglSelesai,
            }
          : r
      ),
    }));
    setEditingRowId(null);
    showToast('Pengaturan seleksi pendaftaran berhasil diperbarui.');
  };

  const handleDeleteRow = (row) => {
    setSeleksiMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).filter((r) => r.id !== row.id),
    }));
    showToast(`Komponen "${row.seleksiPenerimaan}" berhasil dihapus.`);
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
            <span className="text-slate-700 font-semibold">Seleksi Pendaftaran</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">Seleksi Pendaftaran</span>
          </div>
        </div>

        <SeleksiPendaftaranFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          prodiOptions={prodiOptions}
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
          prodiFilter={prodiFilter}
          onProdiChange={(val) => {
            setProdiFilter(val);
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

        <SeleksiPendaftaranTableSection
          rows={currentRows}
          editingRowId={editingRowId}
          editDraft={editDraft}
          setEditDraft={setEditDraft}
          onStartEdit={handleStartEdit}
          onSaveEdit={handleSaveEdit}
          onCancelEdit={() => setEditingRowId(null)}
          onDeleteRow={handleDeleteRow}
        />
      </div>
    </div>
  );
};

export default SeleksiPendaftaran;
