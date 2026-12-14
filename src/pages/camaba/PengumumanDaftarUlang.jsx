import { useState } from "react";
import { useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { PROGRAM_STUDI } from "../../mocks/programStudi";

// Format NIM: 2 digit tahun + 2 digit kode prodi + 4 digit nomor urut
const buatNim = (prodiId) => {
  const tahun = String(new Date().getFullYear()).slice(2);
  const kodeProdi = String(prodiId ?? 0).padStart(2, "0");
  const urut = String(Math.floor(1000 + Math.random() * 9000));
  return `${tahun}${kodeProdi}${urut}`;
};

export default function PengumumanDaftarUlang() {
  const navigate = useNavigate();
  const draft = bacaDraft();

  // Prodi yang diterima = pilihan 1
  const prodiId = draft?.pilihanProdi?.pilihan1;
  const prodi = PROGRAM_STUDI.find((p) => p.id === prodiId);

  // NIM dibuat sekali, lalu disimpan agar tidak berubah setelah refresh
  const [nim] = useState(() => {
    if (draft?.nim) return draft.nim;
    const baru = buatNim(prodiId);
    simpanDraft({ nim: baru, tahap: 6 });
    return baru;
  });

  return (
    <KerangkaFormulir sidebarAktif={6} tanpaStepper judul="Pengumuman Daftar Ulang">
      <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">Informasi NIM</h3>
          <span className="text-xs px-3 py-1 rounded-full bg-green-50 text-green-700">Terbit</span>
        </div>
        <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

        <p className="text-sm text-gray-600">
          NIM akan tampil setelah daftar ulang selesai dan dapat digunakan untuk masuk ke sistem akademik.
        </p>
        {prodi && (
          <p className="text-sm text-gray-600 mt-2">
            Program studi: <span className="font-semibold text-gray-900">{prodi.jenis} - {prodi.nama}</span>
          </p>
        )}
        <p className="text-3xl font-bold text-gray-900 mt-5 tracking-wide">{nim}</p>
      </div>

      <div>
        <button
          type="button"
          onClick={() => navigate("/camaba/daftar-ulang")}
          className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
        >
          ← Sebelumnya: Daftar Ulang
        </button>
      </div>
    </KerangkaFormulir>
  );
}