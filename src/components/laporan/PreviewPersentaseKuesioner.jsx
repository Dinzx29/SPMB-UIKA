import { useState } from 'react';
import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { getActivePrinterRole } from '../../data/laporanData';

/** Alamat: /admin/laporan/rekapitulasi/persentase-kuesioner | Komponen UI: Pratinjau Rekap Persentase Kuesioner Multi-Jalur SIAKAD (rep_persentasekuesioner) */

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

const PreviewPersentaseKuesioner = ({ sections = [], gunakanKop = true, onClose }) => {
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id || '');

  const handleJumpToSection = (sectionId) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(`kuesioner-sec-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const content = (
    <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between">
      <div>
        {/* TOP BAR MODE TAMPILKAN */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-30">
          <div className="text-[17px] text-slate-600 font-normal">Rekap Persentase Kuesioner</div>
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

        {/* PENANDA & NAVIGASI CEPAT SETIAP JALUR (HANYA TAMPIL DI LAYAR, TERSEMBUNYI SAAT CETAK) */}
        {sections.length > 1 && (
          <div className="bg-slate-50 border-b border-slate-200 px-6 sm:px-10 py-2.5 print:hidden sticky top-[63px] z-20">
            <div className="max-w-[980px] mx-auto flex items-center gap-2 overflow-x-auto">
              <span className="text-[11.5px] font-semibold text-slate-500 whitespace-nowrap shrink-0">
                Daftar Jalur ({sections.length}):
              </span>
              {sections.map((sec, idx) => {
                const isActive = (activeSectionId || sections[0]?.id) === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleJumpToSection(sec.id)}
                    className={`px-2.5 py-1 rounded text-[11.5px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#005580] text-white border-[#005580]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-sky-50 hover:border-sky-400'
                    }`}
                  >
                    {idx + 1}. {sec.jalur} · {sec.sistemKuliah} · {sec.gelombang} ({sec.totalResponden})
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* KONTEN LAPORAN */}
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 py-6">
          {sections.length === 0 ? (
            /* KONDISI DATA KOSONG PERSIS GAMBAR 2 SIAKAD */
            <div>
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
                        Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon
                        :0251-8356884
                      </p>
                    </div>
                  </div>
                  <div className="border-t-[2px] border-b border-slate-500 h-[4px]" />
                </div>
              )}
              <div className="bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-4 px-4 rounded-xs text-[13px] font-bold mt-3">
                Tidak ada data yang ditemukan
              </div>
            </div>
          ) : (
            /* MULTI-SECTION PER JALUR / SISTEM KULIAH / GELOMBANG (SCROLL KE BAWAH PERSIS GAMBAR 3-6) */
            <div className="space-y-14">
              {sections.map((sec, secIdx) => (
                <section
                  key={sec.id}
                  id={`kuesioner-sec-${sec.id}`}
                  className="scroll-mt-[125px] print:break-after-page"
                >
                  {/* PENANDA JALUR DI LAYAR */}
                  {sections.length > 1 && (
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-dashed border-slate-300 text-[11.5px] text-slate-500 print:hidden">
                      <span className="font-semibold text-[#005580]">
                        Bagian {secIdx + 1} dari {sections.length} — {sec.jalur} ({sec.sistemKuliah}{' '}
                        · {sec.gelombang})
                      </span>
                      <span>Periode {sec.periode} · {sec.totalResponden} responden</span>
                    </div>
                  )}

                  {/* KOP UIKA PER JALUR */}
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
                            Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon
                            :0251-8356884
                          </p>
                        </div>
                      </div>
                      <div className="border-t-[2px] border-b border-slate-500 h-[4px]" />
                    </div>
                  )}

                  <h1 className="text-center font-bold text-[14px] text-slate-900 uppercase tracking-wide mt-4 mb-5">
                    REKAP PERSENTASE KUESIONER
                  </h1>

                  {/* METADATA 2 KOLOM PER JALUR */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1 text-[12px] mb-5">
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2">
                        <span className="text-slate-800 w-[160px] shrink-0">
                          Periode Pendaftaran
                        </span>
                        <span className="text-slate-800">:</span>
                        <span className="text-slate-800">{sec.periode}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-slate-800 w-[160px] shrink-0">Sistem Kuliah</span>
                        <span className="text-slate-800">:</span>
                        <span className="text-slate-800">{sec.sistemKuliah}</span>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2">
                        <span className="text-slate-800 w-[160px] shrink-0">Jalur Pendaftaran</span>
                        <span className="text-slate-800">:</span>
                        <span className="text-slate-800 uppercase">{sec.jalur}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-slate-800 w-[160px] shrink-0">Gelombang</span>
                        <span className="text-slate-800">:</span>
                        <span className="text-slate-800">{sec.gelombang}</span>
                      </div>
                    </div>
                  </div>

                  {/* TABEL REKAP PERSENTASE KUESIONER ROWSPAN PERSIS GAMBAR 3-6 */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-slate-700 text-[12px]">
                      <thead>
                        <tr className="bg-white text-slate-900 font-bold text-center">
                          <th className="border border-slate-700 px-2 py-2 w-[36px]">No</th>
                          <th className="border border-slate-700 px-3 py-2">Pertanyaan</th>
                          <th className="border border-slate-700 px-3 py-2 w-[235px]">
                            Pilihan Jawaban
                          </th>
                          <th className="border border-slate-700 px-2.5 py-2 w-[68px]">Jumlah</th>
                          <th className="border border-slate-700 px-2.5 py-2 w-[96px]">
                            Persentase (%)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sec.questions.map((q, qIdx) =>
                          q.options.map((opt, optIdx) => (
                            <tr key={`${sec.id}-${qIdx}-${optIdx}`} className="bg-white">
                              {optIdx === 0 && (
                                <>
                                  <td
                                    rowSpan={q.options.length}
                                    className="border border-slate-700 px-2 py-2 text-center align-top tabular-nums"
                                  >
                                    {qIdx + 1}
                                  </td>
                                  <td
                                    rowSpan={q.options.length}
                                    className="border border-slate-700 px-3 py-2 align-top leading-snug"
                                  >
                                    {q.pertanyaan}
                                  </td>
                                </>
                              )}
                              <td className="border border-slate-700 px-3 py-1.5 align-top leading-snug">
                                {opt.label}
                              </td>
                              <td className="border border-slate-700 px-2.5 py-1.5 text-center align-top tabular-nums">
                                {opt.jumlah}
                              </td>
                              <td className="border border-slate-700 px-2.5 py-1.5 text-center align-top tabular-nums">
                                {opt.persentase}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* WATERMARK KIRI BAWAH */}
      <div className="px-6 py-3 text-[9px] text-slate-500 font-mono">
        Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
        siakad.uika-bogor.ac.id/spmb/rep_persentasekuesioner
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewPersentaseKuesioner;

