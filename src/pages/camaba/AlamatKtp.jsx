import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import FieldForm from "../../components/formulir/FieldForm";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";

const KOSONG = {
  alamat: "",
  rt: "",
  rw: "",
  kelurahan: "",
  kecamatan: "",
  kota: "",
  provinsi: "",
  kodePos: "",
};

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-white ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

export default function AlamatKtp() {
  const draft = bacaDraft();
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...KOSONG, ...(draft?.alamat ?? {}) });
  const [errors, setErrors] = useState({});
  const [tersimpan, setTersimpan] = useState(false);

  const terisi = Object.values(form).some((v) => v && v.trim?.() !== "");

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
    setTersimpan(false);
  };

  const simpan = (e) => {
  e.preventDefault();
  const err = {};
  if (!form.alamat.trim()) err.alamat = "Alamat lengkap wajib diisi.";
  if (!form.rt.trim()) err.rt = "RT wajib diisi.";
  if (!form.rw.trim()) err.rw = "RW wajib diisi.";
  if (!form.kelurahan.trim()) err.kelurahan = "Kelurahan / desa wajib diisi.";
  if (!form.kecamatan.trim()) err.kecamatan = "Kecamatan wajib diisi.";
  if (!form.kota.trim()) err.kota = "Kota / kabupaten wajib diisi.";
  if (!form.provinsi.trim()) err.provinsi = "Provinsi wajib diisi.";
  if (!/^\d{5}$/.test(form.kodePos)) err.kodePos = "Kode pos harus 5 digit.";
  setErrors(err);

  if (Object.keys(err).length) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  simpanDraft({ alamat: form });
  navigate("/camaba/data-orang-tua");
};

  return (
    <KerangkaFormulir langkah={1} judul="Alamat Sesuai KTP">
      <form onSubmit={simpan} noValidate className="space-y-5">
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">Alamat</h3>
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                terisi ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"
              }`}
            >
              {terisi ? "Sedang diisi" : "Belum diisi"}
            </span>
          </div>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

          <div className="space-y-5">
            <FieldForm label="Alamat lengkap" wajib error={errors.alamat}>
              <input
                name="alamat"
                value={form.alamat}
                onChange={ubah}
                placeholder="Nama jalan, gedung, nomor"
                className={kelasInput(errors.alamat)}
              />
            </FieldForm>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FieldForm label="RT" wajib error={errors.rt}>
                <input
                  name="rt"
                  inputMode="numeric"
                  value={form.rt}
                  onChange={ubah}
                  placeholder="Contoh: 001"
                  className={kelasInput(errors.rt)}
                />
              </FieldForm>
              <FieldForm label="RW" wajib error={errors.rw}>
                <input
                  name="rw"
                  inputMode="numeric"
                  value={form.rw}
                  onChange={ubah}
                  placeholder="Contoh: 002"
                  className={kelasInput(errors.rw)}
                />
              </FieldForm>

              <FieldForm label="Kelurahan / Desa" wajib error={errors.kelurahan}>
                <input
                  name="kelurahan"
                  value={form.kelurahan}
                  onChange={ubah}
                  placeholder="Isi kelurahan"
                  className={kelasInput(errors.kelurahan)}
                />
              </FieldForm>
              <FieldForm label="Kecamatan" wajib error={errors.kecamatan}>
                <input
                  name="kecamatan"
                  value={form.kecamatan}
                  onChange={ubah}
                  placeholder="Isi kecamatan"
                  className={kelasInput(errors.kecamatan)}
                />
              </FieldForm>

              <FieldForm label="Kota / Kabupaten" wajib error={errors.kota}>
                <input
                  name="kota"
                  value={form.kota}
                  onChange={ubah}
                  placeholder="Isi kota"
                  className={kelasInput(errors.kota)}
                />
              </FieldForm>
              <FieldForm label="Provinsi" wajib error={errors.provinsi}>
                <input
                  name="provinsi"
                  value={form.provinsi}
                  onChange={ubah}
                  placeholder="Isi provinsi"
                  className={kelasInput(errors.provinsi)}
                />
              </FieldForm>
            </div>

            <div className="md:w-1/2">
              <FieldForm label="Kode pos" wajib error={errors.kodePos}>
                <input
                  name="kodePos"
                  inputMode="numeric"
                  maxLength={5}
                  value={form.kodePos}
                  onChange={ubah}
                  placeholder="Isi kode pos"
                  className={kelasInput(errors.kodePos)}
                />
              </FieldForm>
            </div>
          </div>
        </div>

        {tersimpan && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
            Alamat berhasil disimpan. Langkah berikutnya, Data Orang Tua, akan segera tersedia.
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <Link
            to="/camaba/dashboard"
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