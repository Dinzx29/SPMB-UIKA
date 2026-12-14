import { createPortal } from 'react-dom';

/** Alamat: /admin/referensi/* | Modal Konfirmasi Hapus Referensi */
export const ModalKonfirmasiReferensi = ({
  isOpen,
  isAnimating,
  title = 'Konfirmasi',
  message,
  onClose,
  onConfirm,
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

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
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

/** Alamat: /admin/referensi/berita/pengumuman | Modal Tambah / Detail & Edit Berita Pengumuman */
export const ModalFormPengumuman = ({
  isOpen,
  isAnimating,
  mode = 'add',
  form,
  onChange,
  onClose,
  onSubmit,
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
        className={`relative z-10 bg-white rounded-md shadow-2xl border border-slate-200 w-full max-w-[600px] overflow-hidden ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#004b87] text-white px-5 py-3.5 flex items-center justify-between">
          <h3 className="text-[15.5px] font-bold">
            {mode === 'add' ? 'Tambah Berita / Pengumuman' : 'Detail & Edit Berita'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white text-lg leading-none cursor-pointer"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4 text-[13px]">
          <div>
            <label className="block font-bold text-[#337ab7] mb-1">
              Judul <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.judul}
              onChange={(e) => onChange('judul', e.target.value)}
              placeholder="Masukkan judul pengumuman atau informasi"
              className="w-full h-[36px] border border-slate-300 rounded-sm px-3 text-slate-800 outline-none focus:border-[#00a65a]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#337ab7] mb-1">Jenis</label>
              <select
                value={form.jenis}
                onChange={(e) => onChange('jenis', e.target.value)}
                className="w-full h-[36px] border border-slate-300 rounded-sm px-3 text-slate-800 bg-white outline-none focus:border-[#00a65a]"
              >
                <option value="Informasi">Informasi</option>
                <option value="Pengumuman">Pengumuman</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#337ab7] mb-1">Diposting Oleh</label>
              <input
                type="text"
                value={form.diposting}
                onChange={(e) => onChange('diposting', e.target.value)}
                placeholder="Nama penulis"
                className="w-full h-[36px] border border-slate-300 rounded-sm px-3 text-slate-800 outline-none focus:border-[#00a65a]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#337ab7] mb-1">Isi Pengumuman / Informasi</label>
            <textarea
              rows={4}
              value={form.isi}
              onChange={(e) => onChange('isi', e.target.value)}
              placeholder="Tulis isi ringkas berita atau pengumuman..."
              className="w-full border border-slate-300 rounded-sm p-3 text-slate-800 outline-none focus:border-[#00a65a]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#f8fafc] border border-slate-200 rounded-sm p-3">
            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
              <input
                type="checkbox"
                checked={Boolean(form.tampilBeranda)}
                onChange={(e) => onChange('tampilBeranda', e.target.checked)}
                className="w-4 h-4 accent-[#00a65a] cursor-pointer"
              />
              <span>Tampil di Beranda?</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
              <input
                type="checkbox"
                checked={Boolean(form.tampilPendaftaran)}
                onChange={(e) => onChange('tampilPendaftaran', e.target.checked)}
                className="w-4 h-4 accent-[#00a65a] cursor-pointer"
              />
              <span>Tampil di Pendaftaran?</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
              <input
                type="checkbox"
                checked={Boolean(form.aktif)}
                onChange={(e) => onChange('aktif', e.target.checked)}
                className="w-4 h-4 accent-[#00a65a] cursor-pointer"
              />
              <span>Aktif?</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 h-[36px] rounded-sm border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold cursor-pointer transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 h-[36px] rounded-sm bg-[#00a65a] hover:bg-[#008d4c] text-white font-semibold cursor-pointer transition-colors"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};


