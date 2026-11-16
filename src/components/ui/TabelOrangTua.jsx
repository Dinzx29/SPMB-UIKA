import React, { useMemo } from 'react';

const baseAyahSections = [
  {
    id: 'penghasilan-ayah',
    title: 'Penghasilan Ayah',
    rows: [
      { label: 'Kurang dari/ Sama dengan 1.000.000', count: 944 },
      { label: '2.000.001 - 4.000.000', count: 572 },
      { label: '1.000.001 - 2.000.000', count: 565 },
      { label: '4.000.001 - 6.000.000', count: 326 },
      { label: 'Lebih dari 6.000.000', count: 213 },
      { label: 'Tidak Diisi', count: 2 },
    ],
  },
  {
    id: 'pekerjaan-ayah',
    title: 'Pekerjaan Ayah',
    rows: [
      { label: 'Wiraswasta', count: 528 },
      { label: 'Buruh Harian Lepas', count: 430 },
      { label: 'Tidak Bekerja', count: 418 },
      { label: 'Bekerja', count: 213 },
      { label: 'Petani', count: 202 },
      { label: 'Karyawan', count: 199 },
      { label: 'Pedagang', count: 136 },
      { label: 'PNS', count: 130 },
      { label: 'Pensiunan', count: 129 },
      { label: 'Guru', count: 104 },
      { label: 'Supir', count: 48 },
      { label: 'Nelayan', count: 18 },
      { label: 'Dosen', count: 16 },
      { label: 'TNI', count: 14 },
      { label: 'BUMN', count: 12 },
      { label: 'POLRI', count: 8 },
      { label: 'Belum Bekerja', count: 6 },
      { label: 'Tenaga Pengajar / Instruktur / Fasilitator', count: 5 },
      { label: 'Peneliti', count: 2 },
      { label: 'Pimpinan / Manajerial', count: 2 },
      { label: 'Ibu Rumah Tangga', count: 1 },
      { label: 'PNS (Tugas Belajar)', count: 1 },
    ],
  },
  {
    id: 'pendidikan-ayah',
    title: 'Pendidikan Ayah',
    rows: [
      { label: 'SMA/SMK Sederajat', count: 1070 },
      { label: 'Sekolah Dasar', count: 536 },
      { label: 'Strata 1', count: 364 },
      { label: 'SMP/ Sederajat', count: 307 },
      { label: 'Tidak Diisi', count: 129 },
      { label: 'Diploma 3', count: 87 },
      { label: 'Strata 2', count: 77 },
      { label: 'Diploma 1', count: 15 },
      { label: 'Strata 3', count: 15 },
      { label: 'Sarjana Terapan', count: 11 },
      { label: 'Diploma 2', count: 6 },
      { label: 'Profesi', count: 3 },
      { label: 'S2 Terapan', count: 1 },
      { label: 'Spesialis 2', count: 1 },
    ],
  },
];

