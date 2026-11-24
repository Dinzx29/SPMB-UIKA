import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';

/** Alamat: /admin/laporan/* | Komponen UI: Halaman Penuh Pratinjau Laporan SIAKAD (Mode Tampilkan) */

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

const PreviewLaporan = ({
  headerTitle,
  title,
  columns,
  rows,
  metaGrid,
  metaItems = [],
  gunakanKop,
  repPath = 'rep_pendaftar',
  onClose,
  inlineMode = false,
}) => {
  const leftMeta = metaGrid?.left || metaItems;
  const rightMeta = metaGrid?.right || [];

  const content = (
    <div
      className={
        inlineMode
          ? 'bg-white rounded-sm shadow-md border border-slate-200 overflow-hidden mt-6 animate-fadeIn'
          : 'fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between'
      }
    >
      <div>
        {/* TOP HEADER BAR PERSIS GAMBAR 5 SIAKAD rep_pendaftar */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden">
          <div className="text-[17px] text-slate-600 font-normal">
            {headerTitle || title}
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* ISI DOKUMEN LAPORAN */}
        <div className="px-4 sm:px-8 py-5">
          {/* KOP SURAT RESMI UIKA PERSIS GAMBAR 5 & 6 */}
          {gunakanKop && (
            <div className="mb-4">
              <div className="flex items-center gap-4 pb-3">
                <img
                  src={logoUika}
                  alt="Logo Universitas Ibn Khaldun"
                  className="w-[82px] h-[82px] object-contain shrink-0 ml-4"
                />
                <div className="text-center flex-1 pr-10 sm:pr-24">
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

          {/* BANNER KUNING DATA KOSONG PERSIS GAMBAR 5 & 6 */}
          {rows.length === 0 && (
            <div className="bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-3 text-[12.5px] font-bold rounded-[2px] mb-5">
              Tidak ada data yang ditemukan
            </div>
          )}

          {/* JUDUL TENGAH LAPORAN */}
          <h1 className="text-center text-[13.5px] font-bold text-slate-900 uppercase tracking-tight mb-5">
            {title}
          </h1>

          {/* METADATA FILTER 2 KOLOM PERSIS GAMBAR 5 & 6 */}
          {(leftMeta.length > 0 || rightMeta.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1 text-[12px] mb-5">
              <div className="space-y-1.5">
                {leftMeta.map((m) => (
                  <div key={m.label} className="flex items-start gap-2">
                    <span className="font-bold text-slate-800 w-[150px] shrink-0">{m.label}</span>
                    <span className="text-slate-800">:</span>
                    <span className="text-slate-800">{m.value}</span>
                  </div>
                ))}
              </div>
              {rightMeta.length > 0 && (
                <div className="space-y-1.5">
                  {rightMeta.map((m) => (
                    <div key={m.label} className="flex items-start gap-2">
                      <span className="font-bold text-slate-800 w-[150px] shrink-0">{m.label}</span>
                      <span className="text-slate-800">:</span>
                      <span className="text-slate-800">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TABEL DATA BERGARIS HITAM PERSIS GAMBAR 5 & 6 */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[12px] border border-slate-700">
              <thead>
                <tr className="bg-white text-slate-900 font-bold">
                  <th className="py-2 px-2.5 border border-slate-700 w-[44px] text-center">No.</th>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className="py-2 px-3 border border-slate-700 text-center"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length > 0 ? (
                  rows.map((row, rIdx) => (
                    <tr key={row.id || `${rIdx}`} className="bg-white hover:bg-slate-50">
                      <td className="py-2 px-2.5 border border-slate-700 text-center tabular-nums">
                        {rIdx + 1}
                      </td>
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className={`py-2 px-3 border border-slate-700 ${
                            col.align === 'center'
                              ? 'text-center'
                              : col.align === 'right'
                                ? 'text-right tabular-nums'
                                : 'text-left'
                          }`}
                        >
                          {col.isPhoto ? (
                            <span
                              className={`inline-flex w-8 h-8 rounded-full items-center justify-center text-white text-[11px] font-bold ${
                                row.warna || 'bg-sky-700'
                              }`}
                            >
                              {row.inisial || 'PN'}
                            </span>
                          ) : (
                            (row[col.key] ?? '-')
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length + 1}
                      className="py-2.5 text-center text-slate-800 border border-slate-700"
                    >
                      Data tidak ditemukan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* FOOTER WATERMARK CETAK KECIL DI KIRI BAWAH PERSIS GAMBAR 5 & 6 */}
      <div className="px-4 sm:px-8 py-3 text-[9px] text-slate-500 font-mono">
        Dicetak oleh: MUHAMMAD BAEDILLAH, pada {getPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/
        {repPath}
      </div>
    </div>
  );

  if (!inlineMode && typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewLaporan;
