import SearchableSelect from '../ui/SearchableSelect';

/** Alamat: /admin/seleksi/nilai | Page: NilaiSeleksi.jsx | Bagian: Filter atas nilai seleksi */
export const NilaiSeleksiFilterSection = ({
  periodeOptions,
  jalurOptions,
  jenisProgramOptions,
  statusKelulusanOptions,
  gelombangOptions,
  sistemKuliahOptions,
  seleksiOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  jenisProgramFilter,
  onJenisProgramChange,
  statusKelulusanFilter,
  onStatusKelulusanChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  seleksiFilter,
  onSeleksiChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
      {/* Kolom Kiri */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Periode</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={periodeOptions}
              value={periodeFilter}
              onChange={onPeriodeChange}
              placeholder="Pilih Periode..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jalur</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={jalurOptions}
              value={jalurFilter}
              onChange={onJalurChange}
              placeholder="Pilih Jalur..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jenis Program</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={jenisProgramOptions}
              value={jenisProgramFilter}
              onChange={onJenisProgramChange}
              placeholder={'\u00A0'}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-20">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Status Kelulusan</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={statusKelulusanOptions}
              value={statusKelulusanFilter}
              onChange={onStatusKelulusanChange}
              placeholder="-- Semua Status --"
            />
          </div>
        </div>
      </div>

      {/* Kolom Kanan */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Gelombang</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={gelombangOptions}
              value={gelombangFilter}
              onChange={onGelombangChange}
              placeholder="Pilih Gelombang..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Sistem Kuliah</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={sistemKuliahOptions}
              value={sistemKuliahFilter}
              onChange={onSistemKuliahChange}
              placeholder="Pilih Sistem Kuliah..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Seleksi</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={seleksiOptions}
              value={seleksiFilter}
              onChange={onSeleksiChange}
              placeholder="Pilih Seleksi..."
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/seleksi/syarat | Page: SyaratSeleksi.jsx | Bagian: Filter atas syarat seleksi */
export const SyaratSeleksiFilterSection = ({
  periodeOptions,
  jalurOptions,
  jenisSyaratOptions,
  statusDokumenOptions,
  gelombangOptions,
  sistemKuliahOptions,
  syaratOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  jenisSyaratFilter,
  onJenisSyaratChange,
  statusDokumenFilter,
  onStatusDokumenChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  syaratFilter,
  onSyaratChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
      {/* Kolom Kiri */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Periode</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={periodeOptions}
              value={periodeFilter}
              onChange={onPeriodeChange}
              placeholder="Pilih Periode..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jalur</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={jalurOptions}
              value={jalurFilter}
              onChange={onJalurChange}
              placeholder="Pilih Jalur..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jenis Syarat</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={jenisSyaratOptions}
              value={jenisSyaratFilter}
              onChange={onJenisSyaratChange}
              placeholder={'\u00A0'}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-20">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Status Dokumen</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={statusDokumenOptions}
              value={statusDokumenFilter}
              onChange={onStatusDokumenChange}
              placeholder="-- Semua Status --"
            />
          </div>
        </div>
      </div>

      {/* Kolom Kanan */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Gelombang</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={gelombangOptions}
              value={gelombangFilter}
              onChange={onGelombangChange}
              placeholder="Pilih Gelombang..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Sistem Kuliah</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={sistemKuliahOptions}
              value={sistemKuliahFilter}
              onChange={onSistemKuliahChange}
              placeholder="Pilih Sistem Kuliah..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Syarat</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={syaratOptions}
              value={syaratFilter}
              onChange={onSyaratChange}
              placeholder={'\u00A0'}
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const renderHighlightedText = (text, query) => {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <strong key={idx} className="font-bold text-slate-900">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
};

/** Alamat: /admin/seleksi/pengisian-nilai | Page: PengisianNilai.jsx | Bagian: Pencarian pendaftar autocomplete */
export const PengisianNilaiSearchSection = ({
  searchRef,
  searchQuery,
  onSearchChange,
  onSearchFocus,
  onSearchSubmit,
  isDropdownOpen,
  suggestions,
  onSelectSuggestion,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#f39c12] p-5 relative z-30">
    <form
      onSubmit={onSearchSubmit}
      className="max-w-[540px] mx-auto flex items-stretch relative"
      ref={searchRef}
    >
      <div className="relative flex-1">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={onSearchFocus}
          placeholder="Masukkan Kode / Nama Pendaftar"
          className="w-full h-[38px] border border-slate-300 rounded-l-sm px-3.5 text-[13.5px] text-slate-800 bg-white outline-none focus:border-[#00a65a] transition-colors"
        />

        {isDropdownOpen && searchQuery.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-50 max-h-[260px] overflow-y-auto py-1">
            {suggestions.length > 0 ? (
              suggestions.map((item) => {
                const fullLabel = `${item.kode} - ${item.nama}`;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSuggestion(item)}
                    className="w-full text-left px-3.5 py-2 text-[13px] text-slate-700 hover:bg-blue-50 transition-colors cursor-pointer block truncate"
                  >
                    {renderHighlightedText(fullLabel, searchQuery)}
                  </button>
                );
              })
            ) : (
              <div className="px-3.5 py-2.5 text-[13px] text-slate-400">
                Pendaftar tidak ditemukan
              </div>
            )}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="h-[38px] px-4 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span>Cari</span>
      </button>
    </form>
  </div>
);

/** Alamat: /admin/seleksi/ukt-pendaftar | Page: UktPendaftar.jsx | Bagian: Filter atas UKT Pendaftar */
export const UktPendaftarFilterSection = ({
  periodeOptions,
  jalurOptions,
  prodiOptions,
  gelombangOptions,
  sistemKuliahOptions,
  kelompokUktOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  prodiFilter,
  onProdiChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  kelompokUktFilter,
  onKelompokUktChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
      {/* Kolom Kiri */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Periode</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={periodeOptions}
              value={periodeFilter}
              onChange={onPeriodeChange}
              placeholder="Pilih Periode..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jalur</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={jalurOptions}
              value={jalurFilter}
              onChange={onJalurChange}
              placeholder="Pilih Jalur..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Program Studi</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={prodiOptions}
              value={prodiFilter}
              onChange={onProdiChange}
              placeholder="Pilih Program Studi..."
            />
          </div>
        </div>
      </div>

      {/* Kolom Kanan */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Gelombang</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={gelombangOptions}
              value={gelombangFilter}
              onChange={onGelombangChange}
              placeholder="Pilih Gelombang..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Sistem Kuliah</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={sistemKuliahOptions}
              value={sistemKuliahFilter}
              onChange={onSistemKuliahChange}
              placeholder="Pilih Sistem Kuliah..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Kelompok UKT</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={kelompokUktOptions}
              value={kelompokUktFilter}
              onChange={onKelompokUktChange}
              placeholder="-- Semua Kelompok UKT --"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/seleksi/kip-kuliah | Page: KipKuliah.jsx | Bagian: Filter atas KIP Kuliah Pendaftar */
export const KipKuliahFilterSection = ({
  periodeOptions,
  jalurOptions,
  prodiDiterimaOptions,
  gelombangOptions,
  sistemKuliahOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  prodiDiterimaFilter,
  onProdiDiterimaChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
      {/* Kolom Kiri */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Periode</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={periodeOptions}
              value={periodeFilter}
              onChange={onPeriodeChange}
              placeholder="Pilih Periode..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jalur</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={jalurOptions}
              value={jalurFilter}
              onChange={onJalurChange}
              placeholder="Pilih Jalur..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Prodi Diterima</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={prodiDiterimaOptions}
              value={prodiDiterimaFilter}
              onChange={onProdiDiterimaChange}
              placeholder="-- Semua Prodi Diterima --"
            />
          </div>
        </div>
      </div>

      {/* Kolom Kanan */}
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Gelombang</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={gelombangOptions}
              value={gelombangFilter}
              onChange={onGelombangChange}
              placeholder="Pilih Gelombang..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Sistem Kuliah</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={sistemKuliahOptions}
              value={sistemKuliahFilter}
              onChange={onSistemKuliahChange}
              placeholder="Pilih Sistem Kuliah..."
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

