import { useState, useMemo, useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { REKAP_PENDAFTAR_RPL_DATA } from '../../../../data/rplData';
import { getActivePrinterRole, stripJenjangProdi } from '../../../../data/laporanData';
import logoUika from '../../../../assets/img/Logo.jpg';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
} from '../../../../hooks/useReferensi';
import Select2Dropdown from '../../../../components/ui/Select2Dropdown';

const RekapPendaftarRpl = () => {
  // STATE PARAMETER FORM SESUAI TAMPILAN RESMI SIAKAD UIKA
  const [periode, setPeriode] = useState('2025 Genap');
  const [jenisLaporan, setJenisLaporan] = useState('-- Pilih Jenis Laporan --');
  const [jenisPendaftaran, setJenisPendaftaran] = useState('-- Pilih Jenis Pendaftaran --');
  const [statusPendaftar, setStatusPendaftar] = useState('-- Pilih Status Pendaftar --');
  const [jalurPendaftar, setJalurPendaftar] = useState('-- Pilih Jalur Pendaftar --');
  const [gelombang, setGelombang] = useState('-- Pilih Gelombang --');
  const [sistemKuliah, setSistemKuliah] = useState('-- Pilih Sistem Kuliah --');
  const [searchPendaftar, setSearchPendaftar] = useState('');
  const [formatLaporan, setFormatLaporan] = useState('HTML');
  const [gunakanKop, setGunakanKop] = useState(true);

  // STATE VALIDASI & MODAL ERROR INFORMASI (PERSIS GAMBAR REFERENSI)
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);

  // STATE PREVIEW HASIL LAPORAN (HTML)
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef(null);
  const pdfTemplateRef = useRef(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // DATA OPSI PILIHAN (DIPERTAHANKAN SESUAI KEBUTUHAN SISTEM)
  const periodeOptions = [
    '2025 Genap',
    '2025 Ganjil',
    '2026 Genap',
    '2026 Ganjil',
    '2024 Genap',
    '2024 Ganjil',
  ];

  const jenisLaporanOptions = [
    '-- Pilih Jenis Laporan --',
    'Lampiran SK',
    'Data Pendaftar',
  ];

  const jenisPendaftaranOptions = [
    '-- Pilih Jenis Pendaftaran --',
    'RPL Transfer SKS ',
    'RPL Perolehan SKS ',
  ];

  const statusPendaftarOptions = [
    '-- Pilih Status Pendaftar --',
    'Diterima Mahasiswa',
    'Direkomendasikan',
  ];

  const jalurOptions = useJalurOptions('-- Pilih Jalur Pendaftar --');

  const gelombangOptions = useGelombangOptions('-- Pilih Gelombang --');

  const sistemKuliahOptions = useSistemKuliahOptions('-- Pilih Sistem Kuliah --');

  const formatOptions = ['HTML', 'PDF', 'Excel (XLS)'];

  // FILTER DATA
  const filteredData = useMemo(() => {
    return REKAP_PENDAFTAR_RPL_DATA.filter((item) => {
      if (searchPendaftar.trim()) {
        const query = searchPendaftar.toLowerCase();
        const matchProdi = item.prodi.toLowerCase().includes(query);
        const matchFakultas = item.fakultas.toLowerCase().includes(query);
        if (!matchProdi && !matchFakultas) return false;
      }
      return true;
    });
  }, [searchPendaftar]);

  // TOTAL STATISTIK
  const totals = useMemo(() => {
    return filteredData.reduce(
      (acc, cur) => ({
        dayaTampung: acc.dayaTampung + cur.dayaTampung,
        pendaftar: acc.pendaftar + cur.pendaftar,
        berkasLengkap: acc.berkasLengkap + cur.berkasLengkap,
        lulusAsesmen: acc.lulusAsesmen + cur.lulusAsesmen,
        daftarUlang: acc.daftarUlang + cur.daftarUlang,
      }),
      { dayaTampung: 0, pendaftar: 0, berkasLengkap: 0, lulusAsesmen: 0, daftarUlang: 0 }
    );
  }, [filteredData]);

  // HELPER FORMAT TANGGAL DAN WAKTU CETAK RESMI SIAKAD
  const getFullTimestampText = () => {
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    return `${day} ${month} ${year} ${time} WIB`;
  };

  const getFilenameTimestamp = () => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  };

  // VALIDASI FORM (FIELD WAJIB: Jenis Laporan* & Status Pendaftar*)
  const validateForm = () => {
    const isJenisLaporanValid = jenisLaporan !== '-- Pilih Jenis Laporan --';
    const isStatusValid = statusPendaftar !== '-- Pilih Status Pendaftar --';

    if (!isJenisLaporanValid || !isStatusValid) {
      setHasAttemptedSubmit(true);
      setShowValidationModal(true);
      return false;
    }

    return true;
  };

  // DOWNLOAD OTOMATIS EXCEL (.XLS)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Rekapitulasi RPL</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
        <meta charset="utf-8">
      </head>
      <body>
        <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
        <h3>LAPORAN REKAPITULASI PENDAFTAR RPL - ${jenisLaporan.toUpperCase()}</h3>
        <p>Periode: ${periode} | Jenis Pendaftaran: ${jenisPendaftaran} | Jalur: ${jalurPendaftar} | Gelombang: ${gelombang} | Sistem Kuliah: ${sistemKuliah}</p>
        <table border="1">
          <thead>
            <tr style="background-color: #f2f2f2; font-weight: bold;">
              <th>No</th>
              <th>Program Studi</th>
              <th>Fakultas</th>
              <th>Jenjang</th>
              <th>Daya Tampung</th>
              <th>Pendaftar</th>
              <th>Berkas Lengkap</th>
              <th>Lulus Asesmen</th>
              <th>Daftar Ulang</th>
            </tr>
          </thead>
          <tbody>
            ${filteredData.map((item, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>${stripJenjangProdi(item.prodi)}</td>
                <td>${item.fakultas}</td>
                <td>${item.jenjang}</td>
                <td>${item.dayaTampung}</td>
                <td>${item.pendaftar}</td>
                <td>${item.berkasLengkap}</td>
                <td>${item.lulusAsesmen}</td>
                <td>${item.daftarUlang}</td>
              </tr>
            `).join('')}
            <tr style="font-weight: bold; background-color: #e6e6e6;">
              <td colspan="4">TOTAL KESELURUHAN</td>
              <td>${totals.dayaTampung}</td>
              <td>${totals.pendaftar}</td>
              <td>${totals.berkasLengkap}</td>
              <td>${totals.lulusAsesmen}</td>
              <td>${totals.daftarUlang}</td>
            </tr>
          </tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${getFilenameTimestamp()} - laporan_perekapitulasi_pendaftar_rpl.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // DOWNLOAD OTOMATIS PDF (.PDF) PERSIS GAMBAR REFERENSI RESMI SIAKAD
  const downloadPdf = async () => {
    const reportElement = pdfTemplateRef.current;
    if (!reportElement) return;

    try {
      setIsGeneratingPdf(true);

      // Pastikan elemen terlihat untuk ditangkap html2canvas dengan skala tinggi (high DPI)
      reportElement.style.display = 'block';
      reportElement.style.position = 'fixed';
      reportElement.style.top = '0';
      reportElement.style.left = '0';
      reportElement.style.zIndex = '-9999';

      const canvas = await html2canvas(reportElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      // Kembalikan style elemen
      reportElement.style.display = 'none';
      reportElement.style.position = 'static';
      reportElement.style.zIndex = 'auto';

      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = 297;
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, Math.min(pdfHeight, 210));
      const filename = `${getFilenameTimestamp()} - laporan_perekapitulasi_pendaftar_rpl.pdf`;
      pdf.save(filename);
    } catch (err) {
      console.error('Gagal generate PDF:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // HANDLE TOMBOL TAMPILKAN
  const handleTampilkan = (e) => {
    e.preventDefault();

    // Validasi isian yang wajib diisi
    if (!validateForm()) return;

    // Logika format:
    // Format HTML: hanya tampilkan datanya saja di bawah form
    // Format PDF / Excel: langsung otomatis download
    if (formatLaporan === 'HTML') {
      setShowPreview(true);
      setTimeout(() => {
        if (previewRef.current) {
          previewRef.current.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (formatLaporan === 'PDF') {
      downloadPdf();
    } else if (formatLaporan === 'Excel (XLS)') {
      downloadExcel();
    }
  };

  // HANDLE TOMBOL LIHAT DI TAB BARU
  const handleLihatTabBaru = () => {
    // Validasi isian yang wajib diisi
    if (!validateForm()) return;

    // Jika format PDF atau Excel, langsung otomatis terdownload
    if (formatLaporan === 'PDF') {
      downloadPdf();
      return;
    }

    if (formatLaporan === 'Excel (XLS)') {
      downloadExcel();
      return;
    }

    // Jika format HTML, buka halaman HTML printable di tab baru persis format SIAKAD
    const reportWindow = window.open('', '_blank');
    if (!reportWindow) {
      alert('Pop-up terblokir! Silakan izinkan pop-up di browser Anda.');
      return;
    }

    const reportHtml = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>${getFilenameTimestamp()} - laporan_perekapitulasi_pendaftar_rpl</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 25px 35px;
            color: #000000;
            background: #ffffff;
            font-size: 11px;
          }
          .kop-header {
            display: flex;
            align-items: center;
            margin-bottom: 8px;
          }
          .kop-logo {
            width: 75px;
            height: 75px;
            object-fit: contain;
            margin-right: 20px;
          }
          .kop-content {
            flex: 1;
            text-align: center;
            padding-right: 95px;
          }
          .kop-title {
            font-size: 17px;
            font-weight: bold;
            margin: 0;
            text-transform: uppercase;
          }
          .kop-address {
            font-size: 11px;
            margin: 3px 0 0 0;
          }
          .kop-contact {
            font-size: 10.5px;
            margin: 2px 0 0 0;
          }
          .double-divider {
            border-top: 2.5px solid #000;
            border-bottom: 1px solid #000;
            height: 3px;
            margin: 8px 0 14px 0;
          }
          .report-heading {
            text-align: center;
            margin-bottom: 15px;
          }
          .report-empty-notice {
            font-size: 11px;
            font-weight: bold;
            margin-bottom: 2px;
          }
          .report-title {
            font-size: 12.5px;
            font-weight: bold;
            text-transform: uppercase;
            margin: 0;
          }
          .meta-grid {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            font-size: 11px;
          }
          .meta-table {
            border-collapse: collapse;
          }
          .meta-table td {
            padding: 2px 4px;
          }
          .meta-label {
            font-weight: bold;
            width: 125px;
          }
          table.main-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 10.5px;
            margin-top: 8px;
          }
          table.main-table th, table.main-table td {
            border: 1px solid #000000;
            padding: 5px 6px;
          }
          table.main-table th {
            background-color: #ffffff;
            font-weight: bold;
            text-align: center;
          }
          .watermark-footer {
            margin-top: 25px;
            font-size: 8.5px;
            color: #555555;
            font-family: monospace;
          }
          @media print {
            body { margin: 10mm 15mm; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom: 15px; text-align: right;">
          <button onclick="window.print()" style="padding: 6px 14px; background: #286090; color: white; border: none; border-radius: 3px; cursor: pointer; font-weight: bold; font-size: 12px;">
            Cetak / Simpan PDF
          </button>
        </div>

        ${
          gunakanKop
            ? `
          <div class="kop-header">
            <img src="${window.location.origin}${logoUika}" class="kop-logo" alt="Logo UIKA" onerror="this.style.display='none'" />
            <div class="kop-content">
              <h1 class="kop-title">UNIVERSITAS IBN KHALDUN BOGOR</h1>
              <p class="kop-address">Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
              <p class="kop-contact">Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
            </div>
          </div>
          <div class="double-divider"></div>
        `
            : ''
        }

        <div class="report-heading">
          ${jenisLaporan === 'Lampiran SK' ? '<div class="report-empty-notice">Tidak ada data yang ditemukan</div>' : ''}
          <h2 class="report-title">
            LAPORAN REKAPITULASI PENDAFTAR RPL - ${jenisLaporan.toUpperCase()}
          </h2>
        </div>

        <div class="meta-grid">
          <table class="meta-table" style="width: 48%;">
            <tr>
              <td class="meta-label">Periode</td>
              <td>: ${periode}</td>
            </tr>
            <tr>
              <td class="meta-label">Jalur</td>
              <td>: ${jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'Semua Jalur'}</td>
            </tr>
            <tr>
              <td class="meta-label">Sistem Kuliah</td>
              <td>: ${sistemKuliah !== '-- Pilih Sistem Kuliah --' ? sistemKuliah : 'Semua Sistem Kuliah'}</td>
            </tr>
          </table>

          <table class="meta-table" style="width: 48%;">
            <tr>
              <td class="meta-label">Jenis Pendaftaran</td>
              <td>: ${jenisPendaftaran !== '-- Pilih Jenis Pendaftaran --' ? jenisPendaftaran : 'Semua'}</td>
            </tr>
            <tr>
              <td class="meta-label">Gelombang</td>
              <td>: ${gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Semua Gelombang'}</td>
            </tr>
          </table>
        </div>

        <table class="main-table">
          ${
            jenisLaporan === 'Lampiran SK'
              ? `
            <thead>
              <tr>
                <th style="width: 35px;">No.</th>
                <th style="width: 120px;">Pendaftar</th>
                <th style="width: 170px;">Prodi Tujuan</th>
                <th>Kode dan Nama Mata Kuliah</th>
                <th style="width: 90px;">Jumlah SKS</th>
                <th style="width: 65px;">Nilai</th>
                <th style="width: 80px;">Asal CP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colspan="7" style="text-align: center; padding: 12px 6px;">Data tidak ditemukan</td>
              </tr>
            </tbody>
          `
              : `
            <thead>
              <tr>
                <th style="width: 35px;">No</th>
                <th style="width: 130px;">No. Pendaftar</th>
                <th>Nama Mahasiswa</th>
                <th>Program Studi</th>
                <th style="width: 120px;">Jalur</th>
                <th style="width: 90px;">Gelombang</th>
                <th style="width: 100px;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${filteredData
                .map(
                  (item, idx) => `
                <tr>
                  <td style="text-align: center;">${idx + 1}</td>
                  <td style="text-align: center; font-family: monospace;">2621107${idx}00${idx + 1}</td>
                  <td><strong>${stripJenjangProdi(item.prodi)}</strong></td>
                  <td>${item.fakultas}</td>
                  <td style="text-align: center;">${jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'RPL PEROLEHAN SKS'}</td>
                  <td style="text-align: center;">${gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Gelombang 1'}</td>
                  <td style="text-align: center;">${statusPendaftar}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          `
          }
        </table>

        <div class="watermark-footer">
          Dicetak oleh: ${getActivePrinterRole()}, waktu ${getFullTimestampText()} | siakad.uika-bogor.ac.id/spmb/repp_penerimaanrpl
        </div>
      </body>
      </html>
    `;

    reportWindow.document.open();
    reportWindow.document.write(reportHtml);
    reportWindow.document.close();
  };

  // KONDISI GARIS MERAH PADA ISIAN WAJIB
  const isJenisLaporanError = hasAttemptedSubmit && jenisLaporan === '-- Pilih Jenis Laporan --';
  const isStatusPendaftarError = hasAttemptedSubmit && statusPendaftar === '-- Pilih Status Pendaftar --';

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 pt-4">

        {/* BREADCRUMB IDENTIK DENGAN GAMBAR RESMI */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          {/* Hamburger Icon */}
          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Rekognisi Pembelajaran Lampau</span>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Laporan</span>
          <span className="text-slate-400">›</span>
          <span className="text-slate-700 font-semibold">Rekapitulasi Pendaftar RPL</span>
        </div>

        {/* JUDUL HALAMAN */}
        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-4">
          Laporan Rekapitulasi Pendaftar RPL
        </h1>

        {/* KARTU FORM PARAMETER LAPORAN DENGAN GARIS HIJAU ATAS (PERSIS GAMBAR) */}
        <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-4 border-t-[#00a65a] overflow-hidden mb-6">
          <form onSubmit={handleTampilkan} className="divide-y divide-slate-100">

            {/* ROW 1: PERIODE */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Periode
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={periode}
                  onChange={(e) => setPeriode(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {periodeOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 2: JENIS LAPORAN (DENGAN TANDA BINTANG MERAH & GARIS MERAH JIKA BELUM DIISI) */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Jenis Laporan<span className="text-red-500 font-bold ml-0.5">*</span>
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={jenisLaporan}
                  onChange={(e) => {
                    setJenisLaporan(e.target.value);
                  }}
                  className={`w-full h-[34px] px-3 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none cursor-pointer transition-all ${
                    isJenisLaporanError
                      ? 'border border-red-500 ring-1 ring-red-400'
                      : 'border border-slate-300 focus:border-sky-500'
                  }`}
                >
                  {jenisLaporanOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 3: JENIS PENDAFTARAN */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Jenis Pendaftaran
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={jenisPendaftaran}
                  onChange={(e) => setJenisPendaftaran(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {jenisPendaftaranOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 4: STATUS PENDAFTAR (DENGAN TANDA BINTANG MERAH & GARIS MERAH JIKA BELUM DIISI) */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Status Pendaftar<span className="text-red-500 font-bold ml-0.5">*</span>
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={statusPendaftar}
                  onChange={(e) => {
                    setStatusPendaftar(e.target.value);
                  }}
                  className={`w-full h-[34px] px-3 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none cursor-pointer transition-all ${
                    isStatusPendaftarError
                      ? 'border border-red-500 ring-1 ring-red-400'
                      : 'border border-slate-300 focus:border-sky-500'
                  }`}
                >
                  {statusPendaftarOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 5: JALUR PENDAFTAR */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Jalur Pendaftar
              </label>
              <div className="w-full max-w-[550px]">
                <Select2Dropdown
                  value={jalurPendaftar}
                  options={jalurOptions}
                  onChange={setJalurPendaftar}
                  emptyText="Jalur tidak ditemukan"
                />
              </div>
            </div>

            {/* ROW 6: GELOMBANG */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Gelombang
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={gelombang}
                  onChange={(e) => setGelombang(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {gelombangOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 7: SISTEM KULIAH */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Sistem Kuliah
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={sistemKuliah}
                  onChange={(e) => setSistemKuliah(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {sistemKuliahOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 8: PENDAFTAR (INPUT TEXT CARI PENDAFTAR) */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Pendaftar
              </label>
              <div className="w-full max-w-[550px]">
                <input
                  type="text"
                  placeholder="Cari Pendaftar"
                  value={searchPendaftar}
                  onChange={(e) => setSearchPendaftar(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            {/* ROW 9: FORMAT */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Format
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={formatLaporan}
                  onChange={(e) => setFormatLaporan(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {formatOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 10: KOP */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                KOP
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="gunakanKopRekap"
                  checked={gunakanKop}
                  onChange={(e) => setGunakanKop(e.target.checked)}
                  className="w-4 h-4 text-[#0073b7] border-slate-300 rounded focus:ring-[#0073b7] cursor-pointer"
                />
                <label htmlFor="gunakanKopRekap" className="text-[13px] text-slate-800 font-medium cursor-pointer select-none">
                  Gunakan KOP
                </label>
              </div>
            </div>

            {/* FOOTER ACTIONS: TOMBOL TAMPILKAN & LIHAT DI TAB BARU */}
            <div className="p-4 bg-white flex flex-wrap justify-end gap-2.5">
              <button
                type="submit"
                disabled={isGeneratingPdf}
                className="bg-[#337ab7] hover:bg-[#286090] text-white px-4 py-2 rounded-sm text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer active:scale-[0.98] disabled:opacity-70"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>{isGeneratingPdf ? 'Memproses...' : 'Tampilkan'}</span>
              </button>

              <button
                type="button"
                disabled={isGeneratingPdf}
                onClick={handleLihatTabBaru}
                className="bg-[#337ab7] hover:bg-[#286090] text-white px-4 py-2 rounded-sm text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer active:scale-[0.98] disabled:opacity-70"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <span>Lihat di Tab Baru</span>
              </button>
            </div>

          </form>
        </div>

        {/* SECTION PREVIEW LAPORAN REKAPITULASI PENDAFTAR RPL (HANYA MUNCUL PADA FORMAT HTML) */}
        {showPreview && formatLaporan === 'HTML' && (
          <div ref={previewRef} className="bg-white rounded-sm shadow-md border border-slate-200 p-8 mt-6 print:m-0 print:border-none print:shadow-none animate-fadeIn">
            
            {/* TOOLBAR ATAS HASIL LAPORAN */}
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-slate-200">
              <div className="text-xs text-slate-500">
                Pratinjau Hasil Laporan: <strong className="text-slate-800">{filteredData.length} Program Studi</strong> &bull; Total Pendaftar:{' '}
                <strong className="text-[#0073b7]">{totals.pendaftar}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  <span>Cetak Dokumen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 text-xs font-semibold rounded border border-slate-200 transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>

            {/* KOP SURAT PERSIS SEPERTI GAMBAR PDF RESMI */}
            {gunakanKop && (
              <>
                <div className="flex items-center gap-6 mb-3">
                  <img
                    src={logoUika}
                    alt="Logo UIKA"
                    className="w-[80px] h-[80px] object-contain shrink-0"
                  />
                  <div className="flex-1 text-center pr-20">
                    <h2 className="text-[18px] font-bold text-black uppercase tracking-wide leading-tight">
                      UNIVERSITAS IBN KHALDUN BOGOR
                    </h2>
                    <p className="text-[11.5px] text-black mt-1 font-normal leading-tight">
                      Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
                    </p>
                    <p className="text-[11px] text-black mt-0.5 font-normal leading-tight">
                      Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884
                    </p>
                  </div>
                </div>

                {/* GARIS GANDA KOP PERSIS GAMBAR */}
                <div className="w-full mb-4">
                  <div className="border-t-[2.5px] border-black w-full"></div>
                  <div className="border-t-[1px] border-black w-full mt-[2px]"></div>
                </div>
              </>
            )}

            {/* JUDUL LAPORAN */}
            <div className="text-center mb-4">
              {jenisLaporan === 'Lampiran SK' && (
                <div className="text-[11.5px] font-bold text-black mb-1">
                  Tidak ada data yang ditemukan
                </div>
              )}
              <h2 className="text-[13px] font-bold text-black uppercase tracking-tight">
                LAPORAN REKAPITULASI PENDAFTAR RPL - {jenisLaporan.toUpperCase()}
              </h2>
            </div>

            {/* 2-KOLOM METADATA PERSIS GAMBAR */}
            <div className="grid grid-cols-2 gap-x-12 mb-4 text-[11px] text-black">
              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="w-[120px] font-bold py-0.5 align-top">Periode</td>
                    <td className="py-0.5 align-top">: {periode}</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-0.5 align-top">Jalur</td>
                    <td className="py-0.5 align-top">: {jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'Semua Jalur'}</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-0.5 align-top">Sistem Kuliah</td>
                    <td className="py-0.5 align-top">: {sistemKuliah !== '-- Pilih Sistem Kuliah --' ? sistemKuliah : 'Semua Sistem Kuliah'}</td>
                  </tr>
                </tbody>
              </table>

              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="w-[140px] font-bold py-0.5 align-top">Jenis Pendaftaran</td>
                    <td className="py-0.5 align-top">: {jenisPendaftaran !== '-- Pilih Jenis Pendaftaran --' ? jenisPendaftaran : 'Semua'}</td>
                  </tr>
                  <tr>
                    <td className="font-bold py-0.5 align-top">Gelombang</td>
                    <td className="py-0.5 align-top">: {gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Semua Gelombang'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* TABEL DATA HASIL SESUAI JENIS LAPORAN PERSIS GAMBAR */}
            <div className="overflow-x-auto my-3">
              <table className="w-full text-left border-collapse text-[11px] border border-black">
                {jenisLaporan === 'Lampiran SK' ? (
                  <>
                    <thead>
                      <tr className="bg-white text-black font-bold border-b border-black text-center">
                        <th className="py-1.5 px-2 border-r border-black w-[40px]">No.</th>
                        <th className="py-1.5 px-3 border-r border-black w-[130px]">Pendaftar</th>
                        <th className="py-1.5 px-3 border-r border-black w-[180px]">Prodi Tujuan</th>
                        <th className="py-1.5 px-3 border-r border-black text-center">Kode dan Nama Mata Kuliah</th>
                        <th className="py-1.5 px-2 border-r border-black w-[100px]">Jumlah SKS</th>
                        <th className="py-1.5 px-2 border-r border-black w-[70px]">Nilai</th>
                        <th className="py-1.5 px-2 w-[85px]">Asal CP</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={7} className="border border-black text-center py-2.5 text-[11px] text-black">
                          Data tidak ditemukan
                        </td>
                      </tr>
                    </tbody>
                  </>
                ) : (
                  <>
                    <thead>
                      <tr className="bg-white text-black font-bold border-b border-black text-center">
                        <th className="py-1.5 px-2 border-r border-black w-[40px]">No</th>
                        <th className="py-1.5 px-3 border-r border-black w-[140px]">No. Pendaftar</th>
                        <th className="py-1.5 px-3 border-r border-black">Nama Calon Mahasiswa</th>
                        <th className="py-1.5 px-3 border-r border-black">Prodi Tujuan</th>
                        <th className="py-1.5 px-2 border-r border-black w-[120px]">Jalur</th>
                        <th className="py-1.5 px-2 border-r border-black w-[90px]">Gelombang</th>
                        <th className="py-1.5 px-2 w-[110px]">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black text-black">
                      {filteredData.map((item, idx) => (
                        <tr key={item.id}>
                          <td className="py-1.5 px-2 text-center border-r border-black">{idx + 1}</td>
                          <td className="py-1.5 px-3 text-center border-r border-black font-mono">2621107{idx}00{idx + 1}</td>
                          <td className="py-1.5 px-3 border-r border-black font-semibold">{stripJenjangProdi(item.prodi)}</td>
                          <td className="py-1.5 px-3 border-r border-black">{item.fakultas}</td>
                          <td className="py-1.5 px-2 text-center border-r border-black">{jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'RPL PEROLEHAN SKS'}</td>
                          <td className="py-1.5 px-2 text-center border-r border-black">{gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Gelombang 1'}</td>
                          <td className="py-1.5 px-2 text-center">{statusPendaftar}</td>
                        </tr>
                      ))}
                    </tbody>
                  </>
                )}
              </table>
            </div>

            {/* WATERMARK FOOTER PERSIS GAMBAR REFERENSI */}
            <div className="mt-8 text-[9.5px] text-slate-500 font-mono">
              Dicetak oleh: {getActivePrinterRole()}, waktu {getFullTimestampText()} | siakad.uika-bogor.ac.id/spmb/repp_penerimaanrpl
            </div>

          </div>
        )}

      </div>

      {/* ===== TEMPLATE OFSCREEN KHUSUS GENERATE PDF PERSIS SEPERTI GAMBAR PREVIEW MACOS ===== */}
      <div
        ref={pdfTemplateRef}
        style={{
          display: 'none',
          width: '1120px',
          backgroundColor: '#ffffff',
          padding: '30px 45px',
          color: '#000000',
          fontFamily: 'Arial, Helvetica, sans-serif',
          boxSizing: 'border-box'
        }}
      >
        {/* KOP RESMI DENGAN LOGO UIKA HIJAU EMAS PERSIS GAMBAR */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
          <img
            src={logoUika}
            alt="Logo UIKA"
            crossOrigin="anonymous"
            style={{ width: '80px', height: '80px', objectFit: 'contain', marginRight: '20px' }}
          />
          <div style={{ flex: 1, textAlign: 'center', paddingRight: '100px' }}>
            <h1 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              UNIVERSITAS IBN KHALDUN BOGOR
            </h1>
            <p style={{ fontSize: '11.5px', margin: '2px 0 0 0', fontWeight: 'normal' }}>
              Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
            </p>
            <p style={{ fontSize: '11px', margin: '2px 0 0 0', fontWeight: 'normal' }}>
              Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884
            </p>
          </div>
        </div>

        {/* GARIS GANDA KOP PERSIS GAMBAR */}
        <div style={{ width: '100%', marginBottom: '16px' }}>
          <div style={{ borderTop: '2.5px solid #000000', width: '100%' }}></div>
          <div style={{ borderTop: '1px solid #000000', width: '100%', marginTop: '2px' }}></div>
        </div>

        {/* JUDUL DOKUMEN LAPORAN */}
        <div style={{ textAlign: 'center', marginBottom: '14px' }}>
          {jenisLaporan === 'Lampiran SK' && (
            <div style={{ fontSize: '11.5px', fontWeight: 'bold', marginBottom: '2px' }}>
              Tidak ada data yang ditemukan
            </div>
          )}
          <div style={{ fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            LAPORAN REKAPITULASI PENDAFTAR RPL - {jenisLaporan !== '-- Pilih Jenis Laporan --' ? jenisLaporan.toUpperCase() : 'LAMPIRAN SK'}
          </div>
        </div>

        {/* 2-KOLOM METADATA PERSIS GAMBAR */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px', fontSize: '11px' }}>
          <table style={{ width: '48%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ width: '130px', fontWeight: 'bold', padding: '1.5px 0', verticalAlign: 'top' }}>Periode</td>
                <td style={{ padding: '1.5px 0', verticalAlign: 'top' }}>: {periode}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 'bold', padding: '1.5px 0', verticalAlign: 'top' }}>Jalur</td>
                <td style={{ padding: '1.5px 0', verticalAlign: 'top' }}>: {jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'Semua Jalur'}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 'bold', padding: '1.5px 0', verticalAlign: 'top' }}>Sistem Kuliah</td>
                <td style={{ padding: '1.5px 0', verticalAlign: 'top' }}>: {sistemKuliah !== '-- Pilih Sistem Kuliah --' ? sistemKuliah : 'Semua Sistem Kuliah'}</td>
              </tr>
            </tbody>
          </table>

          <table style={{ width: '48%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ width: '140px', fontWeight: 'bold', padding: '1.5px 0', verticalAlign: 'top' }}>Jenis Pendaftaran</td>
                <td style={{ padding: '1.5px 0', verticalAlign: 'top' }}>: {jenisPendaftaran !== '-- Pilih Jenis Pendaftaran --' ? jenisPendaftaran : 'Semua'}</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 'bold', padding: '1.5px 0', verticalAlign: 'top' }}>Gelombang</td>
                <td style={{ padding: '1.5px 0', verticalAlign: 'top' }}>: {gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Semua Gelombang'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* TABEL HASIL SESUAI PERSIS GAMBAR REFERENSI */}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', marginTop: '4px' }}>
          {jenisLaporan === 'Lampiran SK' ? (
            <>
              <thead>
                <tr>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '40px', textAlign: 'center', fontWeight: 'bold' }}>No.</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 6px', width: '130px', textAlign: 'center', fontWeight: 'bold' }}>Pendaftar</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 6px', width: '180px', textAlign: 'center', fontWeight: 'bold' }}>Prodi Tujuan</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 6px', textAlign: 'center', fontWeight: 'bold' }}>Kode dan Nama Mata Kuliah</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '95px', textAlign: 'center', fontWeight: 'bold' }}>Jumlah SKS</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '65px', textAlign: 'center', fontWeight: 'bold' }}>Nilai</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '85px', textAlign: 'center', fontWeight: 'bold' }}>Asal CP</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={7} style={{ border: '1px solid #000000', padding: '10px', textAlign: 'center', fontSize: '11px' }}>
                    Data tidak ditemukan
                  </td>
                </tr>
              </tbody>
            </>
          ) : (
            <>
              <thead>
                <tr>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '40px', textAlign: 'center', fontWeight: 'bold' }}>No</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 6px', width: '130px', textAlign: 'center', fontWeight: 'bold' }}>No. Pendaftar</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 6px', textAlign: 'left', fontWeight: 'bold' }}>Nama Mahasiswa</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 6px', textAlign: 'left', fontWeight: 'bold' }}>Program Studi</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '120px', textAlign: 'center', fontWeight: 'bold' }}>Jalur</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '90px', textAlign: 'center', fontWeight: 'bold' }}>Gelombang</th>
                  <th style={{ border: '1px solid #000000', padding: '5px 4px', width: '110px', textAlign: 'center', fontWeight: 'bold' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, idx) => (
                  <tr key={item.id}>
                    <td style={{ border: '1px solid #000000', padding: '4px', textAlign: 'center' }}>${idx + 1}</td>
                    <td style={{ border: '1px solid #000000', padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace' }}>2621107${idx}00${idx + 1}</td>
                    <td style={{ border: '1px solid #000000', padding: '4px 6px', fontWeight: 'bold' }}>{stripJenjangProdi(item.prodi)}</td>
                    <td style={{ border: '1px solid #000000', padding: '4px 6px' }}>${item.fakultas}</td>
                    <td style={{ border: '1px solid #000000', padding: '4px', textAlign: 'center' }}>${jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'RPL PEROLEHAN SKS'}</td>
                    <td style={{ border: '1px solid #000000', padding: '4px', textAlign: 'center' }}>${gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Gelombang 1'}</td>
                    <td style={{ border: '1px solid #000000', padding: '4px', textAlign: 'center' }}>${statusPendaftar}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
        </table>

        {/* WATERMARK PRINT FOOTER PERSIS GAMBAR */}
        <div style={{ marginTop: '30px', fontSize: '9px', color: '#555555', fontFamily: 'monospace' }}>
          Dicetak oleh: {getActivePrinterRole()}, waktu {getFullTimestampText()} | siakad.uika-bogor.ac.id/spmb/repp_penerimaanrpl
        </div>
      </div>

      {/* ===== POP-UP MODAL INFORMASI VALIDASI (PERSIS SEPERTI GAMBAR) ===== */}
      {showValidationModal && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-2xs z-[100] flex items-center justify-center p-4 transition-all duration-200"
          onClick={() => setShowValidationModal(false)}
        >
          <div 
            className="bg-white rounded-lg shadow-2xl max-w-[440px] w-full p-8 text-center animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lingkaran Kuning / Oranye dengan Ikon 'i' (SweetAlert Style Persis Gambar) */}
            <div className="w-[66px] h-[66px] rounded-full bg-[#f8a825] text-white flex items-center justify-center mx-auto mb-4 text-3xl font-bold font-serif select-none shadow-sm">
              i
            </div>

            {/* Judul Modal */}
            <h3 className="text-[20px] font-bold text-slate-900 mb-2">
              Informasi
            </h3>

            {/* Pesan Kesalahan */}
            <p className="text-[13.5px] text-slate-600 mb-6 font-normal">
              Mohon mengisi isian yang bergaris merah
            </p>

            {/* Tombol Oke */}
            <button
              type="button"
              onClick={() => setShowValidationModal(false)}
              className="w-full py-2.5 px-6 bg-[#24529b] hover:bg-[#1c4380] text-white font-medium rounded-md text-[14px] transition-colors cursor-pointer shadow-sm active:scale-[0.99]"
            >
              Oke
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default RekapPendaftarRpl;