const baseIbuSections = [
  {
    id: 'penghasilan-ibu',
    title: 'Penghasilan Ibu',
    rows: [
      { label: 'Kurang dari/ Sama dengan 1.000.000', count: 1919 },
      { label: '1.000.001 - 2.000.000', count: 302 },
      { label: '2.000.001 - 4.000.000', count: 245 },
      { label: '4.000.001 - 6.000.000', count: 113 },
      { label: 'Lebih dari 6.000.000', count: 42 },
      { label: 'Tidak Diisi', count: 7 },
    ],
  },
  {
    id: 'pekerjaan-ibu',
    title: 'Pekerjaan Ibu',
    rows: [
      { label: 'Ibu Rumah Tangga', count: 1639 },
      { label: 'Tidak Bekerja', count: 411 },
      { label: 'Guru', count: 144 },
      { label: 'PNS', count: 81 },
      { label: 'Bekerja', count: 71 },
      { label: 'Petani', count: 66 },
      { label: 'Wiraswasta', count: 56 },
      { label: 'Pedagang', count: 55 },
      { label: 'Pensiunan', count: 37 },
      { label: 'Karyawan', count: 33 },
      { label: 'Buruh Harian Lepas', count: 18 },
      { label: 'Dosen', count: 4 },
      { label: 'Belum Bekerja', count: 3 },
      { label: 'BUMN', count: 3 },
      { label: 'Tenaga Pengajar / Instruktur / Fasilitator', count: 3 },
      { label: 'Peneliti', count: 1 },
      { label: 'Pimpinan / Manajerial', count: 1 },
      { label: 'PNS (Tugas Belajar)', count: 1 },
      { label: 'TNI', count: 1 },
    ],
  },
  {
    id: 'pendidikan-ibu',
    title: 'Pendidikan Ibu',
    rows: [
      { label: 'SMA/SMK Sederajat', count: 940 },
      { label: 'Sekolah Dasar', count: 669 },
      { label: 'SMP/ Sederajat', count: 430 },
      { label: 'Strata 1', count: 321 },
      { label: 'Tidak Diisi', count: 97 },
      { label: 'Diploma 3', count: 84 },
      { label: 'Diploma 1', count: 31 },
      { label: 'Strata 2', count: 24 },
      { label: 'Diploma 2', count: 15 },
      { label: 'Sarjana Terapan', count: 8 },
      { label: 'Strata 3', count: 6 },
      { label: 'Profesi', count: 3 },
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

const ProfileColumnTable = ({ sections }) => (
  <div className="w-full overflow-x-auto border-x border-t border-gray-200 border-b-2 border-b-[#004488]">
    <table className="w-full text-left border-collapse text-[13px]">
      <thead>
        <tr className="bg-[#004488] text-white">
          <th className="py-3 px-3 font-semibold text-center border-r border-[#165ca3] w-[24%]">
            Pertanyaan
          </th>
          <th className="py-3 px-2 font-semibold text-center border-r border-[#165ca3] w-9">
            #
          </th>
          <th className="py-3 px-3 font-semibold text-center border-r border-[#165ca3]">
            Jawaban
          </th>
          <th className="py-3 px-3 font-semibold text-center border-r border-[#165ca3] w-[72px]">
            Jumlah
          </th>
          <th className="py-3 px-3 font-semibold text-center w-[66px]">(%)</th>
        </tr>
      </thead>
      <tbody className="text-gray-700">
        {sections.length > 0 &&
          sections.map((section) => (
            <React.Fragment key={section.id}>
              {section.rows.map((item, idx) => (
                <tr key={`${section.id}-${idx}`} className="bg-white hover:bg-slate-50/70">
                  {idx === 0 && (
                    <td
                      rowSpan={section.rows.length}
                      className="align-top py-3 px-3 font-bold text-gray-800 border-r border-b border-gray-200"
                    >
                      {section.title}
                    </td>
                  )}
                  <td className="py-2.5 px-2 text-center border-r border-b border-gray-200 text-gray-600 tabular-nums align-top">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-3 border-r border-b border-gray-200 text-gray-700 align-top">
                    {item.label}
                  </td>
                  <td className="py-2.5 px-3 text-right border-r border-b border-gray-200 text-gray-700 tabular-nums align-top">
                    {item.count.toLocaleString('en-US')}
                  </td>
                  <td className="py-2.5 px-3 text-right border-b border-gray-200 text-gray-700 tabular-nums align-top">
                    {item.pct.toFixed(2)}
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
      </tbody>
    </table>
  </div>
);

const TabelOrangTua = ({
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

  const { ayahSections, ibuSections } = useMemo(() => {
    if (isEmptyPeriode) {
      return { ayahSections: [], ibuSections: [] };
    }

    const yearMatch = periode.match(/\d{4}/);
    const yr = yearMatch ? parseInt(yearMatch[0], 10) : 2026;
    let scale = isDefaultState
      ? 1.0
      : (YEAR_SCALE[yr] || 0.9) * (periode.toLowerCase().includes('genap') ? 0.87 : 1.0);

    if (!isDefaultState) {
      if (prodi && prodi !== '-- Semua Unit / Program Studi --') {
        scale *= prodi.startsWith('-- ') ? 0.38 : prodi.startsWith('--- ') ? 0.16 : 0.95;
      }
      if (gelombang !== '-- Semua --') scale *= 0.48;
      if (jalur !== '-- Semua --') scale *= jalur === 'SELEKSI MANDIRI' ? 0.43 : 0.25;
      if (jenisPendaftaran !== '-- Semua --') scale *= 0.55;
      if (sistemKuliah !== '-- Semua --') scale *= 0.6;
      if (jenjang !== '-- Semua --') scale *= 0.65;
      if (pendidikanAsal !== '-- Semua --') scale *= 0.55;
    }

    const formatSections = (list, offset) =>
      list.map((sec, sIdx) => {
        const scaledRows = sec.rows.map((r, rIdx) => {
          const jitter = isDefaultState ? 1 : 0.92 + (((offset + sIdx * 13 + rIdx * 17) % 17) / 100);
          const count = isDefaultState
            ? r.count
            : Math.max(r.count >= 5 ? 1 : 0, Math.round(r.count * scale * jitter));
          return { ...r, count };
        });
        const total = scaledRows.reduce((s, r) => s + r.count, 0) || 1;
        return {
          ...sec,
          rows: scaledRows.map((r) => ({
            ...r,
            pct: (r.count / total) * 100,
          })),
        };
      });

    return {
      ayahSections: formatSections(baseAyahSections, 0),
      ibuSections: formatSections(baseIbuSections, 7),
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

  return (
    <div className="w-full bg-white rounded-sm animate-fade-in">
      {/* Header Judul */}
      <div className="mb-5">
        <h3 className="text-[17px] sm:text-[18px] font-bold text-gray-900">
          Sebaran Profil Orang Tua
        </h3>
      </div>

      {/* Dua Tabel Berdampingan: Ayah (Kiri) & Ibu (Kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <ProfileColumnTable sections={ayahSections} />
        <ProfileColumnTable sections={ibuSections} />
      </div>
    </div>
  );
};

export default TabelOrangTua;

