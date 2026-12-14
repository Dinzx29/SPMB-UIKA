import { useState } from "react";
import BantuanBanner from "../../components/home/BantuanBanner";
import { useAuth } from "../../context/AuthContext";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import fotoGedung from "../../assets/img/gedung.png";
import { Link, useNavigate } from "react-router-dom";
import Stepper from "../../components/camaba/Stepper";
import SidebarPendaftar from "../../components/camaba/SidebarPendaftar";


const AGAMA = ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu", "Lainnya"];
const UKURAN_JAS = ["S", "M", "L", "XL", "XXL"];

const formatTanggal = (iso) => {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];
  return `${Number(d)} ${bulan[Number(m) - 1]} ${y}`;
};

const KUNCI_KOSONG = {
  beratBadan: "",
  tinggiBadan: "",
  suku: "",
  agama: "",
  kebutuhanKhusus: "",
  ukuranJas: "",
  noKK: "",
  pekerjaan: "",
  instansi: "",
};

function FieldTerkunci({ label, value }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm text-gray-700">{label}</label>
      <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700">
        {value || "-"}
      </div>
    </div>
  );
}

function FieldIsi({ label, wajib = false, error, children }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm text-gray-700">
        {label}
        {wajib && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-white ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

function Seksi({ judul, opsional = false, diambilDariDaftar = false, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">{judul}</h2>
        {diambilDariDaftar && (
          <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">
            Diambil dari data pendaftaran
          </span>
        )}
        {opsional && (
          <span className="text-xs px-3 py-1 rounded-full bg-orange-50 text-orange-600">
            Opsional
          </span>
        )}
      </div>
      <div className="h-0.5 bg-green-500 -mt-2 mb-5" />
      {children}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const draft = bacaDraft();
  const f = draft?.formulir ?? {};

  const [form, setForm] = useState({ ...KUNCI_KOSONG, ...(draft?.biodata ?? {}) });
  const [errors, setErrors] = useState({});
  const [tersimpan, setTersimpan] = useState(false);

  const nama = f.nama || user?.nama || "Pendaftar";

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
    setTersimpan(false);
  };

  const simpan = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.beratBadan) err.beratBadan = "Berat badan wajib diisi.";
    if (!form.tinggiBadan) err.tinggiBadan = "Tinggi badan wajib diisi.";
    if (!form.kebutuhanKhusus) err.kebutuhanKhusus = "Pilih salah satu.";
    if (!form.ukuranJas) err.ukuranJas = "Pilih ukuran jas almamater.";
    if (!form.noKK) err.noKK = "Nomor Kartu Keluarga wajib diisi.";
    setErrors(err);
    if (Object.keys(err).length) return;

    simpanDraft({ biodata: form });
navigate("/camaba/alamat-ktp");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Banner, sama dengan beranda publik */}
      <section className="relative h-56 md:h-64 overflow-hidden">
  <img src={fotoGedung} alt="" className="absolute inset-0 w-full h-full object-cover" />
  <div className="absolute inset-0 bg-gradient-to-r from-[#2b1a08]/95 via-[#4a2e10]/85 to-[#6b4418]/60" />
  <div className="relative max-w-6xl mx-auto px-6 h-full flex flex-col justify-center text-white">
    <h1 className="text-3xl md:text-4xl font-bold mb-3">Selamat datang, {nama}</h1>
    <p className="text-white/90 max-w-2xl leading-relaxed">
      Terima kasih telah mendaftar di Universitas Ibn Khaldun. Silakan lengkapi biodata dan
      berkas administrasi sesuai tahapan yang tersedia agar proses seleksi dapat berjalan
      dengan lancar.
    </p>
  </div>
</section>

      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
        {/* Sidebar langkah */}
        <SidebarPendaftar aktif={0} />

        <div className="space-y-6">
          {/* Breadcrumb */}
          <nav className="bg-coklat-900 text-white rounded-lg px-5 py-3 text-sm">
  <Link to="/" className="hover:underline">Home</Link>
  <span className="mx-2">&gt;</span>
  <span>Biodata</span>
  <span className="mx-2">&gt;</span>
  <span className="font-semibold">Identitas Anda</span>
</nav>

          {/* Stepper */}
          <Stepper langkah={0} />
         

          <h2 className="text-2xl font-bold text-gray-900">Identitas Anda</h2>

          <form onSubmit={simpan} noValidate className="space-y-5">
            <Seksi judul="Umum" diambilDariDaftar>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldTerkunci label="Nama lengkap" value={f.nama} />
                <FieldTerkunci label="Jenis kelamin" value={f.jenisKelamin} />
                <FieldTerkunci label="Tempat lahir" value={f.tempatLahir} />
                <FieldTerkunci label="Tanggal lahir" value={formatTanggal(f.tanggalLahir)} />
                <FieldTerkunci
                  label="Kewarganegaraan"
                  value={f.kewarganegaraan === "Indonesia" ? "Indonesia" : f.kewarganegaraan}
                />
                <FieldIsi label="Agama">
                  <select name="agama" value={form.agama} onChange={ubah} className={kelasInput()}>
                    <option value="">Pilih agama</option>
                    {AGAMA.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </FieldIsi>
                <FieldIsi label="Berat badan (kg)" wajib error={errors.beratBadan}>
                  <input
                    name="beratBadan"
                    inputMode="numeric"
                    value={form.beratBadan}
                    onChange={ubah}
                    placeholder="Contoh: 60"
                    className={kelasInput(errors.beratBadan)}
                  />
                </FieldIsi>
                <FieldIsi label="Tinggi badan (cm)" wajib error={errors.tinggiBadan}>
                  <input
                    name="tinggiBadan"
                    inputMode="numeric"
                    value={form.tinggiBadan}
                    onChange={ubah}
                    placeholder="Contoh: 170"
                    className={kelasInput(errors.tinggiBadan)}
                  />
                </FieldIsi>
                <FieldIsi label="Suku">
                  <input
                    name="suku"
                    value={form.suku}
                    onChange={ubah}
                    placeholder="Isi suku"
                    className={kelasInput()}
                  />
                </FieldIsi>
                <FieldIsi
                  label="Apakah Anda memiliki kebutuhan khusus?"
                  wajib
                  error={errors.kebutuhanKhusus}
                >
                  <select
                    name="kebutuhanKhusus"
                    value={form.kebutuhanKhusus}
                    onChange={ubah}
                    className={kelasInput(errors.kebutuhanKhusus)}
                  >
                    <option value="">Pilih</option>
                    <option value="Tidak">Tidak</option>
                    <option value="Ya">Ya</option>
                  </select>
                </FieldIsi>
              </div>
              <div className="mt-5">
                <FieldIsi label="Ukuran jas almamater" wajib error={errors.ukuranJas}>
                  <select
                    name="ukuranJas"
                    value={form.ukuranJas}
                    onChange={ubah}
                    className={kelasInput(errors.ukuranJas)}
                  >
                    <option value="">Pilih ukuran</option>
                    {UKURAN_JAS.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </FieldIsi>
              </div>
            </Seksi>

            <Seksi judul="Kontak" diambilDariDaftar>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldTerkunci label="No. HP" value={f.hp} />
                <FieldTerkunci label="Email" value={f.email} />
              </div>
            </Seksi>

            <Seksi judul="Administrasi" diambilDariDaftar>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldTerkunci label="NIK / No. KTP" value={f.nik} />
                <FieldIsi label="No. Kartu Keluarga" wajib error={errors.noKK}>
                  <input
                    name="noKK"
                    inputMode="numeric"
                    value={form.noKK}
                    onChange={ubah}
                    placeholder="Isi nomor KK"
                    className={kelasInput(errors.noKK)}
                  />
                </FieldIsi>
              </div>
            </Seksi>

            <Seksi judul="Pekerjaan" opsional>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FieldIsi label="Pekerjaan">
                  <input
                    name="pekerjaan"
                    value={form.pekerjaan}
                    onChange={ubah}
                    placeholder="Isi pekerjaan"
                    className={kelasInput()}
                  />
                </FieldIsi>
                <FieldIsi label="Nama instansi pekerjaan">
                  <input
                    name="instansi"
                    value={form.instansi}
                    onChange={ubah}
                    placeholder="Isi jika Anda bekerja"
                    className={kelasInput()}
                  />
                </FieldIsi>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Isi nama instansi hanya jika pekerjaan Anda "Bekerja". Kedua field ini tidak wajib diisi.
              </p>
            </Seksi>

            {/* Catatan data terkunci */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-orange-50 border border-orange-200 rounded-xl px-5 py-4">
              <p className="text-sm text-gray-800">
                Data yang sudah terisi dari pendaftaran tidak dapat diubah. Untuk perubahan, hubungi admin.
              </p>
              <a
                href="https://wa.me/628111945590"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 text-center px-4 py-2 rounded-lg border border-coklat-900 text-coklat-900 text-sm font-semibold hover:bg-white"
              >
                Hubungi Admin
              </a>
            </div>

            {tersimpan && (
              <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                Biodata berhasil disimpan. Langkah berikutnya, Alamat Sesuai KTP, akan segera tersedia.
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
              >
                Simpan &amp; lanjut →
              </button>
            </div>
          </form>
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}