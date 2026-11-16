import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const PIE_COLORS = [
  '#2563eb', // Royal Blue
  '#38bdf8', // Sky Blue
  '#f59e0b', // Amber Orange
  '#1e3a8a', // Navy Blue
  '#7dd3fc', // Light Sky
  '#fde047', // Soft Yellow
  '#60a5fa', // Periwinkle Blue
  '#0284c7', // Deep Cyan
  '#fbbf24', // Warm Amber
  '#93c5fd', // Pale Blue
];

const baseKuesionerData = [
  {
    id: 'q1',
    question: 'Apakah Anda juga mendaftar di Perguruan Tinggi Swasta lain?',
    answers: [
      { label: 'Tidak', count: 1022 },
      { label: 'Ya', count: 150 },
    ],
  },
  {
    id: 'q2',
    question:
      'Bagaimana tingkat kepuasan Anda terhadap layanan PMB Universitas Ibn Khaldun Bogor melalui WhatsApp',
    answers: [
      { label: 'Sangat Puas', count: 514 },
      { label: 'Puas', count: 510 },
      { label: 'Cukup Puas', count: 174 },
      { label: 'Tidak Puas', count: 6 },
    ],
  },
  {
    id: 'q3',
    question:
      'Bagaimana tingkat kepuasan Anda terhadap penggunaan Aplikasi PMB Universitas Ibn Khaldun Bogor',
    answers: [
      { label: 'Puas', count: 527 },
      { label: 'Sangat Puas', count: 512 },
      { label: 'Cukup Puas', count: 144 },
      { label: 'Tidak Puas', count: 2 },
    ],
  },
  {
    id: 'q4',
    question:
      'Melalui media sosial atau kegiatan apa Anda pertama kali mengetahui informasi tentang Penerimaan Mahasiswa Baru (PMB) Universitas Ibn Khaldun Bogor?',
    answers: [
      { label: 'Instagram', count: 475 },
      { label: 'Teman atau keluarga', count: 349 },
      { label: 'Lainnya', count: 298 },
      { label: 'Website resmi Universitas Ibn Khaldun Bogor', count: 289 },
      { label: 'TikTok', count: 133 },
      { label: 'Guru/BK sekolah', count: 56 },
      { label: 'Kegiatan promosi/event yang diadakan UIKA', count: 39 },
      { label: 'Stand atau kunjungan UIKA ke sekolah', count: 38 },
      { label: 'YouTube', count: 11 },
      { label: 'Facebook', count: 8 },
    ],
  },
  {
    id: 'q5',
    question:
      'Siapa yang paling berpengaruh dalam keputusan Anda untuk mendaftar ke Universitas Ibn Khaldun Bogor',
    answers: [
      { label: 'Orang Tua', count: 1063 },
      { label: 'Teman', count: 153 },
      { label: 'Guru', count: 99 },
      { label: 'Konsultan Pendidikan/Bimbel)', count: 31 },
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

const RADIAN = Math.PI / 180;

const renderOuterPercentLabel = ({ cx, cy, midAngle, outerRadius, percent, fill }) => {
  const pct = Math.round(percent * 100);
  if (pct < 2) return null;
  const radius = outerRadius + 18;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill={fill}
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      fontSize={11.5}
      fontWeight="600"
    >
      {pct}%
    </text>
  );
};

const CustomKuesionerTooltip = ({ active, payload, total }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  const value = item.value || 0;
  const pctStr = total > 0 ? ((value / total) * 100).toFixed(1).replace('.', ',') : '0,0';

  return (
    <div className="bg-[#111827] text-white px-3 py-2 rounded-md shadow-xl border border-gray-700/70 text-[12px] leading-snug pointer-events-none">
      <div className="text-gray-200 font-medium">{item.name}</div>
      <div className="font-bold text-white mt-0.5 tabular-nums">
        {value.toLocaleString('en-US')}{' '}
        <span className="font-normal text-gray-300">({pctStr}%)</span>
      </div>
    </div>
  );
};

const TabelKuesioner = ({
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

  const kuesionerQuestions = useMemo(() => {
    if (isEmptyPeriode) {
      return [];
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

    return baseKuesionerData.map((q, qIdx) => {
      const answers = q.answers.map((ans, aIdx) => {
        const jitter = isDefaultState ? 1 : 0.92 + (((qIdx * 11 + aIdx * 17) % 17) / 100);
        const count = isDefaultState
          ? ans.count
          : Math.max(ans.count > 0 ? 1 : 0, Math.round(ans.count * scale * jitter));
        return {
          ...ans,
          count,
          color: PIE_COLORS[aIdx % PIE_COLORS.length],
        };
      });
      const total = answers.reduce((sum, a) => sum + a.count, 0);
      return { ...q, answers, total };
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
          Hasil Kuesioner Penerimaan Mahasiswa Baru
        </h3>
      </div>

      {/* Tabel Hasil Kuesioner */}
      <div className="w-full overflow-x-auto border-x border-t border-gray-200 border-b-2 border-b-[#004488]">
        <table className="w-full text-left border-collapse text-[13px] min-w-[880px]">
          <thead>
            <tr className="bg-[#004488] text-white">
              <th className="py-3 px-4 font-semibold text-center border-r border-[#165ca3] w-[30%]">
                Pertanyaan
              </th>
              <th className="py-3 px-2 font-semibold text-center border-r border-[#165ca3] w-10">
                #
              </th>
              <th className="py-3 px-4 font-semibold text-center border-r border-[#165ca3] w-[20%]">
                Jawaban
              </th>
              <th className="py-3 px-3 font-semibold text-center border-r border-[#165ca3] w-[9%]">
                Jumlah
              </th>
              <th className="py-3 px-4 font-semibold text-center w-[37%]" />
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {kuesionerQuestions.length > 0 &&
              kuesionerQuestions.map((q) => {
                const spanRows = q.answers.length + 1;
                const chartHeight = Math.max(250, q.answers.length * 36 + 24);
                const pieData = q.answers.map((a) => ({
                  name: a.label,
                  value: a.count,
                  color: a.color,
                }));

                return (
                  <React.Fragment key={q.id}>
                    {q.answers.map((ans, aIdx) => (
                      <tr key={`${q.id}-${aIdx}`} className="bg-white">
                        {aIdx === 0 && (
                          <td
                            rowSpan={spanRows}
                            className="align-top p-3.5 font-bold text-gray-800 border-r border-b border-gray-200 leading-relaxed"
                          >
                            {q.question}
                          </td>
                        )}
                        <td className="py-2.5 px-2 text-center border-r border-b border-gray-200 text-gray-600 tabular-nums align-top">
                          {aIdx + 1}
                        </td>
                        <td className="py-2.5 px-3 border-r border-b border-gray-200 text-gray-700 align-top">
                          {ans.label}
                        </td>
                        <td className="py-2.5 px-3 text-right border-r border-b border-gray-200 text-gray-700 tabular-nums align-top">
                          {ans.count.toLocaleString('en-US')}
                        </td>
                        {aIdx === 0 && (
                          <td
                            rowSpan={spanRows}
                            className="align-middle p-2 border-b border-gray-200 bg-white"
                          >
                            <div style={{ height: `${chartHeight}px` }} className="w-full">
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart margin={{ top: 20, right: 32, bottom: 20, left: 32 }}>
                                  <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={92}
                                    startAngle={90}
                                    endAngle={-270}
                                    stroke="#ffffff"
                                    strokeWidth={1.5}
                                    label={renderOuterPercentLabel}
                                    labelLine={false}
                                  >
                                    {pieData.map((entry, cIdx) => (
                                      <Cell key={`cell-${q.id}-${cIdx}`} fill={entry.color} />
                                    ))}
                                  </Pie>
                                  <Tooltip content={<CustomKuesionerTooltip total={q.total} />} />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}

                    <tr className="bg-white">
                      <td
                        colSpan={2}
                        className="py-2.5 px-3 text-right font-bold text-gray-800 border-r border-b border-gray-200"
                      >
                        Total Responden
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-gray-900 border-r border-b border-gray-200 tabular-nums">
                        {q.total.toLocaleString('en-US')}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TabelKuesioner;

