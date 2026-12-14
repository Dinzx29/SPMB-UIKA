import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import BantuanBanner from "../../components/home/BantuanBanner";
import { bacaDraft, simpanDraft } from "../../lib/pendaftaran";
import { JALUR } from "../../mocks/jalur";
import { PROGRAM_STUDI } from "../../mocks/programStudi";

const NEGARA = { Indonesia: "IDN - Indonesia", Lainnya: "Lainnya" };

function Baris({ label, value }) {
  return (
    <div className="grid grid-cols-[180px_1fr] gap-4 py-3">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-900 break-words">{value || "-"}</span>
    </div>
  );
}

export default function Konfirmasi() {
  const navigate = useNavigate();
  const draft = bacaDraft();
  const [setuju, setSetuju] = useState(false);

  const jalur = JALUR.find((j) => j.id === draft?.jalurId);
  const f = draft?.formulir;

  if (!draft || !f || !jalur) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            { label: "Konfirmasi Data", active: true },
          ]}
        />
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <p className="text-gray-600 mb-4">Isi formulir pendaftaran terlebih dahulu.</p>
          <Link
            to="/camaba/formulir"
            className="inline-block px-6 py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
          >
            Ke Formulir
          </Link>
        </div>
      </div>
    );
  }

  const daftarPilihan = [
  draft.pilihanProdi?.pilihan1 ?? draft.prodiId,
  draft.pilihanProdi?.pilihan2,
  draft.pilihanProdi?.pilihan3,
]
  .map((id, i) => ({ nomor: i + 1, prodi: PROGRAM_STUDI.find((p) => p.id === id) }))
  .filter((x) => x.prodi);

  const lanjutkan = () => {
    simpanDraft({ tahap: 2, konfirmasi: true });
    navigate("/camaba/pembayaran");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Formulir Pendaftaran", href: "/camaba/formulir" },
          { label: "Konfirmasi Data", active: true },
        ]}
      />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="px-8 pt-8 pb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Konfirmasi Data Pendaftaran</h1>
            <p className="text-gray-600">
              Silakan periksa kembali data pendaftaran yang sudah kamu masukkan, pastikan data yang kamu inputkan sudah benar.
            </p>
          </div>
          <div className="h-1.5 bg-gray-100">
            <div className="h-full w-2/3 bg-coklat-900" />
          </div>

          {/* Jalur */}
          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Kamu Memilih Jalur Pendaftaran</h2>
            <div className="border border-coklat-900 bg-stone-100 rounded-lg px-5 py-4">
              <p className="font-semibold text-gray-900">{jalur.nama}</p>
              <p className="text-sm text-gray-600">{jalur.sistem}</p>
            </div>
          </div>

          {/* Informasi pribadi */}
          <div className="px-8 py-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Informasi Pribadi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 divide-y md:divide-y-0">
              <div>
                <Baris label="Nama Lengkap" value={f.nama} />
                <Baris label="No Handphone" value={f.hp} />
                <Baris label="Tanggal Lahir" value={f.tanggalLahir} />
                <Baris label="Kewarganegaraan" value={NEGARA[f.kewarganegaraan]} />
              </div>
              <div>
                <Baris label="Email" value={f.email} />
                <Baris label="Tempat Lahir" value={f.tempatLahir} />
                <Baris label="Jenis Kelamin" value={f.jenisKelamin} />
                <Baris label="NIK / No. KTP" value={f.nik} />
              </div>
            </div>
          </div>

          {/* Pilihan prodi */}
<div className="px-8 py-6 border-b border-gray-200">
  <h2 className="text-lg font-semibold text-gray-900 mb-2">Pilihan Program Studi</h2>
  {daftarPilihan.map(({ nomor, prodi }) => (
    <Baris
      key={nomor}
      label={`Pilihan ${nomor}`}
      value={`${prodi.jenis} - ${prodi.nama} (${prodi.gelar})`}
    />
  ))}
</div>

          {/* Persetujuan dan tombol */}
          <div className="px-8 py-6">
            <label className="flex items-start gap-3 cursor-pointer text-gray-800">
              <input
                type="checkbox"
                checked={setuju}
                onChange={(e) => setSetuju(e.target.checked)}
                className="mt-1 w-5 h-5 accent-coklat-900"
              />
              <span>
                Saya menyetujui bahwa data yang telah dimasukkan adalah benar dan dapat dipertanggungjawabkan.
              </span>
            </label>

            <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
              <Link
                to="/camaba/formulir"
                state={{ jalurId: draft.jalurId, prodiId: draft.prodiId }}
                className="px-8 py-3 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-center hover:bg-coklat-50"
              >
                Ubah Data
              </Link>
              <button
                type="button"
                onClick={lanjutkan}
                disabled={!setuju}
                className="px-8 py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Lanjutkan Mendaftar <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}