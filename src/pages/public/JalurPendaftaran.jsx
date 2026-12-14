import { useState } from "react";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import TataCara from "../../components/jalur/TataCara";
import KartuJalur from "../../components/jalur/KartuJalur";
import BantuanBanner from "../../components/home/BantuanBanner";
import { JALUR } from "../../mocks/jalur";
import { PROGRAM_STUDI } from "../../mocks/programStudi";

const JENJANG = ["D4", "S1", "Prof", "S2", "S3"];
const SISTEM = ["Reguler", "Karyawan"];

const kelasSelect =
  "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-700 bg-white focus:outline-none focus:border-gray-900";

export default function JalurPendaftaran() {
  const [jenjang, setJenjang] = useState("");
  const [prodi, setProdi] = useState("");
  const [sistem, setSistem] = useState("");

  // Program studi yang ditampilkan mengikuti jenjang yang dipilih
  const pilihanProdi = PROGRAM_STUDI.filter(
    (p) => !jenjang || p.jenis === jenjang
  );

  const hasil = JALUR.filter((j) => {
    const programJalur = PROGRAM_STUDI.find((p) => p.id === j.prodiId);
    const cocokJenjang = !jenjang || programJalur?.jenis === jenjang;
    const cocokProdi = !prodi || j.prodiId === Number(prodi);
    const cocokSistem = !sistem || j.sistem === sistem;
    return cocokJenjang && cocokProdi && cocokSistem;
  });

  const cariJalur = () => {
    document.getElementById("hasil-jalur")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: "Beranda", href: "/" },
          { label: "Jalur Pendaftaran", active: true },
        ]}
      />

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        {/* Kartu pencarian dan tata cara */}
        <div className="bg-white border border-gray-200 rounded-lg">
          <div className="px-8 pt-8 pb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Jalur Pendaftaran
            </h1>
            <p className="text-gray-600 mb-6">
              Temukan jalur pendaftaran sesuai dengan pilihan program studi yang diminati.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={jenjang}
                onChange={(e) => {
                  setJenjang(e.target.value);
                  setProdi("");
                }}
                className={kelasSelect}
              >
                <option value="">-- Pilih Jenjang --</option>
                {JENJANG.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </select>

              <select
                value={prodi}
                onChange={(e) => setProdi(e.target.value)}
                className={kelasSelect}
              >
                <option value="">-- Pilih Program Studi --</option>
                {pilihanProdi.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.jenis} - {p.nama}
                  </option>
                ))}
              </select>

              <select
                value={sistem}
                onChange={(e) => setSistem(e.target.value)}
                className={kelasSelect}
              >
                <option value="">-- Pilih Sistem Kuliah --</option>
                {SISTEM.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={cariJalur}
                className="py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
              >
                Cari Jalur Pendaftaran
              </button>
            </div>
          </div>

          <TataCara />
        </div>

        {/* Daftar jalur */}
        <div id="hasil-jalur" className="space-y-4">
          {hasil.length > 0 ? (
            hasil.map((jalur) => <KartuJalur key={jalur.id} jalur={jalur} />)
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-10 text-center text-gray-500">
              Tidak ada jalur pendaftaran yang sesuai dengan pilihan Anda.
            </div>
          )}
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}