import { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { jsPDF } from 'jspdf';
import logoUika from '../../../assets/img/logo.jpg';
import {
  LAPORAN_CONFIGS,
  LAPORAN_PERIODE_OPTIONS,
  LAPORAN_PERIODE_REQUIRED_OPTIONS,
  LAPORAN_PRODI_OPTIONS,
  LAPORAN_STATUS_OPTIONS,
  LAPORAN_URUTAN_OPTIONS,
  LAPORAN_TAHAP_OPTIONS,
  LAPORAN_STATUS_KELULUSAN_OPTIONS,
  LAPORAN_FORMAT_OPTIONS,
  BIODATA_PIVOT_COLUMNS,
  DEFAULT_BIODATA_PIVOT_KEYS,
} from '../../../data/laporanData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
  useJenisSeleksiOptions,
  useRuangOptions,
  useRekomendasiOptions,
  useProvinsiOptions,
} from '../../../hooks/useReferensi';
import FormParameterLaporan from '../../../components/laporan/FormParameterLaporan';
import PreviewLaporan from '../../../components/laporan/PreviewLaporan';

/** Alamat: /admin/laporan/{grup}/{jenis} | Komponen UI: src/components/laporan/ */

const createDefaultFilters = (config) => ({
  jenisLaporan: 'Default',
  kolomPivot: [...DEFAULT_BIODATA_PIVOT_KEYS],
  periode: config?.defaultPeriode || '-- Semua Periode --',
  gelombang: '-- Pilih Gelombang --',
  jalur: '-- Pilih Jalur Pendaftar --',
  sistemKuliah: '-- Pilih Sistem Kuliah --',
  status: '-- Pilih Status --',
  prodi: '-- Pilih Unit / Program Studi --',
  tahap: '-- Semua Tahap --',
  jenisSeleksi: '-- Pilih Jenis Seleksi --',
  ruang: '-- Semua Ruang --',
  statusKelulusan: '-- Semua Status --',
  rekomendasi: '-- Semua Pemberi Rekomendasi --',
  provinsi: '-- Semua Provinsi --',
  tglDaftarAwal: '',
  tglDaftarAkhir: '',
  urutan: '-- Pilih Urutan --',
  tampilkanFoto: false,
  pendaftar: '',
});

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

