import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import BantuanBanner from "../../components/home/BantuanBanner";
import { aktivasiAkun, bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { JALUR } from "../../mocks/jalur";
import { PROGRAM_STUDI } from "../../mocks/programStudi";

const METODE = [
  { kode: "tokopedia", nama: "Tokopedia", admin: 4000 },
  { kode: "shopee", nama: "Shopee", admin: 4000 },
  { kode: "muamalat", nama: "Bank Muamalat", admin: 4000 },
];

const formatRupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;

function Baris({ label, value, tebal = false }) {
  return (
    <div className="flex justify-between gap-4 py-2">
      <span className="text-gray-500 text-sm">{label}</span>
      <span className={`text-sm text-right ${tebal ? "font-semibold text-gray-900" : "text-gray-800"}`}>
        {value || "-"}
      </span>
    </div>
  );
}

export default function Pembayaran() {
  const draft = bacaDraft();
  const jalur = JALUR.find((j) => j.id === draft?.jalurId);
  const daftarPilihan = [
  draft?.pilihanProdi?.pilihan1 ?? draft?.prodiId,
  draft?.pilihanProdi?.pilihan2,
  draft?.pilihanProdi?.pilihan3,
]
  .map((id, i) => ({ nomor: i + 1, prodi: PROGRAM_STUDI.find((p) => p.id === id) }))
  .filter((x) => x.prodi);
  const f = draft?.formulir;

  const [metode, setMetode] = useState("");
  const [hasil, setHasil] = useState(null);

  if (!draft || draft.tahap < 2 || !jalur || !f) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Breadcrumb items={[{ label: "Beranda", href: "/" }, { label: "Pembayaran", active: true }]} />
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <p className="text-gray-600 mb-4">Isi formulir pendaftaran terlebih dahulu.</p>
          <Link to="/camaba/formulir" className="inline-block px-6 py-3 rounded-lg bg-coklat-900 text-white font-semibold">
            Ke Formulir
          </Link>
        </div>
      </div>
    );
  }

  const metodeTerpilih = METODE.find((m) => m.kode === metode);
  const totalAdmin = metodeTerpilih?.admin ?? 0;
  const total = jalur.biaya + totalAdmin;

  const bayar = () => {
    // Simulasi. Nanti diganti callback dari payment gateway.
    const r = aktivasiAkun();
    if (r.ok) {
      simpanDraft({ tahap: 3, metodeBayar: metode });
    }
    setHasil(r);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Konfirmasi Data", href: "/camaba/konfirmasi" },
          { label: "Pembayaran", active: true },
        ]}
      />

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Kolom kiri */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="px-8 pt-8 pb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Pilih Metode Pembayaran</h1>
            <p className="text-gray-600">Pilih metode pembayaran dan segera lakukan pembayaran biaya formulir.</p>
          </div>
          <div className="h-1.5 bg-gray-100">
            <div className="h-full w-5/6 bg-coklat-900" />
          </div>

          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Kamu Memilih Jalur Pendaftaran</h2>
            <div className="border border-coklat-900 bg-stone-100 rounded-lg px-5 py-4">
              <p className="font-semibold text-gray-900">{jalur.nama}</p>
              <p className="text-sm text-gray-600">{jalur.sistem}</p>
            </div>
          </div>

          <div className="px-8 py-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Pilih Metode Pembayaran</h2>
            <div className="space-y-4">
              {METODE.map((m) => (
                <label
                  key={m.kode}
                  className={`flex items-center justify-between gap-4 border rounded-lg px-5 py-4 cursor-pointer ${
                    metode === m.kode ? "border-coklat-900 bg-stone-50" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      name="metode"
                      value={m.kode}
                      checked={metode === m.kode}
                      onChange={(e) => setMetode(e.target.value)}
                      disabled={!!hasil?.ok}
                      className="w-5 h-5 accent-coklat-900"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">{m.nama}</p>
                      <p className="text-sm text-gray-500">Biaya admin {formatRupiah(m.admin)}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom kanan */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
  <h2 className="text-lg font-semibold text-gray-900 mb-3">Pilihan Program Studi</h2>
  {daftarPilihan.map(({ nomor, prodi }) => (
    <Baris
      key={nomor}
      label={`Pilihan ${nomor}`}
      value={`${prodi.jenis} - ${prodi.nama} (${prodi.gelar})`}
      tebal
    />
  ))}
</div>


          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Detail Pembayaran</h2>
            <Baris label="Biaya Formulir Pendaftaran" value={formatRupiah(jalur.biaya)} />
            <Baris label="Biaya Admin" value={formatRupiah(totalAdmin)} />
            <div className="border-t border-gray-200 mt-2 pt-2">
              <Baris label="Total Pembayaran" value={formatRupiah(total)} tebal />
            </div>

            {!hasil?.ok && (
              <button
                type="button"
                onClick={bayar}
                disabled={!metode}
                className="mt-5 w-full py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Bayar
              </button>
            )}

            {hasil?.ok && (
              <div className="mt-5 rounded-lg bg-green-50 border border-green-200 p-4 space-y-2">
                <p className="font-semibold text-green-800">Pembayaran berhasil, kamu sudah terdaftar.</p>
                <p className="text-sm text-gray-700">
                  PIN login sudah dikirim ke WhatsApp <span className="font-semibold">{f.hp}</span> dan
                  email <span className="font-semibold">{f.email}</span>. Gunakan PIN tersebut untuk masuk
                  melalui tombol Masuk di navbar.
                </p>
                <Link
                  to="/masuk"
                  className="inline-block mt-2 px-5 py-2.5 rounded-lg bg-coklat-900 text-white font-semibold text-sm"
                >
                  Ke Halaman Masuk
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}