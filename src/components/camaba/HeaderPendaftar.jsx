import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { bacaDraft } from "../../lib/pendaftaran";
import logoUika from "../../assets/img/Logo.jpg";
import PanelProfil from "./PanelProfil";

const MENU = [
  { to: "/camaba/dashboard", label: "Pendaftaran" },
  { to: "/camaba/keuangan", label: "Keuangan" },
  
];

const MENU_INFORMASI = [
  { to: "/camaba/program-studi", label: "Program Studi" },
  { to: "/camaba/pengumuman", label: "Pengumuman" },
  { to: "/camaba/informasi-pendaftaran", label: "Informasi Pendaftaran" },
];



// Inisial dari nama lengkap, maksimal dua huruf
const getInisial = (nama = "") =>
  nama
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join("") || "?";

const linkMenu = ({ isActive }) =>
  `flex items-center gap-1 text-sm font-medium pb-1 border-b-2 transition-colors ${
    isActive
      ? "border-coklat-900 text-coklat-900"
      : "border-transparent text-gray-600 hover:text-gray-900"
  }`;

export default function HeaderPendaftar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuAkun, setMenuAkun] = useState(false);
  const [menuInformasi, setMenuInformasi] = useState(false);

  // Nama lengkap dari formulir, bukan email
  const nama = bacaDraft()?.formulir?.nama || user?.nama || "Pendaftar";

  const handleKeluar = () => {
    setMenuAkun(false);
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200">
      <div className="w-full h-20 px-6 flex items-center justify-between gap-6">
        {/* Identitas */}
        <Link to="/camaba/dashboard" className="flex items-center gap-3 min-w-0">
          <img src={logoUika} alt="Logo UIKA" className="w-12 h-12 object-contain shrink-0" />
          <div className="leading-tight min-w-0">
            <p className="text-xs text-gray-500 truncate">Seleksi Penerimaan Mahasiswa Baru</p>
            <p className="text-base font-bold text-coklat-900 truncate">Universitas Ibn Khaldun</p>
          </div>
        </Link>

        {/* Menu (desktop) */}
        <nav className="hidden lg:flex items-center gap-10">
          {MENU.map((m) => (
            
            
  <NavLink key={m.label} to={m.to} className={linkMenu}>
    {m.label}
  </NavLink>

          ))}
          <div className="relative">
  <button
    type="button"
    onClick={() => setMenuInformasi((v) => !v)}
    aria-expanded={menuInformasi}
    className="flex items-center gap-1 text-sm font-medium pb-1 border-b-2 border-transparent text-gray-600 hover:text-gray-900"
  >
    Informasi
    <svg
      className={`w-4 h-4 transition-transform ${menuInformasi ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </button>

  {menuInformasi && (
    <div className="absolute left-0 mt-3 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
      {MENU_INFORMASI.map((m) => (
        <Link
          key={m.label}
          to={m.to}
          onClick={() => setMenuInformasi(false)}
          className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
        >
          {m.label}
        </Link>
      ))}
    </div>
  )}
</div>
        </nav>

        {/* Kanan: bahasa dan avatar */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden md:inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
            aria-label="Pilih bahasa"
          >
            ID
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
            </svg>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuAkun((v) => !v)}
              aria-expanded={menuAkun}
              className="flex items-center gap-2"
            >
              <span className="w-10 h-10 rounded-full bg-coklat-900 text-white text-sm font-bold flex items-center justify-center">
                {getInisial(nama)}
              </span>
              <svg
                className={`w-4 h-4 text-gray-600 transition-transform ${menuAkun ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

           {menuAkun && (
  <div className="absolute right-0 mt-3 z-50">
    <PanelProfil
      onTutup={() => setMenuAkun(false)}
      onKeluar={handleKeluar}
    />
  </div>
)}
          </div>
        </div>
      </div>
    </header>
  );
}