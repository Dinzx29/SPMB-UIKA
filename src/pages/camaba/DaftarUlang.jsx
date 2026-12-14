import { useState } from "react";
import { useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { TAGIHAN_DAFTAR_ULANG, MERCHANT, TIPE_BUKTI, MAKS_BUKTI } from "../../mocks/daftarUlang";

const formatRupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;

const buatNomorVA = () => String(Math.floor(1000000000 + Math.random() * 9000000000));

function Kartu({ judul, badge, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">{judul}</h3>
        {badge}
      </div>
      <div className="h-0.5 bg-green-500 -mt-2 mb-5" />
      {children}
    </div>
  );
}

export default function DaftarUlang() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const awal = draft?.daftarUlang ?? {};

  const [merchant, setMerchant] = useState(awal.merchant ?? "");
  const [noVA, setNoVA] = useState(awal.noVA ?? "");
  const [bukti, setBukti] = useState(awal.bukti ?? null);
  const [pesan, setPesan] = useState("");
  const [errorMerchant, setErrorMerchant] = useState("");

  const lunas = !!bukti;

  const generateVA = () => {
    if (!merchant) {
      setErrorMerchant("Pilih merchant terlebih dahulu.");
      return;
    }
    const va = buatNomorVA();
    setNoVA(va);
    setErrorMerchant("");
    simpanDraft({ daftarUlang: { ...awal, merchant, noVA: va, bukti } });
  };

  const pilihBukti = (file) => {
    if (!file) return;
    if (!TIPE_BUKTI.includes(file.type)) {
      setPesan("Format bukti harus JPG, JPEG, atau PDF.");
      return;
    }
    if (file.size > MAKS_BUKTI) {
      setPesan("Ukuran bukti maksimal 2 MB.");
      return;
    }
    const info = { nama: file.name, ukuran: file.size };
    setBukti(info);
    setPesan("");
    simpanDraft({ daftarUlang: { ...awal, merchant, noVA, bukti: info } });
  };

  const lanjut = () => {
    if (!lunas) {
      setPesan("Unggah bukti pembayaran terlebih dahulu.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    simpanDraft({ daftarUlang: { ...awal, merchant, noVA, bukti }, tahap: 5 });
    navigate("/camaba/pengumuman-daftar-ulang");
  };

  return (
    <KerangkaFormulir sidebarAktif={5} tanpaStepper judul="Daftar Ulang">
      {pesan && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{pesan}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tagihan */}
        <Kartu
          judul="Tagihan daftar ulang"
          badge={
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                lunas ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"
              }`}
            >
              {lunas ? "Lunas" : "Belum lunas"}
            </span>
          }
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold tracking-wide text-gray-500 uppercase">
                <th className="pb-3">Tagihan</th>
                <th className="pb-3">Nominal</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100">
                <td className="py-3 text-gray-800">{TAGIHAN_DAFTAR_ULANG.nama}</td>
                <td className="py-3 text-gray-700">{formatRupiah(TAGIHAN_DAFTAR_ULANG.nominal)}</td>
                <td className="py-3">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      lunas ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"
                    }`}
                  >
                    {lunas ? "Lunas" : "Belum lunas"}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-6 space-y-3">
            <label className="block text-sm text-gray-900">Metode pembayaran</label>
            <select
              value={merchant}
              onChange={(e) => {
                setMerchant(e.target.value);
                setErrorMerchant("");
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:border-gray-900"
            >
              <option value="">Pilih merchant</option>
              {MERCHANT.map((m) => (
                <option key={m.kode} value={m.kode}>{m.nama}</option>
              ))}
            </select>
            {errorMerchant && <p className="text-xs text-red-600">{errorMerchant}</p>}

            <button
              type="button"
              onClick={generateVA}
              className="px-6 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
            >
              Generate VA
            </button>

            <p className="text-sm text-gray-600">
              Nomor VA: <span className="font-semibold text-gray-900">{noVA || "[KODE VA]"}</span>
            </p>
          </div>
        </Kartu>

        {/* Upload bukti */}
        <Kartu
          judul="Upload bukti"
          badge={
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                lunas ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"
              }`}
            >
              {lunas ? "Sudah diunggah" : "Belum diunggah"}
            </span>
          }
        >
          <p className="text-sm text-gray-600 mb-4">
            Unggah bukti pembayaran. Berkas lain mengikuti kebijakan perguruan tinggi.
          </p>

          <input
            id="bukti-daftar-ulang"
            type="file"
            accept=".jpg,.jpeg,.pdf,image/jpeg,application/pdf"
            className="sr-only"
            onChange={(e) => {
              pilihBukti(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <label
            htmlFor="bukti-daftar-ulang"
            className="inline-block cursor-pointer px-5 py-2.5 rounded-lg border border-coklat-900 text-coklat-900 text-sm font-medium hover:bg-coklat-50"
          >
            {bukti ? "Ganti file" : "Pilih file"}
          </label>

          {bukti && (
            <p className="text-sm text-gray-700 mt-4 break-all">
              {bukti.nama}
              <span className="block text-xs text-gray-500">
                {(bukti.ukuran / 1024 / 1024).toFixed(2)} MB
              </span>
            </p>
          )}
        </Kartu>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/camaba/hasil-seleksi")}
          className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
        >
          ← Sebelumnya: Hasil Seleksi
        </button>
        <button
          type="button"
          onClick={lanjut}
          className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
        >
          Simpan &amp; lanjut: Pengumuman →
        </button>
      </div>
    </KerangkaFormulir>
  );
}