import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LaporanBasePage from '../../../../components/laporan/LaporanBasePage';
import { PERIODE_PENDAFTARAN_DATA } from '../../../../data/pengaturanData';

/** Alamat: /admin/laporan/seleksi/rapor-pendaftar | Alias SIAKAD: /admin/repp_nilairapor | Komponen: src/components/laporan/ */

const LaporanRaporPendaftar = () => {
  const navigate = useNavigate();
  const [dismissedAlert, setDismissedAlert] = useState(false);

  const hasPenilaianRaporPeriode = useMemo(() => {
    try {
      const savedRaw =
        typeof window !== 'undefined'
          ? window.localStorage.getItem('spmb_uika_periode_pendaftaran_v1')
          : null;
      const list = savedRaw ? JSON.parse(savedRaw) : PERIODE_PENDAFTARAN_DATA;
      return Array.isArray(list) && list.some((item) => Boolean(item?.penilaianRapor));
    } catch {
      return false;
    }
  }, []);

  if (hasPenilaianRaporPeriode) {
    return <LaporanBasePage reportKey="seleksi/rapor-pendaftar" />;
  }

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 pt-5">
        <div className="bg-white rounded-xs shadow-2xs px-6 sm:px-8 pt-6 pb-8">
          {/* Breadcrumb SIAKAD */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="text-slate-600 hover:text-slate-900 cursor-pointer"
              title="Dashboard"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Laporan</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-500">Seleksi</span>
            <span className="text-slate-400">›</span>
            <span className="text-slate-700 font-semibold">Rekap Nilai Rapor Pendaftar</span>
          </div>

          {/* Judul Halaman */}
          <h1 className="text-[22px] font-bold text-[#0f172a] tracking-tight mb-5">
            Rekap Nilai Rapor Pendaftar
          </h1>

          {/* Alert Info Biru Muda Persis SIAKAD repp_nilairapor */}
          {!dismissedAlert && (
            <div className="relative bg-[#d9edf7] border border-[#bce8f1] text-[#31708f] rounded-[3px] px-5 py-4 pr-10 text-[13px] leading-relaxed">
              <button
                type="button"
                onClick={() => setDismissedAlert(true)}
                aria-label="Tutup informasi"
                className="absolute top-3 right-3.5 text-[#31708f]/50 hover:text-[#31708f] text-[16px] font-bold leading-none cursor-pointer transition-colors"
              >
                ×
              </button>
              <p>
                Tidak ada Periode Pendaftaran yang menggunakan{' '}
                <strong className="font-bold">Penilaian Rapor</strong>.
              </p>
              <p className="mt-0.5">
                Periksa di menu{' '}
                <strong className="font-bold">Pengaturan -&gt; Periode Pendaftaran</strong>, atau
                klik{' '}
                <Link
                  to="/admin/pengaturan/periode"
                  className="text-[#00a65a] hover:text-[#008d4c] font-semibold hover:underline transition-colors"
                >
                  disini
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LaporanRaporPendaftar;
