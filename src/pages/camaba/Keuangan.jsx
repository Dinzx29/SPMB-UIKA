import { useState } from "react";
import { Link } from "react-router-dom";
import { bacaDraft } from "../../lib/pendaftaran";
import { TAGIHAN_FORMULIR, TAGIHAN_LAIN } from "../../mocks/tagihan";

const formatRupiah = (n) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Keuangan() {
  const draft = bacaDraft();
  // Tagihan formulir dianggap lunas setelah pembayaran berhasil (tahap 3)
  const formulirLunas = (draft?.tahap ?? 0) >= 3;

  const daftar = [
    { ...TAGIHAN_FORMULIR, lunas: formulirLunas },
    ...TAGIHAN_LAIN.map((t) => ({ ...t, lunas: false })),
  ];

  const [dipilih, setDipilih] = useState([]);
  const [infoBanner, setInfoBanner] = useState(true);
  const [pesanVA, setPesanVA] = useState("");

  const belumLunas = daftar.filter((t) => !t.lunas);
  const totalBelumDibayar = belumLunas.reduce((s, t) => s + t.nominal, 0);
  const semuaDipilih = belumLunas.length > 0 && dipilih.length === belumLunas.length;

  const toggle = (id) =>
    setDipilih((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  const toggleSemua = () =>
    setDipilih(semuaDipilih ? [] : belumLunas.map((t) => t.id));

  const generateVA = () => {
    // Simulasi. Nanti diganti pemanggilan API payment gateway.
    setPesanVA(`Virtual account dibuat untuk ${dipilih.length} tagihan.`);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      {/* Breadcrumb */}
        <nav className="bg-coklat-900 text-white rounded-lg px-5 py-3 text-sm">
          <Link to="/camaba/dashboard" className="font-semibold hover:underline">Home</Link>
          <span className="mx-2">&gt;</span>
          <span>Riwayat Tagihan dan Pembayaran</span>
        </nav>

      <div className="bg-white border border-gray-200 rounded-xl px-6 py-6 space-y-6">
        <h1 className="text-lg font-bold text-gray-900 uppercase">Riwayat tagihan dan pembayaran</h1>

        {/* Info */}
        {infoBanner && (
          <div className="relative bg-amber-50 border border-amber-100 rounded-lg px-5 py-4">
            <button
              type="button"
              onClick={() => setInfoBanner(false)}
              aria-label="Tutup"
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>
            <p className="font-semibold text-gray-900">Pembayaran tagihan biaya kuliah</p>
            <ol className="list-decimal pl-6 mt-2 space-y-1 text-sm text-gray-700">
              <li>Pilih tagihan pendaftar yang akan dibayar.</li>
              <li>Untuk mencetak invoice, tekan tombol <span className="font-semibold">Generate VA</span>.</li>
              <li>Ikuti petunjuk yang tertera.</li>
            </ol>
          </div>
        )}

        {/* Tabel */}
        <div>
          <h2 className="text-base font-bold text-gray-800 uppercase mb-3">Tagihan pendaftar</h2>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-coklat-900 text-white">
                <tr>
                  <th className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={semuaDipilih}
                      onChange={toggleSemua}
                      disabled={belumLunas.length === 0}
                      aria-label="Pilih semua"
                      className="w-4 h-4 accent-white"
                    />
                  </th>
                  <th className="px-4 py-3 text-left">Tagihan</th>
                  <th className="px-4 py-3 text-center">Cicilan ke-</th>
                  <th className="px-4 py-3 text-left">Kelompok tagihan</th>
                  <th className="px-4 py-3 text-right">Nominal tagihan</th>
                  <th className="px-4 py-3 text-right">Nominal bayar</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {daftar.map((t, i) => (
                  <tr key={t.id} className={`border-t border-gray-200 ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                    <td className="px-4 py-3">
                      {!t.lunas && (
                        <input
                          type="checkbox"
                          checked={dipilih.includes(t.id)}
                          onChange={() => toggle(t.id)}
                          aria-label={`Pilih ${t.kode}`}
                          className="w-4 h-4 accent-coklat-900"
                        />
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-gray-900">{t.kode}</span>
                        {t.wajib && (
                          <span className="text-xs font-semibold text-white bg-amber-500 px-2 py-0.5 rounded">
                            Wajib
                          </span>
                        )}
                      </div>
                      <p className="text-gray-700">{t.nama}</p>
                    </td>
                    <td className="px-4 py-3 text-center">1</td>
                    <td className="px-4 py-3">Kuliah</td>
                    <td className="px-4 py-3 text-right">{formatRupiah(t.nominal)}</td>
                    <td className="px-4 py-3 text-right">{formatRupiah(t.lunas ? t.nominal : 0)}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-block text-xs font-bold text-white px-3 py-1 rounded ${
                          t.lunas ? "bg-green-500" : "bg-orange-400"
                        }`}
                      >
                        {t.lunas ? "LUNAS" : "BELUM LUNAS"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {t.lunas && (
                        <button
                          type="button"
                          className="px-4 py-1.5 rounded-lg bg-sky-600 text-white text-sm hover:bg-sky-700"
                        >
                          Detail
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                <tr className="bg-coklat-900 text-white font-semibold">
                  <td colSpan={6} className="px-4 py-3">Total tagihan belum dibayar</td>
                  <td colSpan={2} className="px-4 py-3 text-right">
                    {formatRupiah(totalBelumDibayar)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Aksi bawah */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            type="button"
            onClick={() => setPesanVA("Fitur voucher belum tersedia.")}
            className="px-5 py-3 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700"
          >
            Punya kode voucher?
          </button>

          <div className="flex flex-col items-end gap-2">
            {pesanVA && <p className="text-sm text-gray-700">{pesanVA}</p>}
            <button
              type="button"
              onClick={generateVA}
              disabled={dipilih.length === 0}
              className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              ✓ Generate VA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}