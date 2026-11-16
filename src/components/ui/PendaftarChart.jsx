import { useState, useRef, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LabelList,
  ReferenceLine,
} from 'recharts';

// =========================================================================
// 🚨 DATA DUMMY BASELINE (DEFAULT PERSIS SCREENSHOT)
// =========================================================================
const baseFunnelStages = [
  {
    id: 1,
    name: 'Peminat',
    num: 2991,
    prevNum: 5078,
    color: '#1e40af',
    hoverColor: '#1d4ed8',
  },
  {
    id: 2,
    name: 'Pendaftar',
    num: 2797,
    prevNum: 4741,
    color: '#2563eb',
    hoverColor: '#1d4ed8',
  },
  {
    id: 3,
    name: 'Mengisi Biodata',
    num: 2608,
    prevNum: 4473,
    color: '#3b82f6',
    hoverColor: '#2563eb',
  },
  {
    id: 4,
    name: 'Finalisasi Data',
    num: 2493,
    prevNum: 4331,
    color: '#60a5fa',
    hoverColor: '#3b82f6',
  },
  {
    id: 5,
    name: 'Mengikuti Seleksi',
    num: 4,
    prevNum: 1,
    color: '#6ba8ff',
    hoverColor: '#3b82f6',
    isThin: true,
  },
  {
    id: 6,
    name: 'Lulus',
    num: 2364,
    prevNum: 4187,
    color: '#93c5fd',
    hoverColor: '#60a5fa',
  },
  {
    id: 7,
    name: 'Daftar Ulang',
    num: 2157,
    prevNum: 3777,
    color: '#bfdbfe',
    hoverColor: '#93c5fd',
  },
  {
    id: 8,
    name: 'Generate NIM',
    num: 2141,
    prevNum: 3713,
    color: '#dbeafe',
    hoverColor: '#bfdbfe',
  },
];

const baseTrafikDonut = [
  { name: 'Portal PMB', num: 2321, color: '#2563eb' },
  { name: 'Didaftarkan Admin PMB', num: 652, color: '#0ea5e9' },
  { name: 'Import Excel', num: 0, color: '#f59e0b' },
  { name: 'Sumber Lainnya', num: 0, color: '#1e3a8a' },
  { name: 'ig', num: 13, color: '#38bdf8' },
  { name: 'chatgpt.com', num: 5, color: '#f59e0b' },
  { name: 'google.com', num: 18, color: '#10b981' },
  { name: 'tiktok.com', num: 7, color: '#ec4899' },
  { name: 'Brosur / Spanduk', num: 4, color: '#8b5cf6' },
  { name: 'Teman / Rekomendasi', num: 12, color: '#6366f1' },
];

const baseStatistikBulanan = [
  { month: 'December', isPrevYear: true, Daftar: 10, Aktif: 8, Finalisasi: 5, Lulus: 0, 'Daftar Ulang': 0 },
  { month: 'January', isPrevYear: false, Daftar: 65, Aktif: 45, Finalisasi: 30, Lulus: 10, 'Daftar Ulang': 5 },
  { month: 'February', isPrevYear: false, Daftar: 60, Aktif: 50, Finalisasi: 35, Lulus: 15, 'Daftar Ulang': 10 },
  { month: 'March', isPrevYear: false, Daftar: 50, Aktif: 40, Finalisasi: 30, Lulus: 20, 'Daftar Ulang': 15 },
  { month: 'April', isPrevYear: false, Daftar: 210, Aktif: 140, Finalisasi: 110, Lulus: 70, 'Daftar Ulang': 30 },
  { month: 'May', isPrevYear: false, Daftar: 350, Aktif: 260, Finalisasi: 210, Lulus: 170, 'Daftar Ulang': 80 },
  { month: 'June', isPrevYear: false, Daftar: 540, Aktif: 450, Finalisasi: 330, Lulus: 280, 'Daftar Ulang': 180 },
  { month: 'July', isPrevYear: false, Daftar: 1410, Aktif: 1290, Finalisasi: 1210, Lulus: 980, 'Daftar Ulang': 960 },
  { month: 'August', isPrevYear: false, Daftar: 170, Aktif: 150, Finalisasi: 420, Lulus: 380, 'Daftar Ulang': 360 },
  { month: 'September', isPrevYear: false, Daftar: 100, Aktif: 80, Finalisasi: 230, Lulus: 440, 'Daftar Ulang': 380 },
  { month: 'October', isPrevYear: false, Daftar: 35, Aktif: 25, Finalisasi: 40, Lulus: 60, 'Daftar Ulang': 50 },
  { month: 'November', isPrevYear: false, Daftar: 8, Aktif: 5, Finalisasi: 5, Lulus: 5, 'Daftar Ulang': 5 },
];

const baseStatistikKumulatif = [
  { month: 'December', isPrevYear: true, Daftar: 10, Aktif: 8, Finalisasi: 5, Lulus: 0, 'Daftar Ulang': 0 },
  { month: 'January', isPrevYear: false, Daftar: 70, Aktif: 50, Finalisasi: 35, Lulus: 10, 'Daftar Ulang': 5 },
  { month: 'February', isPrevYear: false, Daftar: 120, Aktif: 95, Finalisasi: 65, Lulus: 25, 'Daftar Ulang': 15 },
  { month: 'March', isPrevYear: false, Daftar: 160, Aktif: 130, Finalisasi: 95, Lulus: 45, 'Daftar Ulang': 25 },
  { month: 'April', isPrevYear: false, Daftar: 350, Aktif: 260, Finalisasi: 195, Lulus: 110, 'Daftar Ulang': 55 },
  { month: 'May', isPrevYear: false, Daftar: 700, Aktif: 510, Finalisasi: 390, Lulus: 270, 'Daftar Ulang': 130 },
  { month: 'June', isPrevYear: false, Daftar: 1250, Aktif: 970, Finalisasi: 620, Lulus: 560, 'Daftar Ulang': 310 },
  { month: 'July', isPrevYear: false, Daftar: 2650, Aktif: 2260, Finalisasi: 1780, Lulus: 1490, 'Daftar Ulang': 1220 },
  { month: 'August', isPrevYear: false, Daftar: 2820, Aktif: 2410, Finalisasi: 2260, Lulus: 1880, 'Daftar Ulang': 1620 },
  { month: 'September', isPrevYear: false, Daftar: 2960, Aktif: 2530, Finalisasi: 2490, Lulus: 2320, 'Daftar Ulang': 2080 },
  { month: 'October', isPrevYear: false, Daftar: 2985, Aktif: 2550, Finalisasi: 2500, Lulus: 2360, 'Daftar Ulang': 2140 },
  { month: 'November', isPrevYear: false, Daftar: 2991, Aktif: 2555, Finalisasi: 2505, Lulus: 2364, 'Daftar Ulang': 2157 },
];

const baseJalurDonut = [
  { name: 'SELEKSI MANDIRI', num: 1292, color: '#2563eb' },
  { name: 'PPG (Guru Tertentu)', num: 582, color: '#38bdf8' },
  { name: 'BEASISWA KIP', num: 446, color: '#f59e0b' },
  { name: 'Jalur Afirmasi 1', num: 221, color: '#1e3a8a' },
  { name: 'Jalur Prestasi', num: 120, color: '#7dd3fc' },
  { name: 'Jalur Tahfidz', num: 90, color: '#eab308' },
  { name: 'Jalur Kerjasama', num: 75, color: '#1d4ed8' },
  { name: 'Beasiswa UIKA', num: 65, color: '#0284c7' },
  { name: 'Jalur RPL', num: 55, color: '#fb923c' },
  { name: 'Beasiswa BAZNAS', num: 45, color: '#1e40af' },
];

const baseJenisDonut = [
  { name: 'Peserta Didik Baru', num: 2308, color: '#2563eb' },
  { name: 'PPG PGP/PLPG', num: 582, color: '#38bdf8' },
  { name: 'RPL Perolehan SKS', num: 53, color: '#f59e0b' },
  { name: 'RPL Transfer SKS', num: 48, color: '#1e3a8a' },
];

const baseSistemDonut = [
  { name: 'Reguler', num: 2595, color: '#2563eb' },
  { name: 'Karyawan', num: 376, color: '#38bdf8' },
  { name: 'Karyawan RPL YAPE', num: 20, color: '#1e3a8a' },
];

const baseJenisKelaminDonut = [
  { name: 'Laki-laki', num: 1238, color: '#2563eb' },
  { name: 'Perempuan', num: 1753, color: '#38bdf8' },
];

// Data Tahun Lulus 2028 s/d 1992 persis grafik batang tipis di gambar
const baseTahunLulus = [
  { tahun: '2028', jumlah: 62, showLabel: true },
  { tahun: '2027', jumlah: 5, showLabel: false },
  { tahun: '2026', jumlah: 1265, showLabel: true },
  { tahun: '2025', jumlah: 550, showLabel: true },
  { tahun: '2024', jumlah: 206, showLabel: true },
  { tahun: '2023', jumlah: 138, showLabel: false },
  { tahun: '2022', jumlah: 82, showLabel: true },
  { tahun: '2021', jumlah: 58, showLabel: false },
  { tahun: '2020', jumlah: 42, showLabel: false },
  { tahun: '2019', jumlah: 52, showLabel: true },
  { tahun: '2018', jumlah: 38, showLabel: false },
  { tahun: '2017', jumlah: 35, showLabel: true },
  { tahun: '2016', jumlah: 48, showLabel: true },
  { tahun: '2015', jumlah: 36, showLabel: false },
  { tahun: '2014', jumlah: 41, showLabel: true },
  { tahun: '2013', jumlah: 28, showLabel: false },
  { tahun: '2012', jumlah: 22, showLabel: true },
  { tahun: '2011', jumlah: 16, showLabel: false },
  { tahun: '2010', jumlah: 13, showLabel: true },
  { tahun: '2009', jumlah: 10, showLabel: false },
  { tahun: '2008', jumlah: 12, showLabel: false },
  { tahun: '2007', jumlah: 17, showLabel: true },
  { tahun: '2006', jumlah: 6, showLabel: false },
  { tahun: '2005', jumlah: 7, showLabel: true },
  { tahun: '2004', jumlah: 5, showLabel: true },
  { tahun: '2003', jumlah: 3, showLabel: true },
  { tahun: '2002', jumlah: 1, showLabel: true },
  { tahun: '2001', jumlah: 2, showLabel: true },
  { tahun: '2000', jumlah: 4, showLabel: true },
  { tahun: '1999', jumlah: 3, showLabel: true },
  { tahun: '1998', jumlah: 2, showLabel: true },
  { tahun: '1997', jumlah: 2, showLabel: true },
  { tahun: '1996', jumlah: 1, showLabel: false },
  { tahun: '1995', jumlah: 1, showLabel: false },
  { tahun: '1994', jumlah: 1, showLabel: false },
  { tahun: '1993', jumlah: 1, showLabel: false },
  { tahun: '1992', jumlah: 27, showLabel: true },
];

const baseJenisPendidikanDonut = [
  { name: 'SMA / Sederajat', num: 927, color: '#2563eb' },
  { name: 'SMK / Kejuruan', num: 1256, color: '#38bdf8' },
  { name: 'Madrasah Aliyah (MA)', num: 419, color: '#1e3a8a' },
  { name: 'Paket C / Kesetaraan', num: 150, color: '#7dd3fc' },
  { name: 'Pondok Pesantren', num: 90, color: '#eab308' },
  { name: 'Diploma / Sarjana', num: 90, color: '#f59e0b' },
  { name: 'Lainnya', num: 59, color: '#0ea5e9' },
];

const basePendidikanAsal = [
  { label: 'SMA / Sederajat', jumlah: 2120 },
  { label: 'SMK', jumlah: 485 },
  { label: 'MA', jumlah: 214 },
  { label: 'Perguruan Tinggi', jumlah: 112 },
  { label: 'Paket C / Lainnya', jumlah: 60 },
];

