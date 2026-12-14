import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import FieldForm from "../../components/formulir/FieldForm";
import BantuanBanner from "../../components/home/BantuanBanner";
import { JALUR } from "../../mocks/jalur";
import { PROGRAM_STUDI } from "../../mocks/programStudi";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { useNavigate } from "react-router-dom";

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none ${
    error ? "border-red-500 focus:border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

const FORM_AWAL = {
  nama: "",
  jenisKelamin: "",
  hp: "",
  email: "",
  tanggalLahir: "",
  tempatLahir: "",
  kewarganegaraan: "Indonesia",
  nik: "",
  prodi1: "",
  prodi2: "",
  prodi3: "",
};

export default function Formulir() {
  const { state } = useLocation();
  const jalur = JALUR.find((j) => j.id === state?.jalurId);

  const draftAwal = bacaDraft();

const [form, setForm] = useState({
  ...FORM_AWAL,
  ...(draftAwal?.formulir ?? {}),
  prodi1: state?.prodiId
    ? String(state.prodiId)
    : draftAwal?.formulir?.prodi1 ?? "",
});
  const [errors, setErrors] = useState({});
  // di dalam komponen
const navigate = useNavigate();

  if (!jalur) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            { label: "Formulir Pendaftaran", active: true },
          ]}
        />
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <p className="text-gray-600 mb-4">Pilih jalur pendaftaran terlebih dahulu.</p>
          <Link
            to="/jalur"
            className="inline-block px-6 py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
          >
            Ke Jalur Pendaftaran
          </Link>
        </div>
      </div>
    );
  }

  // Pilihan prodi mengikuti jenjang jalur, misalnya S1
  const jumlahPilihan = jalur.jumlahPilihan ?? 1;
  const pilihanProdi = PROGRAM_STUDI.filter((p) => p.jenis === jalur.jenjang);

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validasi = () => {
    const e = {};
    if (!form.nama.trim()) e.nama = "Nama lengkap wajib diisi.";
    if (!form.jenisKelamin) e.jenisKelamin = "Pilih jenis kelamin.";
    if (!/^0\d{9,12}$/.test(form.hp)) e.hp = "Nomor HP harus diawali 0 dan terdiri dari 10 sampai 13 digit.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Format email tidak valid.";
    if (!form.tanggalLahir) e.tanggalLahir = "Tanggal lahir wajib diisi.";
    if (!form.tempatLahir.trim()) e.tempatLahir = "Tempat lahir wajib diisi.";
    if (!form.kewarganegaraan) e.kewarganegaraan = "Pilih kewarganegaraan.";
    if (!form.nik.trim()) e.nik = "NIK / No. KTP wajib diisi.";
    else if (form.nik.length > 32) e.nik = "Maksimal 32 karakter.";
    if (!form.prodi1) e.prodi1 = "Pilih program studi pilihan 1.";
if (jumlahPilihan >= 2 && !form.prodi2) e.prodi2 = "Pilih program studi pilihan 2.";
if (jumlahPilihan >= 3 && !form.prodi3) e.prodi3 = "Pilih program studi pilihan 3.";

const dipilih = [form.prodi1, form.prodi2, form.prodi3].slice(0, jumlahPilihan).filter(Boolean);
if (new Set(dipilih).size !== dipilih.length) {
  e.prodi2 = e.prodi2 ?? "Setiap pilihan program studi harus berbeda.";
}

    setErrors(e);
    return Object.keys(e).length === 0;
  };

 const handleSubmit = (e) => {
  e.preventDefault();
  if (!validasi()) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  simpanDraft({
    tahap: 2,
    jalurId: jalur.id,
    prodiId: Number(form.prodi1),
    email: form.email,
    formulir: form,
    pilihanProdi: {
      pilihan1: Number(form.prodi1),
      pilihan2: form.prodi2 ? Number(form.prodi2) : null,
      pilihan3: form.prodi3 ? Number(form.prodi3) : null,
    },
  });

  navigate("/camaba/konfirmasi");
};

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Formulir Pendaftaran", active: true },
        ]}
      />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          {/* Judul dan progres */}
          <div className="px-8 pt-8 pb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Formulir Pendaftaran</h1>
            <p className="text-gray-600">
              Lengkapi data pendaftaran untuk melanjutkan ke tahap selanjutnya.
            </p>
          </div>
          <div className="h-1.5 bg-gray-100">
            <div className="h-full w-1/2 bg-coklat-900" />
          </div>

           
            <form onSubmit={handleSubmit} noValidate>
              {/* Jalur yang dipilih */}
              <div className="px-8 py-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Kamu Memilih Jalur Pendaftaran
                </h2>
                <div className="flex items-center justify-between gap-4 border border-coklat-900 bg-stone-100 rounded-lg px-5 py-4">
                  <div>
                    <p className="font-semibold text-gray-900">{jalur.nama}</p>
                    <p className="text-sm text-gray-600">{jalur.sistem}</p>
                  </div>
                  <Link
                    to="/jalur"
                    className="shrink-0 text-sm font-semibold text-coklat-900 underline"
                  >
                    Pindah Jalur
                  </Link>
                </div>
              </div>

              {/* Informasi pribadi */}
              <div className="px-8 py-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">Informasi Pribadi</h2>
                <p className="text-gray-600 text-sm mb-6">
                  Jangan sampai kehabisan kuota! Sedikit lagi kamu akan terdaftar di perguruan tinggi impianmu.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                  <FieldForm
                    label="Nama Lengkap"
                    wajib
                    keterangan="Isi sesuai ijazah atau dokumen resmi."
                    error={errors.nama}
                  >
                    <input
                      name="nama"
                      value={form.nama}
                      onChange={ubah}
                      placeholder="Isi nama lengkap Anda"
                      className={kelasInput(errors.nama)}
                    />
                  </FieldForm>

                  <FieldForm
                    label="Jenis Kelamin"
                    wajib
                    keterangan="Pilih sesuai data diri Anda."
                    error={errors.jenisKelamin}
                  >
                    <div className="flex items-center gap-6 py-2">
                      {["Laki-Laki", "Perempuan"].map((j) => (
                        <label key={j} className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                          <input
                            type="radio"
                            name="jenisKelamin"
                            value={j}
                            checked={form.jenisKelamin === j}
                            onChange={ubah}
                            className="w-4 h-4 accent-coklat-900"
                          />
                          {j}
                        </label>
                      ))}
                    </div>
                  </FieldForm>

                  <FieldForm
                    label="No. HP"
                    wajib
                    keterangan="Gunakan nomor aktif, contoh 0812xxxxxxxx."
                    error={errors.hp}
                  >
                    <input
                      name="hp"
                      value={form.hp}
                      onChange={ubah}
                      inputMode="numeric"
                      placeholder="0812xxxxxxxx"
                      className={kelasInput(errors.hp)}
                    />
                  </FieldForm>

                  <FieldForm
                    label="Email"
                    wajib
                    keterangan="Gunakan email aktif untuk menerima informasi pendaftaran."
                    error={errors.email}
                  >
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={ubah}
                      placeholder="email@domain.com"
                      className={kelasInput(errors.email)}
                    />
                  </FieldForm>

                  <FieldForm
                    label="Tanggal Lahir"
                    wajib
                    keterangan="Sesuai akta kelahiran."
                    error={errors.tanggalLahir}
                  >
                    <input
                      name="tanggalLahir"
                      type="date"
                      value={form.tanggalLahir}
                      onChange={ubah}
                      className={kelasInput(errors.tanggalLahir)}
                    />
                  </FieldForm>

                  <FieldForm
                    label="Tempat Lahir"
                    wajib
                    keterangan="Isi sesuai ijazah terakhir atau akta kelahiran."
                    error={errors.tempatLahir}
                  >
                    <input
                      name="tempatLahir"
                      value={form.tempatLahir}
                      onChange={ubah}
                      placeholder="Isi sesuai ijazah terakhir / akta kelahiran"
                      className={kelasInput(errors.tempatLahir)}
                    />
                  </FieldForm>

                  <FieldForm
                    label="Kewarganegaraan"
                    wajib
                    keterangan="Pilih kewarganegaraan Anda."
                    error={errors.kewarganegaraan}
                  >
                    <select
                      name="kewarganegaraan"
                      value={form.kewarganegaraan}
                      onChange={ubah}
                      className={`${kelasInput(errors.kewarganegaraan)} bg-white`}
                    >
                      <option value="Indonesia">Indonesia</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </FieldForm>

                  <FieldForm
                    label="NIK / No. KTP"
                    wajib
                    keterangan="Maksimal 32 karakter."
                    error={errors.nik}
                  >
                    <input
                      name="nik"
                      value={form.nik}
                      onChange={ubah}
                      maxLength={32}
                      placeholder="Isi No. KTP Anda"
                      className={kelasInput(errors.nik)}
                    />
                  </FieldForm>
                </div>
              </div>

              {/* Pilihan program studi, jumlahnya mengikuti jalur */}
