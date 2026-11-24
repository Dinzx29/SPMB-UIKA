import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';

/** Alamat: /admin/laporan/* | Komponen UI: Kartu Form Parameter Laporan SIAKAD & Modal Pilih Kolom Pivot */

const FormParameterLaporan = ({
  fields,
  filters,
  onChangeFilter,
  options,
  formatLaporan,
  onFormatChange,
  gunakanKop,
  onGunakanKopChange,
  onSubmit,
  onOpenNewTab,
  isGenerating,
  pivotError,
}) => {
  const hasField = (name) => fields.includes(name);
  const [isPivotModalOpen, setIsPivotModalOpen] = useState(false);
  const [pivotSearch, setPivotSearch] = useState('');
  const [draftPivotKeys, setDraftPivotKeys] = useState([]);

  const selectedPivotKeys = Array.isArray(filters.kolomPivot) ? filters.kolomPivot : [];
  const pivotOptions = useMemo(() => options.kolomPivot || [], [options.kolomPivot]);

  const selectedPivotText = pivotOptions
    .filter((col) => selectedPivotKeys.includes(col.key))
    .map((col) => col.label)
    .join(', ');

  const filteredPivotOptions = useMemo(() => {
    const q = pivotSearch.trim().toLowerCase();
    if (!q) return pivotOptions;
    return pivotOptions.filter((col) => col.label.toLowerCase().includes(q));
  }, [pivotOptions, pivotSearch]);

  const isAllFilteredChecked =
    filteredPivotOptions.length > 0 &&
    filteredPivotOptions.every((col) => draftPivotKeys.includes(col.key));

  const handleOpenPivotModal = () => {
    setDraftPivotKeys([...selectedPivotKeys]);
    setPivotSearch('');
    setIsPivotModalOpen(true);
  };

  const handleToggleDraftKey = (key) => {
    setDraftPivotKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleToggleAllFiltered = () => {
    if (isAllFilteredChecked) {
      const visibleSet = new Set(filteredPivotOptions.map((c) => c.key));
      setDraftPivotKeys((prev) => prev.filter((k) => !visibleSet.has(k)));
    } else {
      const nextSet = new Set(draftPivotKeys);
      filteredPivotOptions.forEach((c) => nextSet.add(c.key));
      setDraftPivotKeys(Array.from(nextSet));
    }
  };

  const handleSavePivotModal = () => {
    onChangeFilter('kolomPivot', draftPivotKeys);
    setIsPivotModalOpen(false);
  };

  return (
    <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] overflow-visible mb-6">
      <form onSubmit={onSubmit} className="divide-y divide-slate-100">
        {/* JENIS LAPORAN (DEFAULT / CUSTOM) */}
        {hasField('jenisLaporan') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Jenis Laporan</label>
            <div className="flex items-center gap-5 text-[13px] text-slate-700">
              {['Default', 'Custom'].map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="jenisLaporan"
                    value={opt}
                    checked={filters.jenisLaporan === opt}
                    onChange={() => onChangeFilter('jenisLaporan', opt)}
                    className="w-4 h-4 accent-[#004b87] cursor-pointer"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* KOLOM PIVOT* (MUNCUL SAAT JENIS LAPORAN = CUSTOM, BUKA MODAL PILIH KOLOM PIVOT) */}
        {hasField('kolomPivot') && filters.jenisLaporan === 'Custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">
              Kolom Pivot<span className="text-[#f15a4a] ml-0.5">*</span>
            </label>
            <button
              type="button"
              onClick={handleOpenPivotModal}
              className={`w-full h-[34px] px-3 rounded-xs text-[13px] text-left bg-white truncate cursor-pointer border outline-none ${
                pivotError
                  ? 'border-[#f15a4a] ring-1 ring-red-300'
                  : 'border-slate-300 hover:border-slate-400 focus:border-[#00a65a]'
              } ${selectedPivotText ? 'text-slate-700' : 'text-slate-400'}`}
            >
              {selectedPivotText || '-- Pilih Kolom Pivot --'}
            </button>
          </div>
        )}

        {/* PERIODE* (WAJIB, PERSIS GAMBAR 1 & 3) */}
        {hasField('periodeRequired') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">
              Periode<span className="text-[#f15a4a] ml-0.5">*</span>
            </label>
            <select
              value={filters.periode}
              onChange={(e) => onChangeFilter('periode', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.periodeRequired.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* PERIODE OPSIONAL */}
        {hasField('periode') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Periode</label>
            <select
              value={filters.periode}
              onChange={(e) => onChangeFilter('periode', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.periode.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* JALUR PENDAFTAR */}
        {hasField('jalur') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Jalur Pendaftar</label>
            <select
              value={filters.jalur}
              onChange={(e) => onChangeFilter('jalur', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.jalur.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* GELOMBANG */}
        {hasField('gelombang') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Gelombang</label>
            <select
              value={filters.gelombang}
              onChange={(e) => onChangeFilter('gelombang', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.gelombang.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* SISTEM KULIAH */}
        {hasField('sistemKuliah') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Sistem Kuliah</label>
            <select
              value={filters.sistemKuliah}
              onChange={(e) => onChangeFilter('sistemKuliah', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.sistemKuliah.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* STATUS */}
        {hasField('status') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Status</label>
            <select
              value={filters.status}
              onChange={(e) => onChangeFilter('status', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.status.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* JENIS SELEKSI */}
        {hasField('jenisSeleksi') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Jenis Seleksi</label>
            <select
              value={filters.jenisSeleksi}
              onChange={(e) => onChangeFilter('jenisSeleksi', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.jenisSeleksi.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* UNIT / PROGRAM STUDI */}
        {hasField('prodi') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Unit / Program Studi</label>
            <select
              value={filters.prodi}
              onChange={(e) => onChangeFilter('prodi', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.prodi.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* TGL. DAFTAR (AWAL) */}
        {hasField('tglDaftarAwal') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Tgl. Daftar (Awal)</label>
            <div className="flex items-center h-[34px] border border-slate-300 rounded-xs overflow-hidden bg-white focus-within:border-[#00a65a]">
              <span className="h-full px-2.5 bg-slate-100 border-r border-slate-300 text-slate-500 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </span>
              <input
                type="date"
                value={filters.tglDaftarAwal}
                onChange={(e) => onChangeFilter('tglDaftarAwal', e.target.value)}
                className="flex-1 h-full px-2.5 text-[13px] text-slate-700 bg-white outline-none"
              />
            </div>
          </div>
        )}

        {/* TGL. DAFTAR (AKHIR) */}
        {hasField('tglDaftarAkhir') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Tgl. Daftar (Akhir)</label>
            <div className="flex items-center h-[34px] border border-slate-300 rounded-xs overflow-hidden bg-white focus-within:border-[#00a65a]">
              <span className="h-full px-2.5 bg-slate-100 border-r border-slate-300 text-slate-500 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </span>
              <input
                type="date"
                value={filters.tglDaftarAkhir}
                onChange={(e) => onChangeFilter('tglDaftarAkhir', e.target.value)}
                className="flex-1 h-full px-2.5 text-[13px] text-slate-700 bg-white outline-none"
              />
            </div>
          </div>
        )}

        {/* URUTAN */}
        {hasField('urutan') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Urutan</label>
            <select
              value={filters.urutan}
              onChange={(e) => onChangeFilter('urutan', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.urutan.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* TAMPILKAN FOTO */}
        {hasField('tampilkanFoto') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Tampilkan Foto</label>
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={Boolean(filters.tampilkanFoto)}
                onChange={(e) => onChangeFilter('tampilkanFoto', e.target.checked)}
                className="w-4 h-4 accent-[#004b87] border-slate-300 rounded cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* TAHAP PENDAFTAR */}
        {hasField('tahap') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Tahap Pendaftar</label>
            <select
              value={filters.tahap}
              onChange={(e) => onChangeFilter('tahap', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.tahap.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* RUANG UJIAN */}
        {hasField('ruang') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Ruang Ujian</label>
            <select
              value={filters.ruang}
              onChange={(e) => onChangeFilter('ruang', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.ruang.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* STATUS KELULUSAN */}
        {hasField('statusKelulusan') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Status Kelulusan</label>
            <select
              value={filters.statusKelulusan}
              onChange={(e) => onChangeFilter('statusKelulusan', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.statusKelulusan.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* PEMBERI REKOMENDASI */}
        {hasField('rekomendasi') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Pemberi Rekomendasi</label>
            <select
              value={filters.rekomendasi}
              onChange={(e) => onChangeFilter('rekomendasi', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.rekomendasi.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* PROVINSI */}
        {hasField('provinsi') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Provinsi</label>
            <select
              value={filters.provinsi}
              onChange={(e) => onChangeFilter('provinsi', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
            >
              {options.provinsi.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* PENDAFTAR */}
        {hasField('pendaftar') && (
          <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Pendaftar</label>
            <input
              type="text"
              placeholder="Cari ID atau Nama Pendaftar"
              value={filters.pendaftar}
              onChange={(e) => onChangeFilter('pendaftar', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
            />
          </div>
        )}

        {/* FORMAT */}
        <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
          <label className="text-[13px] font-semibold text-[#5271a8]">Format</label>
          <select
            value={formatLaporan}
            onChange={(e) => onFormatChange(e.target.value)}
            className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
          >
            {options.format.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* KOP */}
        <div className="grid grid-cols-1 sm:grid-cols-[175px_1fr] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
          <label className="text-[13px] font-semibold text-[#5271a8]">KOP</label>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="gunakanKopLaporan"
              checked={gunakanKop}
              onChange={(e) => onGunakanKopChange(e.target.checked)}
              className="w-4 h-4 accent-[#111827] border-slate-300 rounded cursor-pointer"
            />
            <label
              htmlFor="gunakanKopLaporan"
              className="text-[13px] text-slate-700 cursor-pointer select-none"
            >
              Gunakan KOP
            </label>
          </div>
        </div>

        {/* FOOTER ACTIONS PERSIS GAMBAR 2 & 4 SIAKAD */}
        <div className="px-4 py-3.5 bg-white flex flex-wrap justify-end gap-1.5">
          <button
            type="submit"
            disabled={isGenerating}
            className="bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer disabled:opacity-70"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 3C5 3 1.73 7.11 1 10c.73 2.89 4 7 9 7s8.27-4.11 9-7c-.73-2.89-4-7-9-7zm0 11a4 4 0 110-8 4 4 0 010 8zm0-6a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span>{isGenerating ? 'Memproses...' : 'Tampilkan'}</span>
          </button>

          <button
            type="button"
            disabled={isGenerating}
            onClick={onOpenNewTab}
            className="bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer disabled:opacity-70"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            <span>Lihat di Tab Baru</span>
          </button>
        </div>
      </form>

      {/* MODAL PILIH KOLOM PIVOT PERSIS GAMBAR SIAKAD */}
      {isPivotModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setIsPivotModalOpen(false)}
            className="fixed inset-0 z-[130] bg-black/50 flex items-center justify-center p-4 animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl w-full max-w-[660px] overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* HEADER MODAL */}
              <div className="px-6 pt-5 pb-3 flex items-center justify-between">
                <h3 className="text-[20px] font-bold text-slate-800 tracking-tight">
                  Pilih Kolom Pivot
                </h3>
                <button
                  type="button"
                  onClick={() => setIsPivotModalOpen(false)}
                  title="Tutup"
                  className="text-[#2c5fd5] hover:text-slate-700 p-1 rounded cursor-pointer transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* BODY MODAL */}
              <div className="px-6 pb-4 space-y-4 overflow-y-auto">
                {/* BANNER INFO KUNING */}
                <div className="bg-[#fef7e0] rounded-md px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#7a5c1d]">
                  <span className="w-5 h-5 rounded-full bg-[#f59e0b] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0">
                    i
                  </span>
                  <span>Pilih data yang ingin ditampilkan pada laporan biodata pendaftar</span>
                </div>

                {/* INPUT PENCARIAN KOLOM */}
                <div>
                  <input
                    type="text"
                    placeholder="Cari kolom..."
                    value={pivotSearch}
                    onChange={(e) => setPivotSearch(e.target.value)}
                    className="w-full max-w-[290px] h-[36px] border border-slate-300 rounded-sm px-3 text-[13px] text-slate-700 placeholder-slate-400 outline-none focus:border-[#00a65a]"
                  />
                </div>

                {/* TABEL CHECKLIST KOLOM PIVOT */}
                <div className="border border-slate-200 rounded-xs overflow-hidden">
                  <div className="max-h-[340px] overflow-y-auto">
                    <table className="w-full text-left text-[13px] border-collapse">
                      <thead className="sticky top-0 z-10">
                        <tr className="bg-[#004b87] text-white font-semibold">
                          <th className="py-2.5 px-3.5 w-[44px] text-center">
                            <input
                              type="checkbox"
                              checked={isAllFilteredChecked}
                              onChange={handleToggleAllFiltered}
                              className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
                            />
                          </th>
                          <th className="py-2.5 px-3 text-left">Nama Kolom</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {filteredPivotOptions.length > 0 ? (
                          filteredPivotOptions.map((col, idx) => {
                            const checked = draftPivotKeys.includes(col.key);
                            return (
                              <tr
                                key={col.key}
                                onClick={() => handleToggleDraftKey(col.key)}
                                className={`cursor-pointer transition-colors ${
                                  idx % 2 === 0
                                    ? 'bg-[#f5f6f8] hover:bg-blue-50/40'
                                    : 'bg-white hover:bg-blue-50/40'
                                }`}
                              >
                                <td
                                  className="py-2.5 px-3.5 text-center"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => handleToggleDraftKey(col.key)}
                                    className="w-4 h-4 rounded-xs cursor-pointer accent-[#111827] align-middle"
                                  />
                                </td>
                                <td className="py-2.5 px-3 text-slate-700">{col.label}</td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan={2} className="py-4 text-center text-slate-500">
                              Kolom tidak ditemukan
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* FOOTER MODAL: COUNTER + TOMBOL HIJAU SIMPAN */}
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white">
                <span className="text-[13px] text-slate-600 font-medium">
                  {draftPivotKeys.length} Kolom dipilih
                </span>
                <button
                  type="button"
                  onClick={handleSavePivotModal}
                  className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-5 h-[38px] rounded-[4px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Simpan</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default FormParameterLaporan;
