import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import BantuanBanner from "../../components/home/BantuanBanner";
import FieldForm from "../../components/formulir/FieldForm";
import { loginDenganPin } from "../../lib/pendaftaran";
import { useAuth } from "../../context/AuthContext";
import LupaIdPin from "../../pages/auth/LupaIdPin";

const KUNCI_INGAT = "pmb-ingat-id";

const kelasInput = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

export default function Masuk() {
  const navigate = useNavigate();
  const { loginSesi } = useAuth();

  const [id, setId] = useState(() => localStorage.getItem(KUNCI_INGAT) ?? "");
  const [pin, setPin] = useState("");
  const [ingat, setIngat] = useState(!!localStorage.getItem(KUNCI_INGAT));
  const [lihatPin, setLihatPin] = useState(false);
  const [errors, setErrors] = useState({});
  const [pesanUmum, setPesanUmum] = useState("");
  const [lupaTerbuka, setLupaTerbuka] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!id.trim()) err.id = "ID Pendaftar wajib diisi.";
    if (!pin.trim()) err.pin = "PIN wajib diisi.";
    setErrors(err);
    setPesanUmum("");
    if (Object.keys(err).length) return;

    const hasil = loginDenganPin(id.trim(), pin.trim());
    if (!hasil.ok) {
      setPesanUmum(hasil.pesan);
      return;
    }

    if (ingat) localStorage.setItem(KUNCI_INGAT, id.trim());
    else localStorage.removeItem(KUNCI_INGAT);

    loginSesi(hasil.user);
    navigate("/camaba/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Masuk Akun", active: true },
        ]}
      />

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Form masuk */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg">
          <div className="px-8 py-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Masuk Akun</h1>
            <p className="text-gray-600">
              Silakan masuk menggunakan ID Pendaftar dan PIN yang telah terdaftar.
            </p>
          </div>

          <form onSubmit={submit} noValidate className="px-8 py-6 space-y-6">
            <FieldForm
              label="ID Pendaftar"
              wajib
              keterangan="ID dikirim melalui WhatsApp dan email setelah pembayaran berhasil."
              error={errors.id}
            >
              <input
                value={id}
                onChange={(e) => {
                  setId(e.target.value);
                  setErrors((er) => ({ ...er, id: undefined }));
                }}
                inputMode="numeric"
                placeholder="Masukkan ID Pendaftar"
                className={kelasInput(errors.id)}
              />
            </FieldForm>

            <FieldForm
              label="PIN"
              wajib
              keterangan="PIN 6 digit dikirim melalui WhatsApp dan email."
              error={errors.pin}
            >
              <div className="relative">
                <input
                  type={lihatPin ? "text" : "password"}
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setErrors((er) => ({ ...er, pin: undefined }));
                  }}
                  placeholder="Masukkan PIN"
                  className={`${kelasInput(errors.pin)} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setLihatPin((v) => !v)}
                  aria-label={lihatPin ? "Sembunyikan PIN" : "Tampilkan PIN"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 text-sm"
                >
                  {lihatPin ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </FieldForm>

            <label className="flex items-center gap-3 text-sm text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={ingat}
                onChange={(e) => setIngat(e.target.checked)}
                className="w-4 h-4 accent-coklat-900"
              />
              Ingat Saya
            </label>

            {pesanUmum && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {pesanUmum}
              </p>
            )}

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
  type="button"
  onClick={() => setLupaTerbuka(true)}
  className="text-sm font-semibold text-coklat-900 underline"
>
  Lupa ID atau PIN ?
</button>

              <button
                type="submit"
                className="px-10 py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
              >
                Masuk
              </button>
            </div>
          </form>
        </div>

        {/* Belum punya akun */}
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Belum Punya Akun?</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Daftarkan diri kamu dengan memilih jalur seleksi yang telah dibuka dan ikuti
            tahapan pendaftaran yang telah disediakan.
          </p>
          <Link
            to="/jalur"
            className="inline-block px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>

      {lupaTerbuka && <LupaIdPin onTutup={() => setLupaTerbuka(false)} />}

      <BantuanBanner />
    </div>
  );
}