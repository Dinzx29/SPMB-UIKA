import { useState, useMemo } from 'react';
import { baseSekolahData } from '../../data/sekolahData';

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

const TabelSekolah = ({
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
}) => {
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'no', direction: 'asc' });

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

  // Hitung data sekolah dinamis sesuai periode & filter aktif di Dashboard
  const sekolahRows = useMemo(() => {
    if (isEmptyPeriode) {
      return [];
    }
    if (isDefaultState) {
      return baseSekolahData;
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

    return baseSekolahData
      .map((row, idx) => {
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
      })
      .filter((r) => r.peminat > 0);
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
    const indexed = sekolahRows.map((row, idx) => ({ ...row, originalRank: idx + 1 }));
    const filtered = q
      ? indexed.filter(
          (r) => r.name.toLowerCase().includes(q) || r.city.toLowerCase().includes(q)
        )
      : indexed;

    const { key, direction } = sortConfig;
    const sorted = [...filtered].sort((a, b) => {
      let cmp;
      if (key === 'no') {
        cmp = a.originalRank - b.originalRank;
      } else if (key === 'name' || key === 'city') {
        cmp = a[key].localeCompare(b[key]);
      } else {
        cmp = a[key] - b[key];
      }
      return direction === 'asc' ? cmp : -cmp;
    });

    return sorted;
  }, [sekolahRows, searchQuery, sortConfig]);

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

  // Pagination angka ala DataTables: 1 2 3 4 5 ... 99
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
      {/* Header Judul */}
      <div className="mb-5">
        <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900">
          Penerimaan Mahasiswa Baru Berdasarkan Sekolah
        </h3>
      </div>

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
          <label htmlFor="sekolah-search" className="text-gray-600">
            Cari:
          </label>
          <input
            id="sekolah-search"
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

      {/* Tabel Data Sekolah */}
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
                className="py-2.5 px-3 font-semibold text-center border-r border-[#12569b] min-w-[260px] cursor-pointer whitespace-nowrap"
              >
                Nama Sekolah{renderSortIcon('name')}
              </th>
              <th
                onClick={() => handleSort('city')}
                className="py-2.5 px-3 font-semibold text-center border-r border-[#12569b] min-w-[180px] cursor-pointer whitespace-nowrap"
              >
                Nama Kota / Kabupaten{renderSortIcon('city')}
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
                  Tidak ada data sekolah yang sesuai dengan pencarian.
                </td>
              </tr>
            ) : (
              paginatedRows.map((row, idx) => (
                <tr
                  key={`${row.name}-${row.city}`}
                  className="hover:bg-blue-50/40 transition-colors"
                >
                  <td className="py-2.5 px-3 border-r border-gray-200 text-gray-600 tabular-nums">
                    {startIndex + idx + 1}
                  </td>
                  <td className="py-2.5 px-3 border-r border-gray-200 text-gray-700">
                    {row.name}
                  </td>
                  <td className="py-2.5 px-3 border-r border-gray-200 text-gray-700">
                    {row.city}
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
                  (disaring dari {sekolahRows.length} total entri)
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
  );
};

export default TabelSekolah;

