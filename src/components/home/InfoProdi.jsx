import { useState } from "react";
import { Link } from "react-router-dom";
import { JENIS_PROGRAM, PROGRAM_STUDI } from "../../mocks/programStudi";

const InfoProdi = () => {
  const [tab, setTab] = useState(JENIS_PROGRAM[0].kode);
  const daftar = PROGRAM_STUDI.filter((p) => p.jenis === tab);

  return (
    <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
      <h2 className="text-xl font-bold text-gray-900">Informasi Program Studi</h2>

      <div role="tablist" className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {JENIS_PROGRAM.map((j) => (
          <button
            key={j.kode}
            type="button"
            role="tab"
            aria-selected={tab === j.kode}
            onClick={() => setTab(j.kode)}
            className={`shrink-0 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
              tab === j.kode
                ? "border-coklat-800 bg-coklat-50 text-coklat-900"
                : "border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            {j.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {daftar.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada program studi di jenjang ini.</p>
        ) : (
          daftar.map((p) => {
            const sudahBuka = p.statusJalur.toLowerCase().includes("sudah");
            return (
              <div
                key={p.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 rounded-xl border border-gray-200"
              >
                <div>
                  <p className="font-semibold text-gray-900">
                    {p.jenis} - {p.nama} ({p.gelar})
                  </p>
                  <p className={`text-sm mt-1 ${sudahBuka ? "text-green-700" : "text-gray-500"}`}>
                    {p.statusJalur}
                  </p>
                </div>
                <Link
                  to={`/prodi/${p.id}`}
                  onClick={() => console.log("klik prodi", p.id)}
                  className="shrink-0 text-center px-5 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-sm hover:bg-coklat-50"
                >
                  Lihat Detail
                </Link>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default InfoProdi;