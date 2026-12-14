import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import KerangkaFormulir from "../../components/camaba/KerangkaFormulir";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import {
  BERKAS_WAJIB,
  BERKAS_PENDUKUNG,
  TIPE_BERKAS,
  MAKS_UKURAN,
} from "../../mocks/berkas";

const formatUkuran = (byte) =>
  byte >= 1024 * 1024
    ? `${(byte / 1024 / 1024).toFixed(2)} MB`
    : `${Math.round(byte / 1024)} KB`;

function Badge({ wajib, terunggah }) {
  if (terunggah) {
    return <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700">Terunggah</span>;
  }
  if (wajib) {
    return <span className="text-xs px-3 py-1 rounded-full bg-orange-50 text-orange-600">Belum</span>;
  }
  return <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600">Opsional</span>;
}

export default function BerkasAdministrasi() {
  const navigate = useNavigate();
  const draft = bacaDraft();

  const [berkas, setBerkas] = useState(draft?.berkas ?? {});
  const [errors, setErrors] = useState({});
  const [pesanUmum, setPesanUmum] = useState("");

  const pilihFile = (id, file) => {
    if (!file) return;

    if (!TIPE_BERKAS.includes(file.type)) {
      setErrors((er) => ({ ...er, [id]: "Format harus JPG, JPEG, atau PDF." }));
      return;
    }
    if (file.size > MAKS_UKURAN) {
      setErrors((er) => ({ ...er, [id]: "Ukuran file maksimal 2 MB." }));
      return;
    }

    setBerkas((b) => ({ ...b, [id]: { nama: file.name, ukuran: file.size } }));
    setErrors((er) => ({ ...er, [id]: undefined }));
    setPesanUmum("");
  };

  const simpan = (e) => {
    e.preventDefault();
    const err = {};
    BERKAS_WAJIB.forEach((b) => {
      if (!berkas[b.id]) err[b.id] = "Berkas wajib belum diunggah.";
    });
    setErrors(err);

    if (Object.keys(err).length) {
      setPesanUmum("Lengkapi semua berkas wajib (bertanda *) sebelum melanjutkan.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Simpan nama dan ukuran saja. File asli perlu dikirim ke server nanti.
    simpanDraft({ berkas });
    navigate("/camaba/pengumpulan-data");
  };

  const baris = (b, wajib) => {
    const info = berkas[b.id];
    return (
      <tr key={b.id} id={`baris-${b.id}`} className="border-t border-gray-100 align-top">
        <td className="px-5 py-4 text-sm text-gray-800">
          {b.nama}
          {wajib && <span className="text-red-500 ml-0.5">*</span>}
          {errors[b.id] && <p className="text-xs text-red-600 mt-1">{errors[b.id]}</p>}
        </td>
        <td className="px-5 py-4 text-sm text-gray-700 break-all">
          {info ? (
            <span>
              {info.nama}
              <span className="block text-xs text-gray-500">{formatUkuran(info.ukuran)}</span>
            </span>
          ) : (
            "Belum ada dokumen"
          )}
        </td>
        <td className="px-5 py-4">
          <Badge wajib={wajib} terunggah={!!info} />
        </td>
        <td className="px-5 py-4">
          <input
            id={`berkas-${b.id}`}
            type="file"
            accept=".jpg,.jpeg,.pdf,image/jpeg,application/pdf"
            className="sr-only"
            onChange={(e) => {
              pilihFile(b.id, e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <label
            htmlFor={`berkas-${b.id}`}
            className="inline-block cursor-pointer text-center px-4 py-2 rounded-lg border border-coklat-900 text-coklat-900 text-sm font-medium hover:bg-coklat-50 whitespace-nowrap"
          >
            {info ? "Ganti file" : "Pilih file"}
          </label>
        </td>
      </tr>
    );
  };

  return (
    <KerangkaFormulir sidebarAktif={2} tanpaStepper judul="Berkas Administrasi">
      <p className="text-sm text-gray-600 -mt-4">
        Format JPG, JPEG, atau PDF dengan ukuran maksimal 2 MB per berkas.
      </p>

      <form onSubmit={simpan} noValidate className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-semibold tracking-wide text-gray-500 uppercase">
                <th className="px-5 py-4">Syarat</th>
                <th className="px-5 py-4">Dokumen</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-stone-50">
                <td colSpan={4} className="px-5 py-3 text-sm font-bold text-coklat-900">
                  Berkas wajib
                </td>
              </tr>
              {BERKAS_WAJIB.map((b) => baris(b, true))}

              <tr className="bg-stone-50">
                <td colSpan={4} className="px-5 py-3 text-sm font-bold text-coklat-900">
                  Berkas pendukung
                </td>
              </tr>
              {BERKAS_PENDUKUNG.map((b) => baris(b, false))}
            </tbody>
          </table>
        </div>

        {pesanUmum && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {pesanUmum}
          </p>
        )}

        <p className="text-sm text-gray-500">
          Syarat yang memiliki tanda bintang <span className="text-red-500">*</span> bersifat wajib.
        </p>

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
          <Link
  to="/camaba/riwayat-penyakit"
  className="text-center px-6 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold hover:bg-coklat-50"
>
  ← Sebelumnya: Riwayat Penyakit
</Link>
          <button
            type="submit"
            className="px-8 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            Simpan &amp; lanjut: Pengumpulan Data →
          </button>
        </div>
      </form>
    </KerangkaFormulir>
  );
}