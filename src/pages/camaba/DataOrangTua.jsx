import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import FieldForm from "../../components/formulir/FieldForm";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";

const STATUS_HIDUP = ["Masih hidup", "Almarhum"];
const KEKERABATAN = ["Kandung", "Tiri", "Angkat"];
const JENJANG = [
  "Tidak sekolah",
  "SD",
  "SMP",
  "SMA / SMK",
  "D1 / D2 / D3",
  "D4 / S1",
  "S2",
  "S3",
];
const PENGHASILAN = [
  "Kurang dari Rp 1.000.000",
  "Rp 1.000.000 - Rp 3.000.000",
  "Rp 3.000.001 - Rp 5.000.000",
  "Rp 5.000.001 - Rp 10.000.000",
  "Lebih dari Rp 10.000.000",
];

const KOSONG_ORTU = {
  nama: "",
  nik: "",
  status: "",
  kekerabatan: "",
  tempatLahir: "",
  tanggalLahir: "",
  jenjang: "",
  penghasilan: "",
  domisili: "",
  telepon: "",
  email: "",
};

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-white ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

// Validasi satu bagian (ayah atau ibu). Mengembalikan objek error.
const validasiOrtu = (d, label) => {
  const e = {};
  if (!d.nama.trim()) e.nama = `Nama ${label} wajib diisi.`;
  if (!/^\d{16}$/.test(d.nik)) e.nik = "NIK harus 16 digit angka.";
  if (!d.status) e.status = "Pilih status.";
  if (!d.kekerabatan) e.kekerabatan = "Pilih status kekerabatan.";
  if (!d.tempatLahir.trim()) e.tempatLahir = "Tempat lahir wajib diisi.";
  if (!d.tanggalLahir) e.tanggalLahir = "Tanggal lahir wajib diisi.";
  if (!d.jenjang) e.jenjang = "Pilih jenjang pendidikan.";
  if (!d.penghasilan) e.penghasilan = "Pilih penghasilan per bulan.";
  if (!d.domisili.trim()) e.domisili = "Domisili wajib diisi.";
  if (!/^0\d{9,12}$/.test(d.telepon)) e.telepon = "Nomor telepon harus diawali 0, 10 sampai 13 digit.";
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Format email tidak valid.";
  return e;
};

// Satu blok form, dipakai untuk ayah dan ibu
function BlokOrtu({ judul, prefix, data, errors, onChange, namaKeyLabel }) {
  const isi = (key) => ({
    name: `${prefix}.${key}`,
    value: data[key],
    onChange,
  });
  const err = (key) => errors[`${prefix}.${key}`];
  const terisi = Object.values(data).some((v) => v && v.trim?.() !== "");

  return (
    <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">{judul}</h3>
        <span
          className={`text-xs px-3 py-1 rounded-full ${
            terisi ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"
          }`}
        >
          {terisi ? "Sedang diisi" : "Belum diisi"}
        </span>
      </div>
      <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FieldForm label={`Nama ${namaKeyLabel}`} wajib error={err("nama")}>
          <input {...isi("nama")} placeholder={`Isi nama lengkap ${namaKeyLabel}`} className={kelasInput(err("nama"))} />
        </FieldForm>
        <FieldForm label="NIK" wajib keterangan="Maksimal 16 digit sesuai KTP." error={err("nik")}>
          <input
            {...isi("nik")}
            inputMode="numeric"
            maxLength={16}
            placeholder="Maksimal 16 digit"
            className={kelasInput(err("nik"))}
          />
        </FieldForm>

        <FieldForm label="Status" wajib error={err("status")}>
          <select {...isi("status")} className={kelasInput(err("status"))}>
            <option value="">Pilih status</option>
            {STATUS_HIDUP.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </FieldForm>
        <FieldForm label="Status kekerabatan" wajib error={err("kekerabatan")}>
          <select {...isi("kekerabatan")} className={kelasInput(err("kekerabatan"))}>
            <option value="">Pilih status kekerabatan</option>
            {KEKERABATAN.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </FieldForm>

        <FieldForm label="Tempat lahir" wajib error={err("tempatLahir")}>
          <input {...isi("tempatLahir")} placeholder="Isi tempat lahir" className={kelasInput(err("tempatLahir"))} />
        </FieldForm>
        <FieldForm label="Tanggal lahir" wajib error={err("tanggalLahir")}>
          <input {...isi("tanggalLahir")} type="date" className={kelasInput(err("tanggalLahir"))} />
        </FieldForm>

        <FieldForm label="Jenjang pendidikan" wajib error={err("jenjang")}>
          <select {...isi("jenjang")} className={kelasInput(err("jenjang"))}>
            <option value="">Pilih jenjang</option>
            {JENJANG.map((j) => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>
        </FieldForm>
        <FieldForm label="Penghasilan per bulan" wajib error={err("penghasilan")}>
          <select {...isi("penghasilan")} className={kelasInput(err("penghasilan"))}>
            <option value="">Pilih rentang</option>
            {PENGHASILAN.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </FieldForm>

        <FieldForm label="Domisili" wajib error={err("domisili")}>
          <input {...isi("domisili")} placeholder="Isi kota domisili" className={kelasInput(err("domisili"))} />
        </FieldForm>
        <FieldForm label="No. telepon" wajib error={err("telepon")}>
          <input
            {...isi("telepon")}
            inputMode="numeric"
            placeholder="Contoh: 0812xxxxxxxx"
            className={kelasInput(err("telepon"))}
          />
        </FieldForm>

        <div className="md:col-span-2">
          <FieldForm label="Email (jika ada)" error={err("email")}>
            <input {...isi("email")} type="email" placeholder="nama@email.com" className={kelasInput(err("email"))} />
          </FieldForm>
        </div>
      </div>
    </div>
  );
}

export default function DataOrangTua() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const [form, setForm] = useState({
    ayah: { ...KOSONG_ORTU, ...(draft?.orangTua?.ayah ?? {}) },
    ibu: { ...KOSONG_ORTU, ...(draft?.orangTua?.ibu ?? {}) },
  });
  const [errors, setErrors] = useState({});

  // Field diberi nama "ayah.nama", "ibu.nik", dan seterusnya
  const ubah = (e) => {
    const { name, value } = e.target;
    const [bagian, key] = name.split(".");
    setForm((s) => ({ ...s, [bagian]: { ...s[bagian], [key]: value } }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const simpan = (e) => {
    e.preventDefault();
    const ayah = validasiOrtu(form.ayah, "ayah");
    const ibu = validasiOrtu(form.ibu, "ibu");
    const err = {};
    Object.keys(ayah).forEach((k) => (err[`ayah.${k}`] = ayah[k]));
    Object.keys(ibu).forEach((k) => (err[`ibu.${k}`] = ibu[k]));
    setErrors(err);
    if (Object.keys(err).length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    simpanDraft({ orangTua: form });
    navigate("/camaba/asal-sekolah");
  };

  return (
    <KerangkaFormulir langkah={2} judul="Data Orang Tua">
      <form onSubmit={simpan} noValidate className="space-y-5">
        <BlokOrtu
          judul="Data ayah"
          prefix="ayah"
          data={form.ayah}
          errors={errors}
          onChange={ubah}
          namaKeyLabel="ayah"
        />
        <BlokOrtu
          judul="Data ibu"
          prefix="ibu"
          data={form.ibu}
          errors={errors}
          onChange={ubah}
          namaKeyLabel="ibu"
        />

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <Link
            to="/camaba/alamat-ktp"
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