import { Link } from "react-router-dom";

const MENU = [
  { label: "Biodata", to: "/camaba/dashboard" },
  { label: "Riwayat Penyakit", to: "/camaba/riwayat-penyakit" },
  { label: "Berkas Administrasi", to: "/camaba/berkas-administrasi" },
  { label: "Pengumpulan Data", to: "/camaba/pengumpulan-data" },
  { label: "Hasil Seleksi", to: "/camaba/hasil-seleksi" },
  { label: "Daftar Ulang", to: "/camaba/daftar-ulang" },
  { label: "Pengumuman Daftar Ulang", to: "/camaba/pengumuman-daftar-ulang" },
];

// aktif: indeks item yang sedang dibuka (0 = Biodata)
// Item sebelum aktif bertanda centang
export default function SidebarPendaftar({ aktif = 0 }) {
  return (
    <aside className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="bg-coklat-900 text-white font-semibold px-5 py-4">Langkah Pendaftaran</div>
      <ul className="p-3 space-y-1">
        {MENU.map((item, i) => {
          const selesai = i < aktif;
          const sedangDibuka = i === aktif;
          return (
            <li key={item.label}>
              <Link
                to={item.to}
                aria-current={sedangDibuka ? "page" : undefined}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                  sedangDibuka
                    ? "bg-coklat-900 text-white font-semibold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <span
                  className={`w-7 h-7 shrink-0 rounded-full border flex items-center justify-center text-xs ${
                    selesai
                      ? "bg-coklat-900 border-coklat-900 text-white"
                      : sedangDibuka
                      ? "bg-white text-coklat-900 border-white"
                      : "border-gray-300"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="flex-1">{item.label}</span>
                
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}