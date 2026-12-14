import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import BantuanBanner from "../../components/home/BantuanBanner";
import { JALUR } from "../../mocks/jalur";
import { PROGRAM_STUDI } from "../../mocks/programStudi";
import { simpanDraft } from "../../lib/pendaftaran";

const formatRupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;

function Baris({ label, value, sorot = false }) {
  return (
    <div className="flex justify-between gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className="text-gray-500">{label}</span>
      <span
        className={`text-right ${
          sorot ? "text-orange-500 font-semibold" : "text-gray-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function JalurDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prodiId, setProdiId] = useState("");

  const jalur = JALUR.find((j) => String(j.id) === id);

  if (!jalur) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            { label: "Jalur Pendaftaran", href: "/jalur" },
            { label: "Tidak ditemukan", active: true },
          ]}
        />
        <div className="max-w-6xl mx-auto px-6 py-16 text-center text-gray-500">
          Jalur pendaftaran tidak ditemukan.
        </div>
      </div>
    );
  }

  const dibuka = jalur.status === "dibuka";
  // Pilihan prodi mengikuti jenjang jalur, misalnya S1
  const pilihanProdi = PROGRAM_STUDI.filter((p) => p.jenis === jalur.jenjang);

  const lanjutkan = () => {
  simpanDraft({ tahap: 1, jalurId: jalur.id, prodiId: Number(prodiId) });
  navigate("/camaba/formulir", {
    state: { jalurId: jalur.id, prodiId: Number(prodiId) },
  });
};

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Jalur Pendaftaran", href: "/jalur" },
          { label: jalur.nama, active: true },
        ]}
      />

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Kolom kiri: detail jalur */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg relative">
          <span
            className={`absolute top-0 left-0 px-4 py-1 rounded-tl-lg rounded-br-lg text-sm font-semibold text-white ${
              dibuka ? "bg-green-500" : "bg-gray-400"
            }`}
          >
            {dibuka ? "Dibuka" : "Ditutup"}
          </span>

          <div className="px-8 pt-12 pb-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">{jalur.nama}</h1>
          </div>

          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Detail Jalur Pendaftaran
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
              <div>
                <Baris label="Periode" value={jalur.periode} />
                <Baris
                  label="Masa Pendaftaran"
                  value={`${jalur.mulai} - ${jalur.selesai}`}
                />
                <Baris label="Jenjang" value={jalur.jenjang} />
              </div>
              <div>
                <Baris label="Sistem Kuliah" value={jalur.sistem} />
                <Baris label="Gelombang" value={jalur.gelombang} />
                <Baris
                  label="Biaya Daftar"
                  value={formatRupiah(jalur.biaya)}
                  sorot
                />
              </div>
            </div>
          </div>

          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Persyaratan Administrasi
            </h2>
            <p className="text-gray-600 mb-3">
              Silakan siapkan beberapa informasi dan dokumen berikut untuk
              mempercepat proses pendaftaran.
            </p>
            <ul className="list-disc pl-6 space-y-1 text-gray-600">
              {jalur.persyaratan.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="px-8 py-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Jadwal Seleksi
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300 text-sm text-gray-700">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-3 w-16">No</th>
                    <th className="border border-gray-300 px-4 py-3">Tanggal Seleksi</th>
                    <th className="border border-gray-300 px-4 py-3">Seleksi</th>
                    <th className="border border-gray-300 px-4 py-3">Program Studi</th>
                  </tr>
                </thead>
                <tbody>
                  {jalur.jadwalSeleksi.map((j, i) => (
                    <tr key={i} className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 text-center">{i + 1}</td>
                      <td className="border border-gray-300 px-4 py-3">{j.tanggal}</td>
                      <td className="border border-gray-300 px-4 py-3">{j.seleksi}</td>
                      <td className="border border-gray-300 px-4 py-3">{j.prodi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Kolom kanan: pilih prodi dan lanjut */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Pilihan Program Studi
          </h2>
          <p className="text-gray-600 text-sm mb-5">
            Silakan pilih program studi yang kamu minati untuk melanjutkan proses
            pendaftaran.
          </p>

          <select
            value={prodiId}
            onChange={(e) => setProdiId(e.target.value)}
            disabled={!dibuka}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 bg-white focus:outline-none focus:border-gray-900 disabled:bg-gray-100"
          >
            <option value="">Pilih Program Studi</option>
            {pilihanProdi.map((p) => (
              <option key={p.id} value={p.id}>
                {p.jenis} - {p.nama}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={lanjutkan}
            disabled={!dibuka || !prodiId}
            className="mt-5 w-full py-3 rounded-lg font-semibold bg-coklat-900 text-white hover:bg-coklat-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Lanjutkan Mendaftar →
          </button>
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}