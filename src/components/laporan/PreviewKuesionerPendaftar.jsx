import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { getActivePrinterRole } from '../../data/laporanData';

/** Alamat: /admin/laporan/rekapitulasi/rekap-kuesioner | Komponen UI: Pratinjau Laporan Daftar Kuesioner Pendaftar SIAKAD (rep_kuisionerpendaftar) */

const getPrintTimestamp = () => {
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())} WIB`;
};

const PreviewKuesionerPendaftar = ({
  records = [],
  metaGrid = { left: [], right: [] },
  gunakanKop = true,
  onClose,
}) => {
  const leftMeta = metaGrid?.left || [];
  const rightMeta = metaGrid?.right || [];

  const content = (
    <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between">
      <div>
        {/* TOP BAR MODE TAMPILKAN */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-20">
          <div className="text-[17px] text-slate-600 font-normal">
            Laporan Daftar Kuesioner Pendaftar
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 bg-[#005580] hover:bg-[#004466] text-white px-3.5 h-[34px] rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Kembali ke Daftar</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-[#5bc0de] hover:bg-[#46b8da] text-white px-3.5 h-[34px] rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* KONTEN LAPORAN */}
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 py-6">
          {/* KOP UIKA */}
          {gunakanKop && (
            <div className="mb-4">
              <div className="flex items-center gap-4 pb-3">
                <img
                  src={logoUika}
                  alt="Logo Universitas Ibn Khaldun"
                  className="w-[82px] h-[82px] object-contain shrink-0 ml-2"
                />
                <div className="text-center flex-1 pr-10 sm:pr-20">
                  <h2 className="text-[20px] font-bold text-[#1e293b] tracking-wide uppercase">
                    UNIVERSITAS IBN KHALDUN BOGOR
                  </h2>
                  <p className="text-[12px] text-slate-700 mt-0.5">
                    Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
                  </p>
                  <p className="text-[11.5px] text-slate-700 mt-0.5">
                    Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884
                  </p>
                </div>
              </div>
              <div className="border-t-[2px] border-b border-slate-500 h-[4px]" />
            </div>
          )}

          {records.length === 0 ? (
            /* KONDISI DATA KOSONG PERSIS GAMBAR 4 SIAKAD */
            <div className="bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-4 px-4 rounded-xs text-[13px] font-bold mt-3">
              Tidak ada data yang ditemukan
            </div>
          ) : (
            /* KONDISI DATA TERSEDIA PERSIS GAMBAR 2 SIAKAD */
            <>
              <h1 className="text-center font-bold text-[14px] text-slate-900 uppercase tracking-wide mt-4 mb-5">
                LAPORAN DAFTAR KUESIONER PENDAFTAR
              </h1>

              {/* METADATA 2 KOLOM */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1 text-[12px] mb-5">
                <div className="space-y-1.5">
                  {leftMeta.map((m) => (
                    <div key={m.label} className="flex items-start gap-2">
                      <span className="text-slate-800 w-[160px] shrink-0">{m.label}</span>
                      <span className="text-slate-800">:</span>
                      <span className="text-slate-800">{m.value}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  {rightMeta.map((m) => (
                    <div key={m.label} className="flex items-start gap-2">
                      <span className="text-slate-800 w-[160px] shrink-0">{m.label}</span>
                      <span className="text-slate-800">:</span>
                      <span className="text-slate-800">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TABEL GROUPED ROWSPAN PERSIS GAMBAR 2 SIAKAD */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-700 text-[12px]">
                  <thead>
                    <tr className="bg-white text-slate-900 font-bold text-center">
                      <th className="border border-slate-700 px-2.5 py-2 w-[38px]">No</th>
                      <th className="border border-slate-700 px-2.5 py-2 w-[96px]">
                        Kode Pendaftar
                      </th>
                      <th className="border border-slate-700 px-3 py-2 w-[180px]">
                        Nama Pendaftar
                      </th>
                      <th className="border border-slate-700 px-3 py-2">Pertanyaan</th>
                      <th className="border border-slate-700 px-3 py-2 w-[170px]">Jawaban</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((rec, rIdx) =>
                      rec.items.map((qa, qIdx) => (
                        <tr key={`${rec.kode}-${qIdx}`} className="bg-white">
                          {qIdx === 0 && (
                            <>
                              <td
                                rowSpan={rec.items.length}
                                className="border border-slate-700 px-2.5 py-2 text-center align-top tabular-nums"
                              >
                                {rIdx + 1}
                              </td>
                              <td
                                rowSpan={rec.items.length}
                                className="border border-slate-700 px-2.5 py-2 text-center align-top tabular-nums"
                              >
                                {rec.kode}
                              </td>
                              <td
                                rowSpan={rec.items.length}
                                className="border border-slate-700 px-3 py-2 text-left align-top uppercase"
                              >
                                {rec.nama}
                              </td>
                            </>
                          )}
                          <td className="border border-slate-700 px-3 py-2 align-top leading-snug">
                            {qa.pertanyaan}
                          </td>
                          <td className="border border-slate-700 px-3 py-2 align-top leading-snug">
                            {qa.jawaban}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* WATERMARK KIRI BAWAH */}
      <div className="px-6 py-3 text-[9px] text-slate-500 font-mono">
        Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
        siakad.uika-bogor.ac.id/spmb/rep_kuisionerpendaftar
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewKuesionerPendaftar;

