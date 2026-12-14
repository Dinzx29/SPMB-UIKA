import SearchableSelect from '../ui/SearchableSelect';

/** Alamat: /admin/kelulusan/rekomendasi-prodi | Page: RekomendasiProdi.jsx | Bagian: Filter atas rekomendasi prodi */
export const RekomendasiProdiFilterSection = ({
  periodeOptions,
  jalurOptions,
  prodiOptions,
  pilihanOptions,
  gelombangOptions,
  sistemKuliahOptions,
  statusOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  prodiFilter,
  onProdiChange,
  pilihanFilter,
  onPilihanChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  statusFilter,
  onStatusChange,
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

        <div className="flex items-center gap-4 relative z-20">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Pilihan</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={pilihanOptions}
              value={pilihanFilter}
              onChange={onPilihanChange}
              placeholder="-- Semua Pilihan --"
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
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Status</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={statusOptions}
              value={statusFilter}
              onChange={onStatusChange}
              placeholder="-- Semua Status --"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const renderHighlightedMatch = (text, query) => {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <strong key={idx} className="font-bold">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
};

/** Alamat: /admin/kelulusan/registrasi-ulang | Page: RegistrasiUlang.jsx | Bagian: Pencarian pendaftar autocomplete */
export const PendaftarSearchKelulusanSection = ({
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
                    className="w-full text-left px-3.5 py-2 text-[13px] text-slate-700 hover:bg-[#0088cc] hover:text-white transition-colors cursor-pointer block truncate"
                  >
                    {renderHighlightedMatch(fullLabel, searchQuery)}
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

/** Alamat: /admin/kelulusan/generate-mahasiswa | Page: GenerateMahasiswa.jsx | Bagian: Filter atas Generate Mahasiswa */
export const GenerateMahasiswaFilterSection = ({
  periodeOptions,
  jalurOptions,
  prodiOptions,
  gelombangOptions,
  sistemKuliahOptions,
  statusOptions,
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
  statusFilter,
  onStatusChange,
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
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Status</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={statusOptions}
              value={statusFilter}
              onChange={onStatusChange}
              placeholder="-- Semua Status -"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/kelulusan/pembatalan-nim | Page: PembatalanNim.jsx | Bagian: Filter atas Daftar Batal NIM */
export const PembatalanNimFilterSection = ({
  periodeOptions,
  jalurOptions,
  periodePendaftaranOptions,
  gelombangOptions,
  sistemKuliahOptions,
  prodiOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  periodePendaftaranFilter,
  onPeriodePendaftaranChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  prodiFilter,
  onProdiChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
      {/* Kolom Kiri */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 relative z-50">
          <label className="w-28 text-[13px] font-bold text-[#337ab7] shrink-0 leading-snug">
            Periode
          </label>
          <div className="flex-1 min-w-0">
            <SearchableSelect
              options={periodeOptions}
              value={periodeFilter}
              onChange={onPeriodeChange}
              placeholder="Pilih Periode..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-40">
          <label className="w-28 text-[13px] font-bold text-[#337ab7] shrink-0 leading-snug">
            Jalur
          </label>
          <div className="flex-1 min-w-0">
            <SearchableSelect
              options={jalurOptions}
              value={jalurFilter}
              onChange={onJalurChange}
              placeholder="Pilih Jalur..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-30">
          <label className="w-28 text-[13px] font-bold text-[#337ab7] shrink-0 leading-snug">
            Periode Pendaftaran
          </label>
          <div className="flex-1 min-w-0">
            <SearchableSelect
              options={periodePendaftaranOptions}
              value={periodePendaftaranFilter}
              onChange={onPeriodePendaftaranChange}
              placeholder="-- Semua --"
            />
          </div>
        </div>
      </div>

      {/* Kolom Kanan */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 relative z-50">
          <label className="w-28 text-[13px] font-bold text-[#337ab7] shrink-0 leading-snug">
            Gelombang
          </label>
          <div className="flex-1 min-w-0">
            <SearchableSelect
              options={gelombangOptions}
              value={gelombangFilter}
              onChange={onGelombangChange}
              placeholder="Pilih Gelombang..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-40">
          <label className="w-28 text-[13px] font-bold text-[#337ab7] shrink-0 leading-snug">
            Sistem Kuliah
          </label>
          <div className="flex-1 min-w-0">
            <SearchableSelect
              options={sistemKuliahOptions}
              value={sistemKuliahFilter}
              onChange={onSistemKuliahChange}
              placeholder="Pilih Sistem Kuliah..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-30">
          <label className="w-28 text-[13px] font-bold text-[#337ab7] shrink-0 leading-snug">
            Program Studi
          </label>
          <div className="flex-1 min-w-0">
            <SearchableSelect
              options={prodiOptions}
              value={prodiFilter}
              onChange={onProdiChange}
              placeholder="Pilih Program Studi..."
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);


