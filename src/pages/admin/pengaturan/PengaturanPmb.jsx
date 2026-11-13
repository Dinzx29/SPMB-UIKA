import React, { useState } from 'react';
import { PENGATURAN_PMB_DATA } from '../../../data/pengaturanData';

const PengaturanPmb = () => {
  const [formData, setFormData] = useState(PENGATURAN_PMB_DATA);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 pt-4">
        
        {/* BREADCRUMB */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Pengaturan</span>
          <span className="text-slate-400">›</span>
          <span className="text-slate-700 font-semibold">Pengaturan PMB</span>
        </div>

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <h1 className="text-[22px] font-bold text-slate-900 tracking-tight">
            Konfigurasi Umum SPMB UIKA
          </h1>
        </div>

        {savedNotice && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-xs font-semibold flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span>Pengaturan sistem PMB berhasil disimpan!</span>
          </div>
        )}

        {/* CARD FORM KONFIGURASI */}
        <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-4 border-t-[#0073b7] p-6 max-w-[850px]">
          <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
            
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nama Universitas / Instansi</label>
              <input
                type="text"
                value={formData.namaInstansi}
                onChange={(e) => setFormData({ ...formData, namaInstansi: e.target.value })}
                className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nama Sistem</label>
              <input
                type="text"
                value={formData.namaSistem}
                onChange={(e) => setFormData({ ...formData, namaSistem: e.target.value })}
                className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tahun Akademik Aktif</label>
                <input
                  type="text"
                  value={formData.tahunAkademikAktif}
                  onChange={(e) => setFormData({ ...formData, tahunAkademikAktif: e.target.value })}
                  className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Total Target Kuota PMB</label>
                <input
                  type="number"
                  value={formData.kuotaTotalPmb}
                  onChange={(e) => setFormData({ ...formData, kuotaTotalPmb: Number(e.target.value) })}
                  className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Resmi Panitia</label>
                <input
                  type="email"
                  value={formData.emailKonfirmasi}
                  onChange={(e) => setFormData({ ...formData, emailKonfirmasi: e.target.value })}
                  className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">WhatsApp CS Admin</label>
                <input
                  type="text"
                  value={formData.kontakAdminWa}
                  onChange={(e) => setFormData({ ...formData, kontakAdminWa: e.target.value })}
                  className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Metode Integrasi Payment Gateway</label>
              <input
                type="text"
                value={formData.sistemPaymentGateway}
                onChange={(e) => setFormData({ ...formData, sistemPaymentGateway: e.target.value })}
                className="w-full h-[36px] px-3 border border-slate-300 rounded text-slate-800 outline-none focus:border-sky-500"
              />
            </div>

            <div className="pt-2 flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.autoGenerateNIM}
                  onChange={(e) => setFormData({ ...formData, autoGenerateNIM: e.target.checked })}
                  className="w-4 h-4 text-sky-600 rounded"
                />
                <span className="text-slate-700 font-medium">Auto-generate NIM saat daftar ulang</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.izinkanRegistrasiOnline}
                  onChange={(e) => setFormData({ ...formData, izinkanRegistrasiOnline: e.target.checked })}
                  className="w-4 h-4 text-sky-600 rounded"
                />
                <span className="text-slate-700 font-medium">Buka Registrasi Akun Mandiri</span>
              </label>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="bg-[#0073b7] hover:bg-[#005a91] text-white px-5 py-2 rounded text-[13px] font-semibold shadow-2xs transition-colors cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default PengaturanPmb;