const baseProdiAsal = [
  { shortLabel: 'S1 - Pendidikan Bahasa..', fullName: 'S1 - Pendidikan Bahasa Inggris', jumlah: 334 },
  { shortLabel: 'S1 - Tadris Bahasa Inggris', fullName: 'S1 - Tadris Bahasa Inggris', jumlah: 62 },
  { shortLabel: 'S1 - Sastra Inggris', fullName: 'S1 - Sastra Inggris', jumlah: 53 },
  { shortLabel: 'S1 - PSKGJ Pendidikan..', fullName: 'S1 - PSKGJ Pendidikan Bahasa Inggris', jumlah: 33 },
  { shortLabel: 'S1 - Pendidikan Agama..', fullName: 'S1 - Pendidikan Agama Islam', jumlah: 27 },
  { shortLabel: 'D1 - Pendidikan Bahasa..', fullName: 'D1 - Pendidikan Bahasa Inggris', jumlah: 17 },
  { shortLabel: 'S2 - Pendidikan Agama..', fullName: 'S2 - Pendidikan Agama Islam', jumlah: 17 },
  { shortLabel: 'S1 - Manajemen', fullName: 'S1 - Manajemen', jumlah: 15 },
  { shortLabel: 'D4 - Pendidikan Bahasa..', fullName: 'D4 - Pendidikan Bahasa Inggris', jumlah: 14 },
  { shortLabel: 'D1 - Tadris Bahasa Inggris', fullName: 'D1 - Tadris Bahasa Inggris', jumlah: 8 },
  { shortLabel: 'Lainnya', fullName: 'Lainnya (Program Studi Lintas Bidang)', jumlah: 197 },
];

const basePtAsal = [
  { shortLabel: 'Universitas Ibn Khaldun..', fullName: 'Universitas Ibn Khaldun Bogor', jumlah: 56 },
  { shortLabel: 'Universitas Indraprasta..', fullName: 'Universitas Indraprasta PGRI', jumlah: 20 },
  { shortLabel: 'Universitas Pa..', fullName: 'Universitas Pakuan', jumlah: 20 },
  { shortLabel: 'Universitas Terbuka', fullName: 'Universitas Terbuka', jumlah: 16 },
  { shortLabel: 'Universitas Islam Negeri..', fullName: 'Universitas Islam Negeri Syarif Hidayatullah', jumlah: 15 },
  { shortLabel: 'Universitas Negeri Medan', fullName: 'Universitas Negeri Medan', jumlah: 8 },
  { shortLabel: 'Universitas PGRI..', fullName: 'Universitas PGRI Palembang', jumlah: 8 },
  { shortLabel: 'Sekolah Tinggi Keguruan..', fullName: 'Sekolah Tinggi Keguruan dan Ilmu Pendidikan PGRI Bandar Lampung', jumlah: 7 },
  { shortLabel: 'Universitas Ahmad Dahlan', fullName: 'Universitas Ahmad Dahlan', jumlah: 7 },
  { shortLabel: 'Universitas HKBP..', fullName: 'Universitas HKBP Nommensen', jumlah: 7 },
  { shortLabel: 'Lainnya', fullName: 'Lainnya (Perguruan Tinggi Lainnya)', jumlah: 613 },
];

const baseAsalTempatKerja = [
  { name: 'Swasta', jumlah: 4, topProdi: 'Pendidikan Profesi Guru dan Hukum Keluarga Islam' },
  { name: 'Sekolah HighScope Indonesia Rancamaya', jumlah: 3, topProdi: 'Pendidikan Profesi Guru dan Pendidikan Bahasa Inggris' },
  { name: 'digitera agency', jumlah: 2, topProdi: 'S1 Manajemen dan Bisnis Digital' },
  { name: 'freelance', jumlah: 2, topProdi: 'S1 Teknik Informatika dan Sistem Informasi' },
  { name: 'Guru', jumlah: 2, topProdi: 'Pendidikan Profesi Guru dan S2 Teknologi Pendidikan' },
  { name: 'Kementerian Keuangan', jumlah: 2, topProdi: 'S2 Manajemen dan S3 Ekonomi Syariah' },
  { name: 'Menjadi guru d pondok', jumlah: 2, topProdi: 'S1 Pendidikan Agama Islam' },
  { name: 'Pesantren Daarul Uluum Kampus 2 Bogor', jumlah: 2, topProdi: 'S1 Pendidikan Agama Islam dan Komunikasi Penyiaran Islam' },
  { name: 'RSUD Kota Bogor', jumlah: 2, topProdi: 'S1 Kesehatan Masyarakat dan Gizi' },
  { name: 'Pemerintah Kabupaten Bogor', jumlah: 2, topProdi: 'S1 Ilmu Hukum dan S2 Manajemen' },
  { name: 'SMPN 1 Cibinong', jumlah: 1, topProdi: 'Pendidikan Profesi Guru' },
  { name: 'Bank Syariah Indonesia', jumlah: 1, topProdi: 'S2 Ekonomi Syariah' },
];

const baseMinatProdiBekerja = [
  { name: 'Prof Pendidikan Profesi Guru', cleanName: 'Pendidikan Profesi Guru', jumlah: 543, pct: 93 },
  { name: 'S3 Ekonomi Syariah (S3)', cleanName: 'S3 Ekonomi Syariah (S3)', jumlah: 26, pct: 62 },
  { name: 'S1 Teknik Sipil', cleanName: 'S1 Teknik Sipil', jumlah: 21, pct: 21 },
  { name: 'S1 Manajemen', cleanName: 'S1 Manajemen', jumlah: 18, pct: 7 },
  { name: 'S1 Ilmu Hukum', cleanName: 'S1 Ilmu Hukum', jumlah: 17, pct: 11 },
  { name: 'S2 Manajemen (S2)', cleanName: 'S2 Manajemen (S2)', jumlah: 17, pct: 53 },
  { name: 'S1 Teknik Mesin', cleanName: 'S1 Teknik Mesin', jumlah: 15, pct: 17 },
  { name: 'S1 Akuntansi', cleanName: 'S1 Akuntansi', jumlah: 14, pct: 11 },
  { name: 'S2 Pendidikan Agama Islam (S2)', cleanName: 'S2 Pendidikan Agama Islam (S2)', jumlah: 13, pct: 48 },
  { name: 'S1 Teknik Informatika', cleanName: 'S1 Teknik Informatika', jumlah: 12, pct: 9 },
  { name: 'S2 Ekonomi Syariah (S2)', cleanName: 'S2 Ekonomi Syariah (S2)', jumlah: 11, pct: 44 },
  { name: 'S1 Ilmu Komunikasi / KPI', cleanName: 'S1 Komunikasi Dan Penyiaran Islam', jumlah: 10, pct: 14 },
];

// =========================================================================
// 🔧 HELPER FILTER DETERMINISTIK AGAR SEMUA GRAFIK BERUBAH SAAT FILTER TAHUN
// =========================================================================
const YEAR_CONFIG = {
  2027: { scale: 1.0, genderBias: 0, jalurBoost: 0, curveShift: 0, peakYear: '2026' },
  2026: { scale: 0.88, genderBias: 0.05, jalurBoost: 0.14, curveShift: -0.08, peakYear: '2025' },
  2025: { scale: 1.24, genderBias: -0.04, jalurBoost: -0.1, curveShift: 0.12, peakYear: '2025' },
  2024: { scale: 1.11, genderBias: 0.08, jalurBoost: 0.22, curveShift: -0.14, peakYear: '2024' },
  2023: { scale: 0.94, genderBias: -0.07, jalurBoost: -0.18, curveShift: 0.09, peakYear: '2023' },
  2022: { scale: 0.81, genderBias: 0.03, jalurBoost: 0.08, curveShift: -0.05, peakYear: '2022' },
  2021: { scale: 0.72, genderBias: -0.05, jalurBoost: 0.16, curveShift: 0.15, peakYear: '2021' },
  2020: { scale: 0.64, genderBias: 0.06, jalurBoost: -0.12, curveShift: -0.1, peakYear: '2020' },
};

const getStringHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 10007;
  }
  return hash;
};

// Format angka titik ribuan (gaya tabel/funnel ID) dan koma ribuan (gaya list sumber)
const formatDot = (n) => Math.max(0, Math.round(n)).toLocaleString('id-ID');
const formatComma = (n) => Math.max(0, Math.round(n)).toLocaleString('en-US');

// =========================================================================
// 🎨 CUSTOM LABELS & TOOLTIPS
// =========================================================================
const renderCustomAxisTick = ({ x, y, payload }) => {
  if (!payload || !payload.value) return null;
  const parts = payload.value.split(' ');
  const month = parts[0] || '';
  const year = parts[1] || '';

  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={10} textAnchor="middle" fill="#94a3b8" fontSize={11} fontFamily="sans-serif">
        <tspan x="0" dy="0">{month}</tspan>
        <tspan x="0" dy="13">{year}</tspan>
      </text>
    </g>
  );
};

// Label persentase di luar donut dengan jarak cukup lega agar tidak dempet
const RADIAN = Math.PI / 180;
const renderPieOuterLabel = ({ cx, cy, midAngle, outerRadius, percent, fill, index }) => {
  const pct = Math.round(percent * 100);
  if (pct < 2) return null;

  // Tambah jarak cukup lega dari tepi donut agar persenan tidak dempet dan tidak terpotong
  const baseGap = 20;
  const extraGap = pct <= 7 ? 7 + (index % 2) * 6 : pct <= 16 ? 4 : 0;
  const radius = outerRadius + baseGap + extraGap;

  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  const labelColor =
    fill === '#7dd3fc' ? '#38bdf8' : fill === '#eab308' ? '#d97706' : fill;

  return (
    <text
      x={x}
      y={y}
      fill={labelColor}
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      fontSize={12}
      fontWeight="700"
      fontFamily="sans-serif"
    >
      {`${pct}%`}
    </text>
  );
};

// Label angka selektif untuk grafik Tahun Lulus yang tipis agar tidak bertumpukan
const renderTahunLulusBarLabel = (data) => (props) => {
  const { x, y, width, value, index } = props;
  const item = data[index];
  if (!item || !item.showLabel || !value) return null;

  return (
    <text
      x={x + width / 2}
      y={y - 6}
      fill="#1e293b"
      textAnchor="middle"
      fontSize={10}
      fontWeight="700"
      fontFamily="sans-serif"
    >
      {Number(value).toLocaleString('id-ID')}
    </text>
  );
};

// Custom Label Target PMB Angkatan
const createTargetLabelRenderer = (targetVal, targetYearCode) => (props) => {
  const vb = props?.viewBox || props;
  if (!vb || typeof vb.y === 'undefined') return null;
  const x = vb.x || 60;
  const y = vb.y;
  return (
    <text
      x={x + 12}
      y={y - 7}
      fill="#dc2626"
      fontSize={12}
      fontWeight="bold"
      fontFamily="sans-serif"
    >
      {`Target PMB Angkatan ${targetYearCode} : ${formatComma(targetVal)}`}
    </text>
  );
};

// 1. Tooltip Kustom Gelap untuk Bar Chart
const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  const current = payload[0]?.value || 0;
  const prev = payload[1]?.value || 0;
  const diff = current - prev;
  const pct = prev > 0 ? Math.round((Math.abs(diff) / prev) * 100) : 0;
  const isDown = diff < 0;

  return (
    <div className="bg-[#111827] text-white px-4 py-3 rounded-xl shadow-2xl border border-gray-700/60 min-w-[215px] animate-fade-in pointer-events-none">
      <p className="text-[11.5px] text-gray-400 font-medium tracking-wide">{label}</p>
      <p className="text-[15px] font-bold text-white mt-0.5 tracking-tight">
        {current.toLocaleString('id-ID')} <span className="text-[12.5px] font-normal text-gray-300">pendaftar</span>
      </p>
      <p className="text-[11.5px] text-gray-400 mt-1">
        Periode lalu {prev.toLocaleString('id-ID')}
      </p>
      <p className={`text-[11px] font-semibold mt-1 flex items-center gap-1.5 ${isDown ? 'text-rose-400' : 'text-emerald-400'}`}>
        <span>{isDown ? '▼' : '▲'}</span>
        <span>{isDown ? 'turun' : 'naik'} {pct}% dibanding periode lalu</span>
      </p>
    </div>
  );
};

