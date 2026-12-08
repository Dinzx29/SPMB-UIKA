import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Select2Dropdown from '../ui/Select2Dropdown';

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
  pendaftarError,
  isFilterLocked = false,
  onCommitPendaftar,
}) => {
  const [isPivotModalOpen, setIsPivotModalOpen] = useState(false);
  const [pivotSearch, setPivotSearch] = useState('');
  const [draftPivotKeys, setDraftPivotKeys] = useState([]);
  const [isPendaftarAcOpen, setIsPendaftarAcOpen] = useState(false);
  const [hoveredPendaftarIdx, setHoveredPendaftarIdx] = useState(0);
  const [isPerekomendasiAcOpen, setIsPerekomendasiAcOpen] = useState(false);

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

  const pendaftarSuggestions = useMemo(() => {
    const list = options.pendaftarAutocomplete || [];
    const q = (filters.pendaftar || '').trim().toLowerCase();
    if (!q) return [];
    return list.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 10);
  }, [options.pendaftarAutocomplete, filters.pendaftar]);

  const perekomendasiSuggestions = useMemo(() => {
    const list = options.perekomendasiAutocomplete || [];
    const q = (filters.perekomendasiQuery || '').trim().toLowerCase();
    if (!q) return [];
    return list.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 10);
  }, [options.perekomendasiAutocomplete, filters.perekomendasiQuery]);

  const renderHighlightedLabel = (text, query) => {
    const q = (query || '').trim();
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <strong className="font-bold">{text.slice(idx, idx + q.length)}</strong>
        {text.slice(idx + q.length)}
      </>
    );
  };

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

  const renderSelectRow = (key, label, value, optList, filterKey, required = false) => (
    <div
      key={key}
      className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
    >
      <label className="text-[13px] font-semibold text-[#5271a8]">
        {label}
        {required && <span className="text-[#f15a4a] ml-0.5">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChangeFilter(filterKey, e.target.value)}
        className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
      >
        {(optList || []).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  const renderSearchableSelectRow = (
    key,
    label,
    value,
    optList,
    filterKey,
    emptyText = 'No Results Found',
    required = false,
    disabled = false
  ) => (
    <div
      key={key}
      className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
    >
      <label className="text-[13px] font-semibold text-[#5271a8]">
        {label}
        {required && <span className="text-[#f15a4a] ml-0.5">*</span>}
      </label>
      <Select2Dropdown
        value={value}
        options={optList}
        onChange={(val) => onChangeFilter(filterKey, val)}
        emptyText={emptyText}
        disabled={disabled}
      />
    </div>
  );

  const renderField = (field) => {
    switch (field) {
      case 'jenisLaporan':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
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
        );

      case 'kolomPivot':
        if (filters.jenisLaporan !== 'Custom') return null;
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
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
        );

      case 'periodeRequired':
        return renderSearchableSelectRow(
          field,
          'Periode',
          filters.periode,
          options.periodeRequired,
          'periode',
          'Periode tidak ditemukan',
          true
        );
      case 'periodeNoPrefix':
        return renderSearchableSelectRow(
          field,
          'Periode',
          filters.periode,
          options.periodeRequired,
          'periode',
          'Periode tidak ditemukan',
          false,
          isFilterLocked
        );
      case 'periodePilih':
        return renderSearchableSelectRow(
          field,
          'Periode',
          filters.periode,
          options.periodePilih,
          'periode',
          'Periode tidak ditemukan'
        );
      case 'periode':
        return renderSearchableSelectRow(
          field,
          'Periode',
          filters.periode,
          options.periode,
          'periode',
          'Periode tidak ditemukan'
        );
      case 'jalurUktNoPrefix':
        return renderSearchableSelectRow(
          field,
          'Jalur',
          filters.jalur,
          options.jalurNoPrefix,
          'jalur',
          'Jalur tidak ditemukan'
        );
      case 'jalurNoPrefix':
        return renderSearchableSelectRow(
          field,
          'Jalur Pendaftar',
          filters.jalur,
          options.jalurNoPrefix,
          'jalur',
          'Jalur tidak ditemukan'
        );
      case 'jalurPilih':
        return renderSearchableSelectRow(
          field,
          'Jalur',
          filters.jalur,
          options.jalurPilih,
          'jalur',
          'Jalur tidak ditemukan'
        );
      case 'jalurPendaftaranPilih':
        return renderSearchableSelectRow(
          field,
          'Jalur Pendaftaran',
          filters.jalur,
          options.jalurPendaftaranPilih,
          'jalur',
          'Jalur tidak ditemukan'
        );
      case 'jalur':
        return renderSearchableSelectRow(
          field,
          'Jalur Pendaftar',
          filters.jalur,
          options.jalur,
          'jalur',
          'Jalur tidak ditemukan',
          false,
          isFilterLocked
        );
      case 'unitKampus':
        return renderSearchableSelectRow(
          field,
          'Unit',
          filters.unitKampus,
          options.unitKampus,
          'unitKampus',
          'Unit tidak ditemukan'
        );
      case 'penerimaUkt':
        return renderSelectRow(field, 'Penerima', filters.penerimaUkt, options.penerimaUkt, 'penerimaUkt');
      case 'pilihanProdiKe':
        return renderSearchableSelectRow(
          field,
          'Pilihan',
          filters.pilihanProdiKe,
          options.pilihanProdiKe,
          'pilihanProdiKe',
          'No Results Found'
        );
      case 'urutkanBerdasarkan':
        return renderSelectRow(
          field,
          'Urutkan Berdasarkan',
          filters.urutkanBerdasarkan,
          options.urutkanBerdasarkan,
          'urutkanBerdasarkan'
        );
      case 'gelombangNoPrefix':
        return renderSearchableSelectRow(
          field,
          'Gelombang',
          filters.gelombang,
          options.gelombangNoPrefix,
          'gelombang',
          'Gelombang tidak ditemukan'
        );
      case 'gelombang':
        return renderSearchableSelectRow(
          field,
          'Gelombang',
          filters.gelombang,
          options.gelombang,
          'gelombang',
          'Gelombang tidak ditemukan',
          false,
          isFilterLocked
        );
      case 'sistemKuliahNoPrefix':
        return renderSearchableSelectRow(
          field,
          'Sistem Kuliah',
          filters.sistemKuliah,
          options.sistemKuliahNoPrefix,
          'sistemKuliah',
          'Sistem kuliah tidak ditemukan'
        );
      case 'sistemKuliah':
        return renderSearchableSelectRow(
          field,
          'Sistem Kuliah',
          filters.sistemKuliah,
          options.sistemKuliah,
          'sistemKuliah',
          'Sistem kuliah tidak ditemukan',
          false,
          isFilterLocked
        );
      case 'status':
        return renderSearchableSelectRow(
          field,
          'Status',
          filters.status,
          options.status,
          'status',
          'No Results Found'
        );
      case 'statusAktif':
        return renderSelectRow(field, 'Status', filters.status, options.statusAktif, 'status');
      case 'statusBidikmisi':
        return renderSearchableSelectRow(
          field,
          'Status',
          filters.statusBidikmisi,
          options.statusBidikmisi,
          'statusBidikmisi',
          'No Results Found'
        );
      case 'statusSeleksi':
        return renderSelectRow(field, 'Status', filters.statusSeleksi, options.statusSeleksi, 'statusSeleksi');
      case 'jenisProgram':
        return renderSearchableSelectRow(
          field,
          'Jenis Program',
          filters.jenisProgram,
          options.jenisProgram,
          'jenisProgram',
          'No Results Found'
        );
      case 'jenisSeleksiNoPrefix':
        return renderSearchableSelectRow(
          field,
          'Jenis Seleksi',
          filters.jenisSeleksi,
          options.jenisSeleksiNoPrefix,
          'jenisSeleksi',
          'Jenis seleksi tidak ditemukan'
        );
      case 'seleksiPilih':
        return renderSearchableSelectRow(
          field,
          'Seleksi',
          filters.jenisSeleksi,
          options.seleksiPilih,
          'jenisSeleksi',
          'Seleksi tidak ditemukan'
        );
      case 'jadwalSeleksi':
        return renderSelectRow(
          field,
          'Jadwal Seleksi',
          filters.jadwalSeleksi,
          options.jadwalSeleksi,
          'jadwalSeleksi'
        );
      case 'jenisSeleksi':
        return renderSearchableSelectRow(
          field,
          'Jenis Seleksi',
          filters.jenisSeleksi,
          options.jenisSeleksi,
          'jenisSeleksi',
          'Jenis seleksi tidak ditemukan'
        );
      case 'jenisSeleksiByFilter':
        return renderSearchableSelectRow(
          field,
          'Jenis Seleksi',
          filters.jenisSeleksi,
          options.jenisSeleksiByFilter,
          'jenisSeleksi',
          'No Results Found'
        );
      case 'periodePendaftaranByFilter':
        return renderSearchableSelectRow(
          field,
          'Periode Pendaftaran',
          filters.periodePendaftaran,
          options.periodePendaftaranByFilter,
          'periodePendaftaran',
          'No Results Found'
        );
      case 'perguruanTinggi':
        return renderSearchableSelectRow(
          field,
          'Perguruan Tinggi',
          filters.perguruanTinggi,
          options.perguruanTinggi,
          'perguruanTinggi',
          'No Results Found'
        );
      case 'pilihanSemua':
        return renderSearchableSelectRow(
          field,
          'Pilihan',
          filters.pilihanSemua,
          options.pilihanSemua,
          'pilihanSemua',
          'No Results Found'
        );
      case 'programStudiTree':
        return renderSearchableSelectRow(
          field,
          'Program Studi',
          filters.programStudiTree,
          options.programStudiTree,
          'programStudiTree',
          'Program studi tidak ditemukan',
          false,
          isFilterLocked
        );
      case 'statusRekomendasi':
        return renderSearchableSelectRow(
          field,
          'Status',
          filters.statusRekomendasi,
          options.statusRekomendasi,
          'statusRekomendasi',
          'No Results Found'
        );
      case 'statusRekapRekom':
        return renderSelectRow(
          field,
          'Status',
          filters.statusRekomendasi,
          options.statusRekapRekom,
          'statusRekomendasi'
        );
      case 'ukuranJasAlmamater':
        return renderSearchableSelectRow(
          field,
          'Ukuran Jas Almamater',
          filters.ukuranJasAlmamater,
          options.ukuranJasAlmamater,
          'ukuranJasAlmamater',
          'No Results Found'
        );
      case 'statusAlmamater':
        return renderSelectRow(
          field,
          'Status Pendaftar',
          filters.statusAlmamater,
          options.statusAlmamater,
          'statusAlmamater'
        );
      case 'programStudiPilih':
        return renderSearchableSelectRow(
          field,
          'Program Studi',
          filters.programStudiPilih,
          options.programStudiPilih,
          'programStudiPilih',
          'Program studi tidak ditemukan'
        );
      case 'statusDaftarUlang':
        return renderSearchableSelectRow(
          field,
          'Status',
          filters.statusDaftarUlang,
          options.statusDaftarUlang,
          'statusDaftarUlang',
          'No Results Found'
        );
      case 'tglDaftarUlangAwal':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8] leading-snug">
              Tgl. Daftar Ulang (Awal)
            </label>
            <div className="flex items-center h-[34px] border border-slate-300 rounded-xs overflow-hidden bg-white focus-within:border-[#00a65a]">
              <span className="h-full px-2.5 bg-slate-100 border-r border-slate-300 text-slate-500 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </span>
              <input
                type="date"
                value={filters.tglDaftarUlangAwal}
                onChange={(e) => onChangeFilter('tglDaftarUlangAwal', e.target.value)}
                className="flex-1 min-w-0 h-full px-2.5 text-[13px] text-slate-700 bg-white outline-none"
              />
            </div>
          </div>
        );
      case 'tglDaftarUlangAkhir':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8] leading-snug">
              Tgl. Daftar Ulang (Akhir)
            </label>
            <div className="flex items-center h-[34px] border border-slate-300 rounded-xs overflow-hidden bg-white focus-within:border-[#00a65a]">
              <span className="h-full px-2.5 bg-slate-100 border-r border-slate-300 text-slate-500 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </span>
              <input
                type="date"
                value={filters.tglDaftarUlangAkhir}
                onChange={(e) => onChangeFilter('tglDaftarUlangAkhir', e.target.value)}
                className="flex-1 min-w-0 h-full px-2.5 text-[13px] text-slate-700 bg-white outline-none"
              />
            </div>
          </div>
        );
      case 'prodiDiterimaTree':
        return renderSearchableSelectRow(
          field,
          'Prodi Diterima',
          filters.prodiDiterima,
          options.prodiDiterimaTree,
          'prodiDiterima',
          'Program studi tidak ditemukan'
        );
      case 'prodiDiterima':
        return renderSearchableSelectRow(
          field,
          'Prodi Diterima',
          filters.prodiDiterima,
          options.prodiDiterima,
          'prodiDiterima',
          'Program studi tidak ditemukan'
        );
      case 'kelompokUkt':
        return renderSearchableSelectRow(
          field,
          'Kelompok UKT',
          filters.kelompokUkt,
          options.kelompokUkt,
          'kelompokUkt',
          'No Results Found'
        );
      case 'prodi':
        return renderSearchableSelectRow(
          field,
          'Unit / Program Studi',
          filters.prodi,
          options.prodi,
          'prodi',
          'Program studi tidak ditemukan'
        );
      case 'tahap':
        return renderSearchableSelectRow(
          field,
          'Tahap Pendaftar',
          filters.tahap,
          options.tahap,
          'tahap',
          'No Results Found'
        );
      case 'ruang':
        return renderSearchableSelectRow(
          field,
          'Ruang Ujian',
          filters.ruang,
          options.ruang,
          'ruang',
          'Ruang tidak ditemukan'
        );
      case 'statusKelulusan':
        return renderSearchableSelectRow(
          field,
          'Status Kelulusan',
          filters.statusKelulusan,
          options.statusKelulusan,
          'statusKelulusan',
          'No Results Found'
        );
      case 'rekomendasi':
        return renderSearchableSelectRow(
          field,
          'Pemberi Rekomendasi',
          filters.rekomendasi,
          options.rekomendasi,
          'rekomendasi',
          'No Results Found'
        );
      case 'provinsi':
        return renderSearchableSelectRow(
          field,
          'Provinsi',
          filters.provinsi,
          options.provinsi,
          'provinsi',
          'Provinsi tidak ditemukan'
        );
      case 'urutan':
        return renderSearchableSelectRow(
          field,
          'Urutan',
          filters.urutan,
          options.urutan,
          'urutan',
          'No Results Found'
        );

      case 'tampilkanTanggal':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">Tampilkan Tanggal</label>
            <label className="flex items-center gap-2 text-[13px] text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={Boolean(filters.tampilkanTanggal)}
                onChange={(e) => onChangeFilter('tampilkanTanggal', e.target.checked)}
                className="w-4 h-4 accent-[#004b87] border-slate-300 rounded cursor-pointer"
              />
              <span>Tampilkan tanggal tahapan pendaftar</span>
            </label>
          </div>
        );

      case 'tglDaftarAwal':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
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
        );

      case 'tglDaftarAkhir':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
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
        );

      case 'tampilkanFoto':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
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
        );

      case 'berlakuSampai':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">Berlaku Sampai</label>
            <div className="flex items-center h-[34px] border border-slate-300 rounded-xs overflow-hidden bg-white focus-within:border-[#00a65a]">
              <span className="h-full px-2.5 bg-slate-100 border-r border-slate-300 text-slate-500 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </span>
              <input
                type="date"
                value={filters.berlakuSampai}
                onChange={(e) => onChangeFilter('berlakuSampai', e.target.value)}
                className="flex-1 min-w-0 h-full px-2.5 text-[13px] text-slate-700 bg-white outline-none"
              />
            </div>
          </div>
        );

      case 'pendaftarAutocompleteLoa':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-start px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8] sm:pt-2">Pendaftar</label>
            <div className="w-full min-w-0">
              <div className="relative w-full min-w-0">
                <input
                  type="text"
                  autoComplete="off"
                  placeholder="Cari Pendaftar"
                  value={filters.pendaftar}
                  onChange={(e) => {
                    const val = e.target.value;
                    onChangeFilter('pendaftar', val);
                    onChangeFilter('pendaftarId', '');
                    setHoveredPendaftarIdx(0);
                    setIsPendaftarAcOpen(val.trim().length > 0);
                  }}
                  onFocus={() => {
                    if ((filters.pendaftar || '').trim().length > 0 && !filters.pendaftarId) {
                      setIsPendaftarAcOpen(true);
                    }
                  }}
                  onBlur={() => {
                    setIsPendaftarAcOpen(false);
                    if (typeof onCommitPendaftar === 'function') {
                      onCommitPendaftar();
                    }
                  }}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
                />
                {isPendaftarAcOpen && (filters.pendaftar || '').trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 py-1 max-h-[260px] overflow-y-auto">
                    {pendaftarSuggestions.length > 0 ? (
                      pendaftarSuggestions.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setHoveredPendaftarIdx(idx)}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            onChangeFilter('pendaftar', item.label);
                            onChangeFilter('pendaftarId', item.id);
                            setIsPendaftarAcOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2 text-[12.5px] transition-colors cursor-pointer block leading-snug ${
                            hoveredPendaftarIdx === idx
                              ? 'bg-[#0099cc] text-slate-900'
                              : 'text-slate-700 hover:bg-[#0099cc] hover:text-slate-900'
                          }`}
                        >
                          {renderHighlightedLabel(item.label, filters.pendaftar)}
                        </button>
                      ))
                    ) : (
                      <div className="px-3.5 py-2 text-[12.5px] text-slate-500">
                        Pendaftar tidak ditemukan
                      </div>
                    )}
                  </div>
                )}
              </div>
              <p className="mt-1.5 text-[11.5px] text-[#5271a8] leading-snug flex items-start gap-1">
                <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#5271a8] text-white text-[9px] font-bold shrink-0 mt-0.5">
                  i
                </span>
                <span>Isi Jika hanya ingin menampilkan 1 pendaftar yang dipilih</span>
              </p>
            </div>
          </div>
        );

      case 'pendaftarAutocompleteClean':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">Pendaftar</label>
            <div className="relative w-full min-w-0">
              <input
                type="text"
                autoComplete="off"
                placeholder="Cari Pendaftar"
                value={filters.pendaftar}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilter('pendaftar', val);
                  onChangeFilter('pendaftarId', '');
                  setIsPendaftarAcOpen(val.trim().length > 0);
                }}
                onFocus={() => {
                  if ((filters.pendaftar || '').trim().length > 0 && !filters.pendaftarId) {
                    setIsPendaftarAcOpen(true);
                  }
                }}
                onBlur={() => setTimeout(() => setIsPendaftarAcOpen(false), 160)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
              />
              {isPendaftarAcOpen && (filters.pendaftar || '').trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 py-1.5 max-h-[260px] overflow-y-auto">
                  {pendaftarSuggestions.length > 0 ? (
                    pendaftarSuggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={() => {
                          onChangeFilter('pendaftar', item.label);
                          onChangeFilter('pendaftarId', item.id);
                          setIsPendaftarAcOpen(false);
                        }}
                        className="w-full text-left px-3.5 py-2 text-[13px] text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer block leading-snug"
                      >
                        {renderHighlightedLabel(item.label, filters.pendaftar)}
                      </button>
                    ))
                  ) : (
                    <div className="px-3.5 py-2 text-[12.5px] text-slate-500">
                      Pendaftar tidak ditemukan
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 'pendaftarAutocompleteRequired': {
        const hasSelectedPendaftar = Boolean(filters.pendaftarId);
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">
              Pendaftar<span className="text-[#f15a4a] ml-0.5">*</span>
            </label>
            <div className="relative w-full min-w-0">
              <input
                type="text"
                autoComplete="off"
                placeholder="Cari Pendaftar"
                value={filters.pendaftar}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilter('pendaftar', val);
                  onChangeFilter('pendaftarId', '');
                  setIsPendaftarAcOpen(val.trim().length > 0);
                }}
                onFocus={() => {
                  if ((filters.pendaftar || '').trim().length > 0 && !filters.pendaftarId) {
                    setIsPendaftarAcOpen(true);
                  }
                }}
                onBlur={() => setTimeout(() => setIsPendaftarAcOpen(false), 160)}
                className={`w-full h-[36px] px-3 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none border transition-colors ${
                  pendaftarError
                    ? 'border-[#d9534f] ring-1 ring-[#d9534f]/30'
                    : hasSelectedPendaftar
                    ? 'border-slate-300 focus:border-[#00a65a]'
                    : 'border-[#c97a78] focus:border-[#c97a78]'
                }`}
              />
              {isPendaftarAcOpen && (filters.pendaftar || '').trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 py-1.5 max-h-[260px] overflow-y-auto">
                  {pendaftarSuggestions.length > 0 ? (
                    pendaftarSuggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={() => {
                          onChangeFilter('pendaftar', item.label);
                          onChangeFilter('pendaftarId', item.id);
                          setIsPendaftarAcOpen(false);
                        }}
                        className="w-full text-left px-3.5 py-2 text-[13px] text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer block leading-snug"
                      >
                        {renderHighlightedLabel(item.label, filters.pendaftar)}
                      </button>
                    ))
                  ) : (
                    <div className="px-3.5 py-2 text-[12.5px] text-slate-500">
                      Pendaftar tidak ditemukan
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'pendaftarAutocomplete':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">Pendaftar</label>
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Cari Pendaftar"
                value={filters.pendaftar}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilter('pendaftar', val);
                  onChangeFilter('pendaftarId', '');
                  setIsPendaftarAcOpen(val.trim().length > 0);
                }}
                onFocus={() => {
                  if ((filters.pendaftar || '').trim().length > 0 && !filters.pendaftarId) {
                    setIsPendaftarAcOpen(true);
                  }
                }}
                onBlur={() => setTimeout(() => setIsPendaftarAcOpen(false), 160)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
              />
              {isPendaftarAcOpen && pendaftarSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 py-1 max-h-[260px] overflow-y-auto">
                  {pendaftarSuggestions.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => {
                        onChangeFilter('pendaftar', item.label);
                        onChangeFilter('pendaftarId', item.id);
                        setIsPendaftarAcOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-[12.5px] transition-colors cursor-pointer truncate block ${
                        idx === 0
                          ? 'bg-[#0088cc] text-white'
                          : 'text-slate-700 hover:bg-[#0088cc] hover:text-white'
                      }`}
                    >
                      {renderHighlightedLabel(item.label, filters.pendaftar)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 'perekomendasiAutocomplete':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">Perekomendasi</label>
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Cari Perekomendasi"
                value={filters.perekomendasiQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilter('perekomendasiQuery', val);
                  onChangeFilter('perekomendasiId', '');
                  setIsPerekomendasiAcOpen(val.trim().length > 0);
                }}
                onFocus={() => {
                  if (
                    (filters.perekomendasiQuery || '').trim().length > 0 &&
                    !filters.perekomendasiId
                  ) {
                    setIsPerekomendasiAcOpen(true);
                  }
                }}
                onBlur={() => setTimeout(() => setIsPerekomendasiAcOpen(false), 160)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
              />
              {isPerekomendasiAcOpen && perekomendasiSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 py-1 max-h-[260px] overflow-y-auto">
                  {perekomendasiSuggestions.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => {
                        onChangeFilter('perekomendasiQuery', item.label);
                        onChangeFilter('perekomendasiId', item.id);
                        setIsPerekomendasiAcOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-[12.5px] transition-colors cursor-pointer truncate block ${
                        idx === 0
                          ? 'bg-[#0088cc] text-white'
                          : 'text-slate-700 hover:bg-[#0088cc] hover:text-white'
                      }`}
                    >
                      {renderHighlightedLabel(item.label, filters.perekomendasiQuery)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 'penerimaAutocomplete': {
        const isMhs = (filters.penerimaUkt || 'Mahasiswa') === 'Mahasiswa';
        const labelTxt = isMhs ? 'Mahasiswa' : 'Pendaftar';
        const placeholderTxt = isMhs ? 'Cari Mahasiswa' : 'Cari Pendaftar';
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">{labelTxt}</label>
            <div className="relative w-full">
              <input
                type="text"
                placeholder={placeholderTxt}
                value={filters.pendaftar}
                onChange={(e) => {
                  const val = e.target.value;
                  onChangeFilter('pendaftar', val);
                  onChangeFilter('pendaftarId', '');
                  setIsPendaftarAcOpen(val.trim().length > 0);
                }}
                onFocus={() => {
                  if ((filters.pendaftar || '').trim().length > 0 && !filters.pendaftarId) {
                    setIsPendaftarAcOpen(true);
                  }
                }}
                onBlur={() => setTimeout(() => setIsPendaftarAcOpen(false), 160)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
              />
              {isPendaftarAcOpen && pendaftarSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 py-1 max-h-[260px] overflow-y-auto">
                  {pendaftarSuggestions.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => {
                        onChangeFilter('pendaftar', item.label);
                        onChangeFilter('pendaftarId', item.id);
                        setIsPendaftarAcOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-[12.5px] transition-colors cursor-pointer truncate block ${
                        idx === 0
                          ? 'bg-[#0088cc] text-white'
                          : 'text-slate-700 hover:bg-[#0088cc] hover:text-white'
                      }`}
                    >
                      {renderHighlightedLabel(item.label, filters.pendaftar)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'pendaftar':
        return (
          <div
            key={field}
            className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2"
          >
            <label className="text-[13px] font-semibold text-[#5271a8]">Pendaftar</label>
            <input
              type="text"
              placeholder="Cari ID atau Nama Pendaftar"
              value={filters.pendaftar}
              onChange={(e) => onChangeFilter('pendaftar', e.target.value)}
              className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white placeholder:text-slate-400 outline-none focus:border-[#00a65a]"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] overflow-visible mb-6">
      <form onSubmit={onSubmit} className="divide-y divide-slate-100">
        {fields.map(renderField)}

        {/* FORMAT */}
        <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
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
        <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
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

        {/* FOOTER ACTIONS */}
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

              <div className="px-6 pb-4 space-y-4 overflow-y-auto">
                <div className="bg-[#fef7e0] rounded-md px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#7a5c1d]">
                  <span className="w-5 h-5 rounded-full bg-[#f59e0b] text-white text-[12px] font-bold inline-flex items-center justify-center shrink-0">
                    i
                  </span>
                  <span>Pilih data yang ingin ditampilkan pada laporan biodata pendaftar</span>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Cari kolom..."
                    value={pivotSearch}
                    onChange={(e) => setPivotSearch(e.target.value)}
                    className="w-full max-w-[290px] h-[36px] border border-slate-300 rounded-sm px-3 text-[13px] text-slate-700 placeholder-slate-400 outline-none focus:border-[#00a65a]"
                  />
                </div>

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
