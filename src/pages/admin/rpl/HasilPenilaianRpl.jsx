import React, { useState, useMemo, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { HASIL_PENILAIAN_RPL_DATA } from '../../../data/rplData';
import logoUika from '../../../assets/img/logo.jpg';

const HasilPenilaianRpl = () => {
  // STATE PARAMETER LAPORAN FORM (SESUAI SIAKAD UIKA)
  const [cetakTipe, setCetakTipe] = useState('kolektif'); // 'kolektif' | 'per_pendaftar'
  const [periode, setPeriode] = useState('2027 Genap');
  const [jenisPendaftaranRpl, setJenisPendaftaranRpl] = useState('-- Pilih Jenis Pendaftaran RPL --');
  const [jalurPendaftar, setJalurPendaftar] = useState('-- Pilih Jalur Pendaftar --');
  const [gelombang, setGelombang] = useState('-- Pilih Gelombang --');
  const [sistemKuliah, setSistemKuliah] = useState('-- Pilih Sistem Kuliah --');
  const [prodiLulus, setProdiLulus] = useState('-- Pilih Prodi Lulus --');
  const [formatLaporan, setFormatLaporan] = useState('HTML');
  const [gunakanKop, setGunakanKop] = useState(true);
  const [selectedPesertaId, setSelectedPesertaId] = useState('');

  // STATE PREVIEW LAPORAN
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef(null);

  // DATA PILIHAN DROPDOWN
  const periodeOptions = [
    '2027 Genap',
    '2027 Ganjil',
    '2026 Genap',
    '2026 Ganjil',
    '2025 Genap',
    '2025 Ganjil',
  ];

  const jenisRplOptions = [
    '-- Pilih Jenis Pendaftaran RPL --',
    'RPL Perolehan SKS (Tipe A)',
    'RPL Transfer SKS (Tipe B)',
  ];

  const jalurOptions = [
    '-- Pilih Jalur Pendaftar --',
    'RPL PEROLEHAN SKS',
    'RPL TRANSFER SKS',
    'Jalur Reguler (Ujian Mandiri)',
    'Jalur Prestasi',
  ];

  const gelombangOptions = [
    '-- Pilih Gelombang --',
    'Gelombang 1',
    'Gelombang 2',
    'Gelombang 3',
  ];

  const sistemKuliahOptions = [
    '-- Pilih Sistem Kuliah --',
    'Reguler',
    'Karyawan',
    'Karyawan RPL YAPE',
  ];

  const prodiOptions = [
    '-- Pilih Prodi Lulus --',
    'S1 - Ilmu Hukum',
    'S1 - Ekonomi Syariah',
    'S1 - Manajemen',
    'S1 - Bisnis Digital',
    'S1 - Akuntansi',
    'S1 - Teknik Informatika',
    'S1 - Sistem Informasi',
    'S1 - Teknik Sipil',
    'S1 - Teknik Elektro',
    'S1 - Teknik Mesin',
    'S1 - Pendidikan Agama Islam',
    'S1 - Pendidikan Bahasa Inggris',
    'S2 - Pendidikan Agama Islam (S2)',
    'S2 - Ekonomi Syariah (S2)',
    'S2 - Manajemen (S2)',
  ];

  const formatOptions = ['HTML', 'PDF', 'Excel (XLS)'];

  // FILTER DATA PENILAIAN SESUAI FORM
  const filteredData = useMemo(() => {
    return HASIL_PENILAIAN_RPL_DATA.filter((item) => {
      // Jika per pendaftar dipilih
      if (cetakTipe === 'per_pendaftar' && selectedPesertaId) {
        if (item.id.toString() !== selectedPesertaId) return false;
      }
      // Jika prodi lulus difilter
      if (prodiLulus !== '-- Pilih Prodi Lulus --' && item.prodi !== prodiLulus) {
        return false;
      }
      return true;
    });
  }, [cetakTipe, selectedPesertaId, prodiLulus]);

  // DOWNLOAD OTOMATIS EXCEL (.XLS)
  const downloadExcel = () => {
    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
      </head>
      <body>
        <h2>LAPORAN HASIL PENILAIAN SELEKSI REKOGNISI PEMBELAJARAN LAMPAU (RPL)</h2>
        <p>Periode: ${periode} | Jalur: ${jalurPendaftar} | Gelombang: ${gelombang}</p>
        <table border="1">
          <thead>
            <tr style="background-color: #f2f2f2; font-weight: bold;">
              <th>No</th>
              <th>No. Peserta</th>
              <th>Nama Mahasiswa</th>
              <th>Program Studi</th>
              <th>Asesor</th>
              <th>Portofolio</th>
              <th>Wawancara</th>
              <th>Nilai Akhir</th>
              <th>Konversi SKS</th>
              <th>Keputusan</th>
            </tr>
          </thead>
          <tbody>
            ${filteredData.map((item, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td>${item.noPeserta}</td>
                <td>${item.nama}</td>
                <td>${item.prodi}</td>
                <td>${item.asesor}</td>
                <td>${item.nilaiPortofolio}</td>
                <td>${item.nilaiWawancara}</td>
                <td>${item.nilaiAkhir}</td>
                <td>${item.sksDiakui} SKS</td>
                <td>${item.rekomendasi}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Hasil_Penilaian_Seleksi_RPL_${periode.replace(/\s+/g, '_')}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // DOWNLOAD OTOMATIS PDF (.PDF)
  const downloadPdf = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    if (gunakanKop) {
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('UNIVERSITAS IBN KHALDUN BOGOR', 148, 14, { align: 'center' });
      doc.setFontSize(10.5);
      doc.text('PANITIA SELEKSI PENERIMAAN MAHASISWA BARU (SPMB)', 148, 20, { align: 'center' });
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('Jl. KH. Sholeh Iskandar Km. 2, Kedungbadak, Tanah Sareal, Kota Bogor 16162', 148, 25, { align: 'center' });
      doc.setLineWidth(0.4);
      doc.line(15, 28, 282, 28);
    }

    const startY = gunakanKop ? 35 : 18;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('LAPORAN HASIL PENILAIAN SELEKSI REKOGNISI PEMBELAJARAN LAMPAU (RPL)', 148, startY, { align: 'center' });

    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'normal');
    doc.text(`Periode: ${periode} | Format: ${formatLaporan}`, 148, startY + 5.5, { align: 'center' });

    let tableY = startY + 13;
    doc.setFillColor(242, 242, 242);
    doc.rect(15, tableY, 267, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('No', 18, tableY + 5);
    doc.text('No. Peserta', 26, tableY + 5);
    doc.text('Nama Mahasiswa', 55, tableY + 5);
    doc.text('Program Studi', 110, tableY + 5);
    doc.text('Asesor', 165, tableY + 5);
    doc.text('Porto', 205, tableY + 5);
    doc.text('Wwncr', 220, tableY + 5);
    doc.text('Nilai', 235, tableY + 5);
    doc.text('Konversi', 250, tableY + 5);
    doc.text('Keputusan', 266, tableY + 5);

    tableY += 7.5;
    doc.setFont('helvetica', 'normal');
    filteredData.forEach((item, idx) => {
      doc.text(String(idx + 1), 18, tableY + 5);
      doc.text(item.noPeserta, 26, tableY + 5);
      doc.text(item.nama.substring(0, 24), 55, tableY + 5);
      doc.text(item.prodi.substring(0, 26), 110, tableY + 5);
      doc.text(item.asesor.substring(0, 22), 165, tableY + 5);
      doc.text(String(item.nilaiPortofolio), 205, tableY + 5);
      doc.text(String(item.nilaiWawancara), 220, tableY + 5);
      doc.text(String(item.nilaiAkhir), 235, tableY + 5);
      doc.text(`${item.sksDiakui} SKS`, 250, tableY + 5);
      doc.text(item.rekomendasi, 266, tableY + 5);
      tableY += 6.5;
    });

    doc.save(`Hasil_Penilaian_Seleksi_RPL_${periode.replace(/\s+/g, '_')}.pdf`);
  };

  // HANDLE TAMPILKAN LAPORAN DI HALAMAN INI
  const handleTampilkan = (e) => {
    e.preventDefault();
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

  // HANDLE LIHAT DI TAB BARU (PRINTABLE HTML)
  const handleLihatTabBaru = () => {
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
      alert('Pop-up terblokir! Silakan izinkan pop-up di browser Anda.');
      return;
    }

    const reportHtml = `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>Hasil Penilaian Seleksi RPL - ${periode}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 30px;
            color: #1a202c;
            background: #ffffff;
            font-size: 12px;
          }
          .kop-container {
            display: flex;
            align-items: center;
            border-bottom: 2px solid #000;
            padding-bottom: 12px;
            margin-bottom: 20px;
          }
          .kop-logo {
            width: 75px;
            height: 75px;
            margin-right: 18px;
          }
          .kop-text {
            text-align: center;
            flex: 1;
          }
          .kop-text h2 {
            margin: 0;
            font-size: 16px;
            font-weight: bold;
            letter-spacing: 0.5px;
          }
          .kop-text h3 {
            margin: 3px 0;
            font-size: 14px;
            font-weight: bold;
          }
          .kop-text p {
            margin: 2px 0;
            font-size: 11px;
            color: #4a5568;
          }
          .title-section {
            text-align: center;
            margin: 20px 0 15px 0;
          }
          .title-section h1 {
            font-size: 15px;
            text-transform: uppercase;
            font-weight: bold;
            margin: 0 0 5px 0;
          }
          .meta-info {
            margin-bottom: 15px;
            font-size: 12px;
          }
          .meta-info td {
            padding: 2px 6px;
          }
          table.report-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 11px;
          }
          table.report-table th, table.report-table td {
            border: 1px solid #333;
            padding: 6px 8px;
          }
          table.report-table th {
            background-color: #f2f2f2;
            text-align: center;
            font-weight: bold;
          }
          .text-center { text-align: center; }
          .signature-section {
            margin-top: 40px;
            display: flex;
            justify-content: flex-end;
          }
          .signature-box {
            width: 250px;
            text-align: center;
          }
          .signature-space {
            height: 70px;
          }
          @media print {
            body { margin: 15mm; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom: 20px; text-align: right;">
          <button onclick="window.print()" style="padding: 8px 16px; background: #0073b7; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
            Cetak / Simpan PDF
          </button>
        </div>

        ${
          gunakanKop
            ? `
          <div class="kop-container">
            <img src="${window.location.origin}${logoUika}" class="kop-logo" alt="Logo UIKA" onerror="this.style.display='none'" />
            <div class="kop-text">
              <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
              <h3>PANITIA SELEKSI PENERIMAAN MAHASISWA BARU (SPMB)</h3>
              <p>Jl. KH. Sholeh Iskandar Km. 2, Kedungbadak, Tanah Sareal, Kota Bogor, Jawa Barat 16162</p>
              <p>Telepon: (0251) 8356884 | Laman: spmb.uika-bogor.ac.id | Surel: spmb@uika-bogor.ac.id</p>
            </div>
          </div>
        `
            : ''
        }

        <div class="title-section">
          <h1>Hasil Penilaian Seleksi Rekognisi Pembelajaran Lampau (RPL)</h1>
        </div>

        <table class="meta-info">
          <tr>
            <td style="width: 140px;"><strong>Periode Pendaftaran</strong></td>
            <td>: ${periode}</td>
          </tr>
          <tr>
            <td><strong>Jenis / Jalur</strong></td>
            <td>: ${jenisPendaftaranRpl !== '-- Pilih Jenis Pendaftaran RPL --' ? jenisPendaftaranRpl : 'Semua Jenis'} / ${jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'Semua Jalur'}</td>
          </tr>
          <tr>
            <td><strong>Sistem Kuliah / Gelombang</strong></td>
            <td>: ${sistemKuliah !== '-- Pilih Sistem Kuliah --' ? sistemKuliah : 'Semua Sistem'} / ${gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Semua Gelombang'}</td>
          </tr>
        </table>

        <table class="report-table">
          <thead>
            <tr>
              <th style="width: 30px;">No</th>
              <th style="width: 110px;">No. Peserta</th>
              <th>Nama Mahasiswa</th>
              <th>Program Studi</th>
              <th style="width: 150px;">Asesor</th>
              <th style="width: 65px;">Portofolio</th>
              <th style="width: 65px;">Wawancara</th>
              <th style="width: 65px;">Nilai Akhir</th>
              <th style="width: 70px;">Konversi SKS</th>
              <th style="width: 100px;">Keputusan</th>
            </tr>
          </thead>
          <tbody>
            ${filteredData
              .map(
                (item, idx) => `
              <tr>
                <td class="text-center">${idx + 1}</td>
                <td class="text-center" style="font-family: monospace; font-weight: bold;">${item.noPeserta}</td>
                <td><strong>${item.nama}</strong></td>
                <td>${item.prodi}</td>
                <td>${item.asesor}</td>
                <td class="text-center">${item.nilaiPortofolio}</td>
                <td class="text-center">${item.nilaiWawancara}</td>
                <td class="text-center"><strong>${item.nilaiAkhir}</strong></td>
                <td class="text-center"><strong>${item.sksDiakui} SKS</strong></td>
                <td class="text-center">
                  <span style="font-weight: bold; color: ${item.rekomendasi === 'Diterima RPL' ? '#008d4c' : '#d73925'};">
                    ${item.rekomendasi}
                  </span>
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <div class="signature-section">
          <div class="signature-box">
            <p>Bogor, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <p style="font-weight: bold;">Ketua Tim Penilai RPL UIKA</p>
            <div class="signature-space"></div>
            <p style="text-decoration: underline; font-weight: bold;">Dr. H. Ahmad Fauzi, M.Pd.I.</p>
            <p>NIP/NIDN. 2103036601</p>
          </div>
        </div>
      </body>
      </html>
    `;

    reportWindow.document.open();
    reportWindow.document.write(reportHtml);
    reportWindow.document.close();
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 pt-4">

        {/* BREADCRUMB SESUAI GAMBAR RESMI */}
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
          <span className="text-slate-700 font-semibold">Hasil Penilaian Seleksi RPL</span>
        </div>

        {/* JUDUL HALAMAN */}
        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-4">
          Hasil Penilaian Seleksi RPL
        </h1>

        {/* KARTU FORM PARAMETER DENGAN GARIS HIJAU ATAS (PERSIS GAMBAR 1) */}
        <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-4 border-t-[#00a65a] overflow-hidden mb-6">
          <form onSubmit={handleTampilkan} className="divide-y divide-slate-100">
            
            {/* ROW 1: CETAK LAPORAN */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Cetak Laporan
              </label>
              <div className="flex items-center gap-6 text-[13px] text-slate-800">
                <label className="flex items-center gap-2 cursor-pointer font-medium">
                  <input
                    type="radio"
                    name="cetakTipe"
                    value="kolektif"
                    checked={cetakTipe === 'kolektif'}
                    onChange={() => setCetakTipe('kolektif')}
                    className="w-4 h-4 text-[#0073b7] border-slate-300 focus:ring-[#0073b7] cursor-pointer"
                  />
                  <span>Kolektif</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-medium">
                  <input
                    type="radio"
                    name="cetakTipe"
                    value="per_pendaftar"
                    checked={cetakTipe === 'per_pendaftar'}
                    onChange={() => setCetakTipe('per_pendaftar')}
                    className="w-4 h-4 text-[#0073b7] border-slate-300 focus:ring-[#0073b7] cursor-pointer"
                  />
                  <span>Per Pendaftar</span>
                </label>
              </div>
            </div>

            {/* ROW TAMBAHAN: PILIH PENDAFTAR (JIKA MODE PER PENDAFTAR) */}
            {cetakTipe === 'per_pendaftar' && (
              <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 bg-sky-50/40 border-l-4 border-l-[#0073b7]">
                <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                  Pilih Pendaftar *
                </label>
                <div className="w-full max-w-[550px]">
                  <select
                    value={selectedPesertaId}
                    onChange={(e) => setSelectedPesertaId(e.target.value)}
                    className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="">-- Pilih Peserta / Pendaftar --</option>
                    {HASIL_PENILAIAN_RPL_DATA.map((peserta) => (
                      <option key={peserta.id} value={peserta.id}>
                        {peserta.noPeserta} - {peserta.nama} ({peserta.prodi})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* ROW 2: PERIODE */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-start p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] pt-1.5 mb-1 md:mb-0">
                Periode<span className="text-red-500 font-bold ml-0.5">*</span>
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

                {/* PESAN PERINGATAN KETIKA 2027 GENAP DIPILIH (PERSIS GAMBAR REFERENSI) */}
                {periode === '2027 Genap' && (
                  <div className="flex items-center gap-1.5 text-xs text-[#8a6d3b] mt-1.5 font-normal">
                    <svg className="w-3.5 h-3.5 text-amber-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span>Belum ada jalur RPL yang diselenggarakan</span>
                  </div>
                )}
              </div>
            </div>

            {/* ROW 3: JENIS PENDAFTARAN RPL */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Jenis Pendaftaran RPL
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={jenisPendaftaranRpl}
                  onChange={(e) => setJenisPendaftaranRpl(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {jenisRplOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 4: JALUR PENDAFTAR */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Jalur Pendaftar
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={jalurPendaftar}
                  onChange={(e) => setJalurPendaftar(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {jalurOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 5: GELOMBANG */}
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

            {/* ROW 6: SISTEM KULIAH */}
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

            {/* ROW 7: PRODI LULUS */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                Prodi Lulus
              </label>
              <div className="w-full max-w-[550px]">
                <select
                  value={prodiLulus}
                  onChange={(e) => setProdiLulus(e.target.value)}
                  className="w-full h-[34px] px-3 border border-slate-300 rounded-sm text-[13px] text-slate-700 bg-white focus:outline-none focus:border-sky-500 cursor-pointer"
                >
                  {prodiOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ROW 8: FORMAT */}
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

            {/* ROW 9: KOP */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] items-center p-3.5 hover:bg-slate-50/50 transition-colors">
              <label className="text-[13px] font-semibold text-[#0073b7] mb-1 md:mb-0">
                KOP
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="gunakanKopCheckbox"
                  checked={gunakanKop}
                  onChange={(e) => setGunakanKop(e.target.checked)}
                  className="w-4 h-4 text-[#0073b7] border-slate-300 rounded focus:ring-[#0073b7] cursor-pointer"
                />
                <label htmlFor="gunakanKopCheckbox" className="text-[13px] text-slate-800 font-medium cursor-pointer select-none">
                  Gunakan KOP
                </label>
              </div>
            </div>

            {/* FOOTER ACTIONS: TOMBOL TAMPILKAN & LIHAT DI TAB BARU */}
            <div className="p-4 bg-white flex flex-wrap justify-end gap-2.5">
              <button
                type="submit"
                className="bg-[#337ab7] hover:bg-[#286090] text-white px-4 py-2 rounded-sm text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>Tampilkan</span>
              </button>

              <button
                type="button"
                onClick={handleLihatTabBaru}
                className="bg-[#337ab7] hover:bg-[#286090] text-white px-4 py-2 rounded-sm text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <span>Lihat di Tab Baru</span>
              </button>
            </div>

          </form>
        </div>

        {/* SECTION PREVIEW LAPORAN HASIL PENILAIAN */}
        {showPreview && formatLaporan === 'HTML' && (
          <div ref={previewRef} className="bg-white rounded-sm shadow-md border border-slate-200 p-8 mt-6 print:m-0 print:border-none print:shadow-none">
            
            {/* TOOLBAR ATAS HASIL LAPORAN */}
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-slate-200">
              <div className="text-xs text-slate-500">
                Pratinjau Hasil Laporan: <strong className="text-slate-800">{filteredData.length} Mahasiswa Terseleksi</strong>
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

            {/* KOP SURAT RESMI UIKA (JIKA DIAKTIFKAN) */}
            {gunakanKop && (
              <div className="flex items-center gap-5 border-b-[3px] border-b-slate-900 pb-3 mb-6">
                <img
                  src={logoUika}
                  alt="Logo Universitas Ibn Khaldun"
                  className="w-20 h-20 object-contain shrink-0"
                />
                <div className="text-center flex-1 pr-14">
                  <h2 className="text-lg font-bold text-slate-900 tracking-wide uppercase">
                    UNIVERSITAS IBN KHALDUN BOGOR
                  </h2>
                  <h3 className="text-[14px] font-bold text-slate-800 tracking-tight">
                    PANITIA SELEKSI PENERIMAAN MAHASISWA BARU (SPMB)
                  </h3>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Jl. KH. Sholeh Iskandar Km. 2, Kedungbadak, Tanah Sareal, Kota Bogor 16162, Jawa Barat - Indonesia
                  </p>
                  <p className="text-[10.5px] text-slate-500">
                    Telepon: (0251) 8356884 | Website: spmb.uika-bogor.ac.id | Email: spmb@uika-bogor.ac.id
                  </p>
                </div>
              </div>
            )}

            {/* JUDUL LAPORAN */}
            <div className="text-center my-4">
              <h2 className="text-[15px] font-bold text-slate-900 uppercase tracking-tight">
                LAPORAN HASIL PENILAIAN SELEKSI REKOGNISI PEMBELAJARAN LAMPAU (RPL)
              </h2>
              <div className="text-xs text-slate-600 mt-1">
                Tahun Akademik: <strong>{periode}</strong> &bull; Jalur:{' '}
                <strong>{jalurPendaftar !== '-- Pilih Jalur Pendaftar --' ? jalurPendaftar : 'Semua Jalur'}</strong> &bull; Gelombang:{' '}
                <strong>{gelombang !== '-- Pilih Gelombang --' ? gelombang : 'Semua Gelombang'}</strong>
              </div>
            </div>

            {/* TABEL HASIL PENILAIAN */}
            <div className="overflow-x-auto my-5">
              <table className="w-full text-left border-collapse text-[12px] border border-slate-300">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300 text-center">
                    <th className="py-2.5 px-3 border-r border-slate-300 w-[45px]">No</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 w-[120px]">No. Peserta</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Nama Calon Mahasiswa</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Program Studi</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 text-left">Asesor Penilai</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 w-[80px]">Portofolio</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 w-[80px]">Wawancara</th>
                    <th className="py-2.5 px-2 border-r border-slate-300 w-[85px]">Nilai Akhir</th>
                    <th className="py-2.5 px-3 border-r border-slate-300 w-[95px]">Konversi SKS</th>
                    <th className="py-2.5 px-3 w-[115px]">Keputusan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {filteredData.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-3 text-center font-mono">{idx + 1}</td>
                      <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-900">{item.noPeserta}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">{item.nama}</td>
                      <td className="py-2.5 px-3 text-slate-700">{item.prodi}</td>
                      <td className="py-2.5 px-3 text-slate-600 text-[11.5px]">{item.asesor}</td>
                      <td className="py-2.5 px-2 text-center font-mono">{item.nilaiPortofolio}</td>
                      <td className="py-2.5 px-2 text-center font-mono">{item.nilaiWawancara}</td>
                      <td className="py-2.5 px-2 text-center font-mono font-bold text-[#0073b7]">{item.nilaiAkhir}</td>
                      <td className="py-2.5 px-3 text-center font-bold text-[#00a65a]">{item.sksDiakui} SKS</td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10.5px] font-bold ${
                            item.rekomendasi === 'Diterima RPL'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-rose-100 text-rose-800 border border-rose-200'
                          }`}
                        >
                          {item.rekomendasi}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredData.length === 0 && (
                    <tr>
                      <td colSpan={10} className="py-8 text-center text-slate-500">
                        Tidak ada data hasil penilaian yang sesuai dengan parameter pilihan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* TANDA TANGAN / PENGESAHAN */}
            <div className="flex justify-end pt-6 pr-6">
              <div className="text-center w-[260px] text-xs text-slate-700">
                <p>Bogor, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <p className="font-bold mt-0.5">Ketua Tim Penilai RPL UIKA</p>
                <div className="h-16"></div>
                <p className="font-bold underline text-slate-900">Dr. H. Ahmad Fauzi, M.Pd.I.</p>
                <p className="text-[11px] text-slate-500">NIP/NIDN. 2103036601</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default HasilPenilaianRpl;
