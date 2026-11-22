import { createPortal } from 'react-dom';

/** Alamat: /admin/pengaturan/periode | Page: PeriodePendaftaran.jsx & DetailPeriodePendaftaran.jsx | Modal konfirmasi hapus */
export const ModalKonfirmasiHapus = ({ confirmModal, onClose }) => {
  if (!confirmModal?.isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] bg-slate-900/55 backdrop-blur-[1px] flex items-center justify-center p-4 transition-opacity duration-200 ${
        confirmModal.isAnimating ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-lg shadow-2xl border border-gray-200 w-full max-w-[420px] overflow-hidden transform transition-all duration-200 ease-out ${
          confirmModal.isAnimating ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-3'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 text-center space-y-3">
          <div className="w-12 h-12 mx-auto rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-[17px] font-bold text-gray-900">{confirmModal.title}</h3>
          <p className="text-[13.5px] text-gray-600 leading-relaxed">{confirmModal.message}</p>
        </div>
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-md border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 font-semibold text-[13px] cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => confirmModal.onConfirm?.()}
            className="px-5 py-2 rounded-md bg-[#dd4b39] hover:bg-[#c9302c] text-white font-semibold text-[13px] cursor-pointer"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

/** Alamat: /admin/pengaturan/periode/tambah | Page: TambahPeriodePendaftaran.jsx | Pop-up validasi merah */
export const ModalInfoValidasi = ({ isOpen, isAnimating, onClose }) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/55 backdrop-blur-[1px] ${
          isAnimating ? 'modal-backdrop-enter' : 'modal-backdrop-exit'
        }`}
      />

      <div
        className={`relative z-10 bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-[390px] p-6 ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-8 h-8 rounded-full bg-[#facc15] text-white font-bold text-[16px] flex items-center justify-center mb-4">
          i
        </div>

        <h3 className="text-[17px] font-bold text-gray-900 mb-1.5">Informasi</h3>
        <p className="text-[13.5px] text-gray-600 mb-6 leading-relaxed">
          Mohon mengisi isian yang bergaris merah
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full bg-[#2f5597] hover:bg-[#25457d] text-white font-semibold py-2.5 px-4 rounded-md text-[13.5px] transition-colors shadow-xs cursor-pointer"
        >
          Oke
        </button>
      </div>
    </div>,
    document.body
  );
};

/** Alamat: /admin/pengaturan/prodi & /admin/pengaturan/syarat | Modal Salin Data Pengaturan */
export const ModalSalinSebaranProdi = ({
  isOpen,
  isAnimating,
  onClose,
  periodeComboOptions,
  asalKey,
  setAsalKey,
  tujuanKey,
  setTujuanKey,
  onSubmit,
  title = 'Salin Data Pengaturan Sebaran Program Studi',
}) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/55 backdrop-blur-[1px] ${
          isAnimating ? 'modal-backdrop-enter' : 'modal-backdrop-exit'
        }`}
      />

      <div
        className={`relative z-10 bg-white rounded-md shadow-2xl border border-gray-200 w-full max-w-[560px] overflow-hidden ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <h3 className="text-[18px] font-bold text-gray-900">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="text-[#1e3a8a] hover:text-[#1e40af] text-xl font-semibold leading-none cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="px-6 pt-2 pb-6 space-y-4 text-[13px]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Periode Pendaftaran Asal
            </label>
            <select
              value={asalKey}
              onChange={(e) => setAsalKey(e.target.value)}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87] truncate"
            >
              {periodeComboOptions.map((opt) => (
                <option key={`asal-${opt.key}`} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Periode Pendaftaran Tujuan
            </label>
            <select
              value={tujuanKey}
              onChange={(e) => setTujuanKey(e.target.value)}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87] truncate"
            >
              {periodeComboOptions.map((opt) => (
                <option key={`tujuan-${opt.key}`} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2 flex justify-end items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a65a] hover:bg-[#008d4c] text-white font-semibold text-[13px] transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Salin</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white font-semibold text-[13px] transition-colors cursor-pointer"
            >
              <span>✕</span>
              <span>Batal</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

/** Alamat: /admin/pengaturan/syarat | Page: SyaratSeleksi.jsx | Modal Salin Data Pengaturan Syarat Seleksi */
export const ModalSalinSyaratSeleksi = ({
  isOpen,
  isAnimating,
  onClose,
  periodeOptions,
  jalurOptions,
  gelombangOptions,
  sistemKuliahOptions,
  jenisSyaratOptions,
  salinForm,
  setSalinForm,
  onSubmit,
}) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/55 backdrop-blur-[1px] ${
          isAnimating ? 'modal-backdrop-enter' : 'modal-backdrop-exit'
        }`}
      />

      <div
        className={`relative z-10 bg-white rounded-md shadow-2xl border border-gray-200 w-full max-w-[560px] overflow-hidden ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <h3 className="text-[18px] font-bold text-gray-900">
            Salin Data Pengaturan Syarat Seleksi
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="text-[#1e3a8a] hover:text-[#1e40af] text-xl font-semibold leading-none cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="px-6 pt-2 pb-6 space-y-4 text-[13px]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Periode Pendaftaran Asal
            </label>
            <select
              value={salinForm.periodeAsal}
              onChange={(e) => setSalinForm((f) => ({ ...f, periodeAsal: e.target.value }))}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87]"
            >
              {periodeOptions.map((opt) => (
                <option key={`p-asal-${opt}`} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Jalur Pendaftaran Asal
            </label>
            <select
              value={salinForm.jalurAsal}
              onChange={(e) => setSalinForm((f) => ({ ...f, jalurAsal: e.target.value }))}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87]"
            >
              {jalurOptions.map((opt) => (
                <option key={`j-asal-${opt}`} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Gelombang Asal
            </label>
            <select
              value={salinForm.gelombangAsal}
              onChange={(e) => setSalinForm((f) => ({ ...f, gelombangAsal: e.target.value }))}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87]"
            >
              {gelombangOptions.map((opt) => (
                <option key={`g-asal-${opt}`} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Sistem Kuliah Asal
            </label>
            <select
              value={salinForm.sistemKuliahAsal}
              onChange={(e) => setSalinForm((f) => ({ ...f, sistemKuliahAsal: e.target.value }))}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87]"
            >
              {sistemKuliahOptions.map((opt) => (
                <option key={`sk-asal-${opt}`} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <label className="sm:w-48 text-[#337ab7] font-bold shrink-0">
              Jenis Syarat
            </label>
            <select
              value={salinForm.jenisSyaratAsal}
              onChange={(e) => setSalinForm((f) => ({ ...f, jenisSyaratAsal: e.target.value }))}
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87]"
            >
              {jenisSyaratOptions.map((opt) => (
                <option key={`js-asal-${opt}`} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2 flex justify-end items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a65a] hover:bg-[#008d4c] text-white font-semibold text-[13px] transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Salin</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white font-semibold text-[13px] transition-colors cursor-pointer"
            >
              <span>✕</span>
              <span>Batal</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

/** Alamat: /admin/pengaturan/jadwal | Modal Informasi kuning dengan tombol Oke */
export const ModalInformasiPeringatan = ({
  isOpen,
  isAnimating,
  title = 'Informasi',
  message = 'Silakan centang data yang ingin dihapus terlebih dahulu',
  onClose,
}) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-[1px] ${
          isAnimating ? 'modal-backdrop-enter' : 'modal-backdrop-exit'
        }`}
      />

      <div
        className={`relative z-10 bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-[380px] p-6 ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-11 h-11 rounded-full bg-amber-100/80 flex items-center justify-center mb-4">
          <div className="w-8 h-8 rounded-full bg-[#f5b700] text-white flex items-center justify-center font-bold text-[15px]">
            i
          </div>
        </div>

        <h3 className="text-[17px] font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-[13.5px] text-slate-600 leading-relaxed mb-6">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-md bg-[#2b529a] hover:bg-[#22427d] text-white font-semibold text-[13.5px] transition-colors cursor-pointer"
        >
          Oke
        </button>
      </div>
    </div>,
    document.body
  );
};

