import { INITIAL_KESIAPAN_DATA } from '../../data/kesiapanData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
  useJenisProgramOptions,
  useJenisPendaftaranOptions,
} from '../../hooks/useReferensi';
import Select2Dropdown from '../ui/Select2Dropdown';

const JenisProgramOptionItems = () => {
  const options = useJenisProgramOptions();
  return options.map((opt) => (
    <option key={opt} value={opt}>
      {opt}
    </option>
  ));
};

/** Alamat: /admin/pengaturan/periode/tambah | Page: TambahPeriodePendaftaran.jsx | Bagian: Form & tabel input */

export const FormDataPeriodeSection = ({
  sectionRef,
  form,
  setForm,
  periodeOptions,
  isFieldError,
  getFieldBorderClass,
}) => {
  const gelombangOptions = useGelombangOptions();
  const jalurOptions = useJalurOptions();
  const sistemKuliahOptions = useSistemKuliahOptions();
  const jenisPendaftaranOptions = useJenisPendaftaranOptions();
  return (
  <div ref={sectionRef} className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-3 text-[13px]">
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0">
          Periode Pendaftaran<span className="text-red-500">*</span>
        </label>
        <select
          value={form.periodePendaftaran}
          onChange={(e) => setForm((p) => ({ ...p, periodePendaftaran: e.target.value }))}
          className={`flex-1 border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('periodePendaftaran')}`}
        >
          <option value="">-- Periode Pendaftaran --</option>
          {periodeOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0">
          Gelombang<span className="text-red-500">*</span>
        </label>
        <select
          value={form.gelombang}
          onChange={(e) => setForm((p) => ({ ...p, gelombang: e.target.value }))}
          className={`flex-1 border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('gelombang')}`}
        >
          <option value="">-- Pilih Gelombang --</option>
          {gelombangOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0">
          Jalur Pendaftaran<span className="text-red-500">*</span>
        </label>
        <div className="flex-1 min-w-0">
          <Select2Dropdown
            value={form.jalurPendaftaran}
            options={[
              { value: '', label: '-- Pilih Jalur Pendaftaran --' },
              ...jalurOptions.map((o) => ({ value: o, label: o })),
            ]}
            onChange={(val) => setForm((p) => ({ ...p, jalurPendaftaran: val }))}
            emptyText="Jalur tidak ditemukan"
            hasError={isFieldError('jalurPendaftaran')}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0 sm:pt-1.5">
          Nama Jalur Pendaftaran<span className="text-red-500">*</span>
        </label>
        <div className="flex-1 space-y-1">
          <input
            type="text"
            placeholder="Masukkan Nama Jalur Pendaftaran"
            value={form.namaJalurPendaftaran}
            onChange={(e) => setForm((p) => ({ ...p, namaJalurPendaftaran: e.target.value }))}
            className={`w-full border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('namaJalurPendaftaran')}`}
          />
          <p className={`text-[11.5px] italic ${isFieldError('namaJalurPendaftaran') ? 'text-red-600' : 'text-gray-500'}`}>
            Nama jalur yang ditampilkan kepada calon pendaftar.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0">
          Sistem Kuliah<span className="text-red-500">*</span>
        </label>
        <select
          value={form.sistemKuliah}
          onChange={(e) => setForm((p) => ({ ...p, sistemKuliah: e.target.value }))}
          className={`flex-1 border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('sistemKuliah')}`}
        >
          <option value="">-- Pilih Sistem Kuliah --</option>
          {sistemKuliahOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0">
          Jenis Pendaftaran<span className="text-red-500">*</span>
        </label>
        <select
          value={form.jenisPendaftaran}
          onChange={(e) => setForm((p) => ({ ...p, jenisPendaftaran: e.target.value }))}
          className={`flex-1 border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('jenisPendaftaran', 'bg-gray-100')}`}
        >
          <option value="">-- Jenis Pendaftaran --</option>
          {jenisPendaftaranOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0">
          Jenjang Pendidikan<span className="text-red-500">*</span>
        </label>
        <select
          value={form.jenjangPendidikan}
          onChange={(e) => setForm((p) => ({ ...p, jenjangPendidikan: e.target.value }))}
          className={`flex-1 border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('jenjangPendidikan')}`}
        >
          <option value="">-- Pilih Jenjang Pendidikan --</option>
          {['S1 - Sarjana', 'S2 - Magister', 'S3 - Doktor', 'Prof - Profesi'].map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0 sm:pt-1.5">
          Proses Seleksi<span className="text-red-500">*</span>
        </label>
        <div className="flex-1 space-y-1">
          <select
            value={form.prosesSeleksi}
            onChange={(e) => setForm((p) => ({ ...p, prosesSeleksi: e.target.value }))}
            className={`w-full border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('prosesSeleksi')}`}
          >
            <option value="">-- Pilih Proses Seleksi --</option>
            <option value="Seleksi Bersama">Seleksi Bersama</option>
            <option value="Seleksi Mandiri">Seleksi Mandiri / Langsung</option>
          </select>
          <p className={`text-[11.5px] italic ${isFieldError('prosesSeleksi') ? 'text-red-600' : 'text-gray-500'}`}>
            Pada Seleksi Bersama, seleksi dan pengumuman kelulusan dilakukan secara bersamaan.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
        <label className="sm:w-40 text-[#337ab7] font-bold shrink-0 sm:pt-1.5">
          Status Periode<span className="text-red-500">*</span>
        </label>
        <div className="flex-1 space-y-1">
          <select
            value={form.statusPeriode}
            onChange={(e) => setForm((p) => ({ ...p, statusPeriode: e.target.value }))}
            className={`w-full border rounded-sm px-3 py-1.5 outline-none transition-colors ${getFieldBorderClass('statusPeriode')}`}
          >
            <option value="">-- Pilih Status Periode --</option>
            <option value="Aktif">Aktif</option>
            <option value="Belum Aktif">Belum Aktif</option>
            <option value="Kadaluarsa">Kadaluarsa</option>
          </select>
          <p className={`text-[11.5px] italic ${isFieldError('statusPeriode') ? 'text-red-600' : 'text-gray-500'}`}>
            Aktifkan agar periode ini dapat dipilih oleh pendaftar.
          </p>
        </div>
      </div>
    </div>

    <div className="space-y-3">
      {[
        { key: 'tglMulai', label: 'Tanggal Periode Mulai', required: true },
        { key: 'tglBerakhir', label: 'Tanggal Periode Berakhir', required: true },
        { key: 'tglAkhirFinalisasi', label: 'Tanggal Akhir Finalisasi', required: true },
        { key: 'tglAwalDaftarUlang', label: 'Tanggal Awal Daftar Ulang', required: true },
        { key: 'tglAkhirDaftarUlang', label: 'Tanggal Akhir Daftar Ulang', required: true },
      ].map((field) => (
        <div key={field.key} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <label className="sm:w-44 text-[#337ab7] font-bold shrink-0">
            {field.label}
            {field.required && <span className="text-red-500">*</span>}
          </label>
          <div
            className={`flex-1 flex items-center border rounded-sm overflow-hidden bg-white transition-colors ${getFieldBorderClass(field.key)}`}
          >
            <span className="px-2.5 py-1.5 bg-gray-50 border-r border-gray-300 text-gray-500">
              📅
            </span>
            <input
              type="date"
              value={form[field.key]}
              onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
              className="flex-1 px-3 py-1.5 outline-none text-[13px] text-gray-800"
            />
          </div>
        </div>
      ))}

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-44 text-[#337ab7] font-bold shrink-0">Mak. Tahun Masuk</label>
        <input
          type="text"
          value={form.makTahunMasuk}
          onChange={(e) => setForm((p) => ({ ...p, makTahunMasuk: e.target.value }))}
          className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 bg-white outline-none focus:border-[#004b87]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
        <label className="sm:w-44 text-[#337ab7] font-bold shrink-0">Mak. Tahun Lulus</label>
        <input
          type="text"
          value={form.makTahunLulus}
          onChange={(e) => setForm((p) => ({ ...p, makTahunLulus: e.target.value }))}
          className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 bg-white outline-none focus:border-[#004b87]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 pt-1">
        <label className="sm:w-44 text-[#337ab7] font-bold shrink-0">Buka KIP Kuliah?</label>
        <div className="flex items-center gap-6">
          {['Tidak', 'Ya'].map((val) => (
            <label key={val} className="inline-flex items-center gap-1.5 cursor-pointer text-gray-700">
              <input
                type="radio"
                name="bukaKip"
                checked={form.bukaKip === val}
                onChange={() => setForm((p) => ({ ...p, bukaKip: val }))}
                className="w-4 h-4 accent-[#004b87]"
              />
              <span>{val}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
        <label className="sm:w-44 text-[#337ab7] font-bold shrink-0 sm:pt-0.5">
          Konsentrasi <span className="text-red-500">*</span>
        </label>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-6">
            {['Tidak', 'Ya'].map((val) => (
              <label key={val} className="inline-flex items-center gap-1.5 cursor-pointer text-gray-700">
                <input
                  type="radio"
                  name="konsentrasi"
                  checked={form.konsentrasi === val}
                  onChange={() => setForm((p) => ({ ...p, konsentrasi: val }))}
                  className="w-4 h-4 accent-[#004b87]"
                />
                <span>{val}</span>
              </label>
            ))}
          </div>
          <p className="text-[11.5px] italic text-gray-500">
            Aktifkan jika pendaftar harus memilih konsentrasi prodi.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
        <label className="sm:w-44 text-[#337ab7] font-bold shrink-0 sm:pt-0.5">
          Periode Berbayar <span className="text-red-500">*</span>
        </label>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-6">
            {['Tidak', 'Ya'].map((val) => (
              <label key={val} className="inline-flex items-center gap-1.5 cursor-pointer text-gray-700">
                <input
                  type="radio"
                  name="periodeBerbayar"
                  checked={form.periodeBerbayar === val}
                  onChange={() => setForm((p) => ({ ...p, periodeBerbayar: val }))}
                  className="w-4 h-4 accent-[#004b87]"
                />
                <span>{val}</span>
              </label>
            ))}
          </div>
          <p className="text-[11.5px] italic text-gray-500">
            Aktifkan jika terdapat pembayaran biaya pendaftaran.
          </p>
        </div>
      </div>
    </div>
  </div>
  );
};

export const JenisProgramSection = ({ sectionRef, jenisPrograms, setJenisPrograms }) => (
  <div ref={sectionRef} className="space-y-3">
    <h2 className="text-[16px] font-bold text-[#00a65a] border-b-2 border-[#00a65a] pb-1.5">
      Jenis Program
    </h2>

    <div className="overflow-x-auto border border-gray-200">
      <table className="w-full text-left text-[13px] border-collapse">
        <thead>
          <tr className="bg-[#004b87] text-white font-bold">
            <th className="py-2.5 px-3 w-[55px] border-r border-white">No.</th>
            <th className="py-2.5 px-3 border-r border-white">Nama Jenis Program</th>
            <th className="py-2.5 px-3 w-[160px] border-r border-white">Jml. Pilihan Prodi</th>
            <th className="py-2.5 px-3 w-[160px] border-r border-white">Jml. Pilihan Wajib</th>
            <th className="py-2.5 px-3 w-[70px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {jenisPrograms.map((jp, idx) => (
            <tr key={jp.id} className="bg-white">
              <td className="py-2.5 px-3 border-r border-gray-200">{idx + 1}.</td>
              <td className="py-2 px-3 border-r border-gray-200">
                <select
                  value={jp.nama}
                  onChange={(e) => {
                    const val = e.target.value;
                    setJenisPrograms((prev) =>
                      prev.map((r) => (r.id === jp.id ? { ...r, nama: val } : r))
                    );
                  }}
                  className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 bg-white outline-none"
                >
                  <option value="">-- Pilih --</option>
                  <JenisProgramOptionItems />
                </select>
              </td>
              <td className="py-2 px-3 border-r border-gray-200">
                <select
                  value={jp.jmlPilihanProdi}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setJenisPrograms((prev) =>
                      prev.map((r) => (r.id === jp.id ? { ...r, jmlPilihanProdi: val } : r))
                    );
                  }}
                  className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 bg-white outline-none"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </td>
              <td className="py-2 px-3 border-r border-gray-200">
                <select
                  value={jp.jmlPilihanWajib}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setJenisPrograms((prev) =>
                      prev.map((r) => (r.id === jp.id ? { ...r, jmlPilihanWajib: val } : r))
                    );
                  }}
                  className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 bg-white outline-none"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </td>
              <td className="py-2 px-3 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (jenisPrograms.length > 1) {
                      setJenisPrograms((prev) => prev.filter((r) => r.id !== jp.id));
                    }
                  }}
                  className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <button
      type="button"
      onClick={() =>
        setJenisPrograms((prev) => [
          ...prev,
          { id: Date.now(), nama: '', jmlPilihanProdi: 1, jmlPilihanWajib: 1 },
        ])
      }
      className="inline-flex items-center gap-1.5 border border-[#00a65a] text-[#00a65a] hover:bg-[#00a65a] hover:text-white px-3.5 py-1.5 rounded-sm text-[12.5px] font-semibold transition-colors cursor-pointer"
    >
      <span>+ Tambah Data</span>
    </button>
  </div>
);

export const ProgramStudiTreeSection = ({
  sectionRef,
  expandedRoot,
  setExpandedRoot,
  expandedFaculties,
  setExpandedFaculties,
  selectedProdiIds,
  setSelectedProdiIds,
}) => (
  <div ref={sectionRef} className="pt-2 border-t-2 border-[#004b87]">
    <div className="border border-gray-200 overflow-hidden">
      <div className="bg-[#004b87] text-white font-bold text-[13px] px-4 py-2.5">
        Program Studi (Unit)
      </div>

      <div className="divide-y divide-gray-200 text-[13px]">
        <div
          onClick={() => setExpandedRoot((v) => !v)}
          className="px-4 py-2.5 bg-[#f4f6f9] font-bold text-gray-800 flex items-center gap-2 cursor-pointer"
        >
          <span className="text-[11px]">{expandedRoot ? '▾' : '▸'}</span>
          <span>Universitas Ibn Khaldun</span>
        </div>

        {expandedRoot &&
          INITIAL_KESIAPAN_DATA.map((fakultas) => {
            const isOpen = expandedFaculties[fakultas.fakultasId];
            return (
              <div key={fakultas.fakultasId} className="divide-y divide-gray-100">
                <div
                  onClick={() =>
                    setExpandedFaculties((prev) => ({
                      ...prev,
                      [fakultas.fakultasId]: !prev[fakultas.fakultasId],
                    }))
                  }
                  className="pl-7 pr-4 py-2.5 bg-[#fafbfd] font-semibold text-gray-800 flex items-center gap-2 cursor-pointer hover:bg-gray-50"
                >
                  <span className="text-[11px]">{isOpen ? '▾' : '▸'}</span>
                  <span>{fakultas.fakultasNama}</span>
                </div>

                {isOpen &&
                  fakultas.prodiList.map((prodi) => {
                    const checked = selectedProdiIds.includes(prodi.id);
                    return (
                      <label
                        key={prodi.id}
                        className="pl-11 pr-4 py-2.5 bg-white hover:bg-sky-50/40 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span className="text-gray-700">{prodi.nama}</span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSelectedProdiIds((prev) =>
                              prev.includes(prodi.id)
                                ? prev.filter((id) => id !== prodi.id)
                                : [...prev, prodi.id]
                            )
                          }
                          className="w-4 h-4 accent-[#004b87] cursor-pointer"
                        />
                      </label>
                    );
                  })}
              </div>
            );
          })}
      </div>
    </div>
  </div>
);

export const SyaratPendaftaranSection = ({
  sectionRef,
  syaratSearch,
  setSyaratSearch,
  syaratKategori,
  setSyaratKategori,
  filteredSyarat,
  setSyaratList,
}) => (
  <div ref={sectionRef} className="space-y-3">
    <h2 className="text-[16px] font-bold text-[#00a65a] border-b-2 border-[#00a65a] pb-1.5">
      Syarat Pendaftaran
    </h2>

    <div className="bg-[#eef5fb] border border-[#d6e4f2] rounded-sm px-4 py-3 text-[12.5px] text-slate-600 leading-relaxed">
      Tentukan dokumen yang wajib diunggah oleh pendaftar. Pilih jenis persyaratan yang sesuai untuk setiap dokumen dan tandai dokumen wajib jika harus dipenuhi sebelum proses asesmen dapat dilanjutkan.
    </div>

    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
      <input
        type="text"
        placeholder="Cari syarat berkas"
        value={syaratSearch}
        onChange={(e) => setSyaratSearch(e.target.value)}
        className="border border-gray-300 rounded-sm px-3 py-1.5 text-[13px] w-full sm:w-[320px] outline-none focus:border-[#004b87]"
      />

      <div className="flex items-center gap-3 text-[13px]">
        <span className="text-[#337ab7] font-semibold">Kategori</span>
        <select
          value={syaratKategori}
          onChange={(e) => setSyaratKategori(e.target.value)}
          className="border border-gray-300 rounded-sm px-3 py-1.5 bg-white outline-none min-w-[190px]"
        >
          <option value="-- Pilih --">-- Pilih --</option>
          <option value="Wajib">Wajib</option>
          <option value="Administrasi">Administrasi</option>
          <option value="Daftar Ulang">Daftar Ulang</option>
          <option value="Uang Kuliah Tunggal">Uang Kuliah Tunggal</option>
        </select>
      </div>
    </div>

    <div className="overflow-x-auto max-h-[380px] overflow-y-auto border border-gray-200">
      <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
        <thead className="sticky top-0 z-10">
          <tr className="bg-[#004b87] text-white font-bold">
            <th rowSpan={2} className="py-2.5 px-3 w-[48px] text-center border-r border-white">No.</th>
            <th rowSpan={2} className="py-2.5 px-4 border-r border-white text-center">Nama Syarat</th>
            <th rowSpan={2} className="py-2.5 px-3 w-[70px] text-center border-r border-white">Wajib</th>
            <th colSpan={3} className="py-1.5 px-3 text-center border-b border-r border-white">
              Jenis Syarat
            </th>
            <th rowSpan={2} className="py-2.5 px-3 w-[130px] text-center">Pilihan Syarat</th>
          </tr>
          <tr className="bg-[#004b87] text-white font-bold text-[12px]">
            <th className="py-2 px-3 text-center border-r border-white">Administrasi</th>
            <th className="py-2 px-3 text-center border-r border-white">Daftar Ulang</th>
            <th className="py-2 px-3 text-center border-r border-white">Uang Kuliah Tunggal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {filteredSyarat.map((row) => {
            const toggleField = (field) => {
              setSyaratList((prev) =>
                prev.map((item) =>
                  item.id === row.id ? { ...item, [field]: !item[field] } : item
                )
              );
            };
            return (
              <tr key={row.id} className="bg-white hover:bg-gray-50/70">
                <td className="py-2.5 px-3 text-center border-r border-gray-200">{row.id}.</td>
                <td className="py-2.5 px-4 border-r border-gray-200 text-gray-800">{row.nama}</td>
                <td className="py-2.5 px-3 text-center border-r border-gray-200">
                  <input
                    type="checkbox"
                    checked={row.wajib}
                    onChange={() => toggleField('wajib')}
                    className="w-4 h-4 accent-[#004b87] cursor-pointer"
                  />
                </td>
                <td className="py-2.5 px-3 text-center border-r border-gray-200">
                  <input
                    type="checkbox"
                    checked={row.administrasi}
                    onChange={() => toggleField('administrasi')}
                    className="w-4 h-4 accent-[#004b87] cursor-pointer"
                  />
                </td>
                <td className="py-2.5 px-3 text-center border-r border-gray-200">
                  <input
                    type="checkbox"
                    checked={row.daftarUlang}
                    onChange={() => toggleField('daftarUlang')}
                    className="w-4 h-4 accent-[#004b87] cursor-pointer"
                  />
                </td>
                <td className="py-2.5 px-3 text-center border-r border-gray-200">
                  <input
                    type="checkbox"
                    checked={row.ukt}
                    onChange={() => toggleField('ukt')}
                    className="w-4 h-4 accent-[#004b87] cursor-pointer"
                  />
                </td>
                <td className="py-2.5 px-3 text-gray-600">{row.pilihan}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export const SeleksiPendaftaranSection = ({
  sectionRef,
  seleksiRows,
  setSeleksiRows,
  totalPersentase,
}) => (
  <div ref={sectionRef} className="space-y-3">
    <h2 className="text-[16px] font-bold text-[#00a65a] border-b-2 border-[#00a65a] pb-1.5">
      Seleksi Pendaftaran
    </h2>

    <div className="bg-[#eef5fb] border border-[#d6e4f2] rounded-sm px-4 py-3 text-[12.5px] text-slate-600">
      Tambahkan komponen seleksi dan tentukan bobot masing-masing hingga total persentase mencapai 100%.
    </div>

    <div className="overflow-x-auto border border-gray-200">
      <table className="w-full text-left text-[13px] border-collapse">
        <thead>
          <tr className="bg-[#004b87] text-white font-bold">
            <th className="py-2.5 px-3 w-[55px] border-r border-white">No.</th>
            <th className="py-2.5 px-3 border-r border-white">Nama Seleksi</th>
            <th className="py-2.5 px-3 w-[110px] border-r border-white">Urutan</th>
            <th className="py-2.5 px-3 w-[200px] border-r border-white">Persentase (%)</th>
            <th className="py-2.5 px-3 w-[70px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {seleksiRows.map((row, idx) => (
            <tr key={row.id} className="bg-white">
              <td className="py-2.5 px-3 border-r border-gray-200 text-center">{idx + 1}.</td>
              <td className="py-2 px-3 border-r border-gray-200">
                <select
                  value={row.namaSeleksi}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSeleksiRows((prev) =>
                      prev.map((r) => (r.id === row.id ? { ...r, namaSeleksi: val } : r))
                    );
                  }}
                  className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 bg-white outline-none"
                >
                  <option value="">-- Pilih Jenis Seleksi --</option>
                  <option value="Hafalan (Penguasaan Hafalan Al-Qur'an 30 Juz)">Hafalan (Penguasaan Hafalan Al-Qur&apos;an 30 Juz)</option>
                  <option value="Kelancaran (Keterampilan dalam Membaca Al-Qur'an)">Kelancaran (Keterampilan dalam Membaca Al-Qur&apos;an)</option>
                  <option value="Pemahaman Al-Qur'an">Pemahaman Al-Qur&apos;an</option>
                  <option value="Wawancara">Wawancara</option>
                  <option value="Tes Potensi Akademik">Tes Potensi Akademik</option>
                  <option value="Seleksi Hafidz">Seleksi Hafidz</option>
                </select>
              </td>
              <td className="py-2 px-3 border-r border-gray-200">
                <select
                  value={row.urutan}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setSeleksiRows((prev) =>
                      prev.map((r) => (r.id === row.id ? { ...r, urutan: val } : r))
                    );
                  }}
                  className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 bg-white outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </td>
              <td className="py-2 px-3 border-r border-gray-200">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={row.persentase}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSeleksiRows((prev) =>
                      prev.map((r) => (r.id === row.id ? { ...r, persentase: val } : r))
                    );
                  }}
                  className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 text-right bg-white outline-none"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (seleksiRows.length > 1) {
                      setSeleksiRows((prev) => prev.filter((r) => r.id !== row.id));
                    }
                  }}
                  className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
          <tr className="bg-white font-bold border-t border-gray-200">
            <td colSpan={3} className="py-2.5 px-4 text-gray-800 border-r border-gray-200">
              Total Persentase
            </td>
            <td
              className={`py-2.5 px-4 text-right border-r border-gray-200 ${
                totalPersentase === 100 ? 'text-[#00a65a]' : 'text-[#00a65a]'
              }`}
            >
              {totalPersentase}%
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>

    <button
      type="button"
      onClick={() =>
        setSeleksiRows((prev) => [
          ...prev,
          { id: Date.now(), namaSeleksi: '', urutan: prev.length + 1, persentase: 0 },
        ])
      }
      className="inline-flex items-center gap-1.5 border border-[#00a65a] text-[#00a65a] hover:bg-[#00a65a] hover:text-white px-3.5 py-1.5 rounded-sm text-[12.5px] font-semibold transition-colors cursor-pointer"
    >
      <span>+ Tambah Data</span>
    </button>
  </div>
);