<div className="px-8 py-6 border-b border-gray-200">
  <h2 className="text-lg font-semibold text-gray-900 mb-1">Pilihan Program Studi</h2>
  <p className="text-gray-600 text-sm mb-6">
    Hanya menampilkan program studi sesuai jenjang jalur yang kamu pilih.
  </p>

  <div className="md:w-1/2 space-y-6">
    {Array.from({ length: jumlahPilihan }, (_, i) => {
      const nomor = i + 1;
      const key = `prodi${nomor}`;
      return (
        <FieldForm
          key={key}
          label={`Pilihan ${nomor}`}
          wajib
          keterangan={
            nomor === 1
              ? "Pilihan utama program studi."
              : `Pilihan ${nomor} wajib diisi dan harus berbeda dari pilihan lainnya.`
          }
          error={errors[key]}
        >
          <select
            name={key}
            value={form[key]}
            onChange={ubah}
            className={`${kelasInput(errors[key])} bg-white`}
          >
            <option value="">Pilih Program Studi</option>
            {pilihanProdi.map((p) => (
              <option key={p.id} value={p.id}>
                {p.jenis} - {p.nama} ({p.gelar})
              </option>
            ))}
          </select>
        </FieldForm>
      );
    })}
  </div>
</div>

              {/* Tombol lanjut */}
              <div className="px-8 py-6 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800 flex items-center gap-2"
                >
                  Lanjutkan Mendaftar <span>→</span>
                </button>
              </div>
            </form>
          
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}