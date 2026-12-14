import SearchableSelect from '../ui/SearchableSelect';

/** Alamat: /admin/pengaturan/periode | Page: PeriodePendaftaran.jsx | Bagian: Filter atas daftar periode */
export const PeriodeFilterSection = ({
  periodeOptions,
  gelombangOptions,
  jalurOptions,
  sistemKuliahOptions,
  statusOptions,
  periodeFilter,
  onPeriodeChange,
  gelombangFilter,
  onGelombangChange,
  jalurFilter,
  onJalurChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  statusFilter,
  onStatusChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-50">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Periode</label>
          <div className="flex-1 max-w-[360px]">
            <SearchableSelect
              options={periodeOptions}
              value={periodeFilter}
              onChange={onPeriodeChange}
              placeholder="Pilih Periode..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Jalur Pendaftaran</label>
          <div className="flex-1 max-w-[360px]">
            <SearchableSelect
              options={jalurOptions}
              value={jalurFilter}
              onChange={onJalurChange}
              placeholder="Pilih Jalur Pendaftaran..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Status</label>
          <div className="flex-1 max-w-[360px]">
            <SearchableSelect
              options={statusOptions}
              value={statusFilter}
              onChange={onStatusChange}
              placeholder="Pilih Status..."
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-40">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Gelombang</label>
          <div className="flex-1 max-w-[360px]">
            <SearchableSelect
              options={gelombangOptions}
              value={gelombangFilter}
              onChange={onGelombangChange}
              placeholder="Pilih Gelombang..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-30">
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Sistem Kuliah</label>
          <div className="flex-1 max-w-[360px]">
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

/** Alamat: /admin/pengaturan/prodi | Page: ProgramStudi.jsx | Bagian: Filter atas sebaran program studi */
export const SebaranProdiFilterSection = ({
  periodeOptions,
  jalurOptions,
  perguruanTinggiOptions,
  gelombangOptions,
  sistemKuliahOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  ptFilter,
  onPtChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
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
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Perguruan Tinggi</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={perguruanTinggiOptions}
              value={ptFilter}
              onChange={onPtChange}
              placeholder="Pilih Perguruan Tinggi..."
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-40">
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

        <div className="flex items-center gap-4 relative z-30">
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

/** Alamat: /admin/pengaturan/seleksi | Page: SeleksiPendaftaran.jsx | Bagian: Filter atas seleksi pendaftaran */
export const SeleksiPendaftaranFilterSection = ({
  periodeOptions,
  jalurOptions,
  prodiOptions,
  gelombangOptions,
  sistemKuliahOptions,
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
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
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
              placeholder="-- Semua Seleksi Program Studi --"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-40">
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

        <div className="flex items-center gap-4 relative z-30">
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

/** Alamat: /admin/pengaturan/syarat | Page: SyaratSeleksi.jsx | Bagian: Filter atas syarat seleksi */
export const SyaratSeleksiFilterSection = ({
  periodeOptions,
  jalurOptions,
  jenisSyaratOptions,
  gelombangOptions,
  sistemKuliahOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  jenisSyaratFilter,
  onJenisSyaratChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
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
              placeholder="Pilih Jenis Syarat..."
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-40">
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

        <div className="flex items-center gap-4 relative z-30">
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

/** Alamat: /admin/pengaturan/jadwal | Page: JadwalSeleksi.jsx | Bagian: Filter atas jadwal seleksi */
export const JadwalSeleksiFilterSection = ({
  periodeOptions,
  jalurOptions,
  seleksiOptions,
  gelombangOptions,
  sistemKuliahOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  seleksiFilter,
  onSeleksiChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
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
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Seleksi</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={seleksiOptions}
              value={seleksiFilter}
              onChange={onSeleksiChange}
              placeholder={'\u00A0'}
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 relative z-40">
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

        <div className="flex items-center gap-4 relative z-30">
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

/** Alamat: /admin/pengaturan/ukt | Page: Ukt.jsx | Bagian: Filter atas kelompok & tarif UKT */
export const UktFilterSection = ({
  periodeOptions,
  jalurOptions,
  unitOptions,
  gelombangOptions,
  sistemKuliahOptions,
  kelompokUktOptions,
  periodeFilter,
  onPeriodeChange,
  jalurFilter,
  onJalurChange,
  unitFilter,
  onUnitChange,
  gelombangFilter,
  onGelombangChange,
  sistemKuliahFilter,
  onSistemKuliahChange,
  kelompokUktFilter,
  onKelompokUktChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-20">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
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
          <label className="w-36 text-[13px] font-bold text-[#337ab7] shrink-0">Unit</label>
          <div className="flex-1 max-w-[380px]">
            <SearchableSelect
              options={unitOptions}
              value={unitFilter}
              onChange={onUnitChange}
              placeholder="Pilih Unit..."
            />
          </div>
        </div>
      </div>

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

