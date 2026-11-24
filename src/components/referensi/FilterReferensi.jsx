import SearchableSelect from '../ui/SearchableSelect';

/** Alamat: /admin/referensi/seleksi/syarat | Page: Syarat.jsx | Bagian: Filter Kelompok Syarat & Tipe Syarat */
export const SyaratFilterSection = ({
  kelompokOptions,
  tipeOptions,
  kelompokFilter,
  onKelompokChange,
  tipeFilter,
  onTipeChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] px-5 py-3.5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 items-center">
      {/* Kolom Kiri: Kelompok Syarat */}
      <div className="flex items-center gap-4 relative z-40">
        <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">
          Kelompok Syarat
        </label>
        <div className="flex-1 max-w-[420px]">
          <SearchableSelect
            options={kelompokOptions}
            value={kelompokFilter}
            onChange={onKelompokChange}
            placeholder="-- Semua Kelompok Syarat --"
          />
        </div>
      </div>

      {/* Kolom Kanan: Tipe Syarat */}
      <div className="flex items-center gap-4 relative z-30">
        <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">
          Tipe Syarat
        </label>
        <div className="flex-1 max-w-[420px]">
          <SearchableSelect
            options={tipeOptions}
            value={tipeFilter}
            onChange={onTipeChange}
            placeholder="-- Semua Tipe Syarat --"
          />
        </div>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/jenis-institusi | Page: JenisInstitusi.jsx | Bagian: Filter Jenjang Pendidikan */
export const JenisInstitusiFilterSection = ({
  jenjangOptions,
  jenjangFilter,
  onJenjangChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] px-5 py-3.5 relative z-20">
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
      <label className="w-40 text-[13px] font-bold text-[#337ab7] shrink-0">
        Jenjang Pendidikan
      </label>
      <div className="flex-1">
        <SearchableSelect
          options={jenjangOptions}
          value={jenjangFilter}
          onChange={onJenjangChange}
          placeholder="Pilih Jenjang Pendidikan..."
        />
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/sekolah | Page: Sekolah.jsx | Bagian: Filter Provinsi & Kota / Kabupaten */
export const SekolahFilterSection = ({
  provinsiOptions,
  kotaOptions,
  provinsiFilter,
  onProvinsiChange,
  kotaFilter,
  onKotaChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] px-5 py-3.5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 items-center">
      {/* Kolom Kiri: Provinsi */}
      <div className="flex items-center gap-4 relative z-40">
        <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">
          Provinsi
        </label>
        <div className="flex-1 max-w-[420px]">
          <SearchableSelect
            options={provinsiOptions}
            value={provinsiFilter}
            onChange={onProvinsiChange}
            placeholder="-- Semua Provinsi --"
          />
        </div>
      </div>

      {/* Kolom Kanan: Kota / Kabupaten */}
      <div className="flex items-center gap-4 relative z-30">
        <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">
          Kota / Kabupaten
        </label>
        <div className="flex-1 max-w-[420px]">
          <SearchableSelect
            options={kotaOptions}
            value={kotaFilter}
            onChange={onKotaChange}
            placeholder="-- Semua Kota / Kabupaten --"
          />
        </div>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/prodi-perguruan-tinggi | Page: ProdiPerguruanTinggi.jsx | Bagian: Filter autocomplete Perguruan Tinggi */
export const ProdiPerguruanTinggiFilterSection = ({
  ptQuery,
  onPtQueryChange,
  isPtDropdownOpen,
  onPtFocus,
  onPtBlur,
  ptSuggestions,
  selectedPt,
  onSelectPt,
  onClearPt,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] px-5 py-3.5 relative z-20">
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
      <label className="sm:w-[30%] max-w-[340px] text-[13px] font-bold text-[#337ab7] shrink-0">
        Perguruan Tinggi
      </label>
      <div className="flex-1 relative">
        <input
          type="text"
          value={ptQuery}
          onChange={(e) => onPtQueryChange(e.target.value)}
          onFocus={onPtFocus}
          onBlur={onPtBlur}
          placeholder=""
          aria-label="Perguruan Tinggi"
          className="w-full h-[34px] border border-slate-300 rounded-xs px-3 pr-8 text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a]"
        />
        {(selectedPt || ptQuery) && (
          <button
            type="button"
            onClick={onClearPt}
            title="Hapus pilihan Perguruan Tinggi"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs px-1 cursor-pointer"
          >
            ✕
          </button>
        )}

        {isPtDropdownOpen && ptSuggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-[calc(100%+2px)] bg-white border border-slate-200 rounded-sm shadow-xl z-40 py-1 max-h-[240px] overflow-y-auto">
            {ptSuggestions.map((pt) => (
              <button
                key={pt.id}
                type="button"
                onMouseDown={() => onSelectPt(pt)}
                className={`w-full text-left px-3 py-2 text-[12.5px] transition-colors cursor-pointer truncate block ${
                  selectedPt?.id === pt.id
                    ? 'bg-[#004b87] text-white font-semibold'
                    : 'text-slate-700 hover:bg-[#0088cc] hover:text-white'
                }`}
              >
                {pt.kode} - {pt.nama}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/wilayah/kota | Page: KotaKabupaten.jsx | Bagian: Filter Provinsi */
export const KotaFilterSection = ({
  provinsiOptions,
  provinsiFilter,
  onProvinsiChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] px-5 py-3.5 relative z-20">
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
      <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">
        Provinsi
      </label>
      <div className="flex-1 max-w-[320px]">
        <SearchableSelect
          options={provinsiOptions}
          value={provinsiFilter}
          onChange={onProvinsiChange}
          placeholder="Pilih Provinsi..."
        />
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/wilayah/kecamatan | Page: Kecamatan.jsx | Bagian: Filter Provinsi & Kota */
export const KecamatanFilterSection = ({
  provinsiOptions,
  kotaOptions,
  provinsiFilter,
  onProvinsiChange,
  kotaFilter,
  onKotaChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] px-5 py-3.5 relative z-20">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 items-center">
      {/* Kolom Kiri: Provinsi */}
      <div className="flex items-center gap-3 relative z-40">
        <label className="w-20 text-[13px] font-bold text-[#337ab7] shrink-0">
          Provinsi
        </label>
        <div className="flex-1 min-w-0">
          <SearchableSelect
            options={provinsiOptions}
            value={provinsiFilter}
            onChange={onProvinsiChange}
            placeholder="Pilih Provinsi..."
          />
        </div>
      </div>

      {/* Kolom Kanan: Kota */}
      <div className="flex items-center gap-3 relative z-30">
        <label className="w-16 text-[13px] font-bold text-[#337ab7] shrink-0">
          Kota
        </label>
        <div className="flex-1 min-w-0">
          <SearchableSelect
            options={kotaOptions}
            value={kotaFilter}
            onChange={onKotaChange}
            placeholder="Pilih Kota..."
          />
        </div>
      </div>
    </div>
  </div>
);

