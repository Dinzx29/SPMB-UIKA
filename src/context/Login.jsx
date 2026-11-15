import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import logoUika from '../assets/img/Logo.jpg';
import fotoGedung from '../assets/img/gedung.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e?.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Mohon masukkan email dan password!');
      return;
    }

    setIsLoading(true);
    try {
      const data = await login(email, password);
      const displayName = data.user?.nama || data.user?.name || email;
      sessionStorage.setItem('spmb_just_logged_in', displayName);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(
        err.message || 'Email atau password yang Anda masukkan salah.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-tr from-[#eef2f7] via-[#f3f5f9] to-[#e8edf5] flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* ======================================================== */}
      {/* KARTU UTAMA FLOATING DENGAN FRAME KOTAK RAPI             */}
      {/* ======================================================== */}
      <div className="bg-white rounded-[32px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.1)] border border-gray-100 max-w-[1020px] w-full flex flex-col md:flex-row relative overflow-hidden">
        
        {/* ======================================================== */}
        {/* SISI KIRI: FORM LOGIN ADMIN (BERSIH, MINIMALIS, RAPI)     */}
        {/* ======================================================== */}
        <div className="w-full md:w-[50%] lg:w-[48%] p-8 sm:p-12 md:p-12 lg:p-14 flex flex-col justify-between relative z-10">
          
          {/* Brand Logo & Nama Kampus */}
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-gray-50 p-1 border border-gray-100 shadow-2xs">
              <img src={logoUika} alt="Logo UIKA" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-[14px] font-bold text-gray-900 leading-tight">
                SPMB UIKA
              </div>
              <div className="text-[11px] text-gray-400">
                Universitas Ibn Khaldun Bogor
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="my-auto py-2">
            
            {/* Header Title */}
            <div className="mb-7">
              <h1 className="text-2xl sm:text-[26px] font-extrabold text-gray-900 tracking-tight">
                Sign in to your Account
              </h1>
              <p className="text-[12.5px] text-gray-400 mt-1.5">
                Portal khusus akses Staf & Administrator PMB UIKA
              </p>
            </div>

            {/* Alert Error jika Ada */}
            {error && (
              <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[12.5px] flex items-center justify-between">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => setError('')}
                  className="text-red-400 hover:text-red-700 ml-2 font-bold cursor-pointer"
                >
                  &times;
                </button>
              </div>
            )}

            <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">
              
              {/* Field Email */}
              <div className="space-y-1.5">
                <label className="block text-[12px] font-semibold text-gray-500">
                  Email
                </label>
                <input
                  type="email"
                  name="spmb_login_email"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email Anda"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[13.5px] text-gray-800 bg-[#f8f9fb] focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/15 outline-none transition placeholder:text-gray-400 font-normal"
                />
              </div>

              {/* Field Password + Forgot Password di Kanan Label */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[12px] font-semibold text-gray-500">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-[12px] font-medium text-gray-400 hover:text-emerald-600 transition"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="spmb_login_password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password Anda"
                    className="w-full px-4 py-3 pr-10 rounded-xl border border-gray-200 text-[13.5px] text-gray-800 bg-[#f8f9fb] focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/15 outline-none transition placeholder:text-gray-400 font-normal"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="pt-1">
                <label className="flex items-center gap-2 text-[12.5px] text-gray-500 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-600 accent-emerald-600 cursor-pointer"
                  />
                  Remember me
                </label>
              </div>

              {/* Tombol Sign In */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-[14px] text-white bg-[#047857] hover:bg-[#065f46] transition shadow-md shadow-emerald-800/20 active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 mt-3"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Signing in...</span>
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

          </div>

          {/* Footer Bawah Form */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
            <span>&copy; {new Date().getFullYear()} UIKA Bogor</span>
            <span className="flex items-center gap-1 text-emerald-600 font-medium">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Enkripsi Aman
            </span>
          </div>

        </div>

        {/* ======================================================== */}
        {/* SISI KKANAN: FRAME KOTAK FOTO GEDUNG (FULL & GRADIASI SOFT) */}
        {/* ======================================================== */}
        <div className="w-full md:w-[50%] lg:w-[52%] relative min-h-[360px] md:min-h-[560px] overflow-hidden">
          
          {/* Foto Gedung UIKA (Full, Proporsional, Tanpa Animasi Gerak) */}
          <img
            src={fotoGedung}
            alt="Gedung UIKA Bogor"
            className="w-full h-full object-cover object-center"
          />

          {/* Gradiasi Hijau Soft yang Elegan & Menenangkan */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#022c22]/90 via-[#047857]/35 to-emerald-950/10" />

          {/* Teks Keterangan di Bawah agar Jelas Terlihat */}
          <div className="absolute bottom-8 left-8 right-8 text-white z-10">
            <h3 className="text-2xl font-bold tracking-tight drop-shadow-md">
              Universitas Ibn Khaldun Bogor
            </h3>
            <p className="text-[13px] text-emerald-100/90 mt-1 font-normal leading-relaxed drop-shadow-sm">
              Sistem Informasi Penerimaan Mahasiswa Baru (SPMB)
            </p>
            <p className="text-[11.5px] text-emerald-200/80 mt-0.5 font-light">
              Jl. KH. Sholeh Iskandar KM.2, Kedung Badak, Kota Bogor
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
