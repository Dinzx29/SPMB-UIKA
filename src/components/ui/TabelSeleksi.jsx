import { useMemo } from 'react';

const baseSeleksiData = [
  {
    no: 1,
    name: "Hafalan (Penguasaan Hafalan Al-Qur'an 30 Juz)",
    jumlahPeserta: 39,
    belumNilai: 35,
    nilaiTerendah: 0.0,
    nilaiTertinggi: 80.0,
    nilaiRerata: 20.0,
  },
  {
    no: 2,
    name: "Kelancaran (Keterampilan dalam Membaca Al-Qur'an)",
    jumlahPeserta: 39,
    belumNilai: 38,
    nilaiTerendah: 75.0,
    nilaiTertinggi: 75.0,
    nilaiRerata: 75.0,
  },
  {
    no: 3,
    name: "Pemahaman Al-Qur'an",
    jumlahPeserta: 39,
    belumNilai: 38,
    nilaiTerendah: 75.0,
    nilaiTertinggi: 75.0,
    nilaiRerata: 75.0,
  },
  {
    no: 4,
    name: 'Wawancara',
    jumlahPeserta: 39,
    belumNilai: 39,
    nilaiTerendah: 0.0,
    nilaiTertinggi: 0.0,
    nilaiRerata: 0.0,
  },
  {
    no: 5,
    name: 'Tes Potensi Akademik',
    jumlahPeserta: 7,
    belumNilai: 7,
    nilaiTerendah: 0.0,
    nilaiTertinggi: 0.0,
    nilaiRerata: 0.0,
  },
  {
    no: 6,
    name: 'Seleksi Hafidz',
    jumlahPeserta: 3,
    belumNilai: 2,
    nilaiTerendah: 0.0,
    nilaiTertinggi: 0.0,
    nilaiRerata: 0.0,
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

const TabelSeleksi = ({
  periode = '2027 Genap',
  prodi = '-- Semua Unit / Program Studi --',
  gelombang = '-- Semua --',
  jalur = '-- Semua --',
  jenisPendaftaran = '-- Semua --',
  sistemKuliah = '-- Semua --',
  jenjang = '-- Semua --',
  pendidikanAsal = '-- Semua --',
}) => {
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

  const seleksiRows = useMemo(() => {
    if (isEmptyPeriode) {
      return [];
    }
    if (isDefaultState) {
      return baseSeleksiData;
    }

    const yearMatch = periode.match(/\d{4}/);
    const yr = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    let scale = (YEAR_SCALE[yr] || 0.9) * (periode.toLowerCase().includes('genap') ? 0.87 : 1.0);

    if (prodi && prodi !== '-- Semua Unit / Program Studi --') {
      scale *= prodi.startsWith('-- ') ? 0.42 : prodi.startsWith('--- ') ? 0.2 : 0.95;
    }
    if (gelombang !== '-- Semua --') scale *= 0.55;
    if (jalur !== '-- Semua --') scale *= jalur === 'Jalur Tahfidz' ? 1.35 : 0.5;
    if (jenisPendaftaran !== '-- Semua --') scale *= 0.65;
    if (sistemKuliah !== '-- Semua --') scale *= 0.7;
    if (jenjang !== '-- Semua --') scale *= 0.7;
    if (pendidikanAsal !== '-- Semua --') scale *= 0.6;

    return baseSeleksiData.map((row, idx) => {
      const jitter = 0.92 + ((idx * 13) % 17) / 100;
      const jumlahPeserta = Math.max(1, Math.round(row.jumlahPeserta * scale * jitter));
      const belumRatio = row.jumlahPeserta > 0 ? row.belumNilai / row.jumlahPeserta : 1;
      const belumNilai = Math.min(jumlahPeserta, Math.round(jumlahPeserta * belumRatio));
      return {
        ...row,
        jumlahPeserta,
        belumNilai,
      };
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

  return (
    <div className="w-full bg-white rounded-sm animate-fade-in">
      {/* Header Judul */}
      <div className="mb-5">
        <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900">
          Seleksi Penerimaan Mahasiswa Baru
        </h3>
      </div>

      {/* Tabel Seleksi */}
      <div className="w-full overflow-x-auto border-x border-t border-gray-200 border-b-2 border-b-[#004488]">
        <table className="w-full text-left border-collapse text-[13px] min-w-[780px]">
          <thead>
            <tr className="bg-[#004488] text-white">
              <th className="py-3 px-3.5 font-semibold border-r border-[#165ca3] w-14">No.</th>
              <th className="py-3 px-4 font-semibold text-center border-r border-[#165ca3] min-w-[300px]">
                Nama Seleksi
              </th>
              <th className="py-3 px-3.5 font-semibold text-center border-r border-[#165ca3] w-[115px] leading-snug">
                Jumlah Peserta
              </th>
              <th className="py-3 px-3.5 font-semibold text-center border-r border-[#165ca3] w-[145px] leading-snug">
                Peserta Belum
                <br />
                Memiliki Nilai
              </th>
              <th className="py-3 px-3.5 font-semibold text-center border-r border-[#165ca3] w-[105px] leading-snug">
                Nilai
                <br />
                Terendah
              </th>
              <th className="py-3 px-3.5 font-semibold text-center border-r border-[#165ca3] w-[105px] leading-snug">
                Nilai
                <br />
                Tertinggi
              </th>
              <th className="py-3 px-3.5 font-semibold text-center w-[100px] leading-snug">
                Nilai
                <br />
                Rerata
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-gray-700">
            {seleksiRows.length > 0 &&
              seleksiRows.map((row) => (
                <tr key={row.no} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3.5 border-r border-gray-200 text-gray-600 tabular-nums">
                    {row.no}
                  </td>
                  <td className="py-3 px-4 border-r border-gray-200 text-gray-700">{row.name}</td>
                  <td className="py-3 px-3.5 border-r border-gray-200 text-right tabular-nums">
                    {row.jumlahPeserta.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-3.5 border-r border-gray-200 text-right tabular-nums">
                    {row.belumNilai.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-3.5 border-r border-gray-200 text-right tabular-nums">
                    {row.nilaiTerendah.toFixed(2)}
                  </td>
                  <td className="py-3 px-3.5 border-r border-gray-200 text-right tabular-nums">
                    {row.nilaiTertinggi.toFixed(2)}
                  </td>
                  <td className="py-3 px-3.5 text-right tabular-nums">
                    {row.nilaiRerata.toFixed(2)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TabelSeleksi;

