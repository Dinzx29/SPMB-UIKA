import { useState, useMemo, useRef } from 'react';
import { baseWilayahData } from '../../data/wilayahData';

// Proyeksi koordinat geografis ke SVG 1000 x 540 (memuat Asia Tenggara & seluruh Indonesia persis tampilan Leaflet)
const projectGeo = (lat, lon) => ({
  x: ((lon - 91.5) / 53.5) * 1000,
  y: ((16.5 - lat) / 29.5) * 540,
});

// Konversi daftar koordinat [lat, lon] menjadi SVG path
const ptsToPath = (pts, close = true) =>
  pts
    .map(([lat, lon], idx) => {
      const { x, y } = projectGeo(lat, lon);
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ') + (close ? ' Z' : '');

// Siluet negara tetangga (abu-abu pudar) agar komposisi peta Asia Tenggara persis gambar referensi
const NEIGHBOR_LAND_PATHS = [
  // Semenanjung Malaya, Thailand Selatan & Indocina
  ptsToPath([
    [16.5, 97.5],
    [16.5, 108.5],
    [13.5, 109.4],
    [10.5, 107.2],
    [8.6, 104.8],
    [10.4, 103.5],
    [12.7, 100.8],
    [10.8, 99.4],
    [7.2, 100.6],
    [5.8, 102.5],
    [3.8, 103.4],
    [1.3, 104.2],
    [1.3, 103.5],
    [2.8, 101.3],
    [5.4, 100.2],
    [7.9, 98.3],
    [11.8, 99.6],
    [14.2, 98.2],
  ]),
  // Kalimantan Utara (Sarawak, Sabah, Brunei)
  ptsToPath([
    [1.9, 109.6],
    [2.7, 111.2],
    [4.6, 114.0],
    [5.1, 115.2],
    [6.9, 116.8],
    [6.5, 117.7],
    [5.2, 119.2],
    [4.2, 117.9],
    [4.3, 115.6],
    [3.1, 115.4],
    [1.4, 112.9],
    [0.9, 110.2],
  ]),
  // Filipina Selatan (Mindanao & Palawan)
  ptsToPath([
    [11.8, 119.8],
    [10.2, 118.9],
    [8.4, 117.2],
    [9.4, 118.5],
  ]),
  ptsToPath([
    [9.8, 125.4],
    [8.6, 126.4],
    [5.6, 125.5],
    [6.8, 124.0],
    [7.6, 122.1],
    [8.6, 123.3],
  ]),
  // Papua Nugini
  ptsToPath([
    [-2.6, 141.0],
    [-3.6, 143.8],
    [-5.5, 146.5],
    [-8.0, 148.2],
    [-10.2, 150.6],
    [-9.4, 147.0],
    [-8.0, 143.5],
    [-9.1, 141.0],
  ]),
  // Australia Utara
  ptsToPath([
    [-13.0, 127.0],
    [-11.8, 130.8],
    [-11.9, 134.5],
    [-12.4, 136.9],
    [-13.0, 141.8],
    [-10.8, 142.5],
    [-13.0, 144.8],
  ]),
];

// Siluet pulau-pulau utama Indonesia per provinsi/sub-wilayah
const INDONESIA_PROVINCE_POLYGONS = [
  {
    province: 'ACEH',
    path: ptsToPath([
      [5.7, 95.2],
      [5.4, 96.6],
      [4.5, 98.1],
      [3.1, 97.6],
      [2.5, 97.8],
      [3.5, 96.7],
      [4.6, 95.6],
    ]),
  },
  {
    province: 'SUMATERA UTARA',
    path: ptsToPath([
      [4.2, 98.2],
      [3.6, 99.1],
      [2.8, 100.1],
      [1.2, 100.1],
      [0.6, 99.1],
      [1.6, 98.5],
      [3.0, 97.9],
    ]),
  },
  {
    province: 'RIAU',
    path: ptsToPath([
      [2.4, 100.3],
      [1.8, 101.8],
      [1.0, 103.0],
      [-0.6, 103.6],
      [-1.0, 102.0],
      [0.2, 100.5],
      [1.2, 100.2],
    ]),
  },
  {
    province: 'KEPULAUAN RIAU',
    path: ptsToPath([
      [1.3, 103.4],
      [1.2, 104.7],
      [0.7, 104.7],
      [0.7, 103.8],
    ]),
  },
  {
    province: 'SUMATERA BARAT',
    path: ptsToPath([
      [0.6, 99.2],
      [0.2, 100.6],
      [-1.2, 101.6],
      [-2.4, 101.1],
      [-1.1, 100.2],
      [-0.2, 99.7],
    ]),
  },
  {
    province: 'JAMBI',
    path: ptsToPath([
      [-0.9, 101.8],
      [-0.9, 104.4],
      [-1.9, 104.3],
      [-2.5, 102.5],
      [-1.8, 101.3],
    ]),
  },
  {
    province: 'BENGKULU',
    path: ptsToPath([
      [-2.4, 101.1],
      [-2.9, 102.3],
      [-4.9, 103.5],
      [-4.6, 102.7],
      [-3.5, 101.9],
    ]),
  },
  {
    province: 'SUMATERA SELATAN',
    path: ptsToPath([
      [-1.9, 104.3],
      [-2.3, 105.9],
      [-4.1, 105.8],
      [-4.8, 104.1],
      [-3.9, 102.7],
      [-2.6, 102.6],
    ]),
  },
  {
    province: 'KEPULAUAN BANGKA BELITUNG',
    path:
      ptsToPath([
        [-1.5, 105.2],
        [-1.8, 106.2],
        [-3.0, 106.7],
        [-2.7, 105.7],
      ]) +
      ' ' +
      ptsToPath([
        [-2.5, 107.5],
        [-2.6, 108.2],
        [-3.2, 108.1],
        [-3.1, 107.5],
      ]),
  },
  {
    province: 'LAMPUNG',
    path: ptsToPath([
      [-4.1, 105.8],
      [-5.8, 105.8],
      [-5.9, 104.4],
      [-4.9, 103.7],
      [-4.4, 104.4],
    ]),
  },
  {
    province: 'BANTEN',
    path: ptsToPath([
      [-5.9, 105.8],
      [-6.0, 106.6],
      [-6.8, 106.4],
      [-6.9, 105.4],
    ]),
  },
  {
    province: 'DKI JAKARTA',
    path: ptsToPath([
      [-6.08, 106.68],
      [-6.09, 106.98],
      [-6.38, 106.97],
      [-6.37, 106.68],
    ]),
  },
  {
    province: 'JAWA BARAT',
    path: ptsToPath([
      [-6.0, 106.6],
      [-6.3, 108.5],
      [-6.8, 108.8],
      [-7.8, 108.6],
      [-7.7, 107.1],
      [-7.0, 106.4],
    ]),
  },
  {
    province: 'JAWA TENGAH',
    path: ptsToPath([
      [-6.8, 108.8],
      [-6.5, 111.0],
      [-6.8, 111.6],
      [-7.9, 111.2],
      [-8.2, 110.7],
      [-7.8, 109.9],
      [-7.7, 108.7],
    ]),
  },
  {
    province: 'DI YOGYAKARTA',
    path: ptsToPath([
      [-7.55, 110.1],
      [-7.6, 110.75],
      [-8.15, 110.75],
      [-8.0, 110.05],
    ]),
  },
  {
    province: 'JAWA TIMUR',
    path:
      ptsToPath([
        [-6.8, 111.6],
        [-7.2, 112.9],
        [-7.7, 114.5],
        [-8.7, 114.4],
        [-8.3, 112.6],
        [-8.2, 111.1],
      ]) +
      ' ' +
      ptsToPath([
        [-6.9, 112.7],
        [-6.9, 114.1],
        [-7.2, 114.0],
        [-7.2, 112.8],
      ]),
  },
  {
    province: 'BALI',
    path: ptsToPath([
      [-8.1, 114.4],
      [-8.2, 115.6],
      [-8.8, 115.6],
      [-8.7, 114.6],
    ]),
  },
  {
    province: 'NUSA TENGGARA BARAT',
    path:
      ptsToPath([
        [-8.2, 115.9],
        [-8.3, 116.7],
        [-8.9, 116.6],
        [-8.8, 115.9],
      ]) +
      ' ' +
      ptsToPath([
        [-8.2, 116.8],
        [-8.3, 119.1],
        [-9.0, 119.0],
        [-8.9, 116.9],
      ]),
  },
  {
    province: 'NUSA TENGGARA TIMUR',
    path:
      ptsToPath([
        [-8.2, 119.8],
        [-8.3, 123.0],
        [-8.8, 122.9],
        [-8.9, 119.9],
      ]) +
      ' ' +
      ptsToPath([
        [-9.3, 119.0],
        [-9.6, 120.8],
        [-10.3, 120.4],
        [-9.8, 119.0],
      ]) +
      ' ' +
      ptsToPath([
        [-9.0, 123.6],
        [-9.1, 125.1],
        [-10.3, 124.2],
        [-10.2, 123.4],
      ]),
  },
  {
    province: 'KALIMANTAN BARAT',
    path: ptsToPath([
      [1.9, 109.6],
      [1.3, 112.9],
      [-0.8, 112.4],
      [-3.1, 110.2],
      [-1.3, 109.8],
      [0.3, 108.9],
    ]),
  },
  {
    province: 'KALIMANTAN TENGAH',
    path: ptsToPath([
      [-0.8, 112.4],
      [-0.5, 115.0],
      [-3.3, 114.5],
      [-3.4, 111.7],
      [-3.0, 110.6],
    ]),
  },
  {
    province: 'KALIMANTAN SELATAN',
    path: ptsToPath([
      [-1.7, 115.4],
      [-2.3, 116.4],
      [-4.1, 116.1],
      [-4.0, 114.6],
      [-3.3, 114.5],
    ]),
  },
  {
    province: 'KALIMANTAN TIMUR',
    path: ptsToPath([
      [2.6, 115.4],
      [2.2, 118.4],
      [0.8, 118.9],
      [-1.9, 116.5],
      [-0.6, 114.4],
      [1.2, 113.8],
    ]),
  },
  {
    province: 'KALIMANTAN UTARA',
    path: ptsToPath([
      [4.3, 115.6],
      [4.2, 117.9],
      [2.3, 118.0],
      [2.6, 115.3],
    ]),
  },
  {
    province: 'SULAWESI BARAT',
    path: ptsToPath([
      [-1.0, 119.3],
      [-1.5, 119.7],
      [-3.5, 119.5],
      [-3.4, 118.8],
      [-2.1, 118.9],
    ]),
  },
  {
    province: 'SULAWESI SELATAN',
    path: ptsToPath([
      [-2.0, 119.6],
      [-2.5, 121.3],
      [-4.4, 120.4],
      [-5.6, 120.4],
      [-5.5, 119.3],
      [-3.6, 119.4],
    ]),
  },
  {
    province: 'SULAWESI TENGAH',
    path: ptsToPath([
      [1.2, 120.4],
      [1.1, 121.8],
      [0.2, 121.0],
      [-0.6, 123.5],
      [-1.8, 122.4],
      [-2.3, 120.6],
      [-1.0, 119.4],
    ]),
  },
  {
    province: 'GORONTALO',
    path: ptsToPath([
      [1.1, 121.8],
      [0.9, 123.4],
      [0.4, 123.4],
      [0.5, 121.5],
    ]),
  },
  {
    province: 'SULAWESI UTARA',
    path: ptsToPath([
      [1.0, 123.4],
      [1.7, 125.1],
      [0.9, 125.0],
      [0.4, 123.6],
    ]),
  },
  {
    province: 'SULAWESI TENGGARA',
    path: ptsToPath([
      [-2.8, 121.2],
      [-3.3, 122.5],
      [-5.4, 123.1],
      [-5.5, 121.7],
      [-4.2, 121.4],
    ]),
  },
  {
    province: 'MALUKU UTARA',
    path: ptsToPath([
      [2.1, 127.8],
      [1.2, 128.7],
      [-0.4, 128.0],
      [0.2, 127.3],
    ]),
  },
  {
    province: 'MALUKU',
    path:
      ptsToPath([
        [-2.8, 128.0],
        [-3.2, 130.8],
        [-3.9, 130.5],
        [-3.7, 127.8],
      ]) +
      ' ' +
      ptsToPath([
        [-3.1, 126.0],
        [-3.2, 127.2],
        [-3.8, 127.1],
        [-3.7, 126.0],
      ]),
  },
  {
    province: 'PAPUA BARAT DAYA',
    path: ptsToPath([
      [-0.4, 130.9],
      [-0.7, 132.7],
      [-1.8, 132.4],
      [-1.6, 131.0],
    ]),
  },
  {
    province: 'PAPUA BARAT',
    path: ptsToPath([
      [-0.7, 132.7],
      [-1.1, 134.2],
      [-3.3, 134.8],
      [-3.2, 132.4],
      [-1.9, 132.5],
    ]),
  },
  {
    province: 'PAPUA',
    path: ptsToPath([
      [-1.5, 135.4],
      [-2.3, 141.0],
      [-3.9, 141.0],
      [-3.5, 135.6],
    ]),
  },
  {
    province: 'PAPUA TENGAH',
    path: ptsToPath([
      [-3.4, 134.9],
      [-3.7, 138.2],
      [-5.2, 137.8],
      [-4.6, 135.2],
    ]),
  },
  {
    province: 'PAPUA SELATAN',
    path: ptsToPath([
      [-5.2, 137.8],
      [-5.3, 141.0],
      [-9.0, 141.0],
      [-8.3, 138.4],
    ]),
  },
];

const getTierColor = (val) => {
  if (!val || val <= 0) return '#f8fafc';
  if (val === 1) return '#dbeafe';
  if (val === 2) return '#93c5fd';
  if (val === 3) return '#3b82f6';
  if (val <= 6) return '#1d4ed8';
  return '#0f2e6b';
};

const YEAR_SCALE = {
  2027: 1.0,
  2026: 0.9,
  2025: 1.24,
  2024: 1.11,
  2023: 0.94,
  2022: 0.81,
  2021: 0.72,
  2020: 0.64,
};

const METRIC_OPTIONS = [
  { key: 'peminat', label: 'Peminat' },
  { key: 'pendaftar', label: 'Pendaftar' },
  { key: 'lulus', label: 'Lulus' },
  { key: 'daftarUlang', label: 'Daftar Ulang' },
  { key: 'mahasiswa', label: 'Mahasiswa' },
];

const TabelWilayah = ({
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
}) => {
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'maps'
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'peminat', direction: 'desc' });
  const [mapMetric, setMapMetric] = useState('pendaftar');

  // Kontrol Zoom & Pan Peta
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredCity, setHoveredCity] = useState(null);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const isEmptyPeriode = periode.startsWith('2027');

  const isDefaultState =
    periode === '2026 Ganjil' &&
    prodi === '-- Semua Unit / Program Studi --' &&
    gelombang === '-- Semua --' &&
    jalur === '-- Semua --' &&
    jenisPendaftaran === '-- Semua --' &&
    sistemKuliah === '-- Semua --' &&
    jenjang === '-- Semua --' &&
    pendidikanAsal === '-- Semua --';

  // Hitung data wilayah dinamis sesuai filter aktif di Dashboard
  const wilayahRows = useMemo(() => {
    if (isEmptyPeriode) {
      return [];
    }
    if (isDefaultState) {
      return baseWilayahData;
    }

    const yearMatch = periode.match(/\d{4}/);
    const yr = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    let scale = (YEAR_SCALE[yr] || 0.9) * (periode.toLowerCase().includes('genap') ? 0.87 : 1.0);

    if (prodi && prodi !== '-- Semua Unit / Program Studi --') {
      scale *= prodi.startsWith('-- ') ? 0.36 : prodi.startsWith('--- ') ? 0.16 : 0.95;
    }
    if (gelombang !== '-- Semua --') scale *= 0.48;
    if (jalur !== '-- Semua --') scale *= jalur === 'SELEKSI MANDIRI' ? 0.43 : 0.25;
    if (jenisPendaftaran !== '-- Semua --') scale *= jenisPendaftaran === 'Peserta Didik Baru' ? 0.77 : 0.24;
    if (sistemKuliah !== '-- Semua --') scale *= sistemKuliah === 'Reguler' ? 0.87 : 0.22;
    if (jenjang !== '-- Semua --') scale *= jenjang === 'S1 - Sarjana' ? 0.76 : 0.22;
    if (pendidikanAsal !== '-- Semua --') scale *= pendidikanAsal === 'SMA / Sederajat' ? 0.71 : 0.25;

    return baseWilayahData.map((row, idx) => {
      const jitter = 0.92 + ((idx * 17) % 17) / 100;
      const peminat = row.peminat === 0 ? 0 : Math.round(row.peminat * scale * jitter);
      const pendaftar =
        row.pendaftar === 0 ? 0 : Math.min(peminat, Math.round(row.pendaftar * scale * jitter));
      const lulus =
        row.lulus === 0 ? 0 : Math.min(pendaftar, Math.round(row.lulus * scale * jitter));
      const daftarUlang =
        row.daftarUlang === 0 ? 0 : Math.min(lulus, Math.round(row.daftarUlang * scale * jitter));
      const mahasiswa =
        row.mahasiswa === 0 ? 0 : Math.min(daftarUlang, Math.round(row.mahasiswa * scale * jitter));
      return { ...row, peminat, pendaftar, lulus, daftarUlang, mahasiswa };
    });
  }, [
    isEmptyPeriode,
    isDefaultState,
    periode,
    prodi,
    gelombang,
    jalur,
    jenisPendaftaran,
    sistemKuliah,
    jenjang,
    pendidikanAsal,
  ]);

  // Filter pencarian & sorting DataTable
  const processedRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const indexed = wilayahRows.map((row, idx) => ({ ...row, originalRank: idx + 1 }));
    const filtered = q
      ? indexed.filter(
          (r) =>
            r.name.toLowerCase().includes(q) || r.province.toLowerCase().includes(q)
        )
      : indexed;

    const { key, direction } = sortConfig;
    const sorted = [...filtered].sort((a, b) => {
      let cmp;
      if (key === 'no') {
        cmp = a.originalRank - b.originalRank;
      } else if (key === 'name' || key === 'province') {
        cmp = a[key].localeCompare(b[key]);
      } else {
        cmp = a[key] - b[key];
      }
      return direction === 'asc' ? cmp : -cmp;
    });

    return sorted;
  }, [wilayahRows, searchQuery, sortConfig]);

  // Note dependency update above: keep deps accurate

  const totalEntries = processedRows.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedRows = processedRows.slice(startIndex, startIndex + pageSize);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc',
    }));
    setCurrentPage(1);
  };

  // Pagination angka ala DataTables: 1 2 3 4 5 ... 24
  const paginationItems = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (safePage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (safePage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', safePage - 1, safePage, safePage + 1, '...', totalPages];
  }, [safePage, totalPages]);

  // Agregasi data untuk Peta Sebaran Indonesia
  const mapSummary = useMemo(() => {
    const metricSorted = [...wilayahRows].sort((a, b) => b[mapMetric] - a[mapMetric]);
    const activeCities = metricSorted.filter((r) => r[mapMetric] > 0);
    const totalValue = activeCities.reduce((sum, r) => sum + r[mapMetric], 0);
    const maxVal = activeCities[0]?.[mapMetric] || 0;
    const top5 = activeCities.slice(0, 5);

    const provinceTotals = {};
    wilayahRows.forEach((r) => {
      provinceTotals[r.province] = (provinceTotals[r.province] || 0) + r[mapMetric];
    });

    return {
      activeCount: activeCities.length,
      totalValue,
      maxVal,
      top5,
      provinceTotals,
      metricCities: metricSorted,
    };
  }, [wilayahRows, mapMetric]);

  const activeMetricLabel =
    METRIC_OPTIONS.find((m) => m.key === mapMetric)?.label || 'Pendaftar';

  // Handler Zoom & Pan Peta
  const handleZoomIn = () => setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.5).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: dragStartRef.current.panX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.panY + (e.clientY - dragStartRef.current.y),
    });
  };
  const handleMouseUp = () => setIsDragging(false);

  const renderSortIcon = (key) => {
    const active = sortConfig.key === key;
    return (
      <span className="inline-flex flex-col ml-1.5 leading-none text-[8px] opacity-80 align-middle">
        <span className={active && sortConfig.direction === 'asc' ? 'text-white opacity-100' : 'text-blue-200/50'}>
          ▲
        </span>
        <span className={active && sortConfig.direction === 'desc' ? 'text-white opacity-100' : 'text-blue-200/50'}>
          ▼
        </span>
      </span>
    );
  };

  return (
    <div className="w-full bg-white rounded-sm animate-fade-in">
      {/* Header Judul + Toggle [Table | Maps] */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900">
          Penerimaan Mahasiswa Baru Berdasarkan Kota / Kabupaten
        </h3>

        <div className="inline-flex items-center rounded border border-gray-200 bg-white overflow-hidden shadow-2xs self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-gray-100 text-gray-900 font-semibold'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Table
          </button>
          <button
            type="button"
            onClick={() => setViewMode('maps')}
            className={`px-3.5 py-1.5 text-[12.5px] font-medium border-l border-gray-200 transition-colors cursor-pointer ${
              viewMode === 'maps'
                ? 'bg-gray-100 text-gray-900 font-semibold'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Maps
          </button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <div>
          {/* Toolbar DataTable: Tampilkan [10] entri | Cari: [   ] */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 text-[13px] text-gray-600">
            <div className="flex items-center gap-2">
              <span>Tampilkan</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-gray-300 rounded px-2 py-1 bg-white text-gray-700 text-[13px] outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span>entri</span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="wilayah-search" className="text-gray-600">
                Cari:
              </label>
              <input
                id="wilayah-search"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-gray-300 rounded px-2.5 py-1 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 w-48 sm:w-56"
              />
            </div>
          </div>

          {/* Tabel Kota/Kabupaten */}
          <div className="overflow-x-auto border-y border-gray-200">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-[#004488] text-white select-none">
                  <th
                    onClick={() => handleSort('no')}
                    className="py-2.5 px-3 font-semibold border-r border-[#12569b] w-14 cursor-pointer whitespace-nowrap"
                  >
                    No.{renderSortIcon('no')}
                  </th>
                  <th
                    onClick={() => handleSort('name')}
                    className="py-2.5 px-3 font-semibold text-center border-r border-[#12569b] min-w-[220px] cursor-pointer whitespace-nowrap"
                  >
                    Nama Kota / Kabupaten{renderSortIcon('name')}
                  </th>
                  <th
                    onClick={() => handleSort('province')}
                    className="py-2.5 px-3 font-semibold text-center border-r border-[#12569b] min-w-[165px] cursor-pointer whitespace-nowrap"
                  >
                    Nama Provinsi{renderSortIcon('province')}
                  </th>
                  <th
                    onClick={() => handleSort('peminat')}
                    className="py-2.5 px-3 font-semibold text-right border-r border-[#12569b] w-[90px] cursor-pointer whitespace-nowrap"
                  >
                    Peminat{renderSortIcon('peminat')}
                  </th>
                  <th
                    onClick={() => handleSort('pendaftar')}
                    className="py-2.5 px-3 font-semibold text-right border-r border-[#12569b] w-[96px] cursor-pointer whitespace-nowrap"
                  >
                    Pendaftar{renderSortIcon('pendaftar')}
                  </th>
                  <th
                    onClick={() => handleSort('lulus')}
                    className="py-2.5 px-3 font-semibold text-right border-r border-[#12569b] w-[80px] cursor-pointer whitespace-nowrap"
                  >
                    Lulus{renderSortIcon('lulus')}
                  </th>
                  <th
                    onClick={() => handleSort('daftarUlang')}
                    className="py-2.5 px-3 font-semibold text-right border-r border-[#12569b] w-[108px] cursor-pointer whitespace-nowrap"
                  >
                    Daftar Ulang{renderSortIcon('daftarUlang')}
                  </th>
                  <th
                    onClick={() => handleSort('mahasiswa')}
                    className="py-2.5 px-3 font-semibold text-right w-[104px] cursor-pointer whitespace-nowrap"
                  >
                    Mahasiswa{renderSortIcon('mahasiswa')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-700">
                {isEmptyPeriode ? null : paginatedRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      Tidak ada data wilayah yang sesuai dengan pencarian.
                    </td>
                  </tr>
                ) : (
                  paginatedRows.map((row, idx) => (
                    <tr
                      key={`${row.name}-${row.province}`}
                      className="hover:bg-blue-50/40 transition-colors"
                    >
                      <td className="py-2.5 px-3 border-r border-gray-200 text-gray-600 tabular-nums">
                        {startIndex + idx + 1}
                      </td>
                      <td className="py-2.5 px-3 border-r border-gray-200 text-gray-700">
                        {row.name}
                      </td>
                      <td className="py-2.5 px-3 border-r border-gray-200 text-gray-700">
                        {row.province}
                      </td>
                      <td className="py-2.5 px-3 border-r border-gray-200 text-right tabular-nums">
                        {row.peminat.toLocaleString('en-US')}
                      </td>
                      <td className="py-2.5 px-3 border-r border-gray-200 text-right tabular-nums">
                        {row.pendaftar.toLocaleString('en-US')}
                      </td>
                      <td className="py-2.5 px-3 border-r border-gray-200 text-right tabular-nums">
                        {row.lulus.toLocaleString('en-US')}
                      </td>
                      <td className="py-2.5 px-3 border-r border-gray-200 text-right tabular-nums">
                        {row.daftarUlang.toLocaleString('en-US')}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {row.mahasiswa.toLocaleString('en-US')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination DataTable */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 text-[13px] text-gray-600">
            <div>
              {totalEntries === 0 ? (
                'Menampilkan 0 sampai 0 dari 0 entri'
              ) : (
                <>
                  Menampilkan {startIndex + 1} sampai{' '}
                  {Math.min(startIndex + pageSize, totalEntries)} dari {totalEntries} entri
                  {searchQuery.trim() && (
                    <span className="text-gray-400">
                      {' '}
                      (disaring dari {wilayahRows.length} total entri)
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center gap-1 select-none flex-wrap">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1.5 rounded text-[13px] text-gray-600 hover:bg-gray-100 disabled:text-gray-400 disabled:hover:bg-transparent disabled:cursor-default cursor-pointer"
              >
                Sebelumnya
              </button>

              {paginationItems.map((item, i) =>
                item === '...' ? (
                  <span key={`dots-${i}`} className="px-2 py-1 text-gray-500">
                    ...
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCurrentPage(item)}
                    className={`min-w-[30px] px-2.5 py-1 rounded text-[13px] cursor-pointer transition-colors ${
                      safePage === item
                        ? 'border border-gray-300 bg-gray-100 text-gray-900 font-semibold shadow-2xs'
                        : 'text-gray-600 hover:bg-gray-100 border border-transparent'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1.5 rounded text-[13px] text-gray-600 hover:bg-gray-100 disabled:text-gray-400 disabled:hover:bg-transparent disabled:cursor-default cursor-pointer"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ====== TAMPILAN MAPS ====== */
        <div>
          {/* Dropdown Tampilkan sebaran */}
          <div className="flex items-center gap-3 mb-4">
            <label htmlFor="sebaran-select" className="text-[13px] font-bold text-[#1b4f9c]">
              Tampilkan sebaran
            </label>
            <select
              id="sebaran-select"
              value={mapMetric}
              onChange={(e) => setMapMetric(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-[13px] text-gray-700 bg-white outline-none focus:border-blue-500 min-w-[140px] cursor-pointer shadow-2xs"
            >
              {METRIC_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Container Peta Choropleth Indonesia */}
          <div
            className={`relative w-full h-[520px] sm:h-[560px] bg-[#eef2f6] border border-gray-200 rounded overflow-hidden select-none ${
              zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
            }`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => {
              handleMouseUp();
              setHoveredCity(null);
            }}
          >
            {/* Kontrol Zoom Leaflet style (+ / -) */}
            <div className="absolute top-3 left-3 z-20 flex flex-col bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
              <button
                type="button"
                onClick={handleZoomIn}
                title="Perbesar peta"
                className="w-8 h-8 flex items-center justify-center text-gray-700 font-bold text-lg hover:bg-gray-100 border-b border-gray-200 cursor-pointer"
              >
                +
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                title="Perkecil peta"
                className="w-8 h-8 flex items-center justify-center text-gray-700 font-bold text-lg hover:bg-gray-100 cursor-pointer"
              >
                &minus;
              </button>
            </div>

            {zoom > 1 && (
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
                className="absolute top-3 left-14 z-20 px-2.5 py-1.5 rounded bg-white/95 border border-gray-300 text-[11.5px] font-medium text-gray-700 shadow-sm hover:bg-gray-50 cursor-pointer"
              >
                Reset Zoom
              </button>
            )}

            {/* SVG Peta Asia Tenggara & Choropleth Kota/Kabupaten Indonesia */}
            <svg
              viewBox="0 0 1000 540"
              className="w-full h-full transition-transform duration-150 ease-out"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              {/* Latar laut lembut */}
              <rect x="0" y="0" width="1000" height="540" fill="#eef2f6" />

              {/* Siluet daratan negara sekitar (Malaysia, Brunei, PNG, Australia, Filipina) */}
              {NEIGHBOR_LAND_PATHS.map((d, idx) => (
                <path
                  key={`neighbor-${idx}`}
                  d={d}
                  fill="#e4e8ee"
                  stroke="#d0d7e2"
                  strokeWidth="0.9"
                />
              ))}

              {/* Wilayah Provinsi Indonesia */}
              {INDONESIA_PROVINCE_POLYGONS.map((prov) => {
                const provVal = mapSummary.provinceTotals[prov.province] || 0;
                const baseFill = provVal > 0 ? '#f1f5fb' : '#f8fafc';
                return (
                  <path
                    key={prov.province}
                    d={prov.path}
                    fill={baseFill}
                    stroke="#cbd5e1"
                    strokeWidth="0.85"
                    strokeLinejoin="round"
                  />
                );
              })}

              {/* Sebaran Kota / Kabupaten diwarnai sesuai intensitas 5 tier legend */}
              {[...mapSummary.metricCities].reverse().map((city) => {
                const val = city[mapMetric];
                const { x, y } = projectGeo(city.lat, city.lon);
                const fill = getTierColor(val);
                const radius =
                  val >= 500
                    ? 5.8
                    : val >= 40
                      ? 4.7
                      : val >= 7
                        ? 3.8
                        : val >= 4
                          ? 3.2
                          : 2.6;

                return (
                  <circle
                    key={`${city.name}-${city.province}`}
                    cx={x}
                    cy={y}
                    r={radius / Math.sqrt(zoom)}
                    fill={fill}
                    fillOpacity={val > 0 ? 0.92 : 0.7}
                    stroke={val >= 7 ? '#091f4d' : '#94a3b8'}
                    strokeWidth={0.55 / Math.sqrt(zoom)}
                    className="cursor-pointer transition-opacity hover:opacity-100"
                    onMouseEnter={() => setHoveredCity(city)}
                  />
                );
              })}
            </svg>

            {/* Tooltip saat hover kota di peta */}
            {hoveredCity && (
              <div className="absolute top-3 right-3 z-30 bg-white/95 backdrop-blur-xs border border-gray-200 rounded-md shadow-lg px-3.5 py-2.5 text-[12px] pointer-events-none">
                <div className="font-bold text-gray-900">{hoveredCity.name}</div>
                <div className="text-[11px] text-gray-500 mb-1">{hoveredCity.province}</div>
                <div className="flex items-center justify-between gap-4 text-gray-700">
                  <span>{activeMetricLabel}:</span>
                  <strong className="text-[#004488] tabular-nums">
                    {hoveredCity[mapMetric].toLocaleString('id-ID')}
                  </strong>
                </div>
              </div>
            )}

            {/* Kartu Legend & 5 Teratas di Pojok Kiri Bawah (Persis Screenshot) */}
            {mapSummary.activeCount === 0 ? (
              <div className="absolute bottom-4 left-3 z-20 bg-white/95 backdrop-blur-xs border border-gray-200 rounded-md shadow-md px-4 py-3 w-[205px] text-[12px] text-gray-700">
                <div className="font-bold text-gray-900">Sebaran {activeMetricLabel}</div>
                <p className="text-[11px] text-gray-500 mt-1">
                  Belum ada data pada filter ini.
                </p>
              </div>
            ) : (
              <div className="absolute bottom-4 left-3 z-20 bg-white/95 backdrop-blur-xs border border-gray-200 rounded-md shadow-md p-3.5 w-[225px] text-[12px] text-gray-700">
                <div className="font-bold text-gray-900 mb-2">
                  Sebaran {activeMetricLabel}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-3 rounded-[2px] border border-gray-300 bg-[#dbeafe] shrink-0" />
                    <span>1</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-3 rounded-[2px] border border-gray-300 bg-[#93c5fd] shrink-0" />
                    <span>2</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-3 rounded-[2px] border border-gray-300 bg-[#3b82f6] shrink-0" />
                    <span>3</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-3 rounded-[2px] border border-gray-300 bg-[#1d4ed8] shrink-0" />
                    <span>4 - 6</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-3 rounded-[2px] border border-gray-300 bg-[#0f2e6b] shrink-0" />
                    <span>
                      {mapSummary.maxVal >= 7
                        ? `7 - ${mapSummary.maxVal.toLocaleString('id-ID')}`
                        : '7+'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-3 rounded-[2px] border border-gray-300 bg-[#f8fafc] shrink-0" />
                    <span>Tidak ada</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-500 mt-2.5 pt-2 border-t border-gray-100 leading-snug">
                  Total {mapSummary.totalValue.toLocaleString('id-ID')} dari{' '}
                  {mapSummary.activeCount} kota / kabupaten.
                </p>

                <div className="mt-2 pt-2 border-t border-gray-100">
                  <div className="font-bold text-gray-900 mb-1.5">5 Teratas</div>
                  <div className="space-y-1">
                    {mapSummary.top5.map((item, idx) => (
                      <div
                        key={item.name}
                        onMouseEnter={() => setHoveredCity(item)}
                        onMouseLeave={() => setHoveredCity(null)}
                        className="flex items-center justify-between gap-2 text-[11px] cursor-pointer hover:text-[#1b4f9c]"
                      >
                        <span className="truncate">
                          {idx + 1}. {item.name}
                        </span>
                        <span className="font-bold text-gray-900 tabular-nums shrink-0">
                          {item[mapMetric].toLocaleString('id-ID')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Atribusi Kanan Bawah ala Leaflet */}
            <div className="absolute bottom-0 right-0 z-20 bg-white/80 px-2 py-0.5 text-[10px] text-gray-600 rounded-tl">
              Peta Indonesia | Batas wilayah Indonesia: geoBoundaries / BPS · Natural Earth
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TabelWilayah;
