import { createPortal } from 'react-dom';

/** Alamat: /admin/seleksi/nilai | Page: NilaiSeleksi.jsx | Modal Import Seleksi */
export const ModalImportNilaiSeleksi = ({
  isOpen,
  isAnimating,
  onClose,
  importForm,
  setImportForm,
  periodeDaftarOptions,
  jenisProgramModalOptions,
  seleksiOptions,
  onFileChange,
  onDownloadTemplate,
  onSubmitImport,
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
        {/* Header Putih */}
        <div className="px-6 pt-5 pb-3 flex items-center justify-between">
          <h3 className="text-[19px] font-bold text-gray-900">Import Seleksi</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="text-[#1e3a8a] hover:text-[#1e40af] text-xl font-semibold leading-none cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmitImport} className="px-6 pt-2 pb-6 space-y-4 text-[13px]">
          {/* Row 1: File Upload */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4 pb-4 border-b border-slate-100">
            <label className="sm:w-36 text-[#337ab7] font-bold shrink-0 pt-0.5">
              File Upload
            </label>
            <div className="flex-1 min-w-0">
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={onFileChange}
                className="w-full text-[12.5px] text-slate-700 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-xs file:border file:border-slate-400 file:bg-slate-100 file:text-slate-800 file:text-[12.5px] hover:file:bg-slate-200 cursor-pointer"
              />
              <p className="text-[12px] text-[#337ab7] mt-1.5 ml-3">
                xlsx, xls (maxsize: 5 MB)
              </p>
            </div>
          </div>

          {/* Row 2: Periode Daftar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 pb-4 border-b border-slate-100">
            <label className="sm:w-36 text-[#337ab7] font-bold shrink-0">
              Periode Daftar
            </label>
            <select
              value={importForm.periodeDaftar}
              onChange={(e) =>
                setImportForm((f) => ({ ...f, periodeDaftar: e.target.value }))
              }
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87] truncate"
            >
              {periodeDaftarOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Row 3: Jenis Program */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 pb-4 border-b border-slate-100">
            <label className="sm:w-36 text-[#337ab7] font-bold shrink-0">
              Jenis Program
            </label>
            <select
              value={importForm.jenisProgram}
              onChange={(e) =>
                setImportForm((f) => ({ ...f, jenisProgram: e.target.value }))
              }
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87]"
            >
              {jenisProgramModalOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Row 4: Seleksi */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 pb-4 border-b border-slate-100">
            <label className="sm:w-36 text-[#337ab7] font-bold shrink-0">
              Seleksi
            </label>
            <select
              value={importForm.seleksi}
              onChange={(e) =>
                setImportForm((f) => ({ ...f, seleksi: e.target.value }))
              }
              className="flex-1 min-w-0 border border-gray-300 rounded-sm px-3 py-1.5 bg-white text-gray-700 outline-none focus:border-[#004b87] truncate"
            >
              {seleksiOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Teks & Tombol Download Template */}
          <div className="text-[13px] text-slate-600 leading-relaxed pt-1">
            <span>
              Pastikan susunan data file excel yang akan diupload sesuai dengan template yang
              bisa di-download. Download template{' '}
            </span>
            <button
              type="button"
              onClick={onDownloadTemplate}
              className="inline-flex items-center px-3.5 py-1.5 ml-1 rounded bg-[#00c0ef] hover:bg-[#00acd6] text-white font-semibold text-[12.5px] transition-colors cursor-pointer align-middle"
            >
              download
            </button>
          </div>

          {/* Tombol Aksi Bawah */}
          <div className="pt-2 flex justify-end items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00a65a] hover:bg-[#008d4c] text-white font-semibold text-[13px] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span>Import</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#f15a4a] hover:bg-[#dd4b39] text-white font-semibold text-[13px] transition-colors cursor-pointer"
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

/** Alamat: /admin/seleksi/syarat | Page: SyaratSeleksi.jsx | Modal Konfirmasi Generate / Batal Nilai */
export const ModalKonfirmasiSeleksi = ({
  isOpen,
  isAnimating,
  title = 'Konfirmasi',
  message,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onCancel}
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

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[13.5px] transition-colors cursor-pointer"
          >
            Batalkan
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="w-full py-2.5 rounded-md bg-[#2b529a] hover:bg-[#22427d] text-white font-semibold text-[13.5px] transition-colors cursor-pointer"
          >
            Ya, Yakin
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
