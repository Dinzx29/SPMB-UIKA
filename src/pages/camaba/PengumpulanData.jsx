import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { PROGRAM_STUDI } from "../../mocks/programStudi";
import { BERKAS_WAJIB } from "../../mocks/berkas";

const labelProdi = (p) => (p ? `${p.jenis} - ${p.nama} (${p.gelar})` : "-");

function Ringkasan({ label, value }) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm text-gray-700">{label}</p>
      <div className="w-full border border-gray-200 bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-800">
        {value || "-"}
      </div>
    </div>
  );
}

export default function PengumpulanData() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const f = draft?.formulir ?? {};
  const pilihan = draft?.pilihanProdi ?? {};

  const prodi1 = PROGRAM_STUDI.find((p) => p.id === pilihan.pilihan1);
  const prodi2 = PROGRAM_STUDI.find((p) => p.id === pilihan.pilihan2);
  const prodi3 = PROGRAM_STUDI.find((p) => p.id === pilihan.pilihan3);

  const berkasLengkap = BERKAS_WAJIB.every((b) => draft?.berkas?.[b.id]);
  const biodataLengkap = !!draft?.biodata;

  const [setuju, setSetuju] = useState(false);
  const [modalTerbuka, setModalTerbuka] = useState(false);
  const [final, setFinal] = useState(!!draft?.finalisasi);

  const konfirmasi = () => {
    simpanDraft({ finalisasi: true, tahap: 4 });
    setFinal(true);
    setModalTerbuka(false);
    navigate("/camaba/hasil-seleksi");
  };

  const lanjut = () => navigate("/camaba/hasil-seleksi");

  return (
    <KerangkaFormulir sidebarAktif={3} tanpaStepper judul="Pengumpulan Data">
      <p className="text-sm text-gray-600 -mt-4">
        Tinjau data di bawah ini. Setelah difinalisasi, data tidak dapat diubah.
      </p>

      {/* Ringkasan */}
      <div className="bg-white border border-gray-200 rounded-xl px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold tracking-wide text-coklat-900 uppercase">Ringkasan data</h3>
          <span
            className={`text-xs px-3 py-1 rounded-full ${
              biodataLengkap ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-600"
            }`}
          >
            {biodataLengkap ? "Biodata lengkap" : "Biodata belum lengkap"}
          </span>
        </div>
        <div className="h-0.5 bg-green-500 -mt-2 mb-5" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Ringkasan label="Nama lengkap" value={f.nama} />
{[prodi1, prodi2, prodi3].map(
  (p, i) => p && <Ringkasan key={i} label={`Pilihan ${i + 1}`} value={labelProdi(p)} />
)}
          <div className="md:col-span-2">
            <Ringkasan
              label="Status berkas wajib"
              value={berkasLengkap ? "Terunggah lengkap" : "Belum lengkap"}
            />
          </div>
        </div>
      </div>

      {/* Persetujuan */}
      <div className="bg-white border border-gray-200 rounded-xl px-6 py-5 space-y-5">
        {!berkasLengkap && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            Berkas wajib belum lengkap. Lengkapi di halaman Berkas Administrasi sebelum finalisasi.
          </p>
        )}

        <p className="text-sm text-gray-600">
          Pastikan data sudah benar. Setelah difinalisasi, perubahan data tidak dapat dilakukan dan
          pendaftaran dapat dibatalkan.
        </p>

        <label className="flex items-start gap-3 cursor-pointer text-sm text-gray-800">
          <input
            type="checkbox"
            checked={setuju}
            onChange={(e) => setSetuju(e.target.checked)}
            disabled={final}
            className="mt-0.5 w-4 h-4 accent-coklat-900"
          />
          Saya menyetujui bahwa data yang telah dimasukkan adalah benar dan dapat dipertanggungjawabkan.
        </label>

        <div className="flex justify-end">
          {final ? (
            <span className="px-6 py-2.5 rounded-lg bg-green-100 text-green-700 text-sm font-semibold">
              Data sudah difinalisasi
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setModalTerbuka(true)}
              disabled={!setuju || !berkasLengkap || !biodataLengkap}
              className="px-6 py-2.5 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Setuju
            </button>
          )}
        </div>
      </div>

      {/* Navigasi */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
        <Link
          to="/camaba/berkas-administrasi"
          className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
        >
          ← Sebelumnya: Berkas Administrasi
        </Link>
        <button
          type="button"
          onClick={lanjut}
          disabled={!final}
          className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Lanjut: Hasil Seleksi →
        </button>
      </div>

      {/* Modal konfirmasi */}
      {modalTerbuka && (
        <div className="fixed inset-0 z-50 bg-gray-900/40 flex items-center justify-center px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 space-y-4">
            <h4 className="text-lg font-bold text-gray-900">Konfirmasi pengumpulan data</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Setelah difinalisasi, semua data tidak dapat diubah kembali dan dianggap sebagai data yang benar.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalTerbuka(false)}
                className="px-6 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={konfirmasi}
                className="px-6 py-2.5 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </KerangkaFormulir>
  );
}