import { Link } from "react-router-dom";

const LANGKAH = [
  { label: "Identitas Anda", to: "/camaba/dashboard" },
  { label: "Alamat Sesuai KTP", to: "/camaba/alamat-ktp" },
  { label: "Data Orang Tua", to: "/camaba/data-orang-tua" },
  { label: "Asal Sekolah", to: "/camaba/asal-sekolah" },
  { label: "Pilihan Prodi", to: "/camaba/pilihan-prodi" },
];

// langkah: indeks langkah yang sedang dibuka (0 = Identitas Anda)
// Langkah sebelumnya bertanda centang. Semua langkah bisa diklik untuk diedit.
export default function Stepper({ langkah = 0 }) {
  return (
    <nav aria-label="Langkah pengisian data" className="relative flex justify-between px-2">
      <div className="absolute top-[18px] left-[10%] right-[10%] h-0.5 bg-gray-300" />
      {LANGKAH.map((item, i) => {
        const selesai = i < langkah;
        const aktif = i === langkah;
        return (
          <Link
            key={item.label}
            to={item.to}
            aria-current={aktif ? "step" : undefined}
            className="relative z-10 w-1/5 flex flex-col items-center text-center group"
          >
            <span
              className={`w-9 h-9 rounded-full border-2 flex items-center justify-center text-sm font-semibold transition-colors ${
                selesai
                  ? "bg-coklat-900 border-coklat-900 text-white"
                  : aktif
                  ? "bg-white border-orange-400 text-gray-900"
                  : "bg-white border-gray-300 text-gray-500 group-hover:border-gray-500"
              }`}
            >
              {i + 1}
            </span>
            <span
              className={`mt-2 text-xs ${
                aktif ? "text-gray-900 font-medium" : "text-gray-500 group-hover:text-gray-900"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}