// 2. Tooltip Kustom Gelap untuk Donut (Trafik, Jalur, Jenis, Sistem, Gender, Pendidikan)
const CustomDonutTooltip = ({ active, payload, title, totalSum }) => {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0];
  const item = data.payload || {};
  const pct = totalSum > 0 ? Math.round((data.value / totalSum) * 100) : item.percent || 0;

  return (
    <div className="bg-[#111827] text-white px-4 py-3 rounded-xl shadow-2xl border border-gray-700/60 min-w-[195px] animate-fade-in pointer-events-none">
      <p className="text-[11px] text-gray-400 font-medium">{title}</p>
      <div className="flex items-center gap-2 mt-1">
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color || data.fill }} />
        <span className="text-[12.5px] font-bold text-white truncate">{data.name}</span>
      </div>
      <p className="text-[15px] font-bold text-white mt-1 tracking-tight">
        {item.countStr || formatComma(data.value)} <span className="text-[12px] font-normal text-gray-300">pendaftar</span>
      </p>
      <p className="text-[11px] text-emerald-400 font-semibold mt-1">
        {pct}% dari total pendaftar
      </p>
    </div>
  );
};

// 3. Tooltip Kustom Gelap untuk Line Chart
const CustomLineTooltip = ({ active, payload, label, isKumulatif, targetPMB, targetYearCode }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-[#111827] text-white px-4 py-3 rounded-xl shadow-2xl border border-gray-700/60 min-w-[215px] animate-fade-in pointer-events-none">
      <div className="flex items-center justify-between border-b border-gray-700/70 pb-1.5 mb-2">
        <span className="text-[12px] font-bold text-white">{label}</span>
        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-gray-800 text-gray-300">
          {isKumulatif ? 'Kumulatif' : 'Bulanan'}
        </span>
      </div>
      <div className="space-y-1.5">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 text-[11.5px]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.stroke || entry.color }} />
              <span className="text-gray-300 font-medium">{entry.name}</span>
            </div>
            <span className="text-white font-bold">{entry.value?.toLocaleString('id-ID')}</span>
          </div>
        ))}
      </div>
      {isKumulatif && (
        <div className="mt-2.5 pt-2 border-t border-gray-700/70 text-[11px] text-rose-400 font-semibold flex items-center justify-between">
          <span>{`Target PMB ${targetYearCode}:`}</span>
          <span>{targetPMB.toLocaleString('id-ID')}</span>
        </div>
      )}
    </div>
  );
};

// 4. Tooltip Kustom Gelap untuk Bar Chart Vertikal (Tahun Lulus & Pendidikan Asal)
const CustomVerticalBarTooltip = ({ active, payload, label, prefix, totalSum }) => {
  if (!active || !payload || !payload.length) return null;
  const jumlah = payload[0]?.value || 0;
  const pct = totalSum > 0 ? ((jumlah / totalSum) * 100).toFixed(1) : '0.0';

  return (
    <div className="bg-[#111827] text-white px-4 py-3 rounded-xl shadow-2xl border border-gray-700/60 min-w-[190px] animate-fade-in pointer-events-none">
      <p className="text-[11px] text-gray-400 font-medium">{prefix ? `${prefix} ${label}` : label}</p>
      <p className="text-[15px] font-bold text-white mt-0.5 tracking-tight">
        {jumlah.toLocaleString('id-ID')} <span className="text-[12px] font-normal text-gray-300">pendaftar</span>
      </p>
      <p className="text-[11px] text-blue-400 font-semibold mt-1">
        {pct}% dari total pendaftar
      </p>
    </div>
  );
};

// 5. Tooltip Kustom Gelap untuk Bar Chart Horizontal (Prodi Asal, PT Asal, Tempat Kerja, Minat Prodi)
const CustomHorizontalBarTooltip = ({ active, payload, totalSum, mode = 'standard' }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0]?.payload || {};
  const jumlah = payload[0]?.value || 0;
  const titleLabel = item.fullName || item.name || item.shortLabel || '';
  const pct =
    mode === 'workProdi'
      ? item.pct ?? 0
      : totalSum > 0
      ? ((jumlah / totalSum) * 100).toFixed(1)
      : '0.0';

  return (
    <div className="bg-[#111827] text-white px-4 py-2.5 rounded-lg shadow-2xl border border-gray-700/60 max-w-[290px] animate-fade-in pointer-events-none">
      <p className="text-[12px] font-bold text-white leading-snug">{titleLabel}</p>
      <p className="text-[13.5px] font-bold text-blue-300 mt-1">
        {jumlah.toLocaleString('id-ID')}{' '}
        <span className="text-[11.5px] font-normal text-gray-300">pendaftar</span>
      </p>
      {mode === 'workProdi' ? (
        <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">
          {pct}% dari seluruh pendaftar prodi ini
        </p>
      ) : mode === 'perusahaan' && item.topProdi ? (
        <p className="text-[11px] text-gray-300 mt-0.5 leading-snug">
          Minat utama: {item.topProdi}
        </p>
      ) : (
        <p className="text-[11px] text-blue-400 font-semibold mt-0.5">
          {pct}% dari total kategori
        </p>
      )}
    </div>
  );
};

// Custom label untuk Bar Horizontal Minat Prodi (di dalam bar jika panjang, di luar jika pendek)
const renderWorkProdiBarLabel = (data) => (props) => {
  const { x, y, width, height, value, index } = props;
  const item = data[index];
  if (!item || typeof value === 'undefined') return null;

  const text = `${Number(value).toLocaleString('id-ID')} pendaftar · ${item.pct}%`;
  const fitsInside = width > 145;

  return (
    <text
      x={fitsInside ? x + width - 10 : x + width + 8}
      y={y + height / 2}
      fill={fitsInside ? '#ffffff' : '#1e293b'}
      textAnchor={fitsInside ? 'end' : 'start'}
      dominantBaseline="central"
      fontSize={11}
      fontWeight="700"
      fontFamily="sans-serif"
    >
      {text}
    </text>
  );
};

// Komponen Empty State ala Highcharts SIAKAD saat periode belum memiliki data (misal 2027 Genap)
const EmptyDonutRing = ({ innerR = 54, outerR = 92 }) => (
  <svg viewBox="0 0 220 220" className="w-[205px] h-[205px] select-none" aria-hidden="true">
    <circle cx="110" cy="110" r={outerR} fill="none" stroke="#334155" strokeWidth="1.25" />
    <circle cx="110" cy="110" r={innerR} fill="none" stroke="#334155" strokeWidth="1.25" />
  </svg>
);

const EmptyFunnelChart = () => (
  <svg viewBox="0 0 500 340" className="w-full max-w-[480px] h-auto select-none" aria-hidden="true">
    <line x1="226" y1="36" x2="252" y2="39" stroke="#cbd5e1" strokeWidth="1" />
    <line x1="226" y1="36" x2="245" y2="66" stroke="#94a3b8" strokeWidth="1" />
    <text x="258" y="42" className="text-[12.5px] font-bold fill-gray-900">
      Mengikuti Seleksi
    </text>
    <text x="258" y="56" className="text-[12px] font-medium fill-gray-800">
      0
    </text>
    <text x="252" y="75" className="text-[12.5px] font-bold fill-gray-900">
      Peminat
    </text>
    <text x="252" y="90" className="text-[12px] font-medium fill-gray-800">
      0
    </text>
  </svg>
);

