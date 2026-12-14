import { useState } from "react";
import { cariAkunByEmail, kirimIdPin } from "../../lib/pendaftaran";
import { JALUR } from "../../mocks/jalur";

const PESAN_TIDAK_TERDAFTAR =
  "Email belum terdaftar. Periksa kembali email yang kamu gunakan saat mendaftar.";

export default function LupaIdPin({ onTutup }) {
  const [tahap, setTahap] = useState("email"); // email | pilih | terkirim
  const [email, setEmail] = useState("");
  const [daftar, setDaftar] = useState([]);
  const [pilihJalur, setPilihJalur] = useState(null);
  const [error, setError] = useState("");

  const lanjutkan = (e) => {
    e.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Format email tidak valid.");
      return;
    }

    const hasil = cariAkunByEmail(email.trim());
    if (!hasil.ok) {
      setError(PESAN_TIDAK_TERDAFTAR);
      return;
    }

    const daftarJalur = hasil.daftar
      .map((d) => ({ jalurId: d.jalurId, jalur: JALUR.find((j) => j.id === d.jalurId) }))
      .filter((x) => x.jalur);

    if (daftarJalur.length === 0) {
      setError(PESAN_TIDAK_TERDAFTAR);
      return;
    }

    setDaftar(daftarJalur);
    setPilihJalur(daftarJalur.length === 1 ? daftarJalur[0].jalurId : null);
    setTahap("pilih");
  };

  const kirim = () => {
    setError("");
    if (pilihJalur == null) {
      setError("Pilih jalur pendaftaran terlebih dahulu.");
      return;
    }
    const hasil = kirimIdPin(email.trim(), pilihJalur);
    if (!hasil.ok) {
      setError(hasil.pesan);
      return;
    }
    setTahap("terkirim");
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-900/40 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-bold text-gray-900">Lupa ID atau PIN</h2>
          <button
            type="button"
            onClick={onTutup}
            aria-label="Tutup"
            className="text-gray-400 hover:text-gray-700 text-lg leading-none"
          >
            ✕
          </button>
        </div>

        {/* Tahap 1: isi email */}
        {tahap === "email" && (
          <form onSubmit={lanjutkan} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm text-gray-900">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Masukkan email yang kamu daftarkan"
                className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none ${
                  error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
                }`}
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onTutup}
                className="px-5 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
              >
                Lanjutkan
              </button>
            </div>
          </form>
        )}

        {/* Tahap 2: pilih jalur */}
        {tahap === "pilih" && (
          <div className="space-y-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              Email ini terdaftar di{" "}
              <span className="font-semibold">{daftar.length} Jalur Pendaftaran</span>.
              <br />
              Silakan pilih jalur pendaftaran yang sesuai untuk mengirim ID dan PIN Anda.
            </p>

            <div className="space-y-3">
              {daftar.map(({ jalurId, jalur }) => (
                <label
                  key={jalurId}
                  className={`flex items-start gap-3 border rounded-lg px-4 py-3 cursor-pointer ${
                    pilihJalur === jalurId
                      ? "border-coklat-900 bg-stone-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <input
                    type="radio"
                    name="jalur"
                    value={jalurId}
                    checked={pilihJalur === jalurId}
                    onChange={() => {
                      setPilihJalur(jalurId);
                      setError("");
                    }}
                    className="mt-1 w-4 h-4 accent-coklat-900"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{jalur.nama}</p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      {jalur.periode} • {jalur.gelombang} • {jalur.sistem}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <div className="flex justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setTahap("email");
                  setError("");
                }}
                className="px-5 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={kirim}
                className="px-6 py-2.5 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
              >
                Kirim ID &amp; PIN
              </button>
            </div>
          </div>
        )}

        {/* Tahap 3: terkirim */}
        {tahap === "terkirim" && (
          <div className="space-y-4">
            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <p className="font-semibold text-green-800">ID dan PIN sudah dikirim</p>
              <p className="text-sm text-gray-700 mt-1">
                Silakan cek kotak masuk email <span className="font-semibold">{email.trim()}</span>.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onTutup}
                className="px-6 py-2.5 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
              >
                Kembali ke Masuk
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}