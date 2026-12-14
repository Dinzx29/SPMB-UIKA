import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import FieldForm from "../../components/formulir/FieldForm";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";

// Contoh data. Nanti bisa diganti dari database wilayah atau data sekolah resmi.
const PROVINSI = ["Jawa Barat", "DKI Jakarta", "Banten", "Jawa Tengah", "Jawa Timur"];
const KOTA = ["Kota Bogor", "Kabupaten Bogor", "Kota Depok", "Kota Bekasi", "Kota Jakarta Selatan"];
const JENIS_SEKOLAH = ["SMA", "SMK", "MA", "Paket C", "Lainnya"];
const DAFTAR_SEKOLAH = [
  "SMA Negeri 1 Bogor",
  "SMA Negeri 2 Bogor",
  "SMK Negeri 1 Bogor",
  "MA Negeri 1 Bogor",
];

const KOSONG = {
  nisn: "",
  provinsi: "",
  kota: "",
  jenisSekolah: "",
  namaSekolah: "",
  sekolahBaru: "",
  alamatSekolahBaru: "",
  namaPesantren: "",
  lamaPesantren: "",
  alamatPesantren: "",
};

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-white ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

export default function AsalSekolah() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const [form, setForm] = useState({ ...KOSONG, ...(draft?.asalSekolah ?? {}) });
  const [errors, setErrors] = useState({});
  const [tambahSekolah, setTambahSekolah] = useState(false);

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const simpan = (e) => {
    e.preventDefault();
    const err = {};
    if (!/^\d{10}$/.test(form.nisn)) err.nisn = "NISN harus 10 digit angka.";
    if (!form.provinsi) err.provinsi = "Pilih provinsi.";
    if (!form.kota) err.kota = "Pilih kota / kabupaten.";
    if (!form.jenisSekolah) err.jenisSekolah = "Pilih jenis sekolah.";

    if (tambahSekolah) {
      if (!form.sekolahBaru.trim()) err.sekolahBaru = "Nama sekolah baru wajib diisi.";
      if (!form.alamatSekolahBaru.trim()) err.alamatSekolahBaru = "Alamat sekolah wajib diisi.";
    } else if (!form.namaSekolah.trim()) {
      err.namaSekolah = "Pilih atau ketik nama sekolah.";
    }

    setErrors(err);
    if (Object.keys(err).length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    simpanDraft({ asalSekolah: form });
    navigate("/camaba/pilihan-prodi");
  };

  return (
    <KerangkaFormulir langkah={3} judul="Asal Sekolah">
      <form onSubmit={simpan} noValidate className="space-y-5">
        {/* Data sekolah */}
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">Data sekolah</h3>
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                form.nisn || form.namaSekolah
                  ? "bg-green-50 text-green-700"
                  : "bg-orange-50 text-orange-600"
              }`}
            >
              {form.nisn || form.namaSekolah ? "Sedang diisi" : "Belum diisi"}
            </span>
          </div>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FieldForm label="NISN" wajib error={errors.nisn}>
              <input
                name="nisn"
                inputMode="numeric"
                maxLength={10}
                value={form.nisn}
                onChange={ubah}
                placeholder="Isi NISN"
                className={kelasInput(errors.nisn)}
              />
            </FieldForm>

            <FieldForm label="Provinsi" wajib error={errors.provinsi}>
              <select name="provinsi" value={form.provinsi} onChange={ubah} className={kelasInput(errors.provinsi)}>
                <option value="">Pilih provinsi</option>
                {PROVINSI.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </FieldForm>

            <FieldForm label="Kota / Kabupaten" wajib error={errors.kota}>
              <select name="kota" value={form.kota} onChange={ubah} className={kelasInput(errors.kota)}>
                <option value="">Pilih kota/kabupaten</option>
                {KOTA.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </FieldForm>

            <FieldForm label="Jenis sekolah" wajib error={errors.jenisSekolah}>
              <select name="jenisSekolah" value={form.jenisSekolah} onChange={ubah} className={kelasInput(errors.jenisSekolah)}>
                <option value="">Pilih jenis sekolah</option>
                {JENIS_SEKOLAH.map((j) => (
                  <option key={j} value={j}>{j}</option>
                ))}
              </select>
            </FieldForm>
          </div>

          <div className="mt-5">
            <FieldForm label="NPSN / Nama sekolah" wajib error={errors.namaSekolah}>
              <input
                name="namaSekolah"
                list="daftar-sekolah"
                value={form.namaSekolah}
                onChange={ubah}
                disabled={tambahSekolah}
                placeholder="Ketik nama atau NPSN sekolah"
                className={`${kelasInput(errors.namaSekolah)} disabled:bg-gray-100`}
              />
            </FieldForm>
            <datalist id="daftar-sekolah">
              {DAFTAR_SEKOLAH.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            <p className="text-xs text-gray-500 mt-2">
              Jika data sekolah tidak ditemukan, silakan klik <span className="font-semibold">+ Tambah Sekolah</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setTambahSekolah((v) => !v)}
            className="mt-4 px-4 py-2 rounded-lg border border-coklat-900 text-coklat-900 text-sm font-semibold hover:bg-coklat-50"
          >
            {tambahSekolah ? "Batal tambah sekolah" : "+ Tambah Sekolah"}
          </button>

          {tambahSekolah && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 p-5 border border-dashed border-gray-300 rounded-lg">
              <FieldForm label="Nama sekolah baru" wajib error={errors.sekolahBaru}>
                <input
                  name="sekolahBaru"
                  value={form.sekolahBaru}
                  onChange={ubah}
                  placeholder="Isi nama sekolah"
                  className={kelasInput(errors.sekolahBaru)}
                />
              </FieldForm>
              <FieldForm label="Alamat sekolah" wajib error={errors.alamatSekolahBaru}>
                <input
                  name="alamatSekolahBaru"
                  value={form.alamatSekolahBaru}
                  onChange={ubah}
                  placeholder="Isi alamat sekolah"
                  className={kelasInput(errors.alamatSekolahBaru)}
                />
              </FieldForm>
            </div>
          )}
        </div>

        {/* Pesantren (opsional) */}
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">Pesantren</h3>
            <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">
              Isi jika pernah menempuh pesantren
            </span>
          </div>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FieldForm label="Nama pesantren">
              <input name="namaPesantren" value={form.namaPesantren} onChange={ubah} placeholder="Isi nama pesantren" className={kelasInput()} />
            </FieldForm>
            <FieldForm label="Lama di pesantren (tahun)">
              <input name="lamaPesantren" inputMode="numeric" value={form.lamaPesantren} onChange={ubah} placeholder="Contoh: 3" className={kelasInput()} />
            </FieldForm>
          </div>
          <div className="mt-5">
            <FieldForm label="Alamat pesantren">
              <input name="alamatPesantren" value={form.alamatPesantren} onChange={ubah} placeholder="Isi alamat pesantren" className={kelasInput()} />
            </FieldForm>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <Link
            to="/camaba/data-orang-tua"
            className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
          >
            ← Kembali
          </Link>
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            Simpan &amp; lanjut →
          </button>
        </div>
      </form>
    </KerangkaFormulir>
  );
}