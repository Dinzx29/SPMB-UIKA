import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import { bacaDraft } from "../../lib/pendaftaran";
import { PROGRAM_STUDI } from "../../mocks/programStudi";
import { HASIL_SELEKSI } from "../../mocks/hasilSeleksi";

const KONFIG_STATUS = {
  diterima: { label: "Diterima", kelas: "bg-green-50 text-green-700" },
  tidak_diterima: { label: "Tidak diterima", kelas: "bg-red-50 text-red-700" },
  belum: { label: "Menunggu", kelas: "bg-gray-100 text-gray-600" },
};

const KONFIG_JADWAL = {
  selesai: "bg-green-50 text-green-700",
  akan_datang: "bg-orange-50 text-orange-600",
};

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

export default function HasilSeleksi() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const hasil = HASIL_SELEKSI;

  // Pilihan 1 dipakai sebagai prodi yang diterima
  const prodi = PROGRAM_STUDI.find((p) => p.id === draft?.pilihanProdi?.pilihan1);
  const namaProdi = prodi ? `${prodi.jenis} - ${prodi.nama} (${prodi.gelar})` : "-";

  const status = KONFIG_STATUS[hasil.status] ?? KONFIG_STATUS.belum;

  return (
    <KerangkaFormulir sidebarAktif={4} tanpaStepper judul="Hasil Seleksi">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kelulusan prodi */}
        <Kartu
          judul="Kelulusan prodi"
          badge={
            <span className={`text-xs px-3 py-1 rounded-full ${status.kelas}`}>{status.label}</span>
          }
        >
          <p className="text-sm text-gray-500">
            {hasil.status === "diterima" ? "Diterima di" : "Pilihan 1"}
          </p>
          <p className="text-lg font-bold text-gray-900 mt-1">{namaProdi}</p>
          {hasil.lulus && (
            <span className="inline-block mt-4 text-xs px-3 py-1 rounded-full bg-green-50 text-green-700">
              Lulus
            </span>
          )}
        </Kartu>

        {/* Jadwal seleksi */}
        <Kartu
          judul="Jadwal seleksi"
          badge={<span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">Hasil</span>}
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold tracking-wide text-gray-500 uppercase">
                <th className="pb-3">Tes</th>
                <th className="pb-3">Jadwal</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {hasil.jadwal.map((j) => (
                <tr key={j.id} className="border-t border-gray-100">
                  <td className="py-3 text-gray-800">{j.nama}</td>
                  <td className="py-3 text-gray-700">{j.tanggal}</td>
                  <td className="py-3">
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        KONFIG_JADWAL[j.status] ?? KONFIG_JADWAL.akan_datang
                      }`}
                    >
                      {j.status === "selesai" ? "Selesai" : "Akan datang"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Kartu>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
        <Link
          to="/camaba/pengumpulan-data"
          className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
        >
          ← Sebelumnya: Pengumpulan Data
        </Link>
        <button
          type="button"
          onClick={() => navigate("/camaba/daftar-ulang")}
          disabled={!hasil.lulus}
          className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Lanjut: Daftar Ulang →
        </button>
      </div>
    </KerangkaFormulir>
  );
}