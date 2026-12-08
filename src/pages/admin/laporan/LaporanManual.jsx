import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import logoUika from '../../../assets/img/logo.jpg';
import Select2Dropdown from '../../../components/ui/Select2Dropdown';
import {
  LAPORAN_MANUAL_PERIODE_OPTIONS,
  LAPORAN_MANUAL_PRODI_OPTIONS,
  computePerbandinganPmbRows,
  getActivePrinterRole,
} from '../../../data/laporanData';

/** Alamat: /admin/laporan/manual | Alias SIAKAD: /admin/repp_laporan | Komponen UI: Cetak Laporan Manual SIAKAD */

const NAMA_LAPORAN_OPTIONS = [
  '-- Pilih Nama Laporan --',
  'Repot Perbandingan PMB Tiap Periode Prodi',
];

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

const LaporanManual = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [namaLaporan, setNamaLaporan] = useState('-- Pilih Nama Laporan --');
  const [periodePendaftaran, setPeriodePendaftaran] = useState('-- Semua Pilihan --');
  const [programStudi, setProgramStudi] = useState('-- Semua Pilihan --');
  const [formatLaporan, setFormatLaporan] = useState('HTML');
  const [gunakanKop, setGunakanKop] = useState(true);
  const [toast, setToast] = useState(null);

  const showPreview = searchParams.get('preview') === '1';
  const isReportSelected = Boolean(namaLaporan && !namaLaporan.startsWith('--'));

  const comparisonRows = useMemo(
    () => computePerbandinganPmbRows(periodePendaftaran, programStudi),
    [periodePendaftaran, programStudi]
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleClosePreview = () => {
    if (location.state?.fromLaporanManual) {
      navigate(-1);
    } else {
      navigate(location.pathname, { replace: true });
    }
  };

  const downloadExcel = () => {
    const tableHtml =
      comparisonRows.length > 0
        ? `<table border="1">
            <thead>
              <tr style="background:#f2f2f2;font-weight:bold;">
                <th>No</th>
                <th>KETERANGAN</th>
                <th>PERIODE 1</th>
                <th>PERIODE 2</th>
                <th>PERIODE 3</th>
              </tr>
            </thead>
            <tbody>
              ${comparisonRows
                .map(
                  (r) =>
                    `<tr><td>${r.no}</td><td>${r.keterangan}</td><td>${r.periode1}</td><td>${r.periode2}</td><td>${r.periode3}</td></tr>`
                )
                .join('')}
            </tbody>
          </table>`
        : '';
    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"></head>
      <body>
        <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
        <h3>${namaLaporan}</h3>
        ${tableHtml}
      </body>
      </html>
    `;
    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rep_laporan.xls';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadPdf = () => {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    if (gunakanKop) {
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('UNIVERSITAS IBN KHALDUN BOGOR', 148, 14, { align: 'center' });
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text('Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor', 148, 19, { align: 'center' });
    }
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(namaLaporan, 148, gunakanKop ? 30 : 18, { align: 'center' });

    if (comparisonRows.length > 0) {
      let y = gunakanKop ? 40 : 28;
      doc.setFontSize(9);
      doc.text('No', 16, y);
      doc.text('KETERANGAN', 28, y);
      doc.text('PERIODE 1', 165, y);
      doc.text('PERIODE 2', 205, y);
      doc.text('PERIODE 3', 245, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      comparisonRows.forEach((r) => {
        doc.text(String(r.no), 16, y);
        doc.text(r.keterangan, 28, y);
        doc.text(String(r.periode1), 165, y);
        doc.text(String(r.periode2), 205, y);
        doc.text(String(r.periode3), 245, y);
        y += 6.5;
      });
    }
    doc.save('rep_laporan.pdf');
  };

  const handleTampilkan = (e) => {
    e.preventDefault();
    if (!isReportSelected) return;
    if (formatLaporan === 'PDF') {
      downloadPdf();
      return;
    }
    if (formatLaporan === 'Excel (XLS)') {
      downloadExcel();
      return;
    }
    navigate(`${location.pathname}?preview=1`, { state: { fromLaporanManual: true } });
  };

  const handleOpenNewTab = () => {
    if (!isReportSelected) return;
    if (formatLaporan === 'PDF') {
      downloadPdf();
      return;
    }
    if (formatLaporan === 'Excel (XLS)') {
      downloadExcel();
      return;
    }

    const reportWindow = window.open('', '_blank');
    if (!reportWindow) {
      showToast('Pop-up terblokir! Izinkan pop-up browser untuk membuka tab baru.');
      return;
    }

    const logoAbsUrl = `${window.location.origin}${logoUika}`;
    const tableHtml =
      comparisonRows.length > 0
        ? `<table class="data-tbl">
            <thead>
              <tr>
                <th style="width:48px;">No</th>
                <th>KETERANGAN</th>
                <th style="width:140px;">PERIODE 1</th>
                <th style="width:140px;">PERIODE 2</th>
                <th style="width:140px;">PERIODE 3</th>
              </tr>
            </thead>
            <tbody>
              ${comparisonRows
                .map(
                  (r) => `
                <tr>
                  <td>${r.no}</td>
                  <td>${r.keterangan}</td>
                  <td>${r.periode1}</td>
                  <td>${r.periode2}</td>
                  <td>${r.periode3}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>`
        : '';

    reportWindow.document.open();
    reportWindow.document.write(`<!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>${namaLaporan}</title>
        <style>
          * { box-sizing: border-box; }
          body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; background: #ffffff; color: #0f172a; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
          .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
          .top-bar-title { font-size: 17px; color: #64748b; }
          .btn-cetak { background: #5bc0de; color: #fff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
          .wrap { max-width: 1080px; margin: 0 auto; padding: 24px 20px; width: 100%; }
          .kop { display: flex; align-items: center; gap: 16px; padding-bottom: 10px; }
          .kop img { width: 82px; height: 82px; object-fit: contain; margin-left: 8px; }
          .kop-text { flex: 1; text-align: center; padding-right: 60px; }
          .kop-text h2 { margin: 0; font-size: 20px; letter-spacing: 0.4px; }
          .kop-text p { margin: 2px 0 0 0; font-size: 11.5px; color: #334155; }
          .double-line { border-top: 2px solid #64748b; border-bottom: 1px solid #64748b; height: 4px; margin-bottom: 18px; }
          .doc-title { text-align: center; font-size: 15px; font-weight: bold; margin: 14px 0 18px 0; }
          .data-tbl { width: 100%; border-collapse: collapse; font-size: 12px; }
          .data-tbl th, .data-tbl td { border: 1px solid #334155; padding: 6px 8px; }
          .data-tbl th { text-align: center; font-weight: bold; }
          .watermark { padding: 12px 24px; font-size: 9px; color: #64748b; font-family: monospace; }
          @media print { .top-bar { display: none; } .wrap { padding: 8mm; } }
        </style>
      </head>
      <body>
        <div>
          <div class="top-bar">
            <div class="top-bar-title">${namaLaporan}</div>
            <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
          </div>
          <div class="wrap">
            ${
              gunakanKop
                ? `<div class="kop">
                    <img src="${logoAbsUrl}" alt="Logo UIKA" onerror="this.style.display='none'" />
                    <div class="kop-text">
                      <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
                      <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
                      <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
                    </div>
                  </div>
                  <div class="double-line"></div>`
                : ''
            }
            <h1 class="doc-title">${namaLaporan}</h1>
            ${tableHtml}
          </div>
        </div>
        <div class="watermark">
          Dicetak oleh: ${getActivePrinterRole()}, pada ${getPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/rep_laporan
        </div>
      </body>
      </html>`);
    reportWindow.document.close();
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-5 right-5 z-[9998] px-4 py-2.5 rounded shadow-lg text-white text-[13.5px] bg-amber-600 animate-fadeIn">
            <span>{toast}</span>
          </div>,
          document.body
        )}

      <div className="max-w-[680px] mx-auto px-4 sm:px-6 pt-4">
        {/* BREADCRUMB */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Laporan</span>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Laporan Manual</span>
          <span className="text-slate-400">›</span>
          <span className="text-slate-700 font-semibold">Cetak Laporan Manual</span>
        </div>

        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-4">Laporan Manual</h1>

        {/* KARTU 1: PILIH NAMA LAPORAN */}
        <div className="bg-white rounded-[3px] shadow-xs border border-slate-200 border-t-[3px] border-t-[#00a65a] mb-5">
          <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3.5 gap-2">
            <label className="text-[13px] font-semibold text-[#5271a8]">Nama Laporan</label>
            <Select2Dropdown
              value={namaLaporan}
              options={NAMA_LAPORAN_OPTIONS}
              onChange={(val) => {
                setNamaLaporan(val);
                setPeriodePendaftaran('-- Semua Pilihan --');
                setProgramStudi('-- Semua Pilihan --');
              }}
              emptyText="No Results Found"
            />
          </div>
        </div>

        {/* KARTU 2: PARAMETER LAPORAN MANUAL (MUNCUL SETELAH NAMA LAPORAN DIPILIH) */}
        {isReportSelected && (
          <form
            onSubmit={handleTampilkan}
            className="bg-white rounded-[3px] shadow-xs border border-slate-200 border-t-[3px] border-t-[#00a65a] divide-y divide-slate-100 animate-fadeIn"
          >
            {/* Periode Pendaftaran (WAJIB DIPILIH) */}
            <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
              <label className="text-[13px] font-semibold text-[#5271a8] leading-snug">
                Periode Pendaftaran{' '}
                <span className="text-[#dd4b39] font-bold">(WAJIB DIPILIH)</span>
              </label>
              <select
                value={periodePendaftaran}
                onChange={(e) => setPeriodePendaftaran(e.target.value)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
              >
                {LAPORAN_MANUAL_PERIODE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Program Studi */}
            <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
              <label className="text-[13px] font-semibold text-[#5271a8]">Program Studi</label>
              <select
                value={programStudi}
                onChange={(e) => setProgramStudi(e.target.value)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
              >
                {LAPORAN_MANUAL_PRODI_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Format */}
            <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
              <label className="text-[13px] font-semibold text-[#5271a8]">Format</label>
              <select
                value={formatLaporan}
                onChange={(e) => setFormatLaporan(e.target.value)}
                className="w-full h-[34px] px-3 border border-slate-300 rounded-xs text-[13px] text-slate-700 bg-white outline-none focus:border-[#00a65a] cursor-pointer"
              >
                <option value="HTML">HTML</option>
                <option value="PDF">PDF</option>
                <option value="Excel (XLS)">Excel (XLS)</option>
              </select>
            </div>

            {/* KOP */}
            <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 hover:bg-slate-50/40 transition-colors gap-2">
              <label className="text-[13px] font-semibold text-[#5271a8]">KOP</label>
              <label className="inline-flex items-center gap-2 text-[13px] text-slate-700 cursor-pointer w-fit">
                <input
                  type="checkbox"
                  checked={gunakanKop}
                  onChange={(e) => setGunakanKop(e.target.checked)}
                  className="w-4 h-4 accent-[#0f172a] rounded-xs cursor-pointer"
                />
                <span>Gunakan KOP</span>
              </label>
            </div>

            {/* Keterangan */}
            <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] items-center px-4 py-3 gap-2">
              <label className="text-[13px] font-semibold text-[#5271a8]">Keterangan</label>
              <div className="text-[12.5px] text-slate-500" />
            </div>

            {/* TOMBOL AKSI */}
            <div className="px-4 py-3.5 flex flex-wrap justify-end items-center gap-2 bg-white">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#3b5bdb] hover:bg-[#324ec2] text-white px-4 h-[35px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.4"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span>Tampilkan</span>
              </button>
              <button
                type="button"
                onClick={handleOpenNewTab}
                className="inline-flex items-center gap-1.5 bg-[#3b5bdb] hover:bg-[#324ec2] text-white px-4 h-[35px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                <span>Lihat di Tab Baru</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* PRATINJAU PENUH REP_LAPORAN PERSIS GAMBAR 5 & 6 SIAKAD */}
      {showPreview &&
        isReportSelected &&
        formatLaporan === 'HTML' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between">
            <div>
              {/* TOP BAR */}
              <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-20">
                <div className="text-[17px] text-slate-600 font-normal">{namaLaporan}</div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleClosePreview}
                    className="inline-flex items-center gap-1.5 bg-[#005580] hover:bg-[#004466] text-white px-3.5 h-[34px] rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M15 19l-7-7 7-7"
                      />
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

              <div className="max-w-[1080px] mx-auto px-5 sm:px-8 py-6">
                {/* KOP UIKA */}
                {gunakanKop && (
                  <div className="mb-5">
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

                <h1 className="text-center font-bold text-[15px] text-slate-900 mt-4 mb-5">
                  {namaLaporan}
                </h1>

                {/* TABEL 11 BARIS PERBANDINGAN 3 PERIODE (HANYA TAMPIL JIKA PERIODE DIPILIH — PERSIS GAMBAR 5 & 6) */}
                {comparisonRows.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-slate-700 text-[12px]">
                      <thead>
                        <tr className="bg-white text-slate-900 font-bold text-center">
                          <th className="border border-slate-700 px-2.5 py-2 w-[48px]">No</th>
                          <th className="border border-slate-700 px-3 py-2">KETERANGAN</th>
                          <th className="border border-slate-700 px-3 py-2 w-[150px]">PERIODE 1</th>
                          <th className="border border-slate-700 px-3 py-2 w-[150px]">PERIODE 2</th>
                          <th className="border border-slate-700 px-3 py-2 w-[150px]">PERIODE 3</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparisonRows.map((row) => (
                          <tr key={row.no} className="bg-white hover:bg-slate-50">
                            <td className="border border-slate-700 px-2.5 py-1.5 tabular-nums">
                              {row.no}
                            </td>
                            <td className="border border-slate-700 px-3 py-1.5">
                              {row.keterangan}
                            </td>
                            <td className="border border-slate-700 px-3 py-1.5 tabular-nums">
                              {row.periode1}
                            </td>
                            <td className="border border-slate-700 px-3 py-1.5 tabular-nums">
                              {row.periode2}
                            </td>
                            <td className="border border-slate-700 px-3 py-1.5 tabular-nums">
                              {row.periode3}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* WATERMARK KIRI BAWAH */}
            <div className="px-6 py-3 text-[9px] text-slate-500 font-mono">
              Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
              siakad.uika-bogor.ac.id/spmb/rep_laporan
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default LaporanManual;
