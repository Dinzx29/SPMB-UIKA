import { Link } from "react-router-dom";
import { FAKULTAS } from "../../mocks/fakultas";

export default function ProgramStudiPendaftar() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
      {/* Breadcrumb */}
      <nav className="bg-coklat-900 text-white rounded-lg px-5 py-3 text-sm">
        <Link to="/camaba/dashboard" className="font-semibold hover:underline">Home</Link>
        <span className="mx-2">&gt;</span>
        <span>Program Studi</span>
      </nav>

      <div className="bg-white border border-gray-200 rounded-xl px-8 py-8 space-y-10">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Program Studi</h1>
          <p className="text-sm text-gray-500 mt-1">
            Apa saja pilihan Program Studi di Universitas Ibn Khaldun
          </p>
        </div>

        {FAKULTAS.map((f) => (
          <section key={f.nama}>
            <h2 className="text-base font-bold text-gray-800 uppercase mb-4">{f.nama}</h2>
            <ul className="divide-y divide-gray-100">
              {f.prodi.map((p) => (
                <li key={p.nama} className="flex justify-between gap-6 py-3 text-sm text-gray-800">
                  <span>{p.nama}</span>
                  <span className="text-gray-600 text-right shrink-0">{p.jenjang}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}