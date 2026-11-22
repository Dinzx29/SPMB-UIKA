import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  PERIODE_PENDAFTARAN_DATA,
  PROGRAM_STUDI_PENGATURAN_DATA,
} from '../../../data/pengaturanData';
import { SebaranProdiFilterSection } from '../../../components/pengaturan/FilterPengaturan';
import { SebaranProdiTableSection } from '../../../components/pengaturan/TabelPengaturan';
import { ModalSalinSebaranProdi } from '../../../components/pengaturan/ModalPengaturan';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../hooks/useReferensi';

/** Alamat: /admin/pengaturan/prodi | Komponen UI: src/components/pengaturan/ */

const PT_OPTIONS = ['Universitas Ibn Khaldun'];

const makeComboKey = (periode, jalur, gelombang, sistemKuliah, pt) =>
  `${periode}|${jalur}|${gelombang}|${sistemKuliah}|${pt}`;

const buildInitialSebaranMap = () => {
  const map = {};
  const yearShort = (p) => (p.periode || '2026').slice(2, 4);

  PERIODE_PENDAFTARAN_DATA.forEach((p) => {
    const key = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah, PT_OPTIONS[0]);
    const isS2 = p.jalur.includes('(S2)');
    const isS3 = p.jalur.includes('(S3)');
    const matchingProdi = PROGRAM_STUDI_PENGATURAN_DATA.filter((pr) =>
      isS2 || isS3 ? pr.jenjang === 'S2' : pr.jenjang === 'S1'
    );
    const list = matchingProdi.length > 0 ? matchingProdi : PROGRAM_STUDI_PENGATURAN_DATA;

    map[key] = list.map((pr, idx) => ({
      id: `${key}-${pr.id}`,
      programStudi: pr.nama,
      jenisPilihan: idx === 0 ? 'Wajib' : 'Pilihan',
      kuota: pr.dayaTampung,
      grade: isS2 || isS3 ? 'B' : '70',
      prefixNim: `${yearShort(p)}110${String(pr.kode).slice(0, 2)}`,
      jumlahUrutanNim: 4,
    }));
  });

  return map;
};

