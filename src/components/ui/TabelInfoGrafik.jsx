import React, { useState, useMemo } from 'react';
import SearchableSelect from './SearchableSelect';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

// =========================================================================
// 🚨 DATA DUMMY BASELINE INFO GRAFIK (SELARAS DENGAN FUNNEL & PRODI UIKA)
// Total Default: Peminat = 2.991 | Pendaftar = 2.797 | Diterima Prodi = 2.364
// =========================================================================
const baseProdiHierarchy = [
  {
    id: "fkip",
    title: "Fakultas Keguruan Dan Ilmu Pendidikan",
    children: [
      {
        id: "fkip-1",
        title: "S1 - Pendidikan Vokasional Desain Fashion",
        jenjang: "S1 - Sarjana",
        peminat: [27, 5, 3],
        pendaftar: [26, 4, 3],
        diterima: [22, 3, 1],
      },
      {
        id: "fkip-2",
        title: "S1 - Pendidikan Matematika",
        jenjang: "S1 - Sarjana",
        peminat: [55, 9, 3],
        pendaftar: [51, 8, 3],
        diterima: [44, 5, 2],
      },
      {
        id: "fkip-3",
        title: "S1 - Teknologi Pendidikan",
        jenjang: "S1 - Sarjana",
        peminat: [50, 8, 3],
        pendaftar: [46, 7, 3],
        diterima: [39, 4, 2],
      },
      {
        id: "fkip-4",
        title: "S1 - Pendidikan Masyarakat",
        jenjang: "S1 - Sarjana",
        peminat: [36, 6, 3],
        pendaftar: [33, 5, 3],
        diterima: [29, 3, 1],
      },
      {
        id: "fkip-5",
        title: "Prof - Pendidikan Profesi Guru",
        jenjang: "Profesi",
        peminat: [582, 0, 0],
        pendaftar: [565, 0, 0],
        diterima: [535, 0, 0],
      },
      {
        id: "fkip-6",
        title: "S1 - Pendidikan Bahasa Inggris",
        jenjang: "S1 - Sarjana",
        peminat: [93, 10, 4],
        pendaftar: [85, 9, 4],
        diterima: [73, 6, 3],
      },
    ],
  },
  {
    id: "hukum",
    title: "Fakultas Hukum",
    children: [
      {
        id: "hukum-1",
        title: "S2 - Hukum Bisnis (S2)",
        jenjang: "S2 - Magister",
        peminat: [33, 3, 2],
        pendaftar: [30, 3, 2],
        diterima: [27, 2, 1],
      },
      {
        id: "hukum-2",
        title: "S1 - Ilmu Hukum",
        jenjang: "S1 - Sarjana",
        peminat: [121, 15, 7],
        pendaftar: [112, 15, 6],
        diterima: [96, 9, 4],
      },
    ],
  },
  {
    id: "feb",
    title: "Fakultas Ekonomi Dan Bisnis",
    children: [
      {
        id: "feb-1",
        title: "S1 - Manajemen",
        jenjang: "S1 - Sarjana",
        peminat: [212, 24, 10],
        pendaftar: [196, 22, 9],
        diterima: [166, 14, 5],
      },
      {
        id: "feb-2",
        title: "S1 - Bisnis Digital",
        jenjang: "S1 - Sarjana",
        peminat: [82, 12, 5],
        pendaftar: [76, 11, 5],
        diterima: [64, 7, 3],
      },
      {
        id: "feb-3",
        title: "S1 - Akuntansi",
        jenjang: "S1 - Sarjana",
        peminat: [100, 13, 6],
        pendaftar: [93, 12, 5],
        diterima: [79, 7, 3],
      },
      {
        id: "feb-4",
        title: "S1 - Perdagangan Internasional",
        jenjang: "S1 - Sarjana",
        peminat: [31, 4, 2],
        pendaftar: [28, 4, 2],
        diterima: [24, 3, 1],
      },
    ],
  },
  {
    id: "fai",
    title: "Fakultas Agama Islam",
    children: [
      {
        id: "fai-1",
        title: "S1 - Ekonomi Syariah",
        jenjang: "S1 - Sarjana",
        peminat: [74, 9, 4],
        pendaftar: [68, 9, 4],
        diterima: [57, 6, 2],
      },
      {
        id: "fai-2",
        title: "S1 - Manajemen Haji Dan Umroh",
        jenjang: "S1 - Sarjana",
        peminat: [41, 5, 3],
        pendaftar: [38, 5, 3],
        diterima: [32, 3, 1],
      },
      {
        id: "fai-3",
        title: "S1 - Bimbingan Dan Konseling Pendidikan Islam",
        jenjang: "S1 - Sarjana",
        peminat: [46, 6, 3],
        pendaftar: [43, 6, 3],
        diterima: [36, 4, 2],
      },
      {
        id: "fai-4",
        title: "S1 - Komunikasi Dan Penyiaran Islam",
        jenjang: "S1 - Sarjana",
        peminat: [70, 9, 3],
        pendaftar: [65, 8, 3],
        diterima: [54, 5, 2],
      },
      {
        id: "fai-5",
        title: "S1 - Hukum Keluarga Islam",
        jenjang: "S1 - Sarjana",
        peminat: [57, 7, 3],
        pendaftar: [52, 7, 3],
        diterima: [45, 4, 2],
      },
      {
        id: "fai-6",
        title: "S1 - Ilmu Al-Qur'an Dan Tafsir",
        jenjang: "S1 - Sarjana",
        peminat: [45, 5, 3],
        pendaftar: [41, 5, 3],
        diterima: [35, 3, 1],
      },
      {
        id: "fai-7",
        title: "S1 - Pendidikan Agama Islam",
        jenjang: "S1 - Sarjana",
        peminat: [105, 12, 5],
        pendaftar: [97, 11, 5],
        diterima: [83, 7, 3],
      },
      {
        id: "fai-8",
        title: "S1 - Pendidikan Guru Madrasah Ibtidaiyah",
        jenjang: "S1 - Sarjana",
        peminat: [55, 7, 3],
        pendaftar: [50, 6, 3],
        diterima: [43, 4, 2],
      },
    ],
  },
  {
    id: "fts",
    title: "Fakultas Teknik Dan Sains",
    children: [
      {
        id: "fts-1",
        title: "S1 - Teknik Elektro",
        jenjang: "S1 - Sarjana",
        peminat: [36, 4, 2],
        pendaftar: [33, 4, 2],
        diterima: [29, 3, 1],
      },
      {
        id: "fts-2",
        title: "S1 - Teknik Mesin",
        jenjang: "S1 - Sarjana",
        peminat: [63, 8, 3],
        pendaftar: [59, 7, 3],
        diterima: [49, 4, 2],
      },
      {
        id: "fts-3",
        title: "S1 - Teknik Sipil",
        jenjang: "S1 - Sarjana",
        peminat: [75, 9, 3],
        pendaftar: [70, 8, 3],
        diterima: [59, 5, 2],
      },
      {
        id: "fts-4",
        title: "S1 - Ilmu Lingkungan",
        jenjang: "S1 - Sarjana",
        peminat: [24, 3, 2],
        pendaftar: [22, 3, 2],
        diterima: [19, 2, 1],
      },
      {
        id: "fts-5",
        title: "S1 - Rekayasa Pertanian Dan Biosistem",
        jenjang: "S1 - Sarjana",
        peminat: [21, 3, 1],
        pendaftar: [19, 3, 1],
        diterima: [16, 2, 1],
      },
      {
        id: "fts-6",
        title: "S1 - Teknik Informatika",
        jenjang: "S1 - Sarjana",
        peminat: [116, 14, 6],
        pendaftar: [107, 13, 5],
        diterima: [91, 8, 3],
      },
      {
        id: "fts-7",
        title: "S1 - Sistem Informasi",
        jenjang: "S1 - Sarjana",
        peminat: [81, 9, 4],
        pendaftar: [74, 9, 4],
        diterima: [63, 5, 2],
      },
    ],
  },
  {
    id: "pascasarjana",
    title: "Sekolah Pascasarjana",
    children: [
      {
        id: "pasca-1",
        title: "S3 - Ekonomi Syariah (S3)",
        jenjang: "S3 - Doktor",
        peminat: [36, 3, 1],
        pendaftar: [33, 3, 1],
        diterima: [29, 2, 0],
      },
      {
        id: "pasca-2",
        title: "S2 - Ekonomi Syariah (S2)",
        jenjang: "S2 - Magister",
        peminat: [31, 3, 1],
        pendaftar: [29, 3, 1],
        diterima: [26, 2, 1],
      },
      {
        id: "pasca-3",
        title: "S2 - Manajemen (S2)",
        jenjang: "S2 - Magister",
        peminat: [39, 3, 2],
        pendaftar: [37, 3, 2],
        diterima: [33, 3, 1],
      },
      {
        id: "pasca-4",
        title: "S2 - Komunikasi Dan Penyiaran Islam (S2)",
        jenjang: "S2 - Magister",
        peminat: [22, 2, 1],
        pendaftar: [20, 2, 1],
        diterima: [18, 1, 1],
      },
      {
        id: "pasca-5",
        title: "S3 - Pendidikan Agama Islam (S3)",
        jenjang: "S3 - Doktor",
        peminat: [27, 2, 1],
        pendaftar: [25, 2, 1],
        diterima: [21, 1, 0],
      },
      {
        id: "pasca-6",
        title: "S2 - Teknologi Pendidikan (S2)",
        jenjang: "S2 - Magister",
        peminat: [24, 2, 1],
        pendaftar: [22, 2, 1],
        diterima: [19, 1, 1],
      },
      {
        id: "pasca-7",
        title: "S2 - Pendidikan Agama Islam (S2)",
        jenjang: "S2 - Magister",
        peminat: [27, 3, 1],
        pendaftar: [25, 3, 1],
        diterima: [22, 2, 1],
      },
    ],
  },
  {
    id: "fik",
    title: "Fakultas Ilmu Kesehatan",
    children: [
      {
        id: "fik-1",
        title: "S1 - Kesehatan Masyarakat",
        jenjang: "S1 - Sarjana",
        peminat: [58, 7, 3],
        pendaftar: [54, 6, 3],
        diterima: [47, 4, 2],
      },
      {
        id: "fik-2",
        title: "S1 - Gizi",
        jenjang: "S1 - Sarjana",
        peminat: [39, 4, 2],
        pendaftar: [36, 4, 2],
        diterima: [32, 3, 1],
      },
    ],
  },
];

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

