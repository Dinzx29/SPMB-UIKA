import { useState, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import logoUika from '../../assets/img/logo.jpg';
import {
  LAPORAN_CONFIGS,
  LAPORAN_PERIODE_OPTIONS,
  LAPORAN_PERIODE_REQUIRED_OPTIONS,
  LAPORAN_PERIODE_PILIH_OPTIONS,
  LAPORAN_PRODI_OPTIONS,
  LAPORAN_PRODI_DITERIMA_OPTIONS,
  LAPORAN_PRODI_DITERIMA_TREE_OPTIONS,
  LAPORAN_PROGRAM_STUDI_TREE_OPTIONS,
  LAPORAN_PROGRAM_STUDI_PILIH_OPTIONS,
  LAPORAN_PILIHAN_SEMUA_OPTIONS,
  LAPORAN_STATUS_REKOMENDASI_OPTIONS,
  LAPORAN_STATUS_REKAP_REKOM_OPTIONS,
  LAPORAN_STATUS_ALMAMATER_OPTIONS,
  getLaporanUkuranJasOptions,
  LAPORAN_STATUS_DAFTAR_ULANG_OPTIONS,
  getPeriodePendaftaranByFilter,
  LAPORAN_UNIT_KAMPUS_OPTIONS,
  LAPORAN_PENERIMA_UKT_OPTIONS,
  LAPORAN_KELOMPOK_UKT_OPTIONS,
  LAPORAN_BIDIKMISI_STATUS_OPTIONS,
  LAPORAN_PILIHAN_KE_OPTIONS,
  LAPORAN_URUTKAN_PRODI_OPTIONS,
  LAPORAN_STATUS_AKTIF_OPTIONS,
  LAPORAN_STATUS_OPTIONS,
  LAPORAN_URUTAN_OPTIONS,
  LAPORAN_TAHAP_OPTIONS,
  LAPORAN_STATUS_SELEKSI_OPTIONS,
  getJenisProgramBySeleksiFilter,
  getJenisSeleksiByFilter,
  getJadwalSeleksiByFilter,
  LAPORAN_STATUS_KELULUSAN_OPTIONS,
  LAPORAN_FORMAT_OPTIONS,
  BIODATA_PIVOT_COLUMNS,
  DEFAULT_BIODATA_PIVOT_KEYS,
  LAPORAN_PENDAFTAR_AUTOCOMPLETE,
  buildBuktiPendaftaranRecord,
  buildBuktiPendaftaranHtml,
  buildKartuUjianRecord,
  buildKartuUjianHtml,
  buildKtmRecord,
  buildKtmHtml,
  buildLoaRecord,
  buildLoaHtml,
  buildSuratPernyataanRecord,
  buildSuratPernyataanHtml,
  buildKuesionerPendaftarRecord,
  buildKuesionerPendaftarHtml,
  buildPersentaseKuesionerSections,
  buildPersentaseKuesionerHtml,
  getActivePrinterRole,
  stripJenjangProdi,
} from '../../data/laporanData';
import {
  useGelombangOptions,
  useJalurOptions,
  useSistemKuliahOptions,
  useJenisSeleksiOptions,
  useRuangOptions,
  useRekomendasiOptions,
  useProvinsiOptions,
  usePerguruanTinggiOptions,
} from '../../hooks/useReferensi';
import { getRekomendasiList } from '../../data/referensiData';
import FormParameterLaporan from './FormParameterLaporan';
import PreviewLaporan from './PreviewLaporan';
import PreviewBuktiPendaftaran from './PreviewBuktiPendaftaran';
import PreviewKartuUjian from './PreviewKartuUjian';
import PreviewKtm from './PreviewKtm';
import PreviewLoa from './PreviewLoa';
import PreviewSuratPernyataan from './PreviewSuratPernyataan';
import PreviewKuesionerPendaftar from './PreviewKuesionerPendaftar';
import PreviewPersentaseKuesioner from './PreviewPersentaseKuesioner';

/** Komponen Dasar Bersama untuk Seluruh Halaman Laporan SPMB */

const createDefaultFilters = (config) => ({
  jenisLaporan: 'Default',
  kolomPivot: [...DEFAULT_BIODATA_PIVOT_KEYS],
  periode: config?.defaultPeriode || '-- Semua Periode --',
  gelombang: config?.defaultGelombang || '-- Pilih Gelombang --',
  jalur: config?.defaultJalur || '-- Pilih Jalur Pendaftar --',
  sistemKuliah: config?.defaultSistemKuliah || '-- Pilih Sistem Kuliah --',
  status: '-- Pilih Status --',
  statusBidikmisi: '-- Pilih Status --',
  prodi: '-- Pilih Unit / Program Studi --',
  prodiDiterima: '-- Pilih Prodi Diterima --',
  programStudiTree: config?.defaultProgramStudiTree || 'Universitas Ibn Khaldun',
  programStudiPilih: config?.defaultProgramStudiPilih || '-- Pilih Program Studi --',
  periodePendaftaran: config?.defaultPeriodePendaftaran ?? '',
  perguruanTinggi: config?.defaultPerguruanTinggi || 'Universitas Ibn Khaldun',
  pilihanSemua: config?.defaultPilihanSemua || '-- Semua Pilihan --',
  statusRekomendasi: config?.defaultStatusRekomendasi || '-- Semua Status --',
  ukuranJasAlmamater: config?.defaultUkuranJas || '-- Pilih Ukuran Jas Almamater --',
  statusAlmamater: config?.defaultStatusAlmamater || 'Diterima',
  statusDaftarUlang: config?.defaultStatusDaftarUlang || '-- Pilih Status --',
  tglDaftarUlangAwal: '',
  tglDaftarUlangAkhir: '',
  berlakuSampai: '',
  unitKampus: config?.defaultUnit || 'Universitas Ibn Khaldun',
  penerimaUkt: config?.defaultPenerimaUkt || 'Mahasiswa',
  kelompokUkt: '-- Pilih Kelompok UKT --',
  pilihanProdiKe: '-- Pilih Pilihan --',
  urutkanBerdasarkan: config?.defaultUrutkanBerdasarkan || 'Prodi',
  tahap: '-- Semua Tahap --',
  jenisProgram: config?.defaultJenisProgram ?? '',
  jenisSeleksi: config?.defaultJenisSeleksi || '-- Pilih Jenis Seleksi --',
  jadwalSeleksi: config?.defaultJadwalSeleksi || '-- Pilih Jadwal Seleksi --',
  statusSeleksi: config?.defaultStatusSeleksi || '-- Semua Status --',
  ruang: '-- Semua Ruang --',
  statusKelulusan: '-- Semua Status --',
  rekomendasi: '-- Semua Pemberi Rekomendasi --',
  provinsi: '-- Semua Provinsi --',
  tglDaftarAwal: '',
  tglDaftarAkhir: '',
  urutan: '-- Pilih Urutan --',
  tampilkanFoto: false,
  tampilkanTanggal: false,
  pendaftar: '',
  pendaftarId: '',
  perekomendasiQuery: '',
  perekomendasiId: '',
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

const LaporanBasePage = ({ reportKey, configOverride = null }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const baseConfig = LAPORAN_CONFIGS[reportKey] || LAPORAN_CONFIGS['pendaftar/biodata'];
  const config = useMemo(
    () => (configOverride ? { ...baseConfig, ...configOverride } : baseConfig),
    [baseConfig, configOverride]
  );

  const [prevReportKey, setPrevReportKey] = useState(reportKey);
  const [filters, setFilters] = useState(() => createDefaultFilters(config));
  const [formatLaporan, setFormatLaporan] = useState('HTML');
  const [gunakanKop, setGunakanKop] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pivotError, setPivotError] = useState(false);
  const [pendaftarError, setPendaftarError] = useState(false);
  const [inlineErrorAlert, setInlineErrorAlert] = useState('');
  const [isPendaftarCommitted, setIsPendaftarCommitted] = useState(false);
  const committedAtRef = useRef(0);
  const submitDelayRef = useRef(null);
  const [infoModal, setInfoModal] = useState({ isOpen: false, message: '' });
  const [toast, setToast] = useState(null);

  useEffect(
    () => () => {
      if (submitDelayRef.current) {
        clearTimeout(submitDelayRef.current);
      }
    },
    []
  );

  const showPreview = searchParams.get('preview') === '1';

  if (prevReportKey !== reportKey) {
    setPrevReportKey(reportKey);
    setFilters(createDefaultFilters(config));
    setFormatLaporan('HTML');
    setPivotError(false);
    setPendaftarError(false);
    setInlineErrorAlert('');
    setIsPendaftarCommitted(false);
    setInfoModal({ isOpen: false, message: '' });
  }

  const handleClosePreview = () => {
    if (location.state?.fromLaporanForm) {
      navigate(-1);
    } else {
      navigate(location.pathname, { replace: true });
    }
  };

  const showToast = (msg, type = 'warning') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const gelombangOptions = useGelombangOptions('-- Pilih Gelombang --');
  const gelombangNoPrefix = useGelombangOptions();
  const jalurOptions = useJalurOptions('-- Pilih Jalur Pendaftar --');
  const jalurPilih = useJalurOptions('-- Pilih Jalur --');
  const jalurPendaftaranPilih = useJalurOptions('-- Pilih Jalur Pendaftaran --');
  const jalurNoPrefix = useJalurOptions();
  const sistemKuliahOptions = useSistemKuliahOptions('-- Pilih Sistem Kuliah --');
  const sistemKuliahNoPrefix = useSistemKuliahOptions();
  const jenisProgramOptions = useMemo(
    () =>
      getJenisProgramBySeleksiFilter({
        periode: filters.periode,
        gelombang: filters.gelombang,
        jalur: filters.jalur,
        sistemKuliah: filters.sistemKuliah,
      }),
    [filters.periode, filters.gelombang, filters.jalur, filters.sistemKuliah]
  );
  const jenisSeleksiOptions = useJenisSeleksiOptions('-- Pilih Jenis Seleksi --');
  const seleksiPilihOptions = useJenisSeleksiOptions('-- Pilih Seleksi --');
  const jenisSeleksiNoPrefix = useJenisSeleksiOptions();
  const jenisSeleksiByFilterOptions = useMemo(
    () => [
      '-- Pilih Seleksi --',
      ...getJenisSeleksiByFilter({
        periode: filters.periode,
        gelombang: filters.gelombang,
        jalur: filters.jalur,
        sistemKuliah: filters.sistemKuliah,
      }),
    ],
    [filters.periode, filters.gelombang, filters.jalur, filters.sistemKuliah]
  );
  const jadwalSeleksiOptions = useMemo(
    () => [
      '-- Pilih Jadwal Seleksi --',
      ...getJadwalSeleksiByFilter({
        periode: filters.periode,
        gelombang: filters.gelombang,
        jalur: filters.jalur,
        sistemKuliah: filters.sistemKuliah,
        jenisSeleksi: filters.jenisSeleksi,
      }),
    ],
    [
      filters.periode,
      filters.gelombang,
      filters.jalur,
      filters.sistemKuliah,
      filters.jenisSeleksi,
    ]
  );
  const ruangOptions = useRuangOptions('-- Semua Ruang --');
  const rekomendasiOptions = useRekomendasiOptions('-- Semua Pemberi Rekomendasi --');
  const provinsiOptions = useProvinsiOptions('-- Semua Provinsi --');
  const perguruanTinggiRaw = usePerguruanTinggiOptions();
  const perguruanTinggiOptions = useMemo(() => {
    const rest = perguruanTinggiRaw.filter(
      (name) => name && name.toLowerCase() !== 'universitas ibn khaldun'
    );
    return ['Universitas Ibn Khaldun', ...rest];
  }, [perguruanTinggiRaw]);
  const periodePendaftaranByFilterOptions = useMemo(
    () =>
      getPeriodePendaftaranByFilter({
        periode: filters.periode,
        gelombang: filters.gelombang,
        jalur: filters.jalur,
        sistemKuliah: filters.sistemKuliah,
      }),
    [filters.periode, filters.gelombang, filters.jalur, filters.sistemKuliah]
  );

  const perekomendasiAutocomplete = useMemo(
    () =>
      getRekomendasiList().map((item) => ({
        id: item.id,
        label: `${item.kodeReferral} - ${item.nama}`,
      })),
    []
  );

  const options = useMemo(
    () => ({
      periode: LAPORAN_PERIODE_OPTIONS,
      periodeRequired: LAPORAN_PERIODE_REQUIRED_OPTIONS,
      periodePilih: LAPORAN_PERIODE_PILIH_OPTIONS,
      gelombang: gelombangOptions,
      gelombangNoPrefix,
      jalur: jalurOptions,
      jalurPilih,
      jalurPendaftaranPilih,
      jalurNoPrefix,
      sistemKuliah: sistemKuliahOptions,
      sistemKuliahNoPrefix,
      status: LAPORAN_STATUS_OPTIONS,
      statusAktif: LAPORAN_STATUS_AKTIF_OPTIONS,
      statusBidikmisi: LAPORAN_BIDIKMISI_STATUS_OPTIONS,
      prodi: LAPORAN_PRODI_OPTIONS,
      prodiDiterima: LAPORAN_PRODI_DITERIMA_OPTIONS,
      prodiDiterimaTree: LAPORAN_PRODI_DITERIMA_TREE_OPTIONS,
      programStudiTree: LAPORAN_PROGRAM_STUDI_TREE_OPTIONS,
      programStudiPilih: LAPORAN_PROGRAM_STUDI_PILIH_OPTIONS,
      periodePendaftaranByFilter: periodePendaftaranByFilterOptions,
      perguruanTinggi: perguruanTinggiOptions,
      pilihanSemua: LAPORAN_PILIHAN_SEMUA_OPTIONS,
      statusRekomendasi: LAPORAN_STATUS_REKOMENDASI_OPTIONS,
      statusRekapRekom: LAPORAN_STATUS_REKAP_REKOM_OPTIONS,
      ukuranJasAlmamater: getLaporanUkuranJasOptions(),
      statusAlmamater: LAPORAN_STATUS_ALMAMATER_OPTIONS,
      statusDaftarUlang: LAPORAN_STATUS_DAFTAR_ULANG_OPTIONS,
      unitKampus: LAPORAN_UNIT_KAMPUS_OPTIONS,
      penerimaUkt: LAPORAN_PENERIMA_UKT_OPTIONS,
      kelompokUkt: LAPORAN_KELOMPOK_UKT_OPTIONS,
      pilihanProdiKe: LAPORAN_PILIHAN_KE_OPTIONS,
      urutkanBerdasarkan: LAPORAN_URUTKAN_PRODI_OPTIONS,
      urutan: LAPORAN_URUTAN_OPTIONS,
      tahap: LAPORAN_TAHAP_OPTIONS,
      jenisProgram: jenisProgramOptions,
      jenisSeleksi: jenisSeleksiOptions,
      seleksiPilih: seleksiPilihOptions,
      jenisSeleksiNoPrefix,
      jenisSeleksiByFilter: jenisSeleksiByFilterOptions,
      jadwalSeleksi: jadwalSeleksiOptions,
      statusSeleksi: LAPORAN_STATUS_SELEKSI_OPTIONS,
      ruang: ruangOptions,
      statusKelulusan: LAPORAN_STATUS_KELULUSAN_OPTIONS,
      rekomendasi: rekomendasiOptions,
      provinsi: provinsiOptions,
      kolomPivot: BIODATA_PIVOT_COLUMNS,
      pendaftarAutocomplete: LAPORAN_PENDAFTAR_AUTOCOMPLETE,
      perekomendasiAutocomplete,
      format: LAPORAN_FORMAT_OPTIONS,
    }),
    [
      gelombangOptions,
      gelombangNoPrefix,
      jalurOptions,
      jalurPilih,
      jalurPendaftaranPilih,
      jalurNoPrefix,
      sistemKuliahOptions,
      sistemKuliahNoPrefix,
      jenisProgramOptions,
      jenisSeleksiOptions,
      seleksiPilihOptions,
      jenisSeleksiNoPrefix,
      jenisSeleksiByFilterOptions,
      jadwalSeleksiOptions,
      ruangOptions,
      rekomendasiOptions,
      provinsiOptions,
      perguruanTinggiOptions,
      periodePendaftaranByFilterOptions,
      perekomendasiAutocomplete,
    ]
  );

  const activeColumns = useMemo(
    () => (typeof config.getColumns === 'function' ? config.getColumns(filters) : config.columns),
    [config, filters]
  );

  const reportRows = useMemo(() => config.buildRows(filters), [config, filters]);

  const buktiRecords = useMemo(() => {
    if (config.viewMode !== 'bukti_pendaftaran') return [];
    return reportRows.map(buildBuktiPendaftaranRecord);
  }, [config.viewMode, reportRows]);

  const kartuUjianRecords = useMemo(() => {
    if (config.viewMode !== 'kartu_ujian') return [];
    return reportRows.map(buildKartuUjianRecord);
  }, [config.viewMode, reportRows]);

  const ktmRecords = useMemo(() => {
    if (config.viewMode !== 'cetak_ktm') return [];
    return reportRows.map((item) => buildKtmRecord(item, filters.berlakuSampai));
  }, [config.viewMode, reportRows, filters.berlakuSampai]);

  const loaRecords = useMemo(() => {
    if (config.viewMode !== 'loa') return [];
    return reportRows.map(buildLoaRecord);
  }, [config.viewMode, reportRows]);

  const suratPernyataanRecords = useMemo(() => {
    if (config.viewMode !== 'surat_pernyataan') return [];
    return reportRows.map(buildSuratPernyataanRecord);
  }, [config.viewMode, reportRows]);

  const kuesionerPendaftarRecords = useMemo(() => {
    if (config.viewMode !== 'kuesioner_pendaftar') return [];
    return reportRows.map((item, idx) => buildKuesionerPendaftarRecord(item, idx));
  }, [config.viewMode, reportRows]);

  const persentaseKuesionerSections = useMemo(() => {
    if (config.viewMode !== 'persentase_kuesioner') return [];
    return buildPersentaseKuesionerSections(reportRows);
  }, [config.viewMode, reportRows]);

  const footerSummary = useMemo(
    () => (typeof config.getFooterSummary === 'function' ? config.getFooterSummary(reportRows) : null),
    [config, reportRows]
  );

  const baseReportTitle = config.reportTitle || config.title;
  const periodeSuffix =
    !config.hidePeriodeInTitle && filters.periode && !filters.periode.startsWith('--')
      ? ` - Periode ${filters.periode}`
      : '';
  const reportHeaderTitle =
    typeof config.getReportHeaderTitle === 'function'
      ? config.getReportHeaderTitle(filters)
      : `${baseReportTitle}${periodeSuffix}`;
  const reportUppercaseTitle = reportHeaderTitle.toUpperCase();

  const isProdiCol = (col) => {
    const combined = `${col?.key || ''} ${col?.label || ''}`.toLowerCase();
    if (combined.includes('kode prodi')) return false;
    return combined.includes('prodi') || combined.includes('program studi');
  };

  const formatCellDisplay = (col, row) => {
    const raw = row[col.key];
    if (raw === undefined || raw === null) return '-';
    if (isProdiCol(col) && typeof raw === 'string') return stripJenjangProdi(raw);
    return raw;
  };

  const metaGrid = useMemo(() => {
    const sanitizeMetaList = (items = []) =>
      items.map((m) =>
        /(prodi|program studi|unit)/i.test(m.label || '')
          ? { ...m, value: stripJenjangProdi(m.value) }
          : m
      );

    if (typeof config.getMetaGrid === 'function') {
      const raw = config.getMetaGrid(filters);
      return {
        left: sanitizeMetaList(raw?.left || []),
        right: sanitizeMetaList(raw?.right || []),
      };
    }
    const left = [];
    const right = [];
    if (config.fields.includes('jalur') || config.fields.includes('jalurPilih')) {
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
        value: filters.prodi.startsWith('--') ? 'Semua Prodi' : stripJenjangProdi(filters.prodi),
      });
    }
    return { left: sanitizeMetaList(left), right: sanitizeMetaList(right) };
  }, [config, filters]);

  const handleChangeFilter = (key, value) => {
    if (inlineErrorAlert) setInlineErrorAlert('');
    if (key === 'pendaftar' || key === 'pendaftarId') {
      if (submitDelayRef.current) {
        clearTimeout(submitDelayRef.current);
        submitDelayRef.current = null;
      }
      committedAtRef.current = 0;
      setIsPendaftarCommitted(false);
    }
    if (key === 'kolomPivot' && Array.isArray(value) && value.length > 0) {
      setPivotError(false);
    }
    if ((key === 'pendaftar' || key === 'pendaftarId') && value) {
      setPendaftarError(false);
    }
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      if (['periode', 'gelombang', 'jalur', 'sistemKuliah'].includes(key)) {
        next.jenisProgram = '';
        next.periodePendaftaran = '';
        next.jadwalSeleksi = '-- Pilih Jadwal Seleksi --';
        if (config.fields.includes('jenisSeleksiByFilter')) {
          next.jenisSeleksi = '-- Pilih Seleksi --';
        }
      }
      if (key === 'jenisSeleksi') {
        next.jadwalSeleksi = '-- Pilih Jadwal Seleksi --';
      }
      return next;
    });
  };

  const validateBeforeSubmit = () => {
    if (config.requirePendaftar && !(filters.pendaftar || '').trim()) {
      setPendaftarError(true);
      setInfoModal({
        isOpen: true,
        message: 'Mohon mengisi isian yang bergaris merah',
      });
      return false;
    }
    if (config.emptyInlineAlert && reportRows.length === 0) {
      setInlineErrorAlert(config.emptyInlineAlert);
      if (config.disableFiltersWhenPendaftarSelected && (filters.pendaftarId || filters.pendaftar)) {
        setFilters((prev) => ({ ...prev, pendaftar: '', pendaftarId: '' }));
        setIsPendaftarCommitted(false);
      }
      return false;
    }
    setInlineErrorAlert('');
    if (
      config.fields.includes('kolomPivot') &&
      filters.jenisLaporan === 'Custom' &&
      (!Array.isArray(filters.kolomPivot) || filters.kolomPivot.length === 0)
    ) {
      setPivotError(true);
      setInfoModal({
        isOpen: true,
        message: 'Mohon mengisi isian yang bergaris merah',
      });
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
                  .map(
                    (c) =>
                      `<td>${
                        c.isPhoto
                          ? row.inisial
                          : c.isBoolMark
                            ? row[c.key]
                              ? 'Lulus'
                              : 'Tidak'
                            : formatCellDisplay(c, row)
                      }</td>`
                  )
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
            const val = String(col.isPhoto ? row.inisial : formatCellDisplay(col, row)).slice(0, 24);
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
    if (submitDelayRef.current) {
      clearTimeout(submitDelayRef.current);
      submitDelayRef.current = null;
    }

    const proceedSubmit = () => {
      if (!validateBeforeSubmit()) return;
      if (formatLaporan === 'PDF') {
        downloadPdf();
        return;
      }
      if (formatLaporan === 'Excel (XLS)') {
        downloadExcel();
        return;
      }
      navigate(`${location.pathname}?preview=1`, { state: { fromLaporanForm: true } });
    };

    if (config.disableFiltersWhenPendaftarSelected && filters.pendaftarId) {
      const now = Date.now();
      if (!isPendaftarCommitted) {
        committedAtRef.current = now;
        setIsPendaftarCommitted(true);
      }
      const elapsed = committedAtRef.current ? now - committedAtRef.current : 0;
      const remainingDelay = elapsed < 450 ? Math.max(350, 450 - elapsed) : 0;
      if (remainingDelay > 0) {
        submitDelayRef.current = setTimeout(() => {
          submitDelayRef.current = null;
          proceedSubmit();
        }, remainingDelay);
        return;
      }
    }

    proceedSubmit();
  };

  const handleOpenNewTab = () => {
    if (config.disableFiltersWhenPendaftarSelected && filters.pendaftarId) {
      setIsPendaftarCommitted(true);
    }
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

    if (config.viewMode === 'bukti_pendaftaran') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildBuktiPendaftaranHtml({
          records: buktiRecords,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    if (config.viewMode === 'kartu_ujian') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildKartuUjianHtml({
          records: kartuUjianRecords,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    if (config.viewMode === 'cetak_ktm') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildKtmHtml({
          records: ktmRecords,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    if (config.viewMode === 'loa') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildLoaHtml({
          records: loaRecords,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    if (config.viewMode === 'surat_pernyataan') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildSuratPernyataanHtml({
          records: suratPernyataanRecords,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    if (config.viewMode === 'kuesioner_pendaftar') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildKuesionerPendaftarHtml({
          records: kuesionerPendaftarRecords,
          metaGrid,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    if (config.viewMode === 'persentase_kuesioner') {
      reportWindow.document.open();
      reportWindow.document.write(
        buildPersentaseKuesionerHtml({
          sections: persentaseKuesionerSections,
          gunakanKop,
          logoAbsUrl: `${window.location.origin}${logoUika}`,
        })
      );
      reportWindow.document.close();
      return;
    }

    const repPath = config.repPath || config.siakadPath;
    const hideNoCol = Boolean(config.hideNoColumn);
    const topBannerRow =
      typeof config.getTopBannerRow === 'function' ? config.getTopBannerRow(filters) : '';
    const isEmptyReport =
      reportRows.length === 0 ||
      (typeof config.isEmptyData === 'function' && config.isEmptyData(reportRows));
    const totalColSpan = activeColumns.length + (hideNoCol ? 0 : 1);

    const theadHtml = config.groupedHeader
      ? `<tr>${config.groupedHeader.topRow
          .map(
            (c) =>
              `<th rowspan="${c.rowSpan || 1}" colspan="${c.colSpan || 1}" style="vertical-align:top;${
                c.width ? `width:${c.width};` : ''
              }">${String(c.label).replace(/\n/g, '<br/>')}</th>`
          )
          .join('')}</tr><tr>${config.groupedHeader.subRow
          .map((c) => `<th>${c.label}</th>`)
          .join('')}</tr>`
      : `${
          topBannerRow
            ? `<tr><th colspan="${totalColSpan}">${topBannerRow}</th></tr>`
            : ''
        }<tr>${hideNoCol ? '' : '<th style="width:42px;">No.</th>'}${activeColumns
          .map((c) => `<th>${c.label}</th>`)
          .join('')}</tr>`;
    const bodyRows =
      reportRows.length > 0
        ? reportRows
            .map(
              (row, idx) =>
                `<tr${row.rowBold ? ' style="font-weight:bold;"' : ''}>${
                  hideNoCol ? '' : `<td style="text-align:center;">${idx + 1}</td>`
                }${activeColumns
                  .map((c, cIdx) => {
                    const padLeft =
                      cIdx === 0 && row.rowIndent === 2
                        ? 'padding-left:34px;'
                        : cIdx === 0 && row.rowIndent === 1
                          ? 'padding-left:18px;'
                          : '';
                    const cellHtml = c.isPhoto
                      ? row.inisial
                      : c.isBoolMark
                        ? row[c.key]
                          ? '<span style="color:#00a65a;font-weight:bold;">&#10004;</span>'
                          : '<span style="color:#dd4b39;font-weight:bold;">&#10006;</span>'
                        : formatCellDisplay(c, row);
                    return `<td style="text-align:${c.align || 'left'};${padLeft}">${cellHtml}</td>`;
                  })
                  .join('')}</tr>`
            )
            .join('')
        : `<tr><td colspan="${totalColSpan}" style="text-align:center;padding:8px;">${
            config.emptyRowText || 'Data tidak ditemukan'
          }</td></tr>`;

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
        <title>${reportHeaderTitle.replace(/\n/g, ' - ')}</title>
        <style>
          * { box-sizing: border-box; }
          body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; color: #1e293b; background: #ffffff; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; }
          .top-bar { background: #f5f6f8; border-bottom: 1px solid #e2e8f0; padding: 13px 40px; display: flex; justify-content: space-between; align-items: center; }
          .top-bar-title { font-size: 17px; color: #64748b; font-weight: normal; }
          .btn-cetak { background: #5bc0de; color: #ffffff; border: none; border-radius: 3px; padding: 8px 14px; font-size: 13px; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
          .btn-cetak:hover { background: #46b8da; }
          .container { padding: 18px 28px; }
          .kop { display: flex; align-items: center; padding-bottom: 12px; }
          .kop img { width: 82px; height: 82px; object-fit: contain; margin-left: 16px; margin-right: 16px; }
          .kop-text { flex: 1; text-align: center; padding-right: 98px; }
          .kop-text h2 { margin: 0; font-size: 20px; font-weight: bold; text-transform: uppercase; color: #1e293b; }
          .kop-text p { margin: 3px 0 0 0; font-size: 12px; color: #334155; }
          .double-line { border-top: 2px solid #64748b; border-bottom: 1px solid #64748b; height: 4px; margin-bottom: 16px; }
          .empty-alert { background: #fcf8e3; border: 1px solid #faebcc; color: #8a6d3b; text-align: center; padding: 11px; font-size: 12.5px; font-weight: bold; border-radius: 2px; margin-bottom: 20px; }
          h1.rep-title { text-align: center; font-size: 13.5px; font-weight: bold; text-transform: uppercase; margin: 0 0 20px 0; }
          .meta-wrap { display: flex; justify-content: space-between; gap: 32px; margin-bottom: 18px; font-size: 12px; }
          .meta-wrap table { border-collapse: collapse; }
          table.data-table { width: 100%; border-collapse: collapse; font-size: 12px; }
          table.data-table th, table.data-table td { border: 1px solid #334155; padding: 7px 10px; }
          table.data-table td { vertical-align: top; white-space: pre-line; line-height: 1.45; }
          table.data-table th { background: #ffffff; text-align: center; font-weight: bold; }
          .watermark { padding: 12px 28px; font-size: 9px; color: #64748b; font-family: monospace; }
          @media print { .top-bar { display: none; } .container { padding: 10mm 12mm; } }
        </style>
      </head>
      <body>
        <div>
          <div class="top-bar">
            <div class="top-bar-title">${reportHeaderTitle.replace(/\n/g, '<br/>')}</div>
            <button class="btn-cetak" onclick="window.print()">&#128424; Cetak</button>
          </div>
          <div class="container">
            ${
              !config.hideEmptyBanner && config.emptyBannerAboveKop && isEmptyReport
                ? '<div class="empty-alert">Tidak ada data yang ditemukan</div>'
                : ''
            }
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
              !config.hideEmptyBanner && !config.emptyBannerAboveKop && isEmptyReport
                ? '<div class="empty-alert">Tidak ada data yang ditemukan</div>'
                : ''
            }
            ${
              config.hideDocumentTitle
                ? ''
                : `<h1 class="rep-title" style="${
                    config.underlineTitle
                      ? 'text-decoration:underline;text-underline-offset:3px;'
                      : ''
                  }">${reportUppercaseTitle.replace(/\n/g, '<br/>')}</h1>`
            }
            ${
              leftMetaHtml || rightMetaHtml
                ? `<div class="meta-wrap">
                    <table>${leftMetaHtml}</table>
                    <table>${rightMetaHtml}</table>
                  </div>`
                : ''
            }
            <table class="data-table">
              <thead>${theadHtml}</thead>
              <tbody>${bodyRows}</tbody>
            </table>
            ${
              config.showCampusSignature
                ? `<div style="margin-top:38px;display:flex;justify-content:flex-end;padding-right:56px;">
                    <div style="text-align:center;font-size:12px;line-height:1.6;">
                      <div>Bogor, ${new Date().toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}</div>
                      <div>Universitas Ibn Khaldun</div>
                    </div>
                  </div>`
                : ''
            }
            ${
              footerSummary
                ? `<div style="margin-top:18px;font-size:12px;color:#0f172a;">
                    <div style="display:flex;gap:80px;flex-wrap:wrap;font-weight:bold;">
                      <span>${footerSummary.leftTitle}</span>
                      <span>${footerSummary.rightTitle}</span>
                    </div>
                    ${
                      footerSummary.breakdown && footerSummary.breakdown.length > 0
                        ? `<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:14px;font-size:11.5px;">
                            ${footerSummary.breakdown
                              .map((b) => `<span><strong>${b.label}</strong>: ${b.count}</span>`)
                              .join('')}
                          </div>`
                        : ''
                    }
                  </div>`
                : ''
            }
            ${
              config.showDateFooter
                ? `<div style="margin-top:38px;display:flex;justify-content:flex-end;padding-right:72px;">
                    <div style="font-size:12px;">
                      Bogor, ${new Date().toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                  </div>`
                : ''
            }
          </div>
        </div>
        <div class="watermark">
          Dicetak oleh: ${getActivePrinterRole()}, pada ${getPrintTimestamp()} | siakad.uika-bogor.ac.id/spmb/${repPath}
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

      <div className="max-w-[680px] mx-auto px-4 sm:px-6 pt-4">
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

        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-4">
          {config.title}
        </h1>

        {inlineErrorAlert && (
          <div className="relative bg-[#f2dede] border border-[#ebccd1] text-[#a94442] rounded-[3px] px-4 py-3 pr-9 text-[13px] mb-4 animate-fadeIn">
            <span>{inlineErrorAlert}</span>
            <button
              type="button"
              onClick={() => setInlineErrorAlert('')}
              aria-label="Tutup peringatan"
              className="absolute top-2.5 right-3 text-[#a94442]/60 hover:text-[#a94442] text-[16px] font-bold leading-none cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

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
          pendaftarError={pendaftarError}
          isFilterLocked={Boolean(
            config.disableFiltersWhenPendaftarSelected && filters.pendaftarId && isPendaftarCommitted
          )}
          onCommitPendaftar={() => {
            if (config.disableFiltersWhenPendaftarSelected && filters.pendaftarId) {
              if (!isPendaftarCommitted) {
                committedAtRef.current = Date.now();
              }
              setIsPendaftarCommitted(true);
            }
          }}
        />
      </div>

      {/* MODAL INFORMASI VALIDASI SIAKAD */}
      {infoModal.isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-900/50 flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setInfoModal({ isOpen: false, message: '' })}
          >
            <div
              className="bg-white rounded-xl shadow-2xl w-full max-w-[400px] p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-11 h-11 rounded-full bg-[#fbbf24] text-white flex items-center justify-center mb-4 shadow-xs">
                <span className="text-[22px] font-bold leading-none">!</span>
              </div>
              <h3 className="text-[18px] font-bold text-slate-900">Informasi</h3>
              <p className="text-[13.5px] text-slate-500 mt-1.5 mb-6">{infoModal.message}</p>
              <button
                type="button"
                onClick={() => setInfoModal({ isOpen: false, message: '' })}
                className="w-full py-2.5 rounded-lg bg-[#23529c] hover:bg-[#1a3f7a] text-white font-semibold text-[13.5px] transition-colors cursor-pointer"
              >
                Oke
              </button>
            </div>
          </div>,
          document.body
        )}

      {showPreview &&
        formatLaporan === 'HTML' &&
        (config.viewMode === 'bukti_pendaftaran' ? (
          <PreviewBuktiPendaftaran
            records={buktiRecords}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : config.viewMode === 'kartu_ujian' ? (
          <PreviewKartuUjian
            records={kartuUjianRecords}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : config.viewMode === 'cetak_ktm' ? (
          <PreviewKtm
            records={ktmRecords}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : config.viewMode === 'loa' ? (
          <PreviewLoa
            records={loaRecords}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : config.viewMode === 'surat_pernyataan' ? (
          <PreviewSuratPernyataan
            records={suratPernyataanRecords}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : config.viewMode === 'kuesioner_pendaftar' ? (
          <PreviewKuesionerPendaftar
            records={kuesionerPendaftarRecords}
            metaGrid={metaGrid}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : config.viewMode === 'persentase_kuesioner' ? (
          <PreviewPersentaseKuesioner
            sections={persentaseKuesionerSections}
            gunakanKop={gunakanKop}
            onClose={handleClosePreview}
          />
        ) : (
          <PreviewLaporan
            headerTitle={reportHeaderTitle}
            title={reportUppercaseTitle}
            underlineTitle={Boolean(config.underlineTitle)}
            groupedHeader={config.groupedHeader || null}
            topBannerRow={
              typeof config.getTopBannerRow === 'function' ? config.getTopBannerRow(filters) : ''
            }
            hideNoColumn={Boolean(config.hideNoColumn)}
            forceEmptyBanner={
              typeof config.isEmptyData === 'function' ? config.isEmptyData(reportRows) : false
            }
            showCampusSignature={Boolean(config.showCampusSignature)}
            showDateFooter={Boolean(config.showDateFooter)}
            footerSummary={footerSummary}
            emptyBannerAboveKop={Boolean(config.emptyBannerAboveKop)}
            hideEmptyBanner={Boolean(config.hideEmptyBanner)}
            hideDocumentTitle={Boolean(config.hideDocumentTitle)}
            emptyRowText={config.emptyRowText || 'Data tidak ditemukan'}
            columns={activeColumns}
            rows={reportRows}
            metaGrid={metaGrid}
            gunakanKop={gunakanKop}
            repPath={config.repPath || config.siakadPath}
            onClose={handleClosePreview}
          />
        ))}
    </div>
  );
};

export default LaporanBasePage;

