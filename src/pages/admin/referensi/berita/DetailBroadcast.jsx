import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getBroadcastList, saveBroadcastList } from '../../../../data/referensiData';

/** Alamat: /admin/referensi/berita/broadcast/tambah & /detail/:id | Komponen UI: Detail Broadcast */

const DetailBroadcast = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const existingList = useMemo(() => getBroadcastList(), []);
  const existingItem = useMemo(
    () => (id ? existingList.find((item) => item.id === id) || null : null),
    [existingList, id]
  );

  const [judul, setJudul] = useState(existingItem?.judul || '');
  const [isi, setIsi] = useState(existingItem?.isi || '');
  const [kirimEmail, setKirimEmail] = useState(Boolean(existingItem?.kirimEmail));
  const [kirimWhatsapp, setKirimWhatsapp] = useState(Boolean(existingItem?.kirimWhatsapp));
  const [showJudulTooltip, setShowJudulTooltip] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const handleSave = () => {
    const cleanJudul = judul.trim();
    if (!cleanJudul) {
      showToast('Judul Broadcast wajib diisi.', 'warning');
      return;
    }
    if (cleanJudul.length > 100) {
      showToast('Judul Broadcast maksimal 100 karakter.', 'warning');
      return;
    }

    const currentList = getBroadcastList();
    const status = kirimEmail || kirimWhatsapp ? 'Terkirim' : 'Draft';
    const totalPenerima = kirimEmail || kirimWhatsapp ? existingItem?.totalPenerima || 12 : 0;

    if (existingItem) {
      const updated = currentList.map((item) =>
        item.id === existingItem.id
          ? {
              ...item,
              judul: cleanJudul,
              isi: isi.trim(),
              kirimEmail,
              kirimWhatsapp,
              status,
              totalPenerima,
            }
          : item
      );
      saveBroadcastList(updated);
      showToast(`Broadcast "${cleanJudul}" berhasil diperbarui.`);
    } else {
      const newItem = {
        id: `bc-${Date.now()}`,
        judul: cleanJudul,
        isi: isi.trim(),
        kirimEmail,
        kirimWhatsapp,
        status,
        totalPenerima,
      };
      saveBroadcastList([newItem, ...currentList]);
      showToast(`Broadcast "${cleanJudul}" berhasil disimpan.`);
    }

    setTimeout(() => {
      navigate('/admin/referensi/berita/broadcast');
    }, 650);
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`fixed top-5 right-5 z-[9998] px-4 py-2.5 rounded shadow-lg text-white text-[13.5px] flex items-center gap-2 animate-fadeIn ${
              toast.type === 'warning' ? 'bg-amber-600' : 'bg-[#00a65a]'
            }`}
          >
            <span>{toast.msg}</span>
          </div>,
          document.body
        )}

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Referensi</span>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Berita</span>
            <span className="text-slate-400">›</span>
            <Link
              to="/admin/referensi/berita/broadcast"
              className="text-slate-700 font-semibold hover:underline"
            >
              Broadcast
            </Link>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Detail Broadcast</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Broadcast</h1>
            <span className="text-[15px] text-slate-400 font-light">Detail Broadcast</span>
          </div>
        </div>

        {/* CARD 1: TOOLBAR AKSI ATAS (HIJAU TOP BORDER PERSIS GAMBAR SIAKAD) */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a]">
          <div className="px-5 py-3.5 border-b border-slate-100 flex justify-end items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/admin/referensi/berita/broadcast')}
              className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Kembali ke Daftar</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              <span>Simpan</span>
            </button>
          </div>
          <div className="h-[24px]" />
        </div>

        {/* CARD 2: FORM DETAIL BROADCAST (ORANYE TOP BORDER PERSIS GAMBAR SIAKAD data_broadcast) */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#f39c12] p-5 text-[13px] space-y-5">
          {/* JUDUL & ISI */}
          <div className="divide-y divide-slate-100">
            <div className="pb-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <label className="md:w-[270px] font-bold text-[#e68a00] shrink-0">
                Judul<span className="text-red-500">*</span>
              </label>
              <div
                className="flex-1 relative"
                onMouseEnter={() => setShowJudulTooltip(true)}
                onMouseLeave={() => setShowJudulTooltip(false)}
              >
                {showJudulTooltip && (
                  <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-11 z-30 bg-[#1e3557] text-white text-[12px] px-3.5 py-2 rounded-md shadow-lg whitespace-nowrap">
                    Keterangan : isian maksimal 100 karakter
                    <div className="w-2.5 h-2.5 bg-[#1e3557] rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1" />
                  </div>
                )}
                <input
                  type="text"
                  maxLength={100}
                  value={judul}
                  onFocus={() => setShowJudulTooltip(true)}
                  onBlur={() => setShowJudulTooltip(false)}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full h-[36px] border border-slate-300 rounded-xs px-3 text-[13px] text-slate-800 bg-white outline-none focus:border-[#00a65a]"
                />
              </div>
            </div>

            <div className="py-4 flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
              <label className="md:w-[270px] font-bold text-[#e68a00] shrink-0 pt-1">Isi</label>
              <div className="flex-1">
                <textarea
                  rows={13}
                  value={isi}
                  onChange={(e) => setIsi(e.target.value)}
                  className="w-full border border-slate-300 rounded-xs p-3 text-[13.5px] text-slate-800 bg-white outline-none focus:border-[#00a65a] resize-y min-h-[290px]"
                />
              </div>
            </div>
          </div>

          {/* SECTION PENGIRIMAN PERSIS GAMBAR SIAKAD */}
          <div className="space-y-3 pt-1">
            <h2 className="text-[16px] font-bold text-[#008d4c] pb-2 border-b-[2px] border-[#008d4c]">
              Pengiriman
            </h2>

            <div className="max-w-[520px] divide-y divide-slate-100">
              <div className="py-3 flex items-center gap-6">
                <label className="w-[140px] font-bold text-[#e68a00] shrink-0">Kirim Email</label>
                <input
                  type="checkbox"
                  checked={kirimEmail}
                  onChange={(e) => setKirimEmail(e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer"
                />
              </div>

              <div className="py-3 flex items-center gap-6 border-b border-slate-100">
                <label className="w-[140px] font-bold text-[#e68a00] shrink-0">
                  Kirim Whatsapp
                </label>
                <input
                  type="checkbox"
                  checked={kirimWhatsapp}
                  onChange={(e) => setKirimWhatsapp(e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailBroadcast;

