import { useState } from "react";
import { TATA_CARA } from "../../mocks/tataCara";

export default function TataCara() {
  const [terbuka, setTerbuka] = useState(false);

  return (
    <div className="border-t border-gray-200">
      <button
        type="button"
        onClick={() => setTerbuka((v) => !v)}
        aria-expanded={terbuka}
        className="w-full flex items-center justify-between px-8 py-5 text-left"
      >
        <span className="text-lg font-semibold text-gray-900">
          Tata Cara Pendaftaran Mahasiswa Baru
        </span>
        <span
          className={`text-gray-500 text-xl transition-transform ${
            terbuka ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>

      {terbuka && (
        <ol className="px-8 pb-6 pl-12 list-decimal space-y-4 text-gray-600">
          {TATA_CARA.map((langkah, i) => (
            <li key={i} className="pl-2">
              <p className="font-semibold text-gray-600">{langkah.judul}</p>
              <p className="mt-1">{langkah.deskripsi}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}