const ProgramStudi = () => {
  const [sebaranMap, setSebaranMap] = useState(() => buildInitialSebaranMap());

  // Default persis gambar SIAKAD: 2026 Genap + SBMPTN + Gelombang 1 + Reguler + Universitas Ibn Khaldun -> Data kosong
  const [periodeFilter, setPeriodeFilter] = useState('2026 Genap');
  const jalurOptions = useJalurOptions();
  const [jalurFilter, setJalurFilter] = useState(() => jalurOptions[0] || '');
  const [ptFilter, setPtFilter] = useState('Universitas Ibn Khaldun');
  const gelombangOptions = useGelombangOptions();
  const [gelombangFilter, setGelombangFilter] = useState(() => gelombangOptions[0] || '');
  const sistemKuliahOptions = useSistemKuliahOptions();
  const [sistemKuliahFilter, setSistemKuliahFilter] = useState(() => sistemKuliahOptions[0] || '');

  const [editingRowId, setEditingRowId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    jenisPilihan: 'Wajib',
    kuota: '',
    grade: '',
    prefixNim: '',
    jumlahUrutanNim: 4,
  });

  const [isSalinOpen, setIsSalinOpen] = useState(false);
  const [isSalinAnimating, setIsSalinAnimating] = useState(false);
  const [asalKey, setAsalKey] = useState('');
  const [tujuanKey, setTujuanKey] = useState('');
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
    ptFilter
  );
  const currentRows = sebaranMap[activeKey] || [];

  const periodeComboOptions = useMemo(() => {
    const map = new Map();
    const activeLabel = `${periodeFilter} - ${gelombangFilter} - ${jalurFilter} - ${sistemKuliahFilter}`;
    map.set(activeKey, {
      key: activeKey,
      label: activeLabel,
      periode: periodeFilter,
      jalur: jalurFilter,
      gelombang: gelombangFilter,
      sistemKuliah: sistemKuliahFilter,
    });
    PERIODE_PENDAFTARAN_DATA.forEach((p) => {
      const k = makeComboKey(p.periode, p.jalur, p.gelombang, p.sistemKuliah, PT_OPTIONS[0]);
      if (!map.has(k)) {
        map.set(k, {
          key: k,
          label: `${p.periode} - ${p.gelombang} - ${p.namaPeriode} - ${p.sistemKuliah}`,
          periode: p.periode,
          jalur: p.jalur,
          gelombang: p.gelombang,
          sistemKuliah: p.sistemKuliah,
        });
      }
    });
    return Array.from(map.values());
  }, [activeKey, periodeFilter, gelombangFilter, jalurFilter, sistemKuliahFilter]);

  const handleStartEdit = (row) => {
    setEditingRowId(row.id);
    setEditDraft({
      jenisPilihan: row.jenisPilihan,
      kuota: row.kuota,
      grade: row.grade,
      prefixNim: row.prefixNim,
      jumlahUrutanNim: row.jumlahUrutanNim,
    });
  };

  const handleSaveEdit = (rowId) => {
    setSebaranMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).map((r) =>
        r.id === rowId
          ? {
              ...r,
              jenisPilihan: editDraft.jenisPilihan,
              kuota: Number(editDraft.kuota) || 0,
              grade: editDraft.grade,
              prefixNim: editDraft.prefixNim,
              jumlahUrutanNim: Number(editDraft.jumlahUrutanNim) || 4,
            }
          : r
      ),
    }));
    setEditingRowId(null);
    showToast('Sebaran program studi berhasil diperbarui.');
  };

  const handleDeleteRow = (row) => {
    setSebaranMap((prev) => ({
      ...prev,
      [activeKey]: (prev[activeKey] || []).filter((r) => r.id !== row.id),
    }));
    showToast(`Program studi "${row.programStudi}" dihapus dari sebaran.`);
  };

  const openSalinModal = () => {
    const defaultAsal =
      periodeComboOptions.find((o) => o.key !== activeKey)?.key || periodeComboOptions[0]?.key || '';
    setAsalKey(defaultAsal);
    setTujuanKey(activeKey);
    setIsSalinOpen(true);
    setIsSalinAnimating(true);
  };

  const closeSalinModal = () => {
    setIsSalinAnimating(false);
    setTimeout(() => setIsSalinOpen(false), 150);
  };

  const handleSubmitSalin = (e) => {
    e.preventDefault();
    const asalObj = periodeComboOptions.find((o) => o.key === asalKey);
    const confirmMessage = `Apakah anda yakin akan menyalin data Pengaturan Sebaran Program Studi Periode ${asalObj?.periode || periodeFilter} Jalur ${asalObj?.jalur || jalurFilter} Gelombang ${asalObj?.gelombang || gelombangFilter} Sistem Kuliah ${asalObj?.sistemKuliah || sistemKuliahFilter}?`;
    if (!window.confirm(confirmMessage)) return;

    const targetKey = tujuanKey || activeKey;
    const sourceRows = sebaranMap[asalKey];
    const targetObj = periodeComboOptions.find((o) => o.key === targetKey);
    const targetYearShort = (targetObj?.periode || periodeFilter).slice(2, 4);

    const fallbackRows = PROGRAM_STUDI_PENGATURAN_DATA.filter((pr) => pr.jenjang === 'S1').map(
      (pr, idx) => ({
        id: `${targetKey}-${pr.id}-${Date.now()}`,
        programStudi: pr.nama,
        jenisPilihan: idx === 0 ? 'Wajib' : 'Pilihan',
        kuota: pr.dayaTampung,
        grade: '70',
        prefixNim: `${targetYearShort}110${String(pr.kode).slice(0, 2)}`,
        jumlahUrutanNim: 4,
      })
    );

    const rowsToCopy = (sourceRows && sourceRows.length > 0 ? sourceRows : fallbackRows).map(
      (r, idx) => ({
        ...r,
        id: `${targetKey}-copy-${idx}-${Date.now()}`,
      })
    );

    setSebaranMap((prev) => ({
      ...prev,
      [targetKey]: rowsToCopy,
    }));
    if (targetObj) {
      setPeriodeFilter(targetObj.periode);
      setJalurFilter(targetObj.jalur);
      setGelombangFilter(targetObj.gelombang);
      setSistemKuliahFilter(targetObj.sistemKuliah);
    }
    closeSalinModal();
    showToast(`Sebaran program studi berhasil disalin ke ${targetObj?.label || activeKey}.`);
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
            <span className="text-slate-700 font-semibold">Program Studi</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">Sebaran Program Studi</span>
          </div>
        </div>

        <SebaranProdiFilterSection
          periodeOptions={periodeOptions}
          jalurOptions={jalurOptions}
          perguruanTinggiOptions={PT_OPTIONS}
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
          ptFilter={ptFilter}
          onPtChange={(val) => {
            setPtFilter(val);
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

        <SebaranProdiTableSection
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

      <ModalSalinSebaranProdi
        isOpen={isSalinOpen}
        isAnimating={isSalinAnimating}
        onClose={closeSalinModal}
        periodeComboOptions={periodeComboOptions}
        asalKey={asalKey}
        setAsalKey={setAsalKey}
        tujuanKey={tujuanKey}
        setTujuanKey={setTujuanKey}
        onSubmit={handleSubmitSalin}
      />
    </div>
  );
};

export default ProgramStudi;
