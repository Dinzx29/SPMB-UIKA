import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import FieldForm from "../../components/formulir/FieldForm";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { PROGRAM_STUDI } from "../../mocks/programStudi";
import { JALUR } from "../../mocks/jalur";

const labelProdi = (p) => `${p.jenis} - ${p.nama} (${p.gelar})`;

const kelasSelect = (error) =>
  `w-full border rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none bg-white ${
    error ? "border-red-500" : "border-gray-300 focus:border-gray-900"
  }`;

export default function PilihanProdi() {
  const navigate = useNavigate();
  const draft = bacaDraft();

  // Pilihan 1 berasal dari pendaftaran awal dan tidak bisa diubah
  const jalur = JALUR.find((j) => j.id === draft?.jalurId);
  const jumlah = jalur?.jumlahPilihan ?? 1; 
  const prodi1Id = draft?.prodiId ?? Number(draft?.formulir?.prodi1);
  const prodi1 = PROGRAM_STUDI.find((p) => p.id === prodi1Id);

  const [pilihan2, setPilihan2] = useState(draft?.pilihanProdi?.pilihan2 ?? "");
  const [pilihan3, setPilihan3] = useState(draft?.pilihanProdi?.pilihan3 ?? "");
  const [errors, setErrors] = useState({});

  // Semua prodi kecuali pilihan 1, supaya tidak ada yang dobel
  const pilihanTersedia = PROGRAM_STUDI.filter((p) => p.id !== prodi1Id);

  const simpan = (e) => {
    e.preventDefault();
    const err = {};
    if (jumlah >= 2 && !pilihan2) err.pilihan2 = "Pilih program studi pilihan 2.";
    if (jumlah >= 3 && !pilihan3) err.pilihan3 = "Pilih program studi pilihan 3.";
    if (jumlah >= 3 && pilihan2 && pilihan2 === pilihan3) err.pilihan3 = "Pilihan 3 harus berbeda dengan pilihan 2.";
    setErrors(err);
    if (Object.keys(err).length) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    simpanDraft({
      pilihanProdi: {
        pilihan1: prodi1Id,
        pilihan2: Number(pilihan2),
        pilihan3: Number(pilihan3),
      },
    });
    navigate("/camaba/riwayat-penyakit");
  };

  return (
    <KerangkaFormulir langkah={4} judul="Pilihan Prodi">
      <form onSubmit={simpan} noValidate className="space-y-5">
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">Pilihan prodi</h3>
            <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">
              Pilihan 1 dari pendaftaran
            </span>
          </div>
          <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

          <div className="space-y-6">
            <div>
              <label className="block text-sm text-gray-900 mb-1.5">Pilihan 1</label>
              <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700">
                {prodi1 ? labelProdi(prodi1) : "Belum ada pilihan dari pendaftaran"}
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                Terisi sesuai pilihan saat pendaftaran awal dan tidak dapat diubah.
              </p>
            </div>

            <FieldForm label="Pilihan 2" wajib error={errors.pilihan2}>
              <select
                value={pilihan2}
                onChange={(e) => {
                  setPilihan2(e.target.value);
                  setErrors((er) => ({ ...er, pilihan2: undefined }));
                }}
                className={kelasSelect(errors.pilihan2)}
              >
                <option value="">Pilih program studi</option>
                {pilihanTersedia.map((p) => (
                  <option key={p.id} value={p.id}>{labelProdi(p)}</option>
                ))}
              </select>
            </FieldForm>

            <FieldForm label="Pilihan 3" wajib error={errors.pilihan3}>
              <select
                value={pilihan3}
                onChange={(e) => {
                  setPilihan3(e.target.value);
                  setErrors((er) => ({ ...er, pilihan3: undefined }));
                }}
                className={kelasSelect(errors.pilihan3)}
              >
                <option value="">Pilih program studi</option>
                {pilihanTersedia.map((p) => (
                  <option key={p.id} value={p.id}>{labelProdi(p)}</option>
                ))}
              </select>
            </FieldForm>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <Link
            to="/camaba/asal-sekolah"
            className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
          >
            ← Kembali
          </Link>
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            Simpan
          </button>
        </div>
      </form>
    </KerangkaFormulir>
  );
}