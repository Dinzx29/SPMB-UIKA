import { useState, useMemo } from 'react';
import {
  basePerguruanTinggiData,
  baseProdiAsalData,
} from '../../data/perguruanTinggiData';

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

const TabelPerguruanTinggi = ({
  initialMode = 'pt',
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
}) => {
  const [mode, setMode] = useState(initialMode); // 'pt' | 'prodi'
  const [ptVisibleCount, setPtVisibleCount] = useState(10);
  const [prodiVisibleCount, setProdiVisibleCount] = useState(10);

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

  const { ptRows, prodiRows } = useMemo(() => {
    if (isEmptyPeriode) {
      return {
        ptRows: [],
        prodiRows: [],
      };
    }

    if (isDefaultState) {
      return {
        ptRows: basePerguruanTinggiData,
        prodiRows: baseProdiAsalData,
      };
    }

    const yearMatch = periode.match(/\d{4}/);
    const yr = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    let scale = (YEAR_SCALE[yr] || 0.9) * (periode.toLowerCase().includes('genap') ? 0.87 : 1.0);

    if (prodi && prodi !== '-- Semua Unit / Program Studi --') {
      scale *= prodi.startsWith('-- ') ? 0.45 : prodi.startsWith('--- ') ? 0.25 : 0.95;
    }
    if (gelombang !== '-- Semua --') scale *= 0.55;
    if (jalur !== '-- Semua --') scale *= jalur === 'PPG (Guru Tertentu)' ? 0.85 : 0.45;
    if (jenisPendaftaran !== '-- Semua --') scale *= 0.6;
    if (sistemKuliah !== '-- Semua --') scale *= sistemKuliah.startsWith('Karyawan') ? 0.85 : 0.65;
    if (jenjang !== '-- Semua --') scale *= 0.65;
    if (pendidikanAsal !== '-- Semua --') {
      scale *= pendidikanAsal === 'Perguruan Tinggi' ? 1.25 : 0.35;
    }

    const scaleRow = (row, idx) => {
      const jitter = 0.92 + ((idx * 13) % 17) / 100;
      const peminat = Math.max(row.peminat > 0 ? 1 : 0, Math.round(row.peminat * scale * jitter));
      const pendaftar = Math.min(
        peminat,
        Math.max(row.pendaftar > 0 ? 1 : 0, Math.round(row.pendaftar * scale * jitter))
      );
      const lulus =
        row.lulus === 0 ? 0 : Math.min(pendaftar, Math.round(row.lulus * scale * jitter));
      const daftarUlang =
        row.daftarUlang === 0
          ? 0
          : Math.min(lulus, Math.round(row.daftarUlang * scale * jitter));
      const mahasiswa =
        row.mahasiswa === 0
          ? 0
          : Math.min(daftarUlang, Math.round(row.mahasiswa * scale * jitter));
      return { ...row, peminat, pendaftar, lulus, daftarUlang, mahasiswa };
    };

    return {
      ptRows: basePerguruanTinggiData.map(scaleRow),
      prodiRows: baseProdiAsalData.map(scaleRow),
    };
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

  const activeRows = mode === 'pt' ? ptRows : prodiRows;
  const visibleCount = mode === 'pt' ? ptVisibleCount : prodiVisibleCount;
  const visibleRows = activeRows.slice(0, visibleCount);
  const hasMore = visibleCount < activeRows.length;

  const handleLoadMore = () => {
    if (mode === 'pt') {
      setPtVisibleCount((prev) => Math.min(ptRows.length, prev + 25));
    } else {
      setProdiVisibleCount((prev) => Math.min(prodiRows.length, prev + 25));
    }
  };

  return (
    <div className="w-full bg-white rounded-sm animate-fade-in">
      {/* Header Judul + Toggle [Perguruan Tinggi | Program Studi] */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900">
            Penerimaan Mahasiswa Baru Berdasarkan Perguruan Tinggi Asal
          </h3>
          <p className="text-[13px] text-gray-400 font-light mt-0.5">
            Pendaftar berlatar pendidikan tinggi · {subtitlePeriode}
          </p>
        </div>

        <div className="inline-flex items-center rounded-md border border-gray-200 bg-white overflow-hidden shadow-2xs self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setMode('pt')}
            className={`px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
              mode === 'pt'
                ? 'bg-[#2563eb] text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Perguruan Tinggi
          </button>
          <button
            type="button"
            onClick={() => setMode('prodi')}
            className={`px-3.5 py-1.5 text-[12.5px] font-semibold border-l border-gray-200 transition-colors cursor-pointer ${
              mode === 'prodi'
                ? 'bg-[#2563eb] text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Program Studi
          </button>
        </div>
      </div>

      {/* Tabel Data */}
      <div className="w-full overflow-x-auto border border-gray-200 rounded-sm">
        <table className="w-full text-left text-[13px] text-gray-700 border-collapse">
          <thead>
            <tr className="bg-[#004488] text-white">
              <th className="px-4 py-3 font-semibold border-r border-[#165ca3] w-14">No.</th>
              <th className="px-4 py-3 font-semibold border-r border-[#165ca3] min-w-[260px]">
                {mode === 'pt' ? 'Nama Perguruan Tinggi' : 'Program Studi Asal'}
              </th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[11%]">
                Peminat
              </th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[11%]">
                Pendaftar
              </th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[10%]">
                Lulus
              </th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[12%]">
                Daftar Ulang
              </th>
              <th className="px-4 py-3 font-semibold text-right w-[12%]">Mahasiswa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {visibleRows.length > 0 &&
              visibleRows.map((row, idx) => (
                <tr key={`${mode}-${row.name}`} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 border-r border-gray-200 text-gray-700 tabular-nums">
                    {idx + 1}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-gray-800">{row.name}</td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800 tabular-nums">
                    {row.peminat.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800 tabular-nums">
                    {row.pendaftar.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800 tabular-nums">
                    {row.lulus.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800 tabular-nums">
                    {row.daftarUlang.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-gray-800 tabular-nums">
                    {row.mahasiswa.toLocaleString('id-ID')}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Footer Pagination Info & Tombol Muat Lebih Banyak */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
        <p className="text-[12.5px] text-gray-500">
          Menampilkan <strong className="text-gray-800">{visibleRows.length}</strong> dari{' '}
          <strong className="text-gray-800">{activeRows.length}</strong> data
        </p>

        {hasMore && (
          <button
            type="button"
            onClick={handleLoadMore}
            className="px-3.5 py-1.5 rounded-sm border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-[12.5px] font-medium shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            Muat Lebih Banyak
          </button>
        )}
      </div>
    </div>
  );
};

export default TabelPerguruanTinggi;

