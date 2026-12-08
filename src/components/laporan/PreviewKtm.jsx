import { useState } from 'react';
import { createPortal } from 'react-dom';
import { jsPDF } from 'jspdf';
import logoUika from '../../assets/img/logo.jpg';

/** Alamat: /admin/laporan/kelulusan/cetak-ktm | Komponen UI: Pratinjau PDF Viewer KTM SIAKAD (rep_ktm & errorktm) */

const PreviewKtm = ({ records = [], gunakanKop = true, onClose }) => {
  const [zoom, setZoom] = useState(100);
  const [activePage, setActivePage] = useState(1);

  const isError = records.length === 0;
  const docName = isError ? 'errorktm' : 'rep_ktm';
  const totalPages = isError ? 1 : records.length * 2;

  const scrollToPage = (pageNum) => {
    setActivePage(pageNum);
    const el = document.getElementById(`ktm-page-${pageNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [86, 54] });
    if (isError) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text('Data tidak ditemukan', 43, 27, { align: 'center' });
      doc.save('errorktm.pdf');
      return;
    }

    records.forEach((rec, idx) => {
      if (idx > 0) doc.addPage([86, 54], 'landscape');

      // Halaman 1: Identitas Pemegang Kartu
      doc.setFillColor(243, 252, 255);
      doc.rect(0, 0, 86, 54, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 128, 0);
      doc.setFontSize(8);
      doc.text('IDENTITAS PEMEGANG KARTU', 43, 7, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(20, 20, 20);
      doc.setFontSize(6);
      const rows = [
        ['Nama', rec.nama],
        ['N I M', rec.nim],
        ['Tempat, Tgl. Lahir', rec.ttl],
        ['Alamat', rec.alamat],
        ['Jurusan', rec.fakultas],
        ['Program Studi', rec.prodiClean],
        ['Tahun Akademik', rec.tahunAkademik],
        ['HP', rec.noHp],
      ];
      let y = 12;
      rows.forEach(([lbl, val]) => {
        doc.text(lbl, 4, y);
        doc.text(':', 25, y);
        doc.text(String(val || '-').slice(0, 42), 27.5, y);
        y += 3.5;
      });

      doc.text('Tanda Tangan', 65, 42, { align: 'center' });
      doc.setFontSize(5.5);
      doc.text(rec.berlakuText, 4, 51);
      doc.text(rec.nama, 82, 51, { align: 'right' });

      // Halaman 2: Kartu Mahasiswa
      doc.addPage([86, 54], 'landscape');
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, 86, 54, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(7.5);
      doc.text('UNIVERSITAS IBN KHALDUN', 47, 6.5, { align: 'center' });
      doc.setFontSize(6.5);
      doc.text(rec.fakultasUpper, 47, 10, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(4.8);
      doc.text('Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor', 47, 12.6, { align: 'center' });
      doc.text('Telp. 0251-8356884 Fax', 47, 14.6, { align: 'center' });

      doc.setFillColor(0, 128, 0);
      doc.rect(1, 16, 84, 5.2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text('KARTU MAHASISWA', 43, 19.6, { align: 'center' });

      doc.setTextColor(15, 23, 42);
      doc.setFontSize(6);
      doc.setFont('helvetica', 'bold');
      doc.text(rec.nama, 22, 43.5, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.text(`NIM : ${rec.nim}`, 22, 46.5, { align: 'center' });

      doc.setFontSize(5.5);
      doc.text(`Bogor, ${rec.tanggalCetak}`, 64, 31, { align: 'center' });
      doc.setFont('helvetica', 'bold');
      doc.text(rec.pejabatNama, 64, 43.5, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.text(`NIP. ${rec.pejabatNip}`, 64, 46.5, { align: 'center' });

      doc.setFillColor(0, 128, 0);
      doc.rect(1, 48.5, 84, 4.5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(5);
      doc.text(
        'Bawalah selalu kartu ini dalam menghadiri setiap kegiatan Akademik',
        43,
        51.5,
        { align: 'center' }
      );
    });

    doc.save('rep_ktm.pdf');
  };

  const scaleFactor = zoom / 100;

  const content = (
    <div className="fixed inset-0 z-[130] bg-[#323639] text-slate-200 flex flex-col font-sans animate-fadeIn">
      {/* TOP DARK PDF-VIEWER TOOLBAR PERSIS GAMBAR SIAKAD */}
      <div className="h-[52px] bg-[#2a2d30] border-b border-black/40 px-4 flex items-center justify-between gap-3 shrink-0 print:hidden">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#005580] hover:bg-[#004466] text-white text-[12.5px] font-medium transition-colors cursor-pointer shrink-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Kembali</span>
          </button>
          <span className="text-[14px] font-medium text-slate-100 truncate">{docName}</span>
        </div>

        {/* CENTER PAGE & ZOOM CONTROLS */}
        <div className="hidden sm:flex items-center gap-3 text-[13px]">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-[#1f2124] text-slate-100 tabular-nums font-medium">
              {activePage}
            </span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-300 tabular-nums">{totalPages}</span>
          </div>

          <span className="h-4 w-[1px] bg-slate-600" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(70, z - 10))}
              className="w-7 h-7 rounded hover:bg-white/10 flex items-center justify-center text-slate-200 cursor-pointer"
              title="Perkecil"
            >
              −
            </button>
            <span className="px-2.5 py-0.5 rounded bg-[#1f2124] text-slate-100 tabular-nums text-[12.5px]">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(150, z + 10))}
              className="w-7 h-7 rounded hover:bg-white/10 flex items-center justify-center text-slate-200 cursor-pointer"
              title="Perbesar"
            >
              +
            </button>
          </div>
        </div>

        {/* RIGHT DOWNLOAD & PRINT */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="p-2 rounded hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
            title="Unduh PDF"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="p-2 rounded hover:bg-white/10 text-slate-200 transition-colors cursor-pointer"
            title="Cetak"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* MAIN VIEWER BODY: THUMBNAIL SIDEBAR + DARK CANVAS */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT THUMBNAIL SIDEBAR */}
        <aside className="hidden md:flex w-[195px] bg-[#2a2d30] border-r border-black/40 flex-col items-center py-5 gap-5 overflow-y-auto shrink-0 print:hidden">
          {isError ? (
            <button
              type="button"
              onClick={() => scrollToPage(1)}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="w-[122px] h-[78px] bg-white rounded-[2px] ring-[4px] ring-[#8ab4f8] flex items-center justify-center text-[7px] text-slate-700 shadow-md">
                Data tidak ditemukan
              </div>
              <span className="text-[12px] text-slate-200 font-medium">1</span>
            </button>
          ) : (
            records.flatMap((rec, idx) => {
              const pageBack = idx * 2 + 1;
              const pageFront = idx * 2 + 2;
              return [
                <button
                  key={`thumb-back-${rec.kode}`}
                  type="button"
                  onClick={() => scrollToPage(pageBack)}
                  className="flex flex-col items-center gap-2 cursor-pointer"
                >
                  <div
                    className={`w-[122px] h-[78px] bg-[#f3fcff] rounded-[2px] p-1.5 flex flex-col justify-between text-left shadow-md overflow-hidden transition-all ${
                      activePage === pageBack
                        ? 'ring-[4px] ring-[#8ab4f8]'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="text-[5px] font-bold text-[#008000] text-center">
                      IDENTITAS PEMEGANG KARTU
                    </div>
                    <div className="space-y-0.5 text-[4px] text-slate-700 leading-tight">
                      <div className="truncate">Nama : {rec.nama}</div>
                      <div className="truncate">NIM : {rec.nim}</div>
                      <div className="truncate">Prodi : {rec.prodiClean}</div>
                    </div>
                    <div className="text-[3.5px] text-slate-500 flex justify-between">
                      <span>Berlaku mahasiswa</span>
                      <span className="truncate max-w-[50px]">{rec.nama}</span>
                    </div>
                  </div>
                  <span className="text-[12px] text-slate-200 font-medium">{pageBack}</span>
                </button>,
                <button
                  key={`thumb-front-${rec.kode}`}
                  type="button"
                  onClick={() => scrollToPage(pageFront)}
                  className="flex flex-col items-center gap-2 cursor-pointer"
                >
                  <div
                    className={`w-[122px] h-[78px] bg-white rounded-[2px] flex flex-col justify-between shadow-md overflow-hidden transition-all ${
                      activePage === pageFront
                        ? 'ring-[4px] ring-[#8ab4f8]'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="text-[4.5px] font-bold text-slate-800 text-center pt-1 px-1 truncate">
                      UNIVERSITAS IBN KHALDUN
                    </div>
                    <div className="bg-[#008000] text-white text-[5px] font-bold text-center py-0.5">
                      KARTU MAHASISWA
                    </div>
                    <div className="flex items-center justify-between px-2 py-1 flex-1">
                      <div
                        className={`w-6 h-7 ${rec.warna || 'bg-sky-700'} text-white text-[7px] font-bold flex items-center justify-center`}
                      >
                        {rec.inisial}
                      </div>
                      <div className="text-[4px] text-slate-600 text-right">
                        <div>Bogor</div>
                        <div className="font-bold mt-2">{rec.pejabatNama}</div>
                      </div>
                    </div>
                    <div className="bg-[#008000] h-1.5 w-full" />
                  </div>
                  <span className="text-[12px] text-slate-200 font-medium">{pageFront}</span>
                </button>,
              ];
            })
          )}
        </aside>

        {/* CENTER DARK PDF CANVAS */}
        <main className="flex-1 overflow-auto bg-[#323639] p-6 sm:p-10 flex flex-col items-center gap-6 print:bg-white print:p-0">
          {isError ? (
            <div
              id="ktm-page-1"
              style={{ transform: `scale(${scaleFactor})`, transformOrigin: 'top center' }}
              className="w-[460px] max-w-full h-[290px] bg-white shadow-2xl flex items-center justify-center text-slate-900 text-[15px] font-normal shrink-0"
            >
              Data tidak ditemukan
            </div>
          ) : (
            records.map((rec, idx) => {
              const pageBack = idx * 2 + 1;
              const pageFront = idx * 2 + 2;
              return (
                <div
                  key={rec.kode}
                  style={{ transform: `scale(${scaleFactor})`, transformOrigin: 'top center' }}
                  className="flex flex-col items-center gap-5 shrink-0"
                >
                  {/* HALAMAN 1: IDENTITAS PEMEGANG KARTU (SISI BELAKANG) */}
                  <div
                    id={`ktm-page-${pageBack}`}
                    onClick={() => setActivePage(pageBack)}
                    className="w-[460px] max-w-[92vw] min-h-[292px] bg-[#f3fcff] shadow-2xl border border-slate-300 px-5 py-4 text-slate-900 flex flex-col justify-between"
                  >
                    <div>
                      <h2 className="text-center text-[15px] font-bold text-[#008000] tracking-wide mb-3">
                        IDENTITAS PEMEGANG KARTU
                      </h2>

                      <table className="w-full text-[11px] leading-[1.55] text-slate-900">
                        <tbody>
                          <tr>
                            <td className="w-[125px] align-top">Nama</td>
                            <td className="w-[14px] align-top">:</td>
                            <td className="align-top">{rec.nama}</td>
                          </tr>
                          <tr>
                            <td className="align-top">N I M</td>
                            <td className="align-top">:</td>
                            <td className="align-top tabular-nums">{rec.nim}</td>
                          </tr>
                          <tr>
                            <td className="align-top">Tempat, Tgl. Lahir</td>
                            <td className="align-top">:</td>
                            <td className="align-top">{rec.ttl}</td>
                          </tr>
                          <tr>
                            <td className="align-top">Alamat</td>
                            <td className="align-top">:</td>
                            <td className="align-top">{rec.alamat}</td>
                          </tr>
                          <tr>
                            <td className="align-top">Jurusan</td>
                            <td className="align-top">:</td>
                            <td className="align-top">{rec.fakultas}</td>
                          </tr>
                          <tr>
                            <td className="align-top">Program Studi</td>
                            <td className="align-top">:</td>
                            <td className="align-top">{rec.prodiClean}</td>
                          </tr>
                          <tr>
                            <td className="align-top">Tahun Akademik</td>
                            <td className="align-top">:</td>
                            <td className="align-top">{rec.tahunAkademik}</td>
                          </tr>
                          <tr>
                            <td className="align-top">HP</td>
                            <td className="align-top">:</td>
                            <td className="align-top tabular-nums">{rec.noHp}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-3">
                      <div className="text-right pr-12 text-[11px] text-slate-800 mb-6">
                        Tanda Tangan
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] text-slate-900">
                        <span>{rec.berlakuText}</span>
                        <span className="font-normal">{rec.nama}</span>
                      </div>
                    </div>
                  </div>

                  {/* HALAMAN 2: KARTU MAHASISWA (SISI DEPAN) */}
                  <div
                    id={`ktm-page-${pageFront}`}
                    onClick={() => setActivePage(pageFront)}
                    className="w-[460px] max-w-[92vw] min-h-[292px] bg-white shadow-2xl border border-slate-400 p-[3px] flex flex-col justify-between"
                  >
                    <div className="border border-slate-500 flex-1 flex flex-col justify-between bg-[#f8fdfb]">
                      {/* KOP KTM */}
                      {gunakanKop && (
                        <div className="flex items-center gap-3 px-3 pt-2 pb-1.5">
                          <img
                            src={logoUika}
                            alt="Logo UIKA"
                            className="w-[46px] h-[46px] object-contain shrink-0"
                          />
                          <div className="flex-1 text-center pr-8 leading-tight">
                            <div className="text-[13px] font-bold text-slate-900 uppercase">
                              UNIVERSITAS IBN KHALDUN
                            </div>
                            <div className="text-[11.5px] font-bold text-slate-900 uppercase">
                              {rec.fakultasUpper}
                            </div>
                            <div className="text-[8.5px] text-slate-700 mt-0.5">
                              Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
                            </div>
                            <div className="text-[8.5px] text-slate-700">
                              Telp. 0251-8356884 Fax
                            </div>
                          </div>
                        </div>
                      )}

                      {/* BANNER HIJAU KARTU MAHASISWA */}
                      <div className="bg-[#008000] text-white text-center font-bold text-[15px] py-1 tracking-wider uppercase">
                        KARTU MAHASISWA
                      </div>

                      {/* AREA PROFIL DUMMY & TANDA TANGAN DEKAN */}
                      <div className="flex-1 px-6 py-3 flex items-end justify-between gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-[86px] h-[104px] ${
                              rec.warna || 'bg-sky-700'
                            } text-white flex flex-col items-center justify-center rounded-2xs shadow-xs mb-2 select-none`}
                          >
                            <span className="text-[28px] font-bold tracking-wider">
                              {rec.inisial}
                            </span>
                            <span className="text-[7px] uppercase tracking-widest opacity-85 mt-0.5">
                              {rec.isFoto ? 'Foto Mhs' : 'Profil Mhs'}
                            </span>
                          </div>
                          <div className="text-[10.5px] font-bold text-slate-900 text-center leading-tight">
                            {rec.nama}
                          </div>
                          <div className="text-[10px] text-slate-800 text-center mt-0.5 tabular-nums">
                            NIM : {rec.nim}
                          </div>
                        </div>

                        <div className="text-center text-[10px] text-slate-900 pb-0.5 pr-2">
                          <div>Bogor, {rec.tanggalCetak}</div>
                          <div className="h-[46px]" />
                          <div className="font-bold underline underline-offset-2">
                            {rec.pejabatNama}
                          </div>
                          <div className="mt-0.5 tabular-nums">NIP. {rec.pejabatNip}</div>
                        </div>
                      </div>

                      {/* FOOTER HIJAU BAWAH KTM */}
                      <div className="bg-[#008000] text-white text-center text-[9.5px] py-1 px-2">
                        Bawalah selalu kartu ini dalam menghadiri setiap kegiatan Akademik
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </main>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewKtm;

