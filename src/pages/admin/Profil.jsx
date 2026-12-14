import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logoUika from '../../assets/img/Logo.jpg';
import gedungUika from '../../assets/img/gedung.png';

/** Alamat: /admin/profil (alias /gate/profil) | Halaman Profil Akun SIAKAD */

const PROFILE_PHOTO_KEY = 'spmb_uika_profile_photo';
const PROFILE_PHOTO_EVENT = 'spmb-profile-photo-updated';
const PROFILE_NAME_KEY = 'spmb_uika_profile_name';
const PROFILE_NAME_EVENT = 'spmb-profile-name-updated';
const DEFAULT_PROFILE_NAME = 'MUHAMMAD BAEDILLAH';
const DEFAULT_AVATAR = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin';

const Profil = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const fileInputRef = useRef(null);

  const [profileName, setProfileName] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_PROFILE_NAME;
    return window.localStorage.getItem(PROFILE_NAME_KEY) || user?.name || DEFAULT_PROFILE_NAME;
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');

  const [photoUrl, setPhotoUrl] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_AVATAR;
    const saved = window.localStorage.getItem(PROFILE_PHOTO_KEY);
    if (saved === '__removed__') return '';
    return saved || DEFAULT_AVATAR;
  });

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isPasswordModalAnimating, setIsPasswordModalAnimating] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    lama: '',
    baru: '',
    konfirmasi: '',
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handlePickPhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar (JPG, PNG, WEBP).', 'warning');
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran foto profil maksimal 5 MB.', 'warning');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setPhotoUrl(result);
      try {
        window.localStorage.setItem(PROFILE_PHOTO_KEY, result);
        window.dispatchEvent(new Event(PROFILE_PHOTO_EVENT));
      } catch {
        // Abaikan jika storage penuh
      }
      showToast('Foto profil berhasil diperbarui.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemovePhoto = () => {
    setPhotoUrl('');
    try {
      window.localStorage.setItem(PROFILE_PHOTO_KEY, '__removed__');
      window.dispatchEvent(new Event(PROFILE_PHOTO_EVENT));
    } catch {
      // Abaikan error storage
    }
    showToast('Foto profil berhasil dihapus.');
  };

  const handleStartEditName = () => {
    setNameDraft(profileName);
    setIsEditingName(true);
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    const clean = nameDraft.trim();
    if (!clean) {
      showToast('Nama profil tidak boleh kosong.', 'warning');
      return;
    }
    setProfileName(clean);
    setIsEditingName(false);
    try {
      window.localStorage.setItem(PROFILE_NAME_KEY, clean);
      window.dispatchEvent(new Event(PROFILE_NAME_EVENT));
    } catch {
      // Abaikan error storage
    }
    showToast('Nama profil berhasil diperbarui.');
  };

  const openPasswordModal = () => {
    setPasswordForm({ lama: '', baru: '', konfirmasi: '' });
    setIsPasswordModalOpen(true);
    setTimeout(() => setIsPasswordModalAnimating(true), 10);
  };

  const closePasswordModal = () => {
    setIsPasswordModalAnimating(false);
    setTimeout(() => setIsPasswordModalOpen(false), 160);
  };

  const handleSubmitPassword = (e) => {
    e.preventDefault();
    if (!passwordForm.lama.trim() || !passwordForm.baru.trim() || !passwordForm.konfirmasi.trim()) {
      showToast('Semua kolom kata sandi wajib diisi.', 'warning');
      return;
    }
    if (passwordForm.baru.length < 6) {
      showToast('Kata sandi baru minimal 6 karakter.', 'warning');
      return;
    }
    if (passwordForm.baru !== passwordForm.konfirmasi) {
      showToast('Konfirmasi kata sandi baru tidak cocok.', 'warning');
      return;
    }
    closePasswordModal();
    showToast('Kata sandi berhasil diperbarui.');
  };

  const emailDisplay = user?.email || 'muhammadbaedillah1237@gmail.com';

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-fixed flex items-center justify-center p-4 sm:p-8 font-sans relative"
      style={{ backgroundImage: `url(${gedungUika})` }}
    >
      {/* Overlay lembut agar kartu utama tetap kontras & nyaman dibaca */}
      <div className="fixed inset-0 bg-slate-900/20 pointer-events-none" />

      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`fixed top-5 right-5 z-[9999] px-4 py-2.5 rounded shadow-lg text-white text-[13.5px] flex items-center gap-2 animate-fadeIn ${
              toast.type === 'warning' ? 'bg-amber-600' : 'bg-[#00a65a]'
            }`}
          >
            <span>{toast.msg}</span>
          </div>,
          document.body
        )}

      {/* KARTU UTAMA GATE PROFIL PERSIS GAMBAR SIAKAD */}
      <div className="relative z-10 w-full max-w-[940px] bg-[#f8fafc] rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
        {/* HEADER BANNER DENGAN GRADASI & ORNAMEN BATIK GEOMETRIS */}
        <div className="relative bg-gradient-to-r from-[#056950] via-[#0d8668] to-[#1aa086] text-white px-6 sm:px-8 py-6 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='1.2' stroke-opacity='0.85'%3E%3Cpath d='M32 4 L60 32 L32 60 L4 32 Z'/%3E%3Cpath d='M32 14 L50 32 L32 50 L14 32 Z' stroke-opacity='0.6'/%3E%3Cpath d='M0 0 L14 14 M64 0 L50 14 M0 64 L14 50 M64 64 L50 50' stroke-opacity='0.55'/%3E%3Cpath d='M32 22 L38 32 L32 42 L26 32 Z' stroke-opacity='0.75'/%3E%3Cpath d='M22 32 L32 26 L42 32 L32 38 Z' stroke-opacity='0.75'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '64px 64px',
            }}
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-[62px] h-[62px] bg-white rounded-2xl p-1.5 shadow-sm shrink-0 flex items-center justify-center">
                <img
                  src={logoUika}
                  alt="Logo UIKA"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div>
                <div className="text-[13.5px] text-white/90 font-normal">
                  Sistem Informasi Akademik
                </div>
                <h1 className="text-[16.5px] font-bold tracking-wide uppercase leading-snug">
                  UNIVERSITAS IBN KHALDUN
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/admin/dashboard')}
                className="inline-flex items-center gap-2 bg-black/20 hover:bg-black/30 text-white px-4 h-[38px] rounded-md text-[13px] font-medium transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                <span>Daftar Modul</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 bg-black/20 hover:bg-black/30 text-white px-4 h-[38px] rounded-md text-[13px] font-medium transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>

        {/* BODY 2 KOLOM PERSIS GAMBAR SIAKAD */}
        <div className="p-6 sm:p-7 bg-[#f5f7fa]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* KOLOM KIRI: VERIFIKASI EMAIL + KEAMANAN AKUN */}
            <div className="md:col-span-7 space-y-6">
              {/* CARD VERIFIKASI EMAIL */}
              <div className="bg-white rounded-sm shadow-2xs border border-slate-200/90 border-t-[2.5px] border-t-[#00c0ef] p-5 sm:p-6">
                <h2 className="text-[18px] font-bold text-slate-800 mb-3">Verifikasi Email</h2>
                <p className="text-[13px] text-slate-600 leading-relaxed mb-4">
                  Jika ingin mengubah alamat email, silakan menghubungi admin Perguruan Tinggi.
                </p>

                <label className="block text-[13px] font-bold text-[#5271a8] mb-1.5">
                  Email Pribadi<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  readOnly
                  value={emailDisplay}
                  className="w-full h-[38px] bg-[#eceef1] border border-slate-300 rounded-xs px-3 text-[13.5px] text-slate-600 outline-none cursor-not-allowed"
                />
                <div className="text-[12.5px] text-[#00a65a] font-medium mt-1.5">
                  Email sudah diverifikasi
                </div>
              </div>

              {/* CARD KEAMANAN AKUN */}
              <div className="bg-white rounded-sm shadow-2xs border border-slate-200/90 border-t-[2.5px] border-t-[#00c0ef] p-5 sm:p-6">
                <h2 className="text-[18px] font-bold text-slate-800 mb-4">Keamanan Akun</h2>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="text-[13px] font-bold text-[#5271a8] mb-1">Kata Sandi</div>
                    <p className="text-[13px] text-slate-600 leading-relaxed max-w-[360px]">
                      Disarankan untuk mengganti kata sandi secara berkala untuk menjaga keamanan
                      akun anda
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openPasswordModal}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-4 h-[34px] rounded-[4px] text-[13px] font-semibold transition-colors shadow-2xs shrink-0 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span>Ganti</span>
                  </button>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: FOTO PROFIL */}
            <div className="md:col-span-5">
              <div className="bg-white rounded-sm shadow-2xs border border-slate-200/90 border-t-[2.5px] border-t-[#00c0ef] p-6 flex flex-col items-center">
                <h2 className="text-[18px] font-bold text-slate-800 mb-5">Foto Profil</h2>

                <div className="w-[185px] h-[185px] rounded-full overflow-hidden border-4 border-white shadow-md bg-slate-100 flex items-center justify-center">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt="Foto Profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <svg className="w-24 h-24 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                    </svg>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {/* NAMA PROFIL (BISA DIUBAH & SINKRON KE NAVBAR) */}
                <div className="w-full mt-5">
                  {isEditingName ? (
                    <form onSubmit={handleSaveName} className="space-y-2">
                      <input
                        type="text"
                        value={nameDraft}
                        onChange={(e) => setNameDraft(e.target.value)}
                        placeholder="Masukkan nama lengkap"
                        autoFocus
                        className="w-full h-[36px] border border-slate-300 rounded-xs px-3 text-[13.5px] text-center font-semibold text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                      />
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="submit"
                          className="px-3.5 h-[30px] rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
                        >
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsEditingName(false)}
                          className="px-3.5 h-[30px] rounded-[3px] border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-[12.5px] font-semibold transition-colors cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-[15px] font-bold text-slate-800 uppercase tracking-wide text-center">
                        {profileName}
                      </span>
                      <button
                        type="button"
                        onClick={handleStartEditName}
                        title="Ubah Nama"
                        className="w-7 h-7 rounded-full hover:bg-amber-50 text-[#f39c12] hover:text-[#d98207] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
                  <button
                    type="button"
                    onClick={handlePickPhoto}
                    className="inline-flex items-center gap-1.5 bg-[#3b66c4] hover:bg-[#2d54ab] text-white px-3.5 h-[36px] rounded-[4px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Ganti Foto</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-3.5 h-[36px] rounded-[4px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
                  >
                    <span className="font-bold text-xs">✕</span>
                    <span>Hapus Foto</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL GANTI KATA SANDI */}
      {isPasswordModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
            <div
              onClick={closePasswordModal}
              className={`fixed inset-0 bg-slate-900/55 transition-opacity duration-200 ${
                isPasswordModalAnimating ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              className={`relative z-10 w-full max-w-[420px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden transition-all duration-200 ${
                isPasswordModalAnimating ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#004b87] text-white px-5 py-3.5 flex items-center justify-between">
                <h3 className="text-[15px] font-bold">Ganti Kata Sandi</h3>
                <button
                  type="button"
                  onClick={closePasswordModal}
                  className="text-white/80 hover:text-white text-lg leading-none cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmitPassword} className="p-5 space-y-3.5 text-[13px]">
                <div>
                  <label className="block font-bold text-[#5271a8] mb-1">
                    Kata Sandi Lama<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordForm.lama}
                    onChange={(e) => setPasswordForm((p) => ({ ...p, lama: e.target.value }))}
                    className="w-full h-[36px] border border-slate-300 rounded-xs px-3 outline-none focus:border-[#00a65a]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#5271a8] mb-1">
                    Kata Sandi Baru<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordForm.baru}
                    onChange={(e) => setPasswordForm((p) => ({ ...p, baru: e.target.value }))}
                    className="w-full h-[36px] border border-slate-300 rounded-xs px-3 outline-none focus:border-[#00a65a]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#5271a8] mb-1">
                    Konfirmasi Kata Sandi Baru<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordForm.konfirmasi}
                    onChange={(e) =>
                      setPasswordForm((p) => ({ ...p, konfirmasi: e.target.value }))
                    }
                    className="w-full h-[36px] border border-slate-300 rounded-xs px-3 outline-none focus:border-[#00a65a]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={closePasswordModal}
                    className="px-4 h-[35px] rounded-xs border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 h-[35px] rounded-xs bg-[#00a65a] hover:bg-[#008d4c] text-white font-semibold cursor-pointer"
                  >
                    Simpan Kata Sandi
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Profil;

