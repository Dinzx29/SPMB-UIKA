import { useState, useMemo } from 'react';

// =========================================================================
// 🚨 DATA DUMMY TABEL ASAL PERUSAHAAN & PRODI PENDAFTAR BEKERJA
// Selaras dengan Baris 7 di PendaftarChart.jsx & daftar Prodi UIKA
// =========================================================================
const basePerusahaanTableData = [
  { name: 'Swasta', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'Sekolah HighScope Indonesia Rancamaya', peminat: 3, pendaftar: 3, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'digitera agency', peminat: 2, pendaftar: 2, lulus: 1, daftarUlang: 0, mahasiswa: 0 },
  { name: 'freelance', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Guru', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Kementerian Keuangan', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Menjadi guru d pondok', peminat: 2, pendaftar: 2, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
  { name: 'Pesantren Daarul Uluum Kampus 2 Bogor', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Rumah quran umar bin khattab bogor', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'SDIT Abdurrahman bin Auf Islamic School Bogor', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'SDIT MADANI', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Sekolah Bunda Mulia', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Sekolah Global Mandiri Cibubur', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Sekolah Madania', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'Sekolah Tinggi Ekonomi Islam Abdussalam', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'RSUD Kota Bogor', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 1, mahasiswa: 1 },
  { name: 'Pemerintah Kabupaten Bogor', peminat: 2, pendaftar: 2, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'Bank Syariah Indonesia', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'SMPN 1 Cibinong', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'SMKN 1 Bojonggede', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'PT Telkom Indonesia', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'PT Astra International Tbk', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'SDIT Al-Yasmin Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'MAN 2 Kota Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 0, mahasiswa: 0 },
  { name: 'Kementerian Agama Kota Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'Pondok Pesantren Al-Falak', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'Universitas Ibn Khaldun Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'BPJS Kesehatan Cabang Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'Dinas Pendidikan Kabupaten Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'Klinik Insani Bogor', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
];

const baseProdiTableData = [
  { name: 'Prof - Pendidikan Profesi Guru', peminat: 543, pendaftar: 543, lulus: 530, daftarUlang: 530, mahasiswa: 530 },
  { name: 'S3 - Ekonomi Syariah (S3)', peminat: 26, pendaftar: 26, lulus: 19, daftarUlang: 19, mahasiswa: 19 },
  { name: 'S1 - Teknik Sipil', peminat: 21, pendaftar: 21, lulus: 18, daftarUlang: 18, mahasiswa: 17 },
  { name: 'S1 - Manajemen', peminat: 18, pendaftar: 18, lulus: 16, daftarUlang: 13, mahasiswa: 13 },
  { name: 'S1 - Ilmu Hukum', peminat: 17, pendaftar: 17, lulus: 15, daftarUlang: 12, mahasiswa: 12 },
  { name: 'S2 - Manajemen (S2)', peminat: 17, pendaftar: 17, lulus: 16, daftarUlang: 16, mahasiswa: 15 },
  { name: 'S1 - Teknik Mesin', peminat: 15, pendaftar: 15, lulus: 13, daftarUlang: 13, mahasiswa: 13 },
  { name: 'S1 - Akuntansi', peminat: 14, pendaftar: 14, lulus: 10, daftarUlang: 8, mahasiswa: 8 },
  { name: 'S3 - Pendidikan Agama Islam (S3)', peminat: 14, pendaftar: 14, lulus: 6, daftarUlang: 5, mahasiswa: 2 },
  { name: 'S1 - Pendidikan Agama Islam', peminat: 13, pendaftar: 13, lulus: 10, daftarUlang: 9, mahasiswa: 9 },
  { name: 'S2 - Pendidikan Agama Islam (S2)', peminat: 12, pendaftar: 12, lulus: 11, daftarUlang: 10, mahasiswa: 10 },
  { name: 'S1 - Teknik Informatika', peminat: 12, pendaftar: 12, lulus: 10, daftarUlang: 9, mahasiswa: 9 },
  { name: 'S2 - Ekonomi Syariah (S2)', peminat: 11, pendaftar: 11, lulus: 10, daftarUlang: 9, mahasiswa: 9 },
  { name: 'S1 - Komunikasi Dan Penyiaran Islam', peminat: 10, pendaftar: 10, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'S1 - Ekonomi Syariah', peminat: 9, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'S1 - Sistem Informasi', peminat: 9, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'S2 - Teknologi Pendidikan (S2)', peminat: 8, pendaftar: 8, lulus: 7, daftarUlang: 7, mahasiswa: 7 },
  { name: 'S1 - Hukum Keluarga Islam', peminat: 7, pendaftar: 7, lulus: 6, daftarUlang: 6, mahasiswa: 6 },
  { name: 'S2 - Hukum Bisnis (S2)', peminat: 7, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'S1 - Kesehatan Masyarakat', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'S1 - Bisnis Digital', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'S1 - Pendidikan Bahasa Inggris', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'S1 - Teknik Elektro', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'S2 - Komunikasi Dan Penyiaran Islam (S2)', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'S1 - Bimbingan Dan Konseling Pendidikan Islam', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'S1 - Pendidikan Guru Madrasah Ibtidaiyah', peminat: 3, pendaftar: 3, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'S1 - Manajemen Haji Dan Umroh', peminat: 3, pendaftar: 3, lulus: 3, daftarUlang: 2, mahasiswa: 2 },
  { name: 'S1 - Gizi', peminat: 3, pendaftar: 3, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'S1 - Pendidikan Matematika', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'S1 - Teknologi Pendidikan', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 2, mahasiswa: 2 },
  { name: 'S1 - Ilmu Al-Qur\'an Dan Tafsir', peminat: 2, pendaftar: 2, lulus: 2, daftarUlang: 1, mahasiswa: 1 },
  { name: 'S1 - Ilmu Lingkungan', peminat: 2, pendaftar: 2, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
  { name: 'S1 - Perdagangan Internasional', peminat: 1, pendaftar: 1, lulus: 1, daftarUlang: 1, mahasiswa: 1 },
];

const YEAR_SCALE = {
  2027: 1.0,
  2026: 0.88,
  2025: 1.24,
  2024: 1.11,
  2023: 0.94,
  2022: 0.81,
  2021: 0.72,
  2020: 0.64,
};

const TabelPerusahaan = ({
  initialMode = 'perusahaan',
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
}) => {
  const [mode, setMode] = useState(initialMode);
  const [perusahaanVisibleCount, setPerusahaanVisibleCount] = useState(15);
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

  const { perusahaanRows, prodiRows } = useMemo(() => {
    if (isEmptyPeriode) {
      return {
        perusahaanRows: [],
        prodiRows: [],
      };
    }

    if (isDefaultState) {
      return {
        perusahaanRows: basePerusahaanTableData,
        prodiRows: baseProdiTableData,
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
    if (sistemKuliah !== '-- Semua --') scale *= sistemKuliah.startsWith('Karyawan') ? 0.9 : 0.65;
    if (jenjang !== '-- Semua --') scale *= 0.65;
    if (pendidikanAsal !== '-- Semua --') scale *= 0.55;

    const scaleRow = (row, idx) => {
      const jitter = 0.92 + ((idx * 13) % 17) / 100;
      const peminat = Math.max(row.peminat > 0 ? 1 : 0, Math.round(row.peminat * scale * jitter));
      const pendaftar = Math.min(peminat, Math.max(row.pendaftar > 0 ? 1 : 0, Math.round(row.pendaftar * scale * jitter)));
      const lulus = row.lulus === 0 ? 0 : Math.min(pendaftar, Math.round(row.lulus * scale * jitter));
      const daftarUlang = row.daftarUlang === 0 ? 0 : Math.min(lulus, Math.round(row.daftarUlang * scale * jitter));
      const mahasiswa = row.mahasiswa === 0 ? 0 : Math.min(daftarUlang, Math.round(row.mahasiswa * scale * jitter));
      return { ...row, peminat, pendaftar, lulus, daftarUlang, mahasiswa };
    };

    const filteredProdi =
      prodi && prodi.startsWith('--- ')
        ? baseProdiTableData.filter((r) => r.name.toLowerCase() === prodi.replace('--- ', '').toLowerCase())
        : baseProdiTableData;

    return {
      perusahaanRows: basePerusahaanTableData.map(scaleRow),
      prodiRows: (filteredProdi.length > 0 ? filteredProdi : baseProdiTableData).map(scaleRow),
    };
  }, [isEmptyPeriode, isDefaultState, periode, prodi, gelombang, jalur, jenisPendaftaran, sistemKuliah, jenjang, pendidikanAsal]);

  const activeRows = mode === 'perusahaan' ? perusahaanRows : prodiRows;
  const visibleCount = mode === 'perusahaan' ? perusahaanVisibleCount : prodiVisibleCount;
  const visibleRows = activeRows.slice(0, visibleCount);
  const hasMore = visibleCount < activeRows.length;

  const handleLoadMore = () => {
    if (mode === 'perusahaan') {
      setPerusahaanVisibleCount((prev) => Math.min(perusahaanRows.length, prev + 15));
    } else {
      setProdiVisibleCount((prev) => Math.min(prodiRows.length, prev + 10));
    }
  };

  return (
    <div className="w-full bg-white rounded-xl border border-gray-200/90 p-5 sm:p-6 shadow-2xs animate-fade-in">
      {/* Header Judul & Toggle Perusahaan / Prodi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900 leading-snug">
            {mode === 'perusahaan'
              ? 'Asal Perusahaan Pendaftar'
              : 'Prodi Pilihan Pendaftar Berpengalaman Kerja'}
          </h3>
          <p className="text-[13px] text-gray-400 font-light mt-0.5">
            {mode === 'perusahaan'
              ? `Perusahaan atau instansi tempat pendaftar bekerja atau pernah bekerja · ${subtitlePeriode}`
              : `Prodi pilihan pertama pendaftar · ${subtitlePeriode}`}
          </p>
        </div>

        {/* Toggle Switch [Perusahaan | Prodi] persis gambar */}
        <div className="inline-flex items-center rounded-md border border-gray-200 bg-white overflow-hidden shadow-2xs self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setMode('perusahaan')}
            className={`px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${mode === 'perusahaan'
              ? 'bg-[#2563eb] text-white'
              : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
          >
            Perusahaan
          </button>
          <button
            type="button"
            onClick={() => setMode('prodi')}
            className={`px-3.5 py-1.5 text-[12.5px] font-semibold border-l border-gray-200 transition-colors cursor-pointer ${mode === 'prodi'
              ? 'bg-[#2563eb] text-white'
              : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
          >
            Prodi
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
                {mode === 'perusahaan' ? 'Nama Perusahaan' : 'Prodi Pilihan 1'}
              </th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[11%]">Peminat</th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[11%]">Pendaftar</th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[10%]">Lulus</th>
              <th className="px-4 py-3 font-semibold text-right border-r border-[#165ca3] w-[12%]">Daftar Ulang</th>
              <th className="px-4 py-3 font-semibold text-right w-[12%]">Mahasiswa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {visibleRows.length > 0 &&
              visibleRows.map((row, idx) => (
                <tr key={`${mode}-${row.name}`} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 border-r border-gray-200 text-gray-700">{idx + 1}</td>
                  <td className="px-4 py-3 border-r border-gray-200 text-gray-800">{row.name}</td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800">
                    {row.peminat.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800">
                    {row.pendaftar.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800">
                    {row.lulus.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 border-r border-gray-200 text-right font-medium text-gray-800">
                    {row.daftarUlang.toLocaleString('id-ID')}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-gray-800">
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

export default TabelPerusahaan;