const EmptyAxisChart = ({
  orientation = 'horizontal',
  showZeroLabel = false,
  heightClass = 'h-[300px]',
}) => {
  if (orientation === 'vertical') {
    return (
      <div className={`w-full ${heightClass} flex flex-col justify-between pt-2 pb-1 select-none`}>
        <div className="relative flex-1 border-l border-gray-200/90 ml-2 mr-4">
          <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-gray-200" />
          <span className="absolute left-1/2 top-1/2 -translate-y-1/2 ml-2 text-[11.5px] font-bold text-gray-800">
            0
          </span>
        </div>
        <div className="relative h-5 ml-2 mr-4">
          <span className="absolute left-1/2 -translate-x-1/2 top-1 text-[11px] text-gray-500">
            0
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${heightClass} flex items-center select-none px-2`}>
      <div className="w-full flex items-center gap-3">
        <span className="text-[11px] text-gray-500 w-4 text-right shrink-0">0</span>
        <div className="relative flex-1 border-t border-dashed border-gray-200">
          {showZeroLabel && (
            <span className="absolute left-1/2 -translate-x-1/2 -top-5 text-[11.5px] font-bold text-gray-800">
              0
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Komponen Kartu Donut Reusable untuk Baris 3 & Baris 4/5
const DonutBreakdownCard = ({
  title,
  subtitle,
  data,
  scrollable = false,
  heightClass = 'h-[285px]',
  innerR = 52,
  outerR = 86,
  activeValue = '-- Semua --',
  onSelectItem = null,
}) => {
  const totalSum = useMemo(() => data.reduce((acc, d) => acc + (d.value || 0), 0), [data]);
  const isFiltered = activeValue && activeValue !== '-- Semua --';
  const isInteractive = typeof onSelectItem === 'function';

  return (
    <div className="bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
      <div className="pb-3 border-b border-gray-100 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-[17px] font-bold text-gray-900 leading-snug">{title}</h3>
          <p className="text-[13px] text-gray-400 font-light mt-0.5 truncate">{subtitle}</p>
        </div>
        {isFiltered && isInteractive && (
          <button
            type="button"
            onClick={() => onSelectItem(activeValue)}
            title="Klik untuk hapus filter ini"
            className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[11px] font-semibold hover:bg-blue-100 cursor-pointer transition-colors"
          >
            <span className="max-w-[110px] truncate">{activeValue}</span>
            <span className="font-bold">&times;</span>
          </button>
        )}
      </div>

      <div className={`relative w-full ${heightClass} flex items-center justify-center my-2`}>
        {totalSum === 0 ? (
          <EmptyDonutRing innerR={innerR} outerR={outerR} />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 26, right: 50, bottom: 26, left: 50 }}>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={innerR}
                outerRadius={outerR}
                startAngle={90}
                endAngle={-270}
                paddingAngle={data.length > 1 ? 2 : 0}
                label={renderPieOuterLabel}
                labelLine={false}
                onClick={(entry) => {
                  if (isInteractive && entry?.name) {
                    onSelectItem(entry.name);
                  }
                }}
                className={isInteractive ? 'cursor-pointer outline-none' : 'outline-none'}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    style={{ cursor: isInteractive ? 'pointer' : 'default' }}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomDonutTooltip title={title} totalSum={totalSum} />} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {data.length > 0 && (
        <div className="w-full mt-2 border-t border-gray-100 pt-1">
          <div
            className={`divide-y divide-gray-100/80 ${
              scrollable ? 'max-h-[156px] overflow-y-auto pr-2 custom-scrollbar' : ''
            }`}
          >
            {data.map((item, idx) => {
              const selected = isFiltered && item.name === activeValue;
              return (
                <div
                  key={idx}
                  onClick={() => isInteractive && onSelectItem(item.name)}
                  title={isInteractive ? (selected ? 'Klik untuk hapus filter' : `Filter: ${item.name}`) : undefined}
                  className={`group relative flex justify-between items-center py-2 text-[12.5px] px-1.5 rounded transition-colors ${
                    isInteractive ? 'cursor-pointer hover:bg-blue-50/70' : 'hover:bg-gray-50/80'
                  } ${selected ? 'bg-blue-50/80 ring-1 ring-blue-200' : ''}`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span
                      className="w-2.5 h-2.5 rounded-[3px] shrink-0"
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className={`truncate ${selected ? 'text-[#1b4f9c] font-bold' : 'text-gray-700 font-medium'}`}>
                      {item.name}
                    </span>
                  </div>
                  <span className={`font-semibold shrink-0 ml-2 ${selected ? 'text-[#1b4f9c]' : 'text-gray-600'}`}>
                    {item.countStr}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 🚀 KOMPONEN UTAMA PENDAFTAR CHART
// =========================================================================
const PendaftarChart = ({
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
  onToggleFilter = null,
  onOpenPerusahaanTab = null,
}) => {
  const [viewMode, setViewMode] = useState('funnel');
  const [hoveredStage, setHoveredStage] = useState(null);
  const [funnelTooltip, setFunnelTooltip] = useState(null);
  const funnelContainerRef = useRef(null);

  const [jenisPerhitungan, setJenisPerhitungan] = useState('Jumlah Pendaftar Per Frekuensi');
  const [frekuensi, setFrekuensi] = useState('Bulanan');
  const [workViewMode, setWorkViewMode] = useState('perusahaan');

  const jenisOptions = ['Jumlah Pendaftar Per Frekuensi', 'Jumlah Pendaftar Kumulatif'];
  const frekuensiOptions = ['Bulanan', '2 Mingguan', 'Mingguan', 'Harian'];
  const isKumulatif = jenisPerhitungan === 'Jumlah Pendaftar Kumulatif';

  // Hitung seluruh dataset dinamis berdasarkan Filter Periode (Tahun), Prodi, Pendidikan Asal & Filter Lanjutan
  const chartBundle = useMemo(() => {
    const yearMatch = periode.match(/\d{4}/);
    const selectedYear = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    const isGenap = periode.toLowerCase().includes('genap');

    const isEmptyPeriode = periode.startsWith('2027');

    if (isEmptyPeriode) {
      const currentYearCode = `${selectedYear}${isGenap ? '2' : '1'}`;
      const prevYearCode = `${selectedYear - 1}${isGenap ? '2' : '1'}`;
      const emptyFunnelStages = baseFunnelStages.map((st, idx) => ({
        ...st,
        num: 0,
        count: '0',
        prevCount: '0',
        isDown: false,
        percentageDiff: '0%',
        percentage: idx === 0 ? null : '0.00%',
      }));
      return {
        isEmptyPeriode: true,
        subtitle: `Periode Akademik ${periode}`,
        currentYearCode,
        prevYearCode,
        funnelStages: emptyFunnelStages,
        barComparison: emptyFunnelStages.map((st) => ({
          name: st.name,
          PeriodeSekarang: 0,
          PeriodeLalu: 0,
        })),
        trafikDonut: baseTrafikDonut.map((item) => ({
          ...item,
          value: 0,
          countStr: '0',
        })),
        statistikBulanan: [],
        statistikKumulatif: [],
        cumDomainMax: 100,
        freqDomainMax: 100,
        targetPMB: 0,
        jalurDonut: [],
        jenisDonut: [],
        sistemDonut: [],
        jenisKelaminDonut: [],
        tahunLulus: [],
        tahunLulusMaxTick: 100,
        jenisPendidikanDonut: [],
        pendidikanAsal: [],
        pendidikanAsalMaxTick: 100,
        prodiAsal: [],
        prodiAsalMaxTick: 100,
        ptAsal: [],
        ptAsalMaxTick: 100,
        totalBekerja: 0,
        persenMengisiPerusahaan: 0,
        asalTempatKerja: [],
        asalTempatKerjaFull: [],
        tempatKerjaMaxTick: 5,
        minatProdiBekerja: [],
        minatProdiBekerjaFull: [],
        workProdiMaxTick: 100,
      };
    }

    const isDefaultState =
      periode === '2026 Ganjil' &&
      prodi === '-- Semua Unit / Program Studi --' &&
      gelombang === '-- Semua --' &&
      jalur === '-- Semua --' &&
      jenisPendaftaran === '-- Semua --' &&
      sistemKuliah === '-- Semua --' &&
      jenjang === '-- Semua --' &&
      pendidikanAsal === '-- Semua --';

    const yCfg = YEAR_CONFIG[selectedYear] || {
      scale: 0.9,
      genderBias: 0.02,
      jalurBoost: 0.05,
      curveShift: 0,
      peakYear: String(selectedYear),
    };

    // Faktor skala dasar per tahun + semester (Ganjil biasanya lebih besar dari Genap)
    let masterScale = isDefaultState ? 1.0 : yCfg.scale * (isGenap ? 0.87 : 1.0);
    const seedStr = `${periode}|${prodi}|${gelombang}|${jalur}|${jenisPendaftaran}|${sistemKuliah}|${jenjang}|${pendidikanAsal}`;
    const hash = getStringHash(seedStr);

    const hasJalurFilter = jalur !== '-- Semua --';
    const hasJenisFilter = jenisPendaftaran !== '-- Semua --';
    const hasSistemFilter = sistemKuliah !== '-- Semua --';
    const hasPendidikanFilter = pendidikanAsal !== '-- Semua --';

    if (!isDefaultState) {
      if (prodi && prodi !== '-- Semua Unit / Program Studi --') {
        if (prodi.startsWith('-- ')) masterScale *= 0.34;
        else if (prodi.startsWith('--- ')) masterScale *= 0.14;
        else masterScale *= 0.95;
      }
      if (gelombang !== '-- Semua --') masterScale *= 0.48;

      if (hasJalurFilter) {
        const totalJalurBase = baseJalurDonut.reduce((s, d) => s + d.num, 0) || 2991;
        const matchedJalur = baseJalurDonut.find((d) => d.name === jalur);
        masterScale *= matchedJalur ? Math.max(0.03, matchedJalur.num / totalJalurBase) : 0.35;
      }
      if (hasJenisFilter) {
        const totalJenisBase = baseJenisDonut.reduce((s, d) => s + d.num, 0) || 2991;
        const matchedJenis = baseJenisDonut.find((d) => d.name === jenisPendaftaran);
        masterScale *= matchedJenis ? Math.max(0.03, matchedJenis.num / totalJenisBase) : 0.4;
      }
      if (hasSistemFilter) {
        const totalSistemBase = baseSistemDonut.reduce((s, d) => s + d.num, 0) || 2991;
        const matchedSistem = baseSistemDonut.find((d) => d.name === sistemKuliah);
        masterScale *= matchedSistem ? Math.max(0.025, matchedSistem.num / totalSistemBase) : 0.45;
      }
      if (jenjang !== '-- Semua --') {
        const jenjangMap = {
          'S1 - Sarjana': 0.76,
          'S2 - Magister': 0.11,
          'S3 - Doktor': 0.04,
          Profesi: 0.15,
        };
        masterScale *= jenjangMap[jenjang] || 0.5;
      }
      if (hasPendidikanFilter) {
        const totalPendBase = basePendidikanAsal.reduce((s, d) => s + d.jumlah, 0) || 2991;
        const matchedPend = basePendidikanAsal.find((d) => d.label === pendidikanAsal);
        masterScale *= matchedPend ? Math.max(0.03, matchedPend.jumlah / totalPendBase) : 0.4;
      }
    }

    // Helper pembulatan dengan jitter ringan ketika bukan state default
    const adjustVal = (baseVal, idx = 0, customMultiplier = 1) => {
      if (isDefaultState) return baseVal;
      if (baseVal === 0) return 0;
      const jitter = 0.91 + (((hash + idx * 37) % 19) / 100); // rentang 0.91 - 1.09
      const result = Math.round(baseVal * masterScale * customMultiplier * jitter);
      return Math.max(baseVal > 0 ? 1 : 0, result);
    };

    // 1. Funnel & Bar Comparison
    const currentYearCode = isDefaultState ? '20261' : `${selectedYear}${isGenap ? '2' : '1'}`;
    const prevYearCode = isDefaultState ? '20251' : `${selectedYear - 1}${isGenap ? '2' : '1'}`;

    const funnelStages = baseFunnelStages.map((st, idx) => {
      const currentNum = adjustVal(st.num, idx);
      const prevShift = isDefaultState ? 1 : 0.9 + (((hash + idx * 19) % 22) / 100);
      const prevNum = Math.max(1, Math.round(st.prevNum * (isDefaultState ? 1 : masterScale * prevShift)));
      return {
        ...st,
        num: currentNum,
        count: formatDot(currentNum),
        prevCount: formatDot(prevNum),
        isDown: currentNum < prevNum,
        percentageDiff: `${prevNum > 0 ? Math.round((Math.abs(currentNum - prevNum) / prevNum) * 100) : 0}%`,
      };
    });

    const totalPeminat = funnelStages[0].num || 1;
    const enrichedFunnel = funnelStages.map((st, idx) => ({
      ...st,
      percentage: idx === 0 ? null : `${((st.num / totalPeminat) * 100).toFixed(2)}%`,
    }));

    const barComparison = enrichedFunnel.map((st, idx) => {
      const prevShift = isDefaultState ? 1 : 0.9 + (((hash + idx * 19) % 22) / 100);
      const prevNum = isDefaultState
        ? baseFunnelStages[idx].prevNum
        : Math.max(1, Math.round(baseFunnelStages[idx].prevNum * masterScale * prevShift));
      return {
        name: st.name,
        PeriodeSekarang: st.num,
        PeriodeLalu: prevNum,
      };
    });

    // 2. Donut Sumber Trafik
    const trafikDonut = baseTrafikDonut.map((item, idx) => {
      const bias = idx === 0 ? 1 - yCfg.jalurBoost * 0.25 : idx === 1 ? 1 + yCfg.jalurBoost * 0.7 : 1;
      const num = adjustVal(item.num, idx + 10, isDefaultState ? 1 : bias);
      return {
        ...item,
        value: num,
        countStr: formatComma(num),
      };
    });

    // 3. Statistik Bulanan & Kumulatif (sesuaikan tahun sumbu X & ketinggian kurva)
    const activeChartYear = isDefaultState ? 2026 : selectedYear;
    const freqFactor =
      frekuensi === 'Bulanan' ? 1 : frekuensi === '2 Mingguan' ? 0.58 : frekuensi === 'Mingguan' ? 0.34 : 0.14;

    const scaleSeries = (row, idx, isCum) => {
      const wave = isDefaultState ? 1 : 1 + Math.sin(idx * 0.7 + hash) * 0.14 + yCfg.curveShift;
      const mult = masterScale * (isCum ? 1 : freqFactor) * Math.max(0.45, wave);
      return {
        name: `${row.month} ${row.isPrevYear ? activeChartYear - 1 : activeChartYear}`,
        Daftar: Math.round(row.Daftar * (isDefaultState && !isCum ? freqFactor : isDefaultState ? 1 : mult)),
        Aktif: Math.round(row.Aktif * (isDefaultState && !isCum ? freqFactor : isDefaultState ? 1 : mult)),
        Finalisasi: Math.round(row.Finalisasi * (isDefaultState && !isCum ? freqFactor : isDefaultState ? 1 : mult)),
        Lulus: Math.round(row.Lulus * (isDefaultState && !isCum ? freqFactor : isDefaultState ? 1 : mult)),
        'Daftar Ulang': Math.round(row['Daftar Ulang'] * (isDefaultState && !isCum ? freqFactor : isDefaultState ? 1 : mult)),
      };
    };

    const statistikBulanan = baseStatistikBulanan.map((r, i) => scaleSeries(r, i, false));
    const statistikKumulatif = baseStatistikKumulatif.map((r, i) => scaleSeries(r, i, true));

    // Pastikan nilai puncak & target kumulatif selaras agar garis tidak terpotong
    const maxCumVal = Math.max(...statistikKumulatif.map((r) => r.Daftar), 100);
    const maxFreqVal = Math.max(...statistikBulanan.map((r) => r.Daftar), 100);
    const cumDomainMax = isDefaultState ? 4000 : Math.max(500, Math.ceil((maxCumVal * 1.25) / 500) * 500);
    const freqDomainMax = isDefaultState ? 1500 : Math.max(250, Math.ceil((maxFreqVal * 1.2) / 250) * 250);
    const targetPMB = isDefaultState ? 1836 : Math.max(50, Math.round(1836 * masterScale));

    // Normalisasi helper agar total breakdown konsisten dengan totalPeminat saat terfilter
    const normalizeDonutToTotal = (items, targetTotal) => {
      if (isDefaultState || items.length === 0) return items;
      const sum = items.reduce((s, d) => s + d.value, 0);
      if (sum <= 0) return items;
      return items.map((d) => {
        const scaled = Math.max(1, Math.round((d.value / sum) * targetTotal));
        return { ...d, value: scaled, countStr: formatComma(scaled) };
      });
    };

    // 4. Jalur, Jenis, Sistem Kuliah (sesuai kategori UIKA + responsif cross-filter)
    const rawJalurDonut = (hasJalurFilter
      ? baseJalurDonut.filter((d) => d.name === jalur)
      : baseJalurDonut
    ).map((item, idx) => {
      if (hasJalurFilter) {
        return { ...item, value: totalPeminat, countStr: formatComma(totalPeminat) };
      }
      let bias =
        idx === 0 ? 1 - yCfg.jalurBoost : idx === 1 ? 1 + yCfg.jalurBoost * 0.9 : 1 + ((hash + idx) % 3) * 0.12 - 0.1;
      if (jenisPendaftaran === 'PPG PGP/PLPG') bias = item.name === 'PPG (Guru Tertentu)' ? 3.5 : 0.15;
      else if (jenisPendaftaran.startsWith('RPL') && item.name === 'Jalur RPL') bias = 3.2;
      else if (hasPendidikanFilter && pendidikanAsal === 'Perguruan Tinggi' && (item.name === 'PPG (Guru Tertentu)' || item.name === 'Jalur RPL')) bias = 2.4;

      const num = adjustVal(item.num, idx + 20, isDefaultState ? 1 : Math.max(0.2, bias));
      return { ...item, value: num, countStr: formatComma(num) };
    });
    const jalurDonut = hasJalurFilter ? rawJalurDonut : normalizeDonutToTotal(rawJalurDonut, totalPeminat);

    const rawJenisDonut = (hasJenisFilter
      ? baseJenisDonut.filter((d) => d.name === jenisPendaftaran)
      : baseJenisDonut
    ).map((item, idx) => {
      if (hasJenisFilter) {
        return { ...item, value: totalPeminat, countStr: formatComma(totalPeminat) };
      }
      let bias = idx === 0 ? 1 - yCfg.jalurBoost * 0.3 : 1 + yCfg.jalurBoost * 0.6;
      if (jalur === 'PPG (Guru Tertentu)') bias = item.name === 'PPG PGP/PLPG' ? 4.0 : 0.15;
      else if (jalur === 'Jalur RPL') bias = item.name.startsWith('RPL') ? 4.0 : 0.2;
      else if (hasJalurFilter) bias = item.name === 'Peserta Didik Baru' ? 2.2 : 0.35;

      const num = adjustVal(item.num, idx + 30, isDefaultState ? 1 : Math.max(0.2, bias));
      return { ...item, value: num, countStr: formatComma(num) };
    });
    const jenisDonut = hasJenisFilter ? rawJenisDonut : normalizeDonutToTotal(rawJenisDonut, totalPeminat);

    const rawSistemDonut = (hasSistemFilter
      ? baseSistemDonut.filter((d) => d.name === sistemKuliah)
      : baseSistemDonut
    ).map((item, idx) => {
      if (hasSistemFilter) {
        return { ...item, value: totalPeminat, countStr: formatComma(totalPeminat) };
      }
      let bias = idx === 0 ? 1 - Math.abs(yCfg.genderBias) * 0.5 : 1 + Math.abs(yCfg.genderBias) * 2.5;
      if (jalur === 'Jalur RPL' || jenisPendaftaran.startsWith('RPL')) {
        bias = item.name.startsWith('Karyawan') ? 3.0 : 0.55;
      }
      const num = adjustVal(item.num, idx + 40, isDefaultState ? 1 : bias);
      return { ...item, value: num, countStr: formatComma(num) };
    });
    const sistemDonut = hasSistemFilter ? rawSistemDonut : normalizeDonutToTotal(rawSistemDonut, totalPeminat);

    // 5. Jenis Kelamin (Laki-laki 41% / Perempuan 59% berubah sesuai filter)
    const rawGenderDonut = baseJenisKelaminDonut.map((item, idx) => {
      let bias = idx === 0 ? 1 + yCfg.genderBias * 2.2 : 1 - yCfg.genderBias * 1.6;
      if (hasPendidikanFilter && pendidikanAsal === 'SMK') bias = idx === 0 ? 1.35 : 0.78;
      else if (hasPendidikanFilter && pendidikanAsal === 'MA') bias = idx === 0 ? 0.85 : 1.12;
      const num = adjustVal(item.num, idx + 50, isDefaultState ? 1 : Math.max(0.45, bias));
      return { ...item, value: num, countStr: formatComma(num) };
    });
    const jenisKelaminDonut = normalizeDonutToTotal(rawGenderDonut, totalPeminat);

    // 6. Tahun Lulus (puncak bergeser sesuai tahun / jalur / sistem / pendidikan asal)
    const tahunLulus = baseTahunLulus.map((item, idx) => {
      if (isDefaultState) return { ...item };
      const yrNum = parseInt(item.tahun, 10);
      const peakNum = parseInt(yCfg.peakYear, 10);
      let yearShiftMult = 1;
      if (yrNum > selectedYear + 1) yearShiftMult = 0.08;
      else if (yrNum === peakNum) yearShiftMult = 1.65;
      else if (yrNum === peakNum - 1) yearShiftMult = 1.25;
      else if (item.tahun === '2026' && selectedYear < 2026) yearShiftMult = 0.25;

      if (jalur === 'PPG (Guru Tertentu)' || jenisPendaftaran === 'PPG PGP/PLPG') {
        yearShiftMult *= yrNum >= 2008 && yrNum <= 2020 ? 2.4 : 0.35;
      } else if (sistemKuliah.startsWith('Karyawan') || jenisPendaftaran.startsWith('RPL')) {
        yearShiftMult *= yrNum >= 2012 && yrNum <= 2023 ? 1.9 : 0.55;
      }

      const jumlah = adjustVal(item.jumlah, idx + 60, yearShiftMult);
      return { ...item, jumlah };
    });
    const maxTahunLulus = Math.max(...tahunLulus.map((d) => d.jumlah), 50);
    const tahunLulusMaxTick = isDefaultState
      ? 1500
      : Math.max(100, Math.ceil((maxTahunLulus * 1.18) / (maxTahunLulus > 400 ? 250 : 50)) * (maxTahunLulus > 400 ? 250 : 50));

    // 7. Jenis Pendidikan & Pendidikan Asal
    const rawJenisPendidikan = baseJenisPendidikanDonut.map((item, idx) => {
      let bias = idx === 0 ? 1 + yCfg.jalurBoost * 0.5 : idx === 1 ? 1 - yCfg.jalurBoost * 0.4 : 1;
      if (hasPendidikanFilter) {
        if (pendidikanAsal === 'SMA / Sederajat') bias = item.name.includes('SMA') ? 3.2 : 0.2;
        else if (pendidikanAsal === 'SMK') bias = item.name.includes('SMK') ? 3.5 : 0.15;
        else if (pendidikanAsal === 'MA') bias = item.name.includes('Madrasah') || item.name.includes('Pondok') ? 3.2 : 0.15;
        else if (pendidikanAsal === 'Perguruan Tinggi') bias = item.name.includes('Diploma') ? 4.0 : 0.12;
        else if (pendidikanAsal === 'Paket C / Lainnya') bias = item.name.includes('Paket C') || item.name === 'Lainnya' ? 3.5 : 0.15;
      }
      const num = adjustVal(item.num, idx + 70, isDefaultState ? 1 : Math.max(0.15, bias));
      return { ...item, value: num, countStr: formatComma(num) };
    });
    const jenisPendidikanDonut = normalizeDonutToTotal(rawJenisPendidikan, totalPeminat);

    const rawPendidikanAsal = basePendidikanAsal.map((item, idx) => {
      if (hasPendidikanFilter) {
        return {
          ...item,
          jumlah: item.label === pendidikanAsal ? totalPeminat : 0,
        };
      }
      let bias = 1;
      if (jalur === 'PPG (Guru Tertentu)' || jenisPendaftaran === 'PPG PGP/PLPG' || jenisPendaftaran.startsWith('RPL')) {
        bias = item.label === 'Perguruan Tinggi' ? 3.6 : 0.3;
      }
      const jumlah = adjustVal(item.jumlah, idx + 80, isDefaultState ? 1 : bias);
      return { ...item, jumlah };
    });

    const pendidikanAsalList = isDefaultState || hasPendidikanFilter
      ? rawPendidikanAsal
      : (() => {
          const sum = rawPendidikanAsal.reduce((s, d) => s + d.jumlah, 0) || 1;
          return rawPendidikanAsal.map((d) => ({
            ...d,
            jumlah: Math.max(1, Math.round((d.jumlah / sum) * totalPeminat)),
          }));
        })();

    const maxPendidikanAsal = Math.max(...pendidikanAsalList.map((d) => d.jumlah), 50);
    const pendStep = maxPendidikanAsal > 1000 ? 1000 : maxPendidikanAsal > 300 ? 250 : 50;
    const pendidikanAsalMaxTick = isDefaultState
      ? 3000
      : Math.max(100, Math.ceil((maxPendidikanAsal * 1.2) / pendStep) * pendStep);

    // 8. Program Studi Asal & Perguruan Tinggi Asal (Pendaftar berlatar pendidikan tinggi)
    const ptMult =
      pendidikanAsal === 'Perguruan Tinggi' || jalur === 'PPG (Guru Tertentu)' || jenisPendaftaran.startsWith('RPL')
        ? 1.55
        : hasPendidikanFilter && pendidikanAsal !== 'Perguruan Tinggi'
        ? 0.25
        : 1;

    const prodiAsal = baseProdiAsal.map((item, idx) => ({
      ...item,
      jumlah: adjustVal(item.jumlah, idx + 90, isDefaultState ? 1 : ptMult),
    }));
    const maxProdiAsal = Math.max(...prodiAsal.map((d) => d.jumlah), 20);
    const prodiStep = maxProdiAsal > 200 ? 100 : maxProdiAsal > 60 ? 50 : 10;
    const prodiAsalMaxTick = isDefaultState
      ? 400
      : Math.max(20, Math.ceil((maxProdiAsal * 1.18) / prodiStep) * prodiStep);

    const ptAsal = basePtAsal.map((item, idx) => ({
      ...item,
      jumlah: adjustVal(item.jumlah, idx + 110, isDefaultState ? 1 : ptMult),
    }));
    const maxPtAsal = Math.max(...ptAsal.map((d) => d.jumlah), 20);
    const ptAsalStep = maxPtAsal > 300 ? 100 : maxPtAsal > 80 ? 50 : 10;
    const ptAsalMaxTick = isDefaultState
      ? 700
      : Math.max(20, Math.ceil((maxPtAsal * 1.15) / ptAsalStep) * ptAsalStep);

    // 9. Asal Tempat Kerja Pendaftar & Minat Prodi dari Pendaftar Bekerja
    const totalBekerja = isDefaultState
      ? 815
      : Math.max(
          1,
          Math.round(
            815 *
              masterScale *
              (sistemKuliah.startsWith('Karyawan') || jalur === 'PPG (Guru Tertentu)' ? 1.45 : 1)
          )
        );
    const persenMengisiPerusahaan = isDefaultState
      ? 27
      : Math.min(92, Math.max(12, Math.round((totalBekerja / Math.max(1, totalPeminat)) * 100)));

    const asalTempatKerjaFull = baseAsalTempatKerja.map((item, idx) => ({
      ...item,
      jumlah: adjustVal(
        item.jumlah,
        idx + 130,
        isDefaultState ? 1 : Math.max(0.5, totalBekerja / 815)
      ),
    }));
    const asalTempatKerja = asalTempatKerjaFull.slice(0, 8);
    const maxTempatKerja = Math.max(...asalTempatKerja.map((d) => d.jumlah), 3);
    const tempatKerjaMaxTick = isDefaultState ? 5 : Math.max(3, maxTempatKerja + 1);

    const minatProdiBekerjaFull = baseMinatProdiBekerja.map((item, idx) => {
      const scaledVal = adjustVal(
        item.jumlah,
        idx + 150,
        isDefaultState ? 1 : Math.max(0.25, totalBekerja / 815)
      );
      const pctShift = isDefaultState
        ? item.pct
        : Math.min(98, Math.max(5, item.pct + (((hash + idx * 7) % 9) - 4)));
      return { ...item, jumlah: scaledVal, pct: pctShift };
    });
    const minatProdiBekerja = minatProdiBekerjaFull.slice(0, 8);
    const maxWorkProdi = Math.max(...minatProdiBekerja.map((d) => d.jumlah), 20);
    const workProdiStep = maxWorkProdi > 250 ? 50 : maxWorkProdi > 80 ? 25 : 10;
    const workProdiMaxTick = isDefaultState
      ? 600
      : Math.max(30, Math.ceil((maxWorkProdi * 1.15) / workProdiStep) * workProdiStep);

    return {
      isEmptyPeriode: false,
      subtitle: `Periode Akademik ${periode}`,
      currentYearCode,
      prevYearCode,
      funnelStages: enrichedFunnel,
      barComparison,
      trafikDonut,
      statistikBulanan,
      statistikKumulatif,
      cumDomainMax,
      freqDomainMax,
      targetPMB,
      jalurDonut,
      jenisDonut,
      sistemDonut,
      jenisKelaminDonut,
      tahunLulus,
      tahunLulusMaxTick,
      jenisPendidikanDonut,
      pendidikanAsal: pendidikanAsalList,
      pendidikanAsalMaxTick,
      prodiAsal,
      prodiAsalMaxTick,
      ptAsal,
      ptAsalMaxTick,
      totalBekerja,
      persenMengisiPerusahaan,
      asalTempatKerja,
      asalTempatKerjaFull,
      tempatKerjaMaxTick,
      minatProdiBekerja,
      minatProdiBekerjaFull,
      workProdiMaxTick,
    };
  }, [periode, prodi, gelombang, jalur, jenisPendaftaran, sistemKuliah, jenjang, pendidikanAsal, frekuensi]);

  const dataAktif = isKumulatif ? chartBundle.statistikKumulatif : chartBundle.statistikBulanan;

  // Bangun ticks sumbu Y untuk Line Chart secara dinamis
  const lineYTicks = useMemo(() => {
    const max = isKumulatif ? chartBundle.cumDomainMax : chartBundle.freqDomainMax;
    const steps = isKumulatif ? 4 : 3;
    const stepVal = max / steps;
    return Array.from({ length: steps + 1 }, (_, i) => Math.round(i * stepVal));
  }, [isKumulatif, chartBundle.cumDomainMax, chartBundle.freqDomainMax]);

  const tahunLulusTicks = useMemo(() => {
    const max = chartBundle.tahunLulusMaxTick;
    const rawStep = max / 6;
    const step =
      max <= 150
        ? Math.max(25, Math.ceil(rawStep / 25) * 25)
        : max <= 600
        ? Math.max(50, Math.ceil(rawStep / 50) * 50)
        : Math.max(250, Math.round(rawStep / 50) * 50);
    const arr = [];
    for (let v = 0; v <= max; v += step) arr.push(v);
    return arr;
  }, [chartBundle.tahunLulusMaxTick]);

  const pendidikanAsalTicks = useMemo(() => {
    const max = chartBundle.pendidikanAsalMaxTick;
    const rawStep = max / 3;
    const step =
      max <= 150
        ? Math.max(25, Math.ceil(rawStep / 25) * 25)
        : max <= 900
        ? Math.max(100, Math.ceil(rawStep / 100) * 100)
        : Math.max(500, Math.round(rawStep / 500) * 500);
    const arr = [];
    for (let v = 0; v <= max; v += step) arr.push(v);
    return arr;
  }, [chartBundle.pendidikanAsalMaxTick]);

  const totalTrafik = useMemo(
    () => chartBundle.trafikDonut.reduce((acc, d) => acc + d.value, 0),
    [chartBundle.trafikDonut]
  );
  const totalTahunLulus = useMemo(
    () => chartBundle.tahunLulus.reduce((acc, d) => acc + d.jumlah, 0),
    [chartBundle.tahunLulus]
  );
  const totalPendidikanAsal = useMemo(
    () => chartBundle.pendidikanAsal.reduce((acc, d) => acc + d.jumlah, 0),
    [chartBundle.pendidikanAsal]
  );

  const prodiAsalTicks = useMemo(() => {
    const max = chartBundle.prodiAsalMaxTick;
    const step = max > 200 ? 100 : max > 60 ? 25 : 10;
    const arr = [];
    for (let v = 0; v <= max; v += step) arr.push(v);
    return arr;
  }, [chartBundle.prodiAsalMaxTick]);

  const ptAsalTicks = useMemo(() => {
    const max = chartBundle.ptAsalMaxTick;
    const step = max > 300 ? 100 : max > 80 ? 25 : 10;
    const arr = [];
    for (let v = 0; v <= max; v += step) arr.push(v);
    return arr;
  }, [chartBundle.ptAsalMaxTick]);

  const tempatKerjaTicks = useMemo(() => {
    const max = chartBundle.tempatKerjaMaxTick;
    const step = max > 10 ? Math.ceil(max / 5) : 1;
    const arr = [];
    for (let v = 0; v <= max; v += step) arr.push(v);
    return arr;
  }, [chartBundle.tempatKerjaMaxTick]);

  const workProdiTicks = useMemo(() => {
    const max = chartBundle.workProdiMaxTick;
    const step = max >= 300 ? 50 : max >= 100 ? 25 : 10;
    const arr = [];
    for (let v = 0; v <= max; v += step) arr.push(v);
    return arr;
  }, [chartBundle.workProdiMaxTick]);

  const totalProdiAsal = useMemo(
    () => chartBundle.prodiAsal.reduce((acc, d) => acc + d.jumlah, 0),
    [chartBundle.prodiAsal]
  );
  const totalPtAsal = useMemo(
    () => chartBundle.ptAsal.reduce((acc, d) => acc + d.jumlah, 0),
    [chartBundle.ptAsal]
  );
  const totalTempatKerja = useMemo(
    () => chartBundle.asalTempatKerja.reduce((acc, d) => acc + d.jumlah, 0),
    [chartBundle.asalTempatKerja]
  );

  // Handlers Funnel Tooltip
  const updateFunnelTooltip = (stage, e) => {
    if (!funnelContainerRef.current) return;
    const rect = funnelContainerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const tooltipWidth = 230;
    const tooltipHeight = 115;
    let posX = mouseX - tooltipWidth / 2;
    let posY = mouseY - tooltipHeight - 12;

    if (posX < 8) posX = 8;
    if (posX + tooltipWidth > rect.width - 8) posX = rect.width - tooltipWidth - 8;
    if (posY < 8) posY = mouseY + 18;

    setFunnelTooltip({ stage, x: posX, y: posY });
  };

  const handlePolygonEnter = (stage, e) => {
    setHoveredStage(stage.id);
    updateFunnelTooltip(stage, e);
  };

  const handlePolygonMove = (stage, e) => {
    updateFunnelTooltip(stage, e);
  };

  const handlePolygonLeave = () => {
    setHoveredStage(null);
    setFunnelTooltip(null);
  };

  const funnelPolygons = [
    { pts: '20,8 248,8 237,50 31,50', lineX: 242, midY: 29 },
    { pts: '32,52 236,52 225,94 43,94', lineX: 230, midY: 73 },
    { pts: '44,96 224,96 213,138 55,138', lineX: 218, midY: 117 },
    { pts: '56,140 212,140 202,182 66,182', lineX: 207, midY: 161 },
    { pts: '67,184 201,184 198,200 70,200', lineX: 200, midY: 192 },
    { pts: '71,202 197,202 188,244 80,244', lineX: 193, midY: 223 },
    { pts: '81,246 187,246 179,288 89,288', lineX: 183, midY: 267 },
    { pts: '89,290 179,290 179,342 89,342', lineX: 179, midY: 316 },
  ];

  return (
    <div className="w-full flex flex-col gap-6">

      {/* =================================================================== */}
      {/* 🚀 BARIS 1: DUA KARTU UTAMA (FUNNEL/BAR & SUMBER TRAFIK)             */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

        {/* KARTU KIRI: PROSES PENDAFTARAN MAHASISWA BARU */}
        <div className="w-full bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-3">
            <div>
              <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900 leading-snug">
                Proses Pendaftaran Mahasiswa Baru
              </h3>
              <p className="text-[13px] text-gray-400 font-light mt-0.5">
                {chartBundle.subtitle}
              </p>
            </div>

            <div className="inline-flex items-center p-0.5 bg-gray-100 rounded-md border border-gray-200/80 self-start sm:self-auto shrink-0 shadow-2xs">
              <button
                type="button"
                onClick={() => setViewMode('funnel')}
                className={`px-3 py-1 text-[12px] font-semibold rounded transition-all duration-200 cursor-pointer ${
                  viewMode === 'funnel'
                    ? 'bg-white text-[#1b4f9c] shadow-xs border border-gray-200/60'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Funnel
              </button>
              <button
                type="button"
                onClick={() => setViewMode('bar')}
                className={`px-3 py-1 text-[12px] font-semibold rounded transition-all duration-200 cursor-pointer ${
                  viewMode === 'bar'
                    ? 'bg-white text-[#1b4f9c] shadow-xs border border-gray-200/60'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Bar
              </button>
            </div>
          </div>

          <div className="pt-4 flex-1 flex items-center justify-center min-h-[380px]">
            {chartBundle.isEmptyPeriode ? (
              viewMode === 'funnel' ? (
                <div className="relative w-full h-full flex items-center justify-center select-none">
                  <EmptyFunnelChart />
                </div>
              ) : (
                <EmptyAxisChart orientation="horizontal" showZeroLabel={true} heightClass="h-[340px]" />
              )
            ) : (
              <>
            {viewMode === 'funnel' && (
              <div
                ref={funnelContainerRef}
                className="relative w-full h-full flex items-center justify-center animate-modal-content select-none"
              >
                {funnelTooltip && (
                  <div
                    className="absolute z-30 pointer-events-none bg-[#111827] text-white px-4 py-3 rounded-xl shadow-2xl border border-gray-700/60 transition-all duration-75 animate-fade-in w-[230px]"
                    style={{ left: `${funnelTooltip.x}px`, top: `${funnelTooltip.y}px` }}
                  >
                    <p className="text-[11.5px] text-gray-400 font-medium tracking-wide">
                      {funnelTooltip.stage.name}
                    </p>
                    <p className="text-[15px] font-bold text-white mt-0.5 tracking-tight">
                      {funnelTooltip.stage.count} <span className="text-[12.5px] font-normal text-gray-300">pendaftar</span>
                    </p>
                    <p className="text-[11.5px] text-gray-400 mt-1">
                      Periode lalu {funnelTooltip.stage.prevCount}
                    </p>
                    <p className={`text-[11px] font-semibold mt-1 flex items-center gap-1.5 ${funnelTooltip.stage.isDown ? 'text-rose-400' : 'text-emerald-400'}`}>
                      <span>{funnelTooltip.stage.isDown ? '▼' : '▲'}</span>
                      <span>{funnelTooltip.stage.isDown ? 'turun' : 'naik'} {funnelTooltip.stage.percentageDiff} dibanding periode lalu</span>
                    </p>
                  </div>
                )}

                <svg viewBox="0 0 520 370" className="w-full max-w-[500px] h-auto drop-shadow-xs">
                  {chartBundle.funnelStages.map((stage, idx) => {
                    const geo = funnelPolygons[idx];
                    return (
                      <g
                        key={stage.id}
                        className="cursor-pointer"
                        onMouseEnter={(e) => handlePolygonEnter(stage, e)}
                        onMouseMove={(e) => handlePolygonMove(stage, e)}
                        onMouseLeave={handlePolygonLeave}
                      >
                        <polygon
                          points={geo.pts}
                          fill={hoveredStage === stage.id ? stage.hoverColor : stage.color}
                          className="transition-colors duration-200"
                        />
                        <line x1={geo.lineX} y1={geo.midY} x2="278" y2={geo.midY} stroke="#cbd5e1" strokeWidth="1" />
                        <text x="284" y={stage.isThin ? geo.midY - 3 : geo.midY - 5} className="text-[12px] font-bold fill-gray-900">
                          {stage.name}
                        </text>
                        <text x="284" y={stage.isThin ? geo.midY + 11 : geo.midY + 10} className="text-[11.5px] font-semibold fill-gray-800">
                          {stage.count}{' '}
                          {stage.percentage && (
                            <tspan fill="#60a5fa" fontSize="11" fontWeight="normal">
                              {stage.percentage}
                            </tspan>
                          )}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {viewMode === 'bar' && (
              <div className="w-full h-[380px] pt-2 animate-modal-content">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartBundle.barComparison}
                    margin={{ top: 25, right: 10, left: -10, bottom: 65 }}
                    barGap={4}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      angle={-45}
                      textAnchor="end"
                      interval={0}
                      height={65}
                      tick={{ fontSize: 11, fill: '#475569' }}
                      axisLine={{ stroke: '#cbd5e1' }}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v) => (v === 0 ? '0' : v.toLocaleString('id-ID'))}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomBarTooltip />} />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="circle"
                      wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                    />
                    <Bar
                      dataKey="PeriodeSekarang"
                      name={`Periode ${chartBundle.currentYearCode}`}
                      fill="#2563eb"
                      radius={[2, 2, 0, 0]}
                    >
                      <LabelList
                        dataKey="PeriodeSekarang"
                        position="top"
                        formatter={(val) => val.toLocaleString('id-ID')}
                        style={{ fontSize: 10, fontWeight: 'bold', fill: '#1e293b' }}
                      />
                    </Bar>
                    <Bar
                      dataKey="PeriodeLalu"
                      name={`Periode ${chartBundle.prevYearCode}`}
                      fill="#94a3b8"
                      radius={[2, 2, 0, 0]}
                    >
                      <LabelList
                        dataKey="PeriodeLalu"
                        position="top"
                        formatter={(val) => val.toLocaleString('id-ID')}
                        style={{ fontSize: 10, fontWeight: 'bold', fill: '#1e293b' }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
              </>
            )}
          </div>
        </div>

        {/* KARTU KANAN: SUMBER TRAFIK PENDAFTAR (SCROLLABLE LIST) */}
        <div className="w-full bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="pb-4 border-b border-gray-100">
            <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900 leading-snug">
              Sumber Trafik Pendaftar
            </h3>
            <p className="text-[13px] text-gray-400 font-light mt-0.5">
              {chartBundle.subtitle}
            </p>
          </div>

          <div className="pt-2 flex-1 flex flex-col justify-between">
            <div className="relative w-full h-[280px] flex items-center justify-center">
              {totalTrafik === 0 ? (
                <EmptyDonutRing innerR={58} outerR={96} />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart margin={{ top: 24, right: 44, bottom: 24, left: 44 }}>
                    <Pie
                      data={chartBundle.trafikDonut}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={96}
                      startAngle={90}
                      endAngle={-270}
                      paddingAngle={2}
                      label={renderPieOuterLabel}
                      labelLine={false}
                    >
                      {chartBundle.trafikDonut.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomDonutTooltip title="Sumber Trafik Pendaftar" totalSum={totalTrafik} />} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="w-full mt-4 border-t border-gray-100 pt-1">
              <div className="max-h-[135px] overflow-y-auto pr-2 divide-y divide-gray-100/80 custom-scrollbar">
                {chartBundle.trafikDonut.length === 0 ? (
                  <p className="py-5 text-center text-[12px] text-gray-400">
                    Belum ada data untuk ditampilkan.
                  </p>
                ) : (
                  chartBundle.trafikDonut.map((item, idx) => (
                  <div
                    key={idx}
                    className="group relative flex justify-between items-center py-2 text-[13px] hover:bg-gray-50/80 px-1 rounded transition-colors"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: item.color }}
                      ></span>
                      <span className="text-gray-700 font-medium truncate">{item.name}</span>
                    </div>
                    <span className="text-gray-600 font-semibold shrink-0 ml-2">{item.countStr}</span>

                    <div className="absolute left-1/3 -top-6 hidden group-hover:flex items-center px-2 py-0.5 bg-[#222] text-white text-[11px] rounded shadow-md whitespace-nowrap z-30 pointer-events-none animate-fade-in">
                      {item.name}
                    </div>
                  </div>
                ))
                )}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* =================================================================== */}
      {/* 📊 BARIS 2: STATISTIK PENDAFTARAN (FREKUENSI & KUMULATIF)           */}
      {/* =================================================================== */}
      <div className="w-full bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 mt-2">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200/80 pb-4 mb-4 gap-4">
          <div>
            <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900 leading-snug">
              Statistik Pendaftaran
            </h3>
            <p className="text-[13px] text-gray-400 font-light mt-0.5">
              {chartBundle.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto relative z-20">
            <div className="flex flex-col gap-1 w-full sm:w-[220px]">
              <label className="text-[12px] text-gray-500 font-normal">
                Jenis Perhitungan Grafik
              </label>
              <div className="relative">
                <select
                  value={jenisPerhitungan}
                  onChange={(e) => setJenisPerhitungan(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-1.5 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 cursor-pointer appearance-none pr-8 shadow-2xs transition-colors"
                >
                  {jenisOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <svg
                  className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col gap-1 w-full sm:w-[130px]">
              <label className="text-[12px] text-gray-500 font-normal">
                Frekuensi
              </label>
              <div className="relative">
                <select
                  value={frekuensi}
                  onChange={(e) => setFrekuensi(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-1.5 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 cursor-pointer appearance-none pr-8 shadow-2xs transition-colors"
                >
                  {frekuensiOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <svg
                  className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 mb-4 px-1 text-[12.5px] font-medium text-gray-700">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]"></span>
            <span>Daftar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]"></span>
            <span>Aktif</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]"></span>
            <span>Finalisasi</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span>
            <span>Lulus</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]"></span>
            <span>Daftar Ulang</span>
          </div>
        </div>

        <div className="relative w-full h-[370px] bg-white">
          {chartBundle.isEmptyPeriode ? (
            <EmptyAxisChart orientation="horizontal" showZeroLabel={false} heightClass="h-[340px]" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={dataAktif}
              margin={{ top: 15, right: 30, left: 10, bottom: 35 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                horizontal={true}
                stroke="#e2e8f0"
              />
              <XAxis
                dataKey="name"
                axisLine={{ stroke: '#cbd5e1' }}
                tickLine={false}
                interval={0}
                tick={renderCustomAxisTick}
              />
              <YAxis
                domain={[0, lineYTicks[lineYTicks.length - 1]]}
                ticks={lineYTicks}
                tickFormatter={(v) => (v === 0 ? '0' : v.toLocaleString('id-ID'))}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />

              {isKumulatif && (
                <ReferenceLine
                  y={chartBundle.targetPMB}
                  stroke="#dc2626"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  label={createTargetLabelRenderer(chartBundle.targetPMB, chartBundle.prevYearCode)}
                />
              )}

              <Tooltip
                content={
                  <CustomLineTooltip
                    isKumulatif={isKumulatif}
                    targetPMB={chartBundle.targetPMB}
                    targetYearCode={chartBundle.prevYearCode}
                  />
                }
              />

              <Line
                type="monotone"
                dataKey="Daftar"
                stroke="#1e3a8a"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#1e3a8a', strokeWidth: 2, fill: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="Aktif"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#2563eb', strokeWidth: 2, fill: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="Finalisasi"
                stroke="#38bdf8"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#38bdf8', strokeWidth: 2, fill: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="Lulus"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#f59e0b', strokeWidth: 2, fill: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="Daftar Ulang"
                stroke="#eab308"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#eab308', strokeWidth: 2, fill: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 📊 BARIS 3: 3 KARTU DONUT (JALUR, JENIS, SISTEM KULIAH PERSIS FOTO) */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2 items-stretch">
        <DonutBreakdownCard
          title="Jalur Pendaftaran"
          subtitle={chartBundle.subtitle}
          data={chartBundle.jalurDonut}
          scrollable={true}
          heightClass="h-[285px]"
          innerR={52}
          outerR={86}
          activeValue={jalur}
          onSelectItem={(val) => onToggleFilter?.('jalur', val)}
        />
        <DonutBreakdownCard
          title="Jenis Pendaftaran"
          subtitle={chartBundle.subtitle}
          data={chartBundle.jenisDonut}
          scrollable={false}
          heightClass="h-[285px]"
          innerR={52}
          outerR={86}
          activeValue={jenisPendaftaran}
          onSelectItem={(val) => onToggleFilter?.('jenisPendaftaran', val)}
        />
        <DonutBreakdownCard
          title="Sistem Kuliah"
          subtitle={chartBundle.subtitle}
          data={chartBundle.sistemDonut}
          scrollable={false}
          heightClass="h-[285px]"
          innerR={52}
          outerR={86}
          activeValue={sistemKuliah}
          onSelectItem={(val) => onToggleFilter?.('sistemKuliah', val)}
        />
      </div>

      {/* =================================================================== */}
      {/* 📊 BARIS 4: JENIS KELAMIN & TAHUN LULUS (PERSIS GAMBAR BARU)        */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2 items-stretch">
        <DonutBreakdownCard
          title="Jenis Kelamin"
          subtitle={chartBundle.subtitle}
          data={chartBundle.jenisKelaminDonut}
          scrollable={false}
          heightClass="h-[295px]"
          innerR={60}
          outerR={100}
        />

        {/* Kartu Kanan: Tahun Lulus (Batang Tipis 2028 - 1992 persis Screenshot) */}
        <div className="bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="pb-3 border-b border-gray-100">
            <h3 className="text-[17px] font-bold text-gray-900 leading-snug">Tahun Lulus</h3>
            <p className="text-[13px] text-gray-400 font-light mt-0.5">{chartBundle.subtitle}</p>
          </div>

          <div className="w-full h-[330px] pt-4">
            {chartBundle.isEmptyPeriode ? (
              <EmptyAxisChart orientation="horizontal" showZeroLabel={true} heightClass="h-[300px]" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartBundle.tahunLulus}
                margin={{ top: 24, right: 12, left: -6, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="tahun"
                  ticks={['2028', '2025', '2022', '2019', '2016', '2013', '2010', '2007', '2004', '2001', '1997', '1992']}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, chartBundle.tahunLulusMaxTick]}
                  ticks={tahunLulusTicks}
                  tickFormatter={(v) => v.toLocaleString('id-ID')}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={
                    <CustomVerticalBarTooltip
                      prefix="Tahun Lulus"
                      totalSum={totalTahunLulus}
                    />
                  }
                />
                <Bar dataKey="jumlah" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={7}>
                  <LabelList
                    dataKey="jumlah"
                    content={renderTahunLulusBarLabel(chartBundle.tahunLulus)}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 📊 BARIS 5: JENIS PENDIDIKAN & PENDIDIKAN ASAL (BAGIAN PALING BAWAH) */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2 items-stretch">
        <DonutBreakdownCard
          title="Jenis Pendidikan"
          subtitle={chartBundle.subtitle}
          data={chartBundle.jenisPendidikanDonut}
          scrollable={true}
          heightClass="h-[295px]"
          innerR={58}
          outerR={96}
        />

        <div className="bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="pb-3 border-b border-gray-100 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[17px] font-bold text-gray-900 leading-snug">Pendidikan Asal</h3>
              <p className="text-[13px] text-gray-400 font-light mt-0.5">{chartBundle.subtitle}</p>
            </div>
            {pendidikanAsal !== '-- Semua --' && onToggleFilter && (
              <button
                type="button"
                onClick={() => onToggleFilter('pendidikanAsal', pendidikanAsal)}
                title="Klik untuk hapus filter Pendidikan Asal"
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1b4f9c] text-[11px] font-semibold hover:bg-blue-100 cursor-pointer transition-colors"
              >
                <span>{pendidikanAsal}</span>
                <span className="font-bold">&times;</span>
              </button>
            )}
          </div>

          <div className="w-full h-[300px] pt-4">
            {chartBundle.isEmptyPeriode ? (
              <EmptyAxisChart orientation="horizontal" showZeroLabel={true} heightClass="h-[270px]" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartBundle.pendidikanAsal}
                margin={{ top: 24, right: 16, left: 0, bottom: 15 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11.5, fill: '#64748b' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, chartBundle.pendidikanAsalMaxTick]}
                  ticks={pendidikanAsalTicks}
                  tickFormatter={(v) => v.toLocaleString('id-ID')}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={
                    <CustomVerticalBarTooltip
                      prefix=""
                      totalSum={totalPendidikanAsal}
                    />
                  }
                />
                <Bar
                  dataKey="jumlah"
                  fill="#2563eb"
                  radius={[4, 4, 0, 0]}
                  barSize={40}
                  onClick={(entry) => {
                    if (entry?.label && onToggleFilter) {
                      onToggleFilter('pendidikanAsal', entry.label);
                    }
                  }}
                  className={onToggleFilter ? 'cursor-pointer' : ''}
                >
                  {chartBundle.pendidikanAsal.map((entry, idx) => (
                    <Cell
                      key={`pend-cell-${idx}`}
                      fill={
                        pendidikanAsal !== '-- Semua --' && entry.label === pendidikanAsal
                          ? '#1d4ed8'
                          : '#2563eb'
                      }
                      style={{ cursor: onToggleFilter ? 'pointer' : 'default' }}
                    />
                  ))}
                  <LabelList
                    dataKey="jumlah"
                    position="top"
                    formatter={(v) => (v > 0 ? v.toLocaleString('id-ID') : '')}
                    style={{ fontSize: 11, fontWeight: 'bold', fill: '#1e293b' }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>

          {onToggleFilter && !chartBundle.isEmptyPeriode && (
            <div className="mt-2 pt-2.5 border-t border-gray-100 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-gray-400 font-medium mr-1">Filter cepat:</span>
              {basePendidikanAsal.map((item) => {
                const isActive = pendidikanAsal === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onToggleFilter('pendidikanAsal', item.label)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1b4f9c] text-white border-[#1b4f9c]'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-blue-50 hover:text-[#1b4f9c] hover:border-blue-200'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 📊 BARIS 6: PROGRAM STUDI ASAL & PERGURUAN TINGGI ASAL              */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2 items-stretch">
        {/* Kartu Kiri: Program Studi Asal */}
        <div className="bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="pb-3 border-b border-gray-100">
            <h3 className="text-[17px] font-bold text-gray-900 leading-snug">Program Studi Asal</h3>
            <p className="text-[13px] text-gray-400 font-light mt-0.5">
              Pendaftar berlatar pendidikan tinggi · {chartBundle.subtitle}
            </p>
          </div>

          <div className="w-full h-[380px] pt-4">
            {chartBundle.isEmptyPeriode ? (
              <EmptyAxisChart orientation="vertical" heightClass="h-[350px]" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={chartBundle.prodiAsal}
                margin={{ top: 4, right: 36, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  domain={[0, chartBundle.prodiAsalMaxTick]}
                  ticks={prodiAsalTicks}
                  tickFormatter={(v) => v.toLocaleString('id-ID')}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortLabel"
                  width={160}
                  interval={0}
                  tick={{ fontSize: 11.5, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  content={<CustomHorizontalBarTooltip totalSum={totalProdiAsal} mode="standard" />}
                />
                <Bar dataKey="jumlah" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={14}>
                  <LabelList
                    dataKey="jumlah"
                    position="right"
                    formatter={(v) => v.toLocaleString('id-ID')}
                    style={{ fontSize: 11.5, fontWeight: 'bold', fill: '#1e293b' }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Kartu Kanan: Perguruan Tinggi Asal */}
        <div className="bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 flex flex-col justify-between">
          <div className="pb-3 border-b border-gray-100">
            <h3 className="text-[17px] font-bold text-gray-900 leading-snug">Perguruan Tinggi Asal</h3>
            <p className="text-[13px] text-gray-400 font-light mt-0.5">
              Pendaftar berlatar pendidikan tinggi · {chartBundle.subtitle}
            </p>
          </div>

          <div className="w-full h-[380px] pt-4">
            {chartBundle.isEmptyPeriode ? (
              <EmptyAxisChart orientation="vertical" heightClass="h-[350px]" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={chartBundle.ptAsal}
                margin={{ top: 4, right: 38, left: 6, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  domain={[0, chartBundle.ptAsalMaxTick]}
                  ticks={ptAsalTicks}
                  tickFormatter={(v) => v.toLocaleString('id-ID')}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="shortLabel"
                  width={165}
                  interval={0}
                  tick={{ fontSize: 11.5, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  content={<CustomHorizontalBarTooltip totalSum={totalPtAsal} mode="standard" />}
                />
                <Bar dataKey="jumlah" fill="#2bb3f3" radius={[0, 4, 4, 0]} barSize={14}>
                  <LabelList
                    dataKey="jumlah"
                    position="right"
                    formatter={(v) => v.toLocaleString('id-ID')}
                    style={{ fontSize: 11.5, fontWeight: 'bold', fill: '#1e293b' }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 🏢 BARIS 7: ASAL TEMPAT KERJA PENDAFTAR & MINAT PRODI BEKERJA       */}
      {/* =================================================================== */}
      <div className="w-full bg-white rounded-xl shadow-xs border border-gray-200/90 p-5 sm:p-6 mt-2">
        {/* Header Kartu + Kontrol Kanan */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900 leading-snug">
                {workViewMode === 'perusahaan'
                  ? 'Asal tempat kerja pendaftar'
                  : 'Minat prodi dari pendaftar yang bekerja'}
              </h3>
              <span
                className="group relative inline-flex items-center justify-center w-4 h-4 rounded-full border border-gray-300 text-gray-400 text-[10px] font-bold cursor-help"
              >
                ?
                <span className="hidden group-hover:block absolute left-1/2 -translate-x-1/2 bottom-6 w-64 px-3 py-2 rounded-lg bg-[#111827] text-white text-[11px] font-normal shadow-xl z-30 pointer-events-none leading-relaxed">
                  {workViewMode === 'perusahaan'
                    ? 'Menampilkan perusahaan atau instansi asal terbanyak yang dicantumkan pendaftar saat mengisi biodata.'
                    : 'Menampilkan program studi pilihan pertama yang paling diminati oleh pendaftar yang bekerja.'}
                </span>
              </span>
            </div>
            <p className="text-[13px] text-gray-400 font-light mt-0.5">
              {workViewMode === 'perusahaan'
                ? `Perusahaan atau instansi yang paling banyak menyumbang pendaftar · ${chartBundle.subtitle}`
                : `Pendaftar yang mencantumkan tempat kerja, per prodi pilihan pertama · ${chartBundle.subtitle}`}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenPerusahaanTab?.(workViewMode)}
              className="text-[13px] font-semibold text-[#2563eb] hover:text-blue-800 hover:underline cursor-pointer transition-colors"
            >
              Lihat semua
            </button>

            <div className="inline-flex items-center rounded-md border border-gray-200 bg-white overflow-hidden shadow-2xs">
              <button
                type="button"
                onClick={() => setWorkViewMode('perusahaan')}
                className={`px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  workViewMode === 'perusahaan'
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Perusahaan
              </button>
              <button
                type="button"
                onClick={() => setWorkViewMode('prodi')}
                className={`px-3.5 py-1.5 text-[12.5px] font-semibold border-l border-gray-200 transition-colors cursor-pointer ${
                  workViewMode === 'prodi'
                    ? 'bg-[#2563eb] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Prodi
              </button>
            </div>
          </div>
        </div>

        {/* Badges Ringkasan */}
        <div className="flex flex-wrap items-center gap-2.5 mt-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100/80 border border-gray-200/80 text-[12px] text-gray-600">
            <strong className="text-gray-900 font-bold">
              {chartBundle.totalBekerja.toLocaleString('id-ID')}
            </strong>{' '}
            pendaftar bekerja
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50/90 border border-amber-200 text-[12px] text-amber-800">
            <strong className="font-bold">{chartBundle.persenMengisiPerusahaan}%</strong>{' '}
            pendaftar mengisi asal perusahaan
          </span>
        </div>

        {/* Banner Insight Biru */}
        {!chartBundle.isEmptyPeriode && (
          <div className="mt-4 border-l-[3px] border-l-[#2563eb] bg-slate-50/80 px-3.5 py-2.5 rounded-r text-[13px] text-gray-700">
            {workViewMode === 'perusahaan' ? (
              chartBundle.asalTempatKerja[0] && (
                <span>
                  <strong className="text-gray-900">{chartBundle.asalTempatKerja[0].name}</strong> menyumbang{' '}
                  <strong className="text-gray-900">{chartBundle.asalTempatKerja[0].jumlah} pendaftar</strong>, paling banyak memilih{' '}
                  {chartBundle.asalTempatKerja[0].topProdi}.
                </span>
              )
            ) : (
              chartBundle.minatProdiBekerja[0] && (
                <span>
                  <strong className="text-gray-900">{chartBundle.minatProdiBekerja[0].cleanName}</strong> punya pendaftar bekerja terbanyak:{' '}
                  <strong className="text-gray-900">{chartBundle.minatProdiBekerja[0].jumlah} orang</strong>, atau{' '}
                  <strong className="text-gray-900">{chartBundle.minatProdiBekerja[0].pct}%</strong> dari seluruh pendaftar prodi ini.
                </span>
              )
            )}
          </div>
        )}

        {/* Grafik Batang Horizontal Perusahaan / Prodi */}
        {chartBundle.isEmptyPeriode ? (
          <p className="text-[13px] text-gray-500 mt-4">
            Belum ada pendaftar yang mencantumkan tempat kerja pada periode ini.
          </p>
        ) : workViewMode === 'perusahaan' ? (
          <div className="w-full h-[310px] pt-4 animate-modal-content">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={chartBundle.asalTempatKerja}
                margin={{ top: 6, right: 75, left: 6, bottom: 6 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  domain={[0, chartBundle.tempatKerjaMaxTick]}
                  ticks={tempatKerjaTicks}
                  tickFormatter={(v) => v.toLocaleString('id-ID')}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={235}
                  interval={0}
                  tick={{ fontSize: 11.5, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  content={<CustomHorizontalBarTooltip totalSum={totalTempatKerja} mode="perusahaan" />}
                />
                <Bar dataKey="jumlah" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={20}>
                  <LabelList
                    dataKey="jumlah"
                    position="right"
                    formatter={(v) => `${Number(v).toLocaleString('id-ID')} pendaftar`}
                    style={{ fontSize: 11, fontWeight: 'bold', fill: '#1e293b' }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="w-full h-[310px] pt-4 animate-modal-content">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={chartBundle.minatProdiBekerja}
                margin={{ top: 6, right: 115, left: 6, bottom: 6 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} stroke="#e2e8f0" />
                <XAxis
                  type="number"
                  domain={[0, chartBundle.workProdiMaxTick]}
                  ticks={workProdiTicks}
                  tickFormatter={(v) => v.toLocaleString('id-ID')}
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={185}
                  interval={0}
                  tick={{ fontSize: 11.5, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  content={<CustomHorizontalBarTooltip totalSum={chartBundle.totalBekerja} mode="workProdi" />}
                />
                <Bar dataKey="jumlah" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={20}>
                  <LabelList
                    dataKey="jumlah"
                    content={renderWorkProdiBarLabel(chartBundle.minatProdiBekerja)}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Catatan Kaki */}
        {!chartBundle.isEmptyPeriode && (
          <p className="text-[12px] text-gray-400 mt-2">
            {workViewMode === 'perusahaan'
              ? 'Nama perusahaan / instansi yang ditulis berbeda (mis. "UIKA Bogor" dan "uika bogor") sudah digabung.'
              : 'Arahkan kursor ke bar untuk melihat proporsi terhadap total pendaftar prodi.'}
          </p>
        )}
      </div>

    </div>
  );
};

export default PendaftarChart;