const STAGE_KEY_MAP = {
  Peminat: 'peminat',
  Pendaftar: 'pendaftar',
  'Diterima Program Studi': 'diterima',
};

const getStringHash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

const TabelInfoGrafik = ({
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
}) => {
  const [expanded, setExpanded] = useState([
    'univ',
    'fkip',
    'hukum',
    'feb',
    'fai',
    'fts',
    'pascasarjana',
    'fik',
  ]);
  const [tahapan, setTahapan] = useState('Peminat');
  const [tampilan, setTampilan] = useState('Grafik');

  const opsiTahapan = ['Peminat', 'Pendaftar', 'Diterima Program Studi'];
  const opsiTampilan = ['Grafik', 'Tabel'];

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

  const subtitlePeriode = `Periode Akademik ${periode}`;

  const dataAktif = useMemo(() => {
    if (isEmptyPeriode) {
      return {
        id: 'univ',
        title: 'Universitas Ibn Khaldun',
        p1: 0,
        p2: 0,
        p3: 0,
        total: 0,
        children: [],
      };
    }

    const stageKey = STAGE_KEY_MAP[tahapan] || 'diterima';

    // Hitung faktor skala filter seperti PendaftarChart.jsx
    const yearMatch = periode.match(/\d{4}/);
    const yr = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    const isGenap = periode.toLowerCase().includes('genap');

    let scale = isDefaultState ? 1.0 : (YEAR_SCALE[yr] || 0.9) * (isGenap ? 0.87 : 1.0);
    if (!isDefaultState) {
      if (gelombang !== '-- Semua --') scale *= 0.48;
      if (jalur !== '-- Semua --') {
        const jalurShares = {
          'SELEKSI MANDIRI': 0.43,
          'PPG (Guru Tertentu)': 0.19,
          'BEASISWA KIP': 0.15,
          'Jalur Afirmasi 1': 0.07,
          'Jalur Prestasi': 0.04,
          'Jalur Tahfidz': 0.03,
          'Jalur Kerjasama': 0.025,
          'Beasiswa UIKA': 0.022,
          'Jalur RPL': 0.018,
          'Beasiswa BAZNAS': 0.015,
        };
        scale *= jalurShares[jalur] || 0.35;
      }
      if (jenisPendaftaran !== '-- Semua --') {
        const jenisShares = {
          'Peserta Didik Baru': 0.77,
          'PPG PGP/PLPG': 0.19,
          'RPL Perolehan SKS': 0.02,
          'RPL Transfer SKS': 0.02,
        };
        scale *= jenisShares[jenisPendaftaran] || 0.4;
      }
      if (sistemKuliah !== '-- Semua --') {
        const sistemShares = {
          Reguler: 0.87,
          Karyawan: 0.11,
          'Karyawan RPL YAPE': 0.02,
        };
        scale *= sistemShares[sistemKuliah] || 0.45;
      }
      if (pendidikanAsal !== '-- Semua --') {
        const pendShares = {
          'SMA / Sederajat': 0.71,
          SMK: 0.16,
          MA: 0.07,
          'Perguruan Tinggi': 0.04,
          'Paket C / Lainnya': 0.02,
        };
        scale *= pendShares[pendidikanAsal] || 0.4;
      }
    }

    const hash = getStringHash(
      `${periode}|${prodi}|${gelombang}|${jalur}|${jenisPendaftaran}|${sistemKuliah}|${jenjang}|${pendidikanAsal}`
    );

    const isFacFilter = prodi && prodi.startsWith('-- ') && prodi !== '-- Semua Unit / Program Studi --';
    const isProdiFilter = prodi && prodi.startsWith('--- ');
    const targetFacName = isFacFilter ? prodi.replace('-- ', '').trim().toLowerCase() : null;
    const targetProdiName = isProdiFilter ? prodi.replace('--- ', '').trim().toLowerCase() : null;

    const scaleTriple = (triple, idx) => {
      if (isDefaultState) {
        return { p1: triple[0], p2: triple[1], p3: triple[2] };
      }
      const jitter = 0.91 + (((hash + idx * 29) % 19) / 100);
      const calc = (v) => (v === 0 ? 0 : Math.max(0, Math.round(v * scale * jitter)));
      return {
        p1: calc(triple[0]),
        p2: calc(triple[1]),
        p3: calc(triple[2]),
      };
    };

    // Jika filter hanya menonaktifkan sub-prodi berdasarkan prodi/jenjang, jangan double-scale prodi
    const faculties = baseProdiHierarchy
      .filter((fac) => !targetFacName || fac.title.toLowerCase() === targetFacName)
      .map((fac, fIdx) => {
        const matchedChildren = fac.children
          .filter((item) => {
            if (targetProdiName && item.title.toLowerCase() !== targetProdiName) return false;
            if (jenjang !== '-- Semua --' && item.jenjang !== jenjang) return false;
            return true;
          })
          .map((item, cIdx) => {
            const scaled = scaleTriple(item[stageKey], fIdx * 10 + cIdx);
            const total = scaled.p1 + scaled.p2 + scaled.p3;
            return {
              id: item.id,
              title: item.title,
              p1: scaled.p1,
              p2: scaled.p2,
              p3: scaled.p3,
              total,
            };
          });

        const fp1 = matchedChildren.reduce((s, r) => s + r.p1, 0);
        const fp2 = matchedChildren.reduce((s, r) => s + r.p2, 0);
        const fp3 = matchedChildren.reduce((s, r) => s + r.p3, 0);
        return {
          id: fac.id,
          title: fac.title,
          p1: fp1,
          p2: fp2,
          p3: fp3,
          total: fp1 + fp2 + fp3,
          children: matchedChildren,
        };
      })
      .filter((fac) => fac.children.length > 0);

    const up1 = faculties.reduce((s, f) => s + f.p1, 0);
    const up2 = faculties.reduce((s, f) => s + f.p2, 0);
    const up3 = faculties.reduce((s, f) => s + f.p3, 0);

    return {
      id: 'univ',
      title: 'Universitas Ibn Khaldun',
      p1: up1,
      p2: up2,
      p3: up3,
      total: up1 + up2 + up3,
      children: faculties,
    };
  }, [
    tahapan,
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

  // Menyiapkan data untuk Bar Chart
  const dataGrafik = useMemo(() => {
    const rows = [];
    if (dataAktif?.children) {
      dataAktif.children.forEach((fakultas) => {
        fakultas.children?.forEach((item) => {
          rows.push({
            name: item.title,
            'Pilihan 1': item.p1,
            'Pilihan 2': item.p2,
            'Pilihan 3': item.p3,
            Total: item.total,
          });
        });
      });
    }
    return rows;
  }, [dataAktif]);

  const toggleExpand = (id) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chartHeight = Math.max(480, dataGrafik.length * 36 + 100);

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-gray-900">
            Info Grafik Penerimaan Mahasiswa Baru
          </h2>
          {!isEmptyPeriode && (
            <p className="text-[13px] text-gray-400 font-light mt-0.5">
              Sebaran pendaftar per fakultas dan program studi · {subtitlePeriode}
            </p>
          )}
        </div>

        {/* Filter Atas */}
        <div className="flex flex-wrap justify-end gap-4 relative z-20">
          <div className="flex flex-col gap-1 w-[250px]">
            <label className="text-[13px] font-bold text-[#0284c7]">Tahapan Pendaftaran</label>
            <SearchableSelect
              options={opsiTahapan}
              value={tahapan}
              onChange={setTahapan}
              placeholder="Pilih Tahapan..."
            />
          </div>
          <div className="flex flex-col gap-1 w-[200px]">
            <label className="text-[13px] font-bold text-[#0284c7]">Tampilkan Sebagai</label>
            <SearchableSelect
              options={opsiTampilan}
              value={tampilan}
              onChange={setTampilan}
              placeholder="Pilih Tampilan..."
            />
          </div>
        </div>
      </div>

      {/* LOGIKA TAMPILAN (Sembunyikan tabel & grafik saat periode belum memiliki data) */}
      {!isEmptyPeriode && (tampilan === 'Tabel' ? (
        // ====== TAMPILAN TABEL ======
        <div className="overflow-x-auto border border-gray-200 rounded-sm relative z-10 mt-2">
          <table className="w-full text-left text-[13px] text-gray-700 border-collapse">
            <thead>
              <tr className="bg-[#004488] text-white">
                <th className="px-4 py-3 font-semibold border-r border-[#0f579f] w-1/2">
                  Unit Kerja / Program Studi
                </th>
                <th className="px-4 py-3 font-semibold text-center border-r border-[#0f579f] w-[12%]">
                  Pilihan 1
                </th>
                <th className="px-4 py-3 font-semibold text-center border-r border-[#0f579f] w-[12%]">
                  Pilihan 2
                </th>
                <th className="px-4 py-3 font-semibold text-center border-r border-[#0f579f] w-[12%]">
                  Pilihan 3
                </th>
                <th className="px-4 py-3 font-semibold text-center w-[12%]">Total</th>
              </tr>
            </thead>
            <tbody>
              {!isEmptyPeriode && (
                <>
                  <tr className="bg-gray-100 font-bold text-gray-800 border-b border-gray-200">
                    <td
                      className="px-4 py-3 flex items-center gap-2 cursor-pointer"
                      onClick={() => toggleExpand(dataAktif.id)}
                    >
                      <span className="text-gray-500 text-[10px] w-4">
                        {expanded.includes(dataAktif.id) ? '▼' : '▶'}
                      </span>
                      {dataAktif.title}
                    </td>
                    <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                      {dataAktif.p1.toLocaleString('id-ID')}
                    </td>
                    <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                      {dataAktif.p2.toLocaleString('id-ID')}
                    </td>
                    <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                      {dataAktif.p3.toLocaleString('id-ID')}
                    </td>
                    <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                      {dataAktif.total.toLocaleString('id-ID')}
                    </td>
                  </tr>

                  {expanded.includes(dataAktif.id) &&
                    dataAktif.children.map((fakultas) => (
                  <React.Fragment key={fakultas.id}>
                    <tr className="bg-gray-50 font-bold text-gray-800 border-b border-gray-200">
                      <td
                        className="px-4 py-3 pl-10 flex items-center gap-2 cursor-pointer"
                        onClick={() => toggleExpand(fakultas.id)}
                      >
                        <span className="text-gray-500 text-[10px] w-4">
                          {expanded.includes(fakultas.id) ? '▼' : '▶'}
                        </span>
                        {fakultas.title}
                      </td>
                      <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                        {fakultas.p1.toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                        {fakultas.p2.toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                        {fakultas.p3.toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                        {fakultas.total.toLocaleString('id-ID')}
                      </td>
                    </tr>

                    {expanded.includes(fakultas.id) &&
                      fakultas.children.map((item) => (
                        <tr
                          key={item.id}
                          className="bg-white text-gray-600 border-b border-gray-100 hover:bg-gray-50"
                        >
                          <td className="px-4 py-3 pl-16">{item.title}</td>
                          <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                            {item.p1.toLocaleString('id-ID')}
                          </td>
                          <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                            {item.p2.toLocaleString('id-ID')}
                          </td>
                          <td className="px-4 py-3 text-center border-l border-gray-200 tabular-nums">
                            {item.p3.toLocaleString('id-ID')}
                          </td>
                          <td className="px-4 py-3 text-center border-l border-gray-200 font-semibold text-gray-800 tabular-nums">
                            {item.total.toLocaleString('id-ID')}
                          </td>
                        </tr>
                      ))}
                  </React.Fragment>
                ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        // ====== TAMPILAN GRAFIK ======
        <div
          className="w-full mt-2 relative z-10 border border-gray-200 rounded-sm p-4 bg-white"
          style={{ height: `${chartHeight}px` }}
        >
          <div className="flex justify-between items-center mb-4 px-4">
            <h3 className="text-[18px] font-semibold text-gray-800 mx-auto">
              {dataAktif.title} — {tahapan}
            </h3>
          </div>
          {isEmptyPeriode ? (
            <div className="h-[85%] flex items-center justify-center text-gray-400 text-[13px]">
              Belum ada data pendaftar pada {subtitlePeriode}.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="92%">
            <BarChart
              data={dataGrafik}
              layout="vertical"
              margin={{ top: 5, right: 45, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#e5e7eb" />
              <XAxis
                type="number"
                tickFormatter={(v) => v.toLocaleString('id-ID')}
                tick={{ fontSize: 12, fill: '#6b7280' }}
              />
              <YAxis
                dataKey="name"
                type="category"
                interval={0}
                tick={{ fontSize: 11.5, fill: '#374151' }}
                width={260}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value, name) => [`${Number(value).toLocaleString('id-ID')} orang`, name]}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 4px 10px -1px rgb(0 0 0 / 0.1)',
                }}
              />
              <Legend
                verticalAlign="top"
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '12px', paddingBottom: '12px' }}
              />

              <Bar dataKey="Pilihan 1" fill="#2563eb" barSize={14} radius={[0, 4, 4, 0]}>
                <LabelList
                  dataKey="Pilihan 1"
                  position="right"
                  formatter={(v) => (v > 0 ? v.toLocaleString('id-ID') : '')}
                  style={{ fontSize: '11px', fill: '#374151', fontWeight: 600 }}
                />
              </Bar>
              <Bar dataKey="Pilihan 2" fill="#2bb3f3" barSize={14} radius={[0, 4, 4, 0]} />
              <Bar dataKey="Pilihan 3" fill="#f59e0b" barSize={14} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
          )}
        </div>
      ))}
    </div>
  );
};

export default TabelInfoGrafik;