const LaporanGenerator = ({ reportKey }) => {
  const config = LAPORAN_CONFIGS[reportKey] || LAPORAN_CONFIGS['pendaftar/biodata'];

  const [prevReportKey, setPrevReportKey] = useState(reportKey);
  const [filters, setFilters] = useState(() => createDefaultFilters(config));
  const [formatLaporan, setFormatLaporan] = useState('HTML');
  const [gunakanKop, setGunakanKop] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pivotError, setPivotError] = useState(false);
  const [toast, setToast] = useState(null);

  if (prevReportKey !== reportKey) {
    setPrevReportKey(reportKey);
    setFilters(createDefaultFilters(config));
    setFormatLaporan('HTML');
    setShowPreview(false);
    setPivotError(false);
  }

  const showToast = (msg, type = 'warning') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const gelombangOptions = useGelombangOptions('-- Pilih Gelombang --');
  const jalurOptions = useJalurOptions('-- Pilih Jalur Pendaftar --');
  const sistemKuliahOptions = useSistemKuliahOptions('-- Pilih Sistem Kuliah --');
  const jenisSeleksiOptions = useJenisSeleksiOptions('-- Pilih Jenis Seleksi --');
  const ruangOptions = useRuangOptions('-- Semua Ruang --');
  const rekomendasiOptions = useRekomendasiOptions('-- Semua Pemberi Rekomendasi --');
  const provinsiOptions = useProvinsiOptions('-- Semua Provinsi --');

  const options = useMemo(
    () => ({
      periode: LAPORAN_PERIODE_OPTIONS,
      periodeRequired: LAPORAN_PERIODE_REQUIRED_OPTIONS,
      gelombang: gelombangOptions,
      jalur: jalurOptions,
      sistemKuliah: sistemKuliahOptions,
      status: LAPORAN_STATUS_OPTIONS,
      prodi: LAPORAN_PRODI_OPTIONS,
      urutan: LAPORAN_URUTAN_OPTIONS,
      tahap: LAPORAN_TAHAP_OPTIONS,
      jenisSeleksi: jenisSeleksiOptions,
      ruang: ruangOptions,
      statusKelulusan: LAPORAN_STATUS_KELULUSAN_OPTIONS,
      rekomendasi: rekomendasiOptions,
      provinsi: provinsiOptions,
      kolomPivot: BIODATA_PIVOT_COLUMNS,
      format: LAPORAN_FORMAT_OPTIONS,
    }),
    [
      gelombangOptions,
      jalurOptions,
      sistemKuliahOptions,
      jenisSeleksiOptions,
      ruangOptions,
      rekomendasiOptions,
      provinsiOptions,
    ]
  );

  const activeColumns = useMemo(
    () => (typeof config.getColumns === 'function' ? config.getColumns(filters) : config.columns),
    [config, filters]
  );

  const reportRows = useMemo(() => config.buildRows(filters), [config, filters]);

  const periodeSuffix =
    filters.periode && !filters.periode.startsWith('--') ? ` - Periode ${filters.periode}` : '';
  const reportHeaderTitle = `${config.title}${periodeSuffix}`;
  const reportUppercaseTitle = reportHeaderTitle.toUpperCase();

  const metaGrid = useMemo(() => {
    if (typeof config.getMetaGrid === 'function') {
      return config.getMetaGrid(filters);
    }
    const left = [];
    const right = [];
    if (config.fields.includes('jalur')) {
      left.push({
        label: 'Jalur Pendaftaran',
        value: filters.jalur.startsWith('--') ? 'Semua Jalur' : filters.jalur,
      });
    }
    if (config.fields.includes('sistemKuliah')) {
      left.push({
        label: 'Sistem Kuliah',
        value: filters.sistemKuliah.startsWith('--') ? 'Semua Sistem Kuliah' : filters.sistemKuliah,
      });
    }
    if (config.fields.includes('gelombang')) {
      right.push({
        label: 'Gelombang',
        value: filters.gelombang.startsWith('--') ? 'Semua Gelombang' : filters.gelombang,
      });
    }
    if (config.fields.includes('prodi')) {
      right.push({
        label: 'Unit / Program Studi',
        value: filters.prodi.startsWith('--') ? 'Semua Prodi' : filters.prodi,
      });
    }
    return { left, right };
  }, [config, filters]);

  const handleChangeFilter = (key, value) => {
    if (key === 'kolomPivot' && Array.isArray(value) && value.length > 0) {
      setPivotError(false);
    }
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const validateBeforeSubmit = () => {
    if (
      config.fields.includes('kolomPivot') &&
      filters.jenisLaporan === 'Custom' &&
      (!Array.isArray(filters.kolomPivot) || filters.kolomPivot.length === 0)
    ) {
      setPivotError(true);
      showToast('Pilih minimal satu Kolom Pivot terlebih dahulu.');
      return false;
    }
    return true;
  };

  const downloadExcel = () => {
    const headersHtml = `<th>No.</th>${activeColumns.map((c) => `<th>${c.label}</th>`).join('')}`;
    const bodyHtml =
      reportRows.length > 0
        ? reportRows
            .map(
              (row, idx) =>
                `<tr><td>${idx + 1}</td>${activeColumns
                  .map((c) => `<td>${c.isPhoto ? row.inisial : (row[c.key] ?? '-')}</td>`)
                  .join('')}</tr>`
            )
            .join('')
        : `<tr><td colspan="${activeColumns.length + 1}" style="text-align:center;">Data tidak ditemukan</td></tr>`;

    const excelContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"></head>
      <body>
        <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
        <h3>${reportUppercaseTitle}</h3>
        <table border="1">
          <thead><tr style="background:#f2f2f2;font-weight:bold;">${headersHtml}</tr></thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([excelContent], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${config.repPath || config.siakadPath}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadPdf = () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

      if (gunakanKop) {
        doc.setFontSize(13);
        doc.setFont('helvetica', 'bold');
        doc.text('UNIVERSITAS IBN KHALDUN BOGOR', 148, 14, { align: 'center' });
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text('Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor', 148, 19, { align: 'center' });
        doc.text(
          'Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884',
          148,
          23.5,
          { align: 'center' }
        );
        doc.setLineWidth(0.5);
        doc.line(14, 26.5, 283, 26.5);
      }

      const startY = gunakanKop ? 34 : 18;
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(reportUppercaseTitle, 148, startY, { align: 'center' });

      let y = startY + 10;
      const colCount = Math.max(1, activeColumns.length);
      const colW = 259 / colCount;

      doc.setFillColor(245, 246, 248);
      doc.rect(14, y, 269, 7, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text('No.', 16, y + 4.8);
      activeColumns.forEach((col, i) => {
        doc.text(col.label.slice(0, 20), 24 + i * colW, y + 4.8);
      });

      y += 7;
      doc.setFont('helvetica', 'normal');
      if (reportRows.length === 0) {
        doc.text('Data tidak ditemukan', 148, y + 5.5, { align: 'center' });
      } else {
        reportRows.slice(0, 24).forEach((row, rIdx) => {
          if (y > 195) {
            doc.addPage();
            y = 18;
          }
          doc.text(String(rIdx + 1), 16, y + 4.5);
          activeColumns.forEach((col, i) => {
            const val = String(col.isPhoto ? row.inisial : (row[col.key] ?? '-')).slice(0, 24);
            doc.text(val, 24 + i * colW, y + 4.5);
          });
          y += 6.2;
        });
      }

      doc.save(`${config.repPath || config.siakadPath}.pdf`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTampilkan = (e) => {
    e.preventDefault();
    if (!validateBeforeSubmit()) return;
    if (formatLaporan === 'PDF') {
      downloadPdf();
      return;
    }
    if (formatLaporan === 'Excel (XLS)') {
      downloadExcel();
      return;
    }
    setShowPreview(true);
  };

  const handleOpenNewTab = () => {
    if (!validateBeforeSubmit()) return;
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

    const repPath = config.repPath || config.siakadPath;
    const headCols = `<th style="width:42px;">No.</th>${activeColumns
      .map((c) => `<th>${c.label}</th>`)
      .join('')}`;
    const bodyRows =
      reportRows.length > 0
        ? reportRows
            .map(
              (row, idx) =>
                `<tr><td style="text-align:center;">${idx + 1}</td>${activeColumns
                  .map(
                    (c) =>
                      `<td style="text-align:${c.align || 'left'};">${
                        c.isPhoto ? row.inisial : (row[c.key] ?? '-')
                      }</td>`
                  )
                  .join('')}</tr>`
            )
            .join('')
        : `<tr><td colspan="${
            activeColumns.length + 1
          }" style="text-align:center;padding:8px;">Data tidak ditemukan</td></tr>`;

    const leftMetaHtml = (metaGrid.left || [])
      .map(
        (m) =>
          `<tr><td style="font-weight:bold;width:155px;padding:3px 4px;">${m.label}</td><td style="padding:3px 6px;">:</td><td style="padding:3px 4px;">${m.value}</td></tr>`
      )
      .join('');

    const rightMetaHtml = (metaGrid.right || [])
      .map(
        (m) =>
          `<tr><td style="font-weight:bold;width:155px;padding:3px 4px;">${m.label}</td><td style="padding:3px 6px;">:</td><td style="padding:3px 4px;">${m.value}</td></tr>`
      )
      .join('');

    reportWindow.document.open();
    reportWindow.document.write(`
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>${reportHeaderTitle}</title>
        <style>
          * { box-sizing: border-box; }
          body {
            font-family: Arial, Helvetica, sans-serif;
            margin: 0;
            padding: 0;
            color: #1e293b;
            background: #ffffff;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
          .top-bar {
            background: #f5f6f8;
            border-bottom: 1px solid #e2e8f0;
            padding: 13px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .top-bar-title {
            font-size: 17px;
            color: #64748b;
            font-weight: normal;
          }
          .btn-cetak {
            background: #5bc0de;
            color: #ffffff;
            border: none;
            border-radius: 3px;
            padding: 8px 14px;
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .btn-cetak:hover { background: #46b8da; }
          .container { padding: 18px 28px; }
          .kop {
            display: flex;
            align-items: center;
            padding-bottom: 12px;
          }
          .kop img {
            width: 82px;
            height: 82px;
            object-fit: contain;
            margin-left: 16px;
            margin-right: 16px;
          }
          .kop-text {
            flex: 1;
            text-align: center;
            padding-right: 98px;
          }
          .kop-text h2 {
            margin: 0;
            font-size: 20px;
            font-weight: bold;
            text-transform: uppercase;
            color: #1e293b;
          }
          .kop-text p {
            margin: 3px 0 0 0;
            font-size: 12px;
            color: #334155;
          }
          .double-line {
            border-top: 2px solid #64748b;
            border-bottom: 1px solid #64748b;
            height: 4px;
            margin-bottom: 16px;
          }
          .empty-alert {
            background: #fcf8e3;
            border: 1px solid #faebcc;
            color: #8a6d3b;
            text-align: center;
            padding: 11px;
            font-size: 12.5px;
            font-weight: bold;
            border-radius: 2px;
            margin-bottom: 20px;
          }
          h1.rep-title {
            text-align: center;
            font-size: 13.5px;
            font-weight: bold;
            text-transform: uppercase;
            margin: 0 0 20px 0;
          }
          .meta-wrap {
            display: flex;
            justify-content: space-between;
            gap: 32px;
            margin-bottom: 18px;
            font-size: 12px;
          }
          .meta-wrap table { border-collapse: collapse; }
          table.data-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
          }
          table.data-table th, table.data-table td {
            border: 1px solid #334155;
            padding: 7px 10px;
          }
          table.data-table th {
            background: #ffffff;
            text-align: center;
            font-weight: bold;
          }
          .watermark {
            padding: 12px 28px;
            font-size: 9px;
            color: #64748b;
            font-family: monospace;
          }
          @media print {
            .top-bar { display: none; }
            .container { padding: 10mm 12mm; }
          }
        </style>
      </head>
      <body>
        <div>
          <div class="top-bar">
            <div class="top-bar-title">${reportHeaderTitle}</div>
            <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
          </div>
          <div class="container">
            ${
              gunakanKop
                ? `<div class="kop">
                    <img src="${window.location.origin}${logoUika}" alt="Logo UIKA" onerror="this.style.display='none'" />
                    <div class="kop-text">
                      <h2>UNIVERSITAS IBN KHALDUN BOGOR</h2>
                      <p>Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor</p>
                      <p>Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon :0251-8356884</p>
                    </div>
                  </div>
                  <div class="double-line"></div>`
                : ''
            }
            ${
              reportRows.length === 0
                ? '<div class="empty-alert">Tidak ada data yang ditemukan</div>'
                : ''
            }
            <h1 class="rep-title">${reportUppercaseTitle}</h1>
            <div class="meta-wrap">
              <table>${leftMetaHtml}</table>
              <table>${rightMetaHtml}</table>
            </div>
            <table class="data-table">
              <thead><tr>${headCols}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </div>
        </div>
        <div class="watermark">
          Dicetak oleh: MUHAMMAD BAEDILLAH, pada ${getPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/${repPath}
        </div>
      </body>
      </html>
    `);
    reportWindow.document.close();
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed top-5 right-5 z-[9998] px-4 py-2.5 rounded shadow-lg text-white text-[13.5px] bg-amber-600 animate-fadeIn">
            <span>{toast.msg}</span>
          </div>,
          document.body
        )}

      <div className="max-w-[560px] mx-auto px-4 sm:px-6 pt-4">
        {/* BREADCRUMB PERSIS GAMBAR 1 SIAKAD */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Laporan</span>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">{config.groupLabel}</span>
          <span className="text-slate-400">›</span>
          <span className="text-slate-700 font-semibold">{config.breadcrumbLabel}</span>
        </div>

        {/* JUDUL HALAMAN */}
        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-4">
          {config.title}
        </h1>

        <FormParameterLaporan
          fields={config.fields}
          filters={filters}
          onChangeFilter={handleChangeFilter}
          options={options}
          formatLaporan={formatLaporan}
          onFormatChange={setFormatLaporan}
          gunakanKop={gunakanKop}
          onGunakanKopChange={setGunakanKop}
          onSubmit={handleTampilkan}
          onOpenNewTab={handleOpenNewTab}
          isGenerating={isGenerating}
          pivotError={pivotError}
        />
      </div>

      {/* MODE TAMPILKAN: HALAMAN PENUH LAPORAN SIAKAD PERSIS GAMBAR 5 */}
      {showPreview && formatLaporan === 'HTML' && (
        <PreviewLaporan
          headerTitle={reportHeaderTitle}
          title={reportUppercaseTitle}
          columns={activeColumns}
          rows={reportRows}
          metaGrid={metaGrid}
          gunakanKop={gunakanKop}
          repPath={config.repPath || config.siakadPath}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
};

export default LaporanGenerator;
