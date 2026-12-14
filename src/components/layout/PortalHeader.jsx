import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logoUika from '../../assets/img/Logo.jpg';

const MENU_PUBLIK = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/jalur', label: 'Jalur Pendaftaran' },
  { to: '/program-studi', label: 'Program Studi' },
  { to: '/informasi', label: 'Informasi' },
];


const MENU_ADMIN = [
  { to: '/admin/dashboard', label: 'Dashboard Admin' },
  { to: '/admin/camaba', label: 'Data Pendaftar' },
];

const linkMenu = ({ isActive }) =>
  `h-full flex items-center px-1 text-sm font-medium border-b-2 transition-colors ${
    isActive
      ? 'border-indigo-700 text-indigo-800'
      : 'border-transparent text-gray-600 hover:text-gray-900'
  }`;

const PortalHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuMobile, setMenuMobile] = useState(false);
  const [menuAkun, setMenuAkun] = useState(false);

  const namaTampil = user?.nama ?? user?.email ?? "";
const inisial = namaTampil
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((s) => s[0].toUpperCase())
  .join("");

  const handleKeluar = () => {
    setMenuAkun(false);
    logout();
    navigate('/', { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-4">
        {/* Identitas */}
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <img src={logoUika} alt="Logo UIKA" className="w-12 h-12 object-contain shrink-0" />
          <div className="leading-tight min-w-0">
            <p className="text-xs text-gray-500 truncate">Penerimaan Mahasiswa Baru</p>
            <p className="text-base font-bold text-gray-900 truncate">Universitas Ibn Khaldun</p>
          </div>
        </Link>

        {/* Menu utama (desktop) */}
        <nav className="hidden lg:flex items-center gap-8 h-full">
          {MENU_PUBLIK.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.end} className={linkMenu}>
              {m.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Pilihan bahasa (sementara) */}
          <button
            type="button"
            className="hidden md:inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800"
            aria-label="Pilih bahasa"
          >
            ID
          </button>

          {user ? (
            /* Pengguna sudah masuk */
            <div className="relative">
              <button
  type="button"
  onClick={() => setMenuAkun((v) => !v)}
  aria-expanded={menuAkun}
  className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-gray-300 hover:bg-gray-50"
>
  <span className="w-9 h-9 rounded-full bg-coklat-900 text-white text-sm font-bold flex items-center justify-center">
    {inisial}
  </span>
  <span className="hidden md:inline text-sm font-semibold text-gray-800 max-w-[160px] truncate">
    {namaTampil}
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
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  {(user?.role?.toLowerCase() === 'admin' ? MENU_ADMIN : MENU_AKUN).map((m) => (
                    <Link
                      key={m.to}
                      to={m.to}
                      onClick={() => setMenuAkun(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      {m.label}
                    </Link>
                  ))}
                  <div className="my-2 border-t border-gray-100" />
                  <button
                    type="button"
                    onClick={handleKeluar}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Tombol Masuk (desktop) */
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/masuk"
                className="px-5 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-sm hover:bg-coklat-50"
              >
                Masuk
              </Link>
            </div>
          )}

          {/* Tombol menu (mobile) */}
          <button
            type="button"
            onClick={() => setMenuMobile((v) => !v)}
            aria-label="Buka menu"
            className="lg:hidden p-2 rounded-lg border border-gray-300"
          >
            <span className="block w-5 h-0.5 bg-gray-800 mb-1" />
            <span className="block w-5 h-0.5 bg-gray-800 mb-1" />
            <span className="block w-5 h-0.5 bg-gray-800" />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuMobile && (
        <nav className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col">
          {MENU_PUBLIK.map((m) => (
            <NavLink
              key={m.to}
              to={m.to}
              end={m.end}
              onClick={() => setMenuMobile(false)}
              className="py-3 text-sm font-medium text-gray-700 border-b border-gray-100"
            >
              {m.label}
            </NavLink>
          ))}

          {!user && (
            <div className="flex gap-2 pt-3">
              <Link
                to="/masuk"
                onClick={() => setMenuMobile(false)}
                className="flex-1 text-center py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-sm"
              >
                Masuk
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
};

export default PortalHeader;