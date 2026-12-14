// src/components/ui/TabelFunnelBulanan.jsx
import React, { useState, useMemo } from 'react';
import SearchableSelect from './SearchableSelect';

// ============================================================
// 📍 DATA MASTER PROVINSI & KOTA DI INDONESIA (38 PROVINSI)
// ============================================================
const dataProvinsiKota = {
  "Aceh": ["Kota Banda Aceh", "Kota Langsa", "Kota Lhokseumawe", "Kota Sabang", "Kabupaten Aceh Besar"],
  "Sumatera Utara": ["Kota Medan", "Kota Binjai", "Kota Pematangsiantar", "Kota Tebing Tinggi", "Kabupaten Deli Serdang"],
  "Sumatera Barat": ["Kota Padang", "Kota Bukittinggi", "Kota Payakumbuh", "Kota Padang Panjang", "Kabupaten Agam"],
  "Riau": ["Kota Pekanbaru", "Kota Dumai", "Kabupaten Kampar", "Kabupaten Siak", "Kabupaten Bengkalis"],
  "Kepulauan Riau": ["Kota Batam", "Kota Tanjungpinang", "Kabupaten Bintan", "Kabupaten Karimun", "Kabupaten Natuna"],
  "Jambi": ["Kota Jambi", "Kota Sungai Penuh", "Kabupaten Muaro Jambi", "Kabupaten Batanghari"],
  "Sumatera Selatan": ["Kota Palembang", "Kota Prabumulih", "Kota Pagar Alam", "Kabupaten Ogan Komering Ilir"],
  "Bangka Belitung": ["Kota Pangkal Pinang", "Kabupaten Bangka", "Kabupaten Belitung", "Kabupaten Belitung Timur"],
  "Bengkulu": ["Kota Bengkulu", "Kabupaten Rejang Lebong", "Kabupaten Kepahiang"],
  "Lampung": ["Kota Bandar Lampung", "Kota Metro", "Kabupaten Lampung Selatan", "Kabupaten Lampung Tengah"],
  "Banten": ["Kota Tangerang", "Kota Tangerang Selatan", "Kota Serang", "Kota Cilegon", "Kabupaten Lebak", "Kabupaten Pandeglang"],
  "DKI Jakarta": ["Kota Jakarta Selatan", "Kota Jakarta Timur", "Kota Jakarta Pusat", "Kota Jakarta Barat", "Kota Jakarta Utara", "Kabupaten Kepulauan Seribu"],
  "Jawa Barat": ["Kota Bogor", "Kabupaten Bogor", "Kota Depok", "Kota Bekasi", "Kabupaten Bekasi", "Kota Bandung", "Kabupaten Bandung", "Kota Sukabumi", "Kabupaten Sukabumi", "Kabupaten Cianjur", "Kota Tasikmalaya"],
  "Jawa Tengah": ["Kota Semarang", "Kota Surakarta (Solo)", "Kota Magelang", "Kota Salatiga", "Kabupaten Banyumas", "Kabupaten Klaten", "Kabupaten Cilacap"],
  "DI Yogyakarta": ["Kota Yogyakarta", "Kabupaten Sleman", "Kabupaten Bantul", "Kabupaten Gunungkidul", "Kabupaten Kulon Progo"],
  "Jawa Timur": ["Kota Surabaya", "Kota Malang", "Kota Kediri", "Kota Blitar", "Kabupaten Sidoarjo", "Kabupaten Jember", "Kabupaten Banyuwangi"],
  "Bali": ["Kota Denpasar", "Kabupaten Badung", "Kabupaten Gianyar", "Kabupaten Tabanan", "Kabupaten Buleleng"],
  "Nusa Tenggara Barat": ["Kota Mataram", "Kota Bima", "Kabupaten Lombok Barat", "Kabupaten Lombok Tengah", "Kabupaten Sumbawa"],
  "Nusa Tenggara Timur": ["Kota Kupang", "Kabupaten Sikka", "Kabupaten Flores Timur", "Kabupaten Belu"],
  "Kalimantan Barat": ["Kota Pontianak", "Kota Singkawang", "Kabupaten Kubu Raya", "Kabupaten Mempawah"],
  "Kalimantan Tengah": ["Kota Palangka Raya", "Kabupaten Kotawaringin Timur", "Kabupaten Kapuas"],
  "Kalimantan Selatan": ["Kota Banjarmasin", "Kota Banjarbaru", "Kabupaten Banjar", "Kabupaten Tanah Laut"],
  "Kalimantan Timur": ["Kota Samarinda", "Kota Balikpapan", "Kota Bontang", "Kabupaten Kutai Kartanegara"],
  "Kalimantan Utara": ["Kota Tarakan", "Kabupaten Bulungan", "Kabupaten Nunukan"],
  "Sulawesi Utara": ["Kota Manado", "Kota Bitung", "Kota Tomohon", "Kabupaten Minahasa"],
  "Sulawesi Tengah": ["Kota Palu", "Kabupaten Donggala", "Kabupaten Poso"],
  "Sulawesi Selatan": ["Kota Makassar", "Kota Parepare", "Kota Palopo", "Kabupaten Gowa", "Kabupaten Maros"],
  "Sulawesi Tenggara": ["Kota Kendari", "Kota Baubau", "Kabupaten Konawe"],
  "Gorontalo": ["Kota Gorontalo", "Kabupaten Gorontalo", "Kabupaten Bone Bolango"],
  "Sulawesi Barat": ["Kota Mamuju", "Kabupaten Polewali Mandar", "Kabupaten Majene"],
  "Maluku": ["Kota Ambon", "Kota Tual", "Kabupaten Maluku Tengah"],
  "Maluku Utara": ["Kota Ternate", "Kota Tidore Kepulauan", "Kabupaten Halmahera Barat"],
  "Papua": ["Kota Jayapura", "Kabupaten Mimika", "Kabupaten Merauke"],
  "Papua Barat": ["Kota Sorong", "Kabupaten Manokwari", "Kabupaten Fakfak"],
  "Papua Selatan": ["Kabupaten Merauke", "Kabupaten Boven Digoel"],
  "Papua Tengah": ["Kabupaten Nabire", "Kabupaten Timika"],
  "Papua Pegunungan": ["Kabupaten Jayawijaya", "Kabupaten Lanny Jaya"],
  "Papua Barat Daya": ["Kota Sorong", "Kabupaten Raja Ampat", "Kabupaten Maybrat"]
};

const opsiProvinsi = ["-- Semua Provinsi --", ...Object.keys(dataProvinsiKota).sort()];

// ============================================================
// 📊 DATA FUNNEL BULANAN (SESUAI PERSIS SCREENSHOT SIAKAD UIKA)
// ============================================================
const initialDataBulanan = [
  {
    id: 'univ',
    title: 'Universitas Ibn Khaldun',
    isUniv: true,
    months: [1, 8, 58, 54, 50, 223, 368, 558, 1333, 189, 123, 24],
    total: 2989,
    children: [
      {
        id: 'fkip',
        title: 'Fakultas Keguruan dan Ilmu Pendidikan',
        isFaculty: true,
        months: [0, 1, 7, 8, 3, 21, 31, 45, 636, 11, 5, 9],
        total: 777,
        children: [
          { id: 'fkip-1', title: 'S1 - Pendidikan Vokasional Desain Fashion', months: [0, 1, 3, 2, 1, 7, 8, 4, 3, 1, 1, 0], total: 31 },
          { id: 'fkip-2', title: 'S1 - Pendidikan Matematika', months: [0, 0, 1, 0, 0, 0, 6, 4, 1, 1, 1, 1], total: 15 },
          { id: 'fkip-3', title: 'S1 - Teknologi Pendidikan', months: [0, 0, 0, 3, 0, 2, 4, 9, 9, 1, 2, 4], total: 34 },
          { id: 'fkip-4', title: 'S1 - Pendidikan Masyarakat', months: [0, 0, 0, 0, 0, 0, 5, 6, 15, 3, 1, 1], total: 31 },
          { id: 'fkip-5', title: 'Prof - Pendidikan Profesi Guru', months: [0, 0, 0, 0, 0, 0, 0, 5, 577, 0, 0, 2], total: 584 },
          { id: 'fkip-6', title: 'S1 - Pendidikan Bahasa Inggris', months: [0, 0, 3, 3, 2, 12, 8, 17, 31, 5, 0, 1], total: 82 }
        ]
      },
      {
        id: 'hukum',
        title: 'Fakultas Hukum',
        isFaculty: true,
        months: [0, 0, 4, 5, 3, 7, 16, 36, 36, 9, 35, 5],
        total: 156,
        children: [
          { id: 'hukum-1', title: 'S2 - Hukum Bisnis (S2)', months: [0, 0, 0, 0, 0, 0, 1, 2, 1, 1, 1, 1], total: 7 },
          { id: 'hukum-2', title: 'S1 - Ilmu Hukum', months: [0, 0, 4, 5, 3, 7, 15, 34, 35, 8, 34, 4], total: 149 }
        ]
      },
      {
        id: 'feb',
        title: 'Fakultas Ekonomi dan Bisnis',
        isFaculty: true,
        months: [1, 2, 12, 11, 10, 48, 80, 125, 180, 45, 28, 3],
        total: 545,
        children: [
          { id: 'feb-1', title: 'S1 - Manajemen', months: [1, 1, 5, 4, 4, 20, 35, 55, 75, 20, 12, 1], total: 233 },
          { id: 'feb-2', title: 'S1 - Bisnis Digital', months: [0, 1, 3, 3, 2, 12, 18, 28, 42, 10, 6, 1], total: 126 },
          { id: 'feb-3', title: 'S1 - Akuntansi', months: [0, 0, 3, 3, 3, 11, 18, 27, 45, 11, 7, 1], total: 129 },
          { id: 'feb-4', title: 'S1 - Perdagangan Internasional', months: [0, 0, 1, 1, 1, 5, 9, 15, 18, 4, 3, 0], total: 57 }
        ]
      },
      {
        id: 'fai',
        title: 'Fakultas Agama Islam',
        isFaculty: true,
        months: [0, 2, 11, 10, 12, 42, 75, 115, 150, 38, 24, 2],
        total: 481,
        children: [
          { id: 'fai-1', title: 'S1 - Ekonomi Syariah', months: [0, 1, 2, 2, 2, 8, 14, 22, 28, 7, 5, 0], total: 91 },
          { id: 'fai-2', title: 'S1 - Manajemen Haji Dan Umroh', months: [0, 0, 1, 1, 1, 4, 8, 12, 15, 4, 2, 0], total: 48 },
          { id: 'fai-3', title: 'S1 - Bimbingan Dan Konseling Pendidikan Islam', months: [0, 0, 1, 1, 2, 5, 9, 14, 18, 5, 3, 0], total: 58 },
          { id: 'fai-4', title: 'S1 - Komunikasi Dan Penyiaran Islam', months: [0, 0, 2, 2, 2, 7, 12, 19, 24, 6, 4, 1], total: 79 },
          { id: 'fai-5', title: 'S1 - Hukum Keluarga Islam', months: [0, 0, 1, 1, 1, 4, 7, 11, 15, 4, 2, 0], total: 46 },
          { id: 'fai-6', title: "S1 - Ilmu Al-Qur'an Dan Tafsir", months: [0, 0, 1, 1, 1, 4, 6, 10, 14, 3, 2, 0], total: 42 },
          { id: 'fai-7', title: 'S1 - Pendidikan Agama Islam', months: [0, 1, 2, 1, 2, 7, 13, 19, 25, 6, 4, 1], total: 81 },
          { id: 'fai-8', title: 'S1 - Pendidikan Guru Madrasah Ibtidaiyah', months: [0, 0, 1, 1, 1, 3, 6, 8, 11, 3, 2, 0], total: 36 }
        ]
      },
      {
        id: 'fts',
        title: 'Fakultas Teknik dan Sains',
        isFaculty: true,
        months: [0, 2, 14, 12, 13, 65, 92, 135, 175, 51, 18, 3],
        total: 580,
        children: [
          { id: 'fts-1', title: 'S1 - Teknik Elektro', months: [0, 0, 1, 1, 1, 7, 10, 14, 18, 5, 2, 0], total: 59 },
          { id: 'fts-2', title: 'S1 - Teknik Mesin', months: [0, 0, 2, 1, 2, 8, 11, 16, 21, 6, 2, 0], total: 69 },
          { id: 'fts-3', title: 'S1 - Teknik Sipil', months: [0, 0, 2, 2, 2, 10, 14, 20, 26, 8, 3, 1], total: 88 },
          { id: 'fts-4', title: 'S1 - Ilmu Lingkungan', months: [0, 0, 1, 1, 1, 4, 6, 9, 12, 3, 1, 0], total: 38 },
          { id: 'fts-5', title: 'S1 - Rekayasa Pertanian Dan Biosistem', months: [0, 0, 1, 1, 1, 4, 5, 8, 10, 3, 1, 0], total: 34 },
          { id: 'fts-6', title: 'S1 - Teknik Informatika', months: [0, 1, 4, 4, 4, 20, 28, 42, 54, 16, 6, 1], total: 180 },
          { id: 'fts-7', title: 'S1 - Sistem Informasi', months: [0, 1, 3, 2, 2, 12, 18, 26, 34, 10, 3, 1], total: 112 }
        ]
      },
      {
        id: 'pasca',
        title: 'Sekolah Pascasarjana',
        isFaculty: true,
        months: [0, 1, 4, 3, 4, 15, 30, 35, 45, 15, 5, 1],
        total: 158,
        children: [
          { id: 'pasca-1', title: 'S3 - Ekonomi Syariah (S3)', months: [0, 0, 1, 0, 0, 2, 4, 5, 6, 2, 1, 0], total: 21 },
          { id: 'pasca-2', title: 'S2 - Ekonomi Syariah (S2)', months: [0, 0, 1, 1, 1, 3, 6, 7, 9, 3, 1, 0], total: 32 },
          { id: 'pasca-3', title: 'S2 - Manajemen (S2)', months: [0, 0, 1, 1, 1, 3, 7, 8, 10, 3, 1, 0], total: 35 },
          { id: 'pasca-4', title: 'S2 - Komunikasi Dan Penyiaran Islam (S2)', months: [0, 0, 0, 0, 1, 2, 4, 5, 6, 2, 1, 0], total: 21 },
          { id: 'pasca-5', title: 'S3 - Pendidikan Agama Islam (S3)', months: [0, 0, 0, 0, 0, 1, 3, 3, 4, 1, 0, 0], total: 12 },
          { id: 'pasca-6', title: 'S2 - Teknologi Pendidikan (S2)', months: [0, 0, 0, 1, 0, 2, 3, 4, 5, 2, 1, 0], total: 18 },
          { id: 'pasca-7', title: 'S2 - Pendidikan Agama Islam (S2)', months: [0, 1, 1, 0, 1, 2, 3, 3, 5, 2, 0, 1], total: 19 }
        ]
      },
      {
        id: 'fik',
        title: 'Fakultas Ilmu Kesehatan',
        isFaculty: true,
        months: [0, 0, 6, 5, 5, 25, 44, 67, 111, 20, 8, 1],
        total: 292,
        children: [
          { id: 'fik-1', title: 'S1 - Kesehatan Masyarakat', months: [0, 0, 3, 2, 2, 12, 21, 32, 53, 10, 4, 0], total: 139 },
          { id: 'fik-2', title: 'S1 - Gizi', months: [0, 0, 3, 3, 3, 13, 23, 35, 58, 10, 4, 1], total: 153 }
        ]
      }
    ]
  }
];

// Helper pemberian warna heatmap sel tabel sesuai intensitas nilai
const getHeatmapColor = (value, isParent) => {
  if (isParent) return '';
  if (value === 0) return 'bg-[#fff5f5]/50';
  if (value > 100) return 'bg-[#a1d99b] text-gray-900 font-semibold';
  if (value >= 26) return 'bg-[#fed7aa] text-gray-900 font-medium';
  if (value >= 12) return 'bg-[#ffedd5] text-gray-900';
  return 'bg-[#fff5f5] text-gray-800';
};

const TabelFunnelBulanan = ({ periode = '2027 Genap' }) => {
  const isEmptyPeriode = periode.startsWith('2027');
  const [expanded, setExpanded] = useState(['univ', 'fkip', 'hukum', 'feb', 'fai', 'fts', 'pasca', 'fik']);

  // 🔥 STATE FILTER
  const [filterProvinsi, setFilterProvinsi] = useState('-- Semua Provinsi --');
  const [filterKota, setFilterKota] = useState('-- Semua Kota / Kabupaten ... --');

  const toggleExpand = (id) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // 🔥 LOGIKA CEK APAKAH PROVINSI SUDAH DIPILIH
  const isProvinsiSelected = filterProvinsi !== '-- Semua Provinsi --';

  // 🔥 OPSI KOTA BERDASARKAN PROVINSI
  const opsiKota = useMemo(() => {
    if (!isProvinsiSelected || !dataProvinsiKota[filterProvinsi]) {
      return ['-- Semua Kota / Kabupaten ... --'];
    }
    return ['-- Semua Kota / Kabupaten ... --', ...dataProvinsiKota[filterProvinsi]];
  }, [filterProvinsi, isProvinsiSelected]);

  return (
    <div className="w-full flex flex-col gap-5 font-sans">

      {/* HEADER JUDUL & FILTER DROPDOWN PROVINSI / KOTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-[20px] font-bold text-gray-900 tracking-tight">
            Jumlah Peminat Penerimaan Mahasiswa Baru Per Bulan
          </h3>
        </div>

        {/* Filter Provinsi & Kota di Kanan Atas */}
        <div className="flex flex-wrap items-end gap-3">
          {/* Dropdown Provinsi */}
          <div className="flex flex-col">
            <label className="text-[12px] font-semibold text-[#1b4f9c] mb-1">
              Provinsi
            </label>
            <div className="w-[200px]">
              <SearchableSelect
                options={opsiProvinsi}
                value={filterProvinsi}
                onChange={(val) => {
                  setFilterProvinsi(val);
                  // Reset kota jika provinsi diganti
                  setFilterKota('-- Semua Kota / Kabupaten ... --');
                }}
                placeholder="Pilih Provinsi..."
              />
            </div>
          </div>

          {/* Dropdown Kota (Disabled jika provinsi belum dipilih) */}
          <div className="flex flex-col">
            <label className={`text-[12px] font-semibold mb-1 ${isProvinsiSelected ? 'text-[#1b4f9c]' : 'text-gray-400'}`}>
              Kota / Kabupaten
            </label>
            <div className={`w-[230px] ${!isProvinsiSelected ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <div className={!isProvinsiSelected ? 'pointer-events-none' : ''}>
                <SearchableSelect
                  options={opsiKota}
                  value={filterKota}
                  onChange={setFilterKota}
                  placeholder="Pilih Kota / Kabupaten..."
                  disabled={!isProvinsiSelected}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABEL FUNNEL BULANAN (HEADER BIRU TUA PERSIS SCREENSHOT) */}
      <div className="w-full overflow-x-auto border border-gray-300 rounded shadow-xs bg-white">
        {isEmptyPeriode ? (
          <table className="w-full border-collapse text-[13px] text-gray-800">
            <thead>
              <tr className="bg-[#004b87] text-white text-center font-bold divide-x divide-white">
                <th className="py-3 px-4 text-center font-bold tracking-wide">
                  Unit Kerja / Program Studi
                </th>
                <th className="py-3 px-4 text-center font-bold tracking-wide w-[90px]">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {initialDataBulanan.map((univ) => {
                const isUnivOpen = expanded.includes(univ.id);
                return (
                  <React.Fragment key={univ.id}>
                    <tr className="bg-white hover:bg-gray-50/80 transition-colors font-bold text-gray-900 border-b border-gray-200">
                      <td
                        className="py-2.5 px-4 cursor-pointer select-none"
                        onClick={() => toggleExpand(univ.id)}
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-gray-600">
                            {isUnivOpen ? '▼' : '▶'}
                          </span>
                          <span>{univ.title}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-right border-l border-gray-200 text-gray-900 font-bold tabular-nums">
                        0
                      </td>
                    </tr>

                    {isUnivOpen &&
                      univ.children?.map((fakultas) => {
                        const isFakultasOpen = expanded.includes(fakultas.id);
                        return (
                          <React.Fragment key={fakultas.id}>
                            <tr className="bg-white hover:bg-gray-50/80 transition-colors font-bold text-gray-900 border-b border-gray-200">
                              <td
                                className="py-2.5 px-4 pl-8 cursor-pointer select-none"
                                onClick={() => toggleExpand(fakultas.id)}
                              >
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[10px] text-gray-600">
                                    {isFakultasOpen ? '▼' : '▶'}
                                  </span>
                                  <span>{fakultas.title}</span>
                                </div>
                              </td>
                              <td className="py-2.5 px-4 text-right border-l border-gray-200 text-gray-900 font-bold tabular-nums">
                                0
                              </td>
                            </tr>

                            {isFakultasOpen &&
                              fakultas.children?.map((prodi) => (
                                <tr
                                  key={prodi.id}
                                  className="hover:bg-gray-50/60 border-b border-gray-200 text-[12.5px]"
                                >
                                  <td className="py-2 px-4 pl-14 text-gray-700 bg-white">
                                    {prodi.title}
                                  </td>
                                  <td className="py-2 px-4 text-right border-l border-gray-200 font-bold text-gray-900 bg-white tabular-nums">
                                    0
                                  </td>
                                </tr>
                              ))}
                          </React.Fragment>
                        );
                      })}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table className="w-full min-w-[1100px] border-collapse text-[13px] text-gray-800">

          {/* HEADER 2 TINGKAT */}
          <thead>
            <tr className="bg-[#004b87] text-white text-center font-bold divide-x divide-white border-b border-white">
              <th rowSpan="2" className="py-3 px-4 text-center font-bold tracking-wide w-[360px] align-middle">
                Unit Kerja / Program Studi
              </th>
              <th colSpan="1" className="py-2 px-2 text-center text-[12px] font-bold tracking-wide">
                0202
              </th>
              <th colSpan="1" className="py-2 px-2 text-center text-[12px] font-bold tracking-wide">
                2025
              </th>
              <th colSpan="10" className="py-2 px-2 text-center text-[12px] font-bold tracking-wide">
                2026
              </th>
              <th rowSpan="2" className="py-3 px-3 text-center font-bold tracking-wide w-[70px] align-middle">
                Total
              </th>
            </tr>

            <tr className="bg-[#004b87] text-white text-center text-[12px] font-semibold divide-x divide-white">
              <th className="py-2 px-2 w-[48px]">Jul</th>
              <th className="py-2 px-2 w-[48px]">Des</th>
              <th className="py-2 px-2 w-[48px]">Jan</th>
              <th className="py-2 px-2 w-[48px]">Feb</th>
              <th className="py-2 px-2 w-[48px]">Mar</th>
              <th className="py-2 px-2 w-[48px]">Apr</th>
              <th className="py-2 px-2 w-[48px]">Mei</th>
              <th className="py-2 px-2 w-[48px]">Jun</th>
              <th className="py-2 px-2 w-[52px]">Jul</th>
              <th className="py-2 px-2 w-[48px]">Agu</th>
              <th className="py-2 px-2 w-[48px]">Sep</th>
              <th className="py-2 px-2 w-[48px]">Okt</th>
            </tr>
          </thead>

          {/* ISI DATA TABEL HIERARKIS */}
          <tbody className="divide-y divide-gray-200">
            {initialDataBulanan.map((univ) => {
              const isUnivOpen = expanded.includes(univ.id);

              return (
                <React.Fragment key={univ.id}>
                  <tr className="bg-white hover:bg-gray-50/80 transition-colors font-bold text-gray-900 border-b border-gray-200">
                    <td className="py-2.5 px-4 cursor-pointer select-none" onClick={() => toggleExpand(univ.id)}>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-600 transition-transform">
                          {isUnivOpen ? '▼' : '▶'}
                        </span>
                        <span>{univ.title}</span>
                      </div>
                    </td>
                    {univ.months.map((val, idx) => (
                      <td key={idx} className="py-2.5 px-2 text-center border-l border-gray-200 text-gray-900 font-bold">
                        {val.toLocaleString('id-ID')}
                      </td>
                    ))}
                    <td className="py-2.5 px-2 text-center border-l border-gray-200 text-gray-900 font-bold">
                      {univ.total.toLocaleString('id-ID')}
                    </td>
                  </tr>

                  {isUnivOpen && univ.children?.map((fakultas) => {
                    const isFakultasOpen = expanded.includes(fakultas.id);

                    return (
                      <React.Fragment key={fakultas.id}>
                        <tr className="bg-white hover:bg-gray-50/80 transition-colors font-bold text-gray-900 border-b border-gray-200">
                          <td
                            className="py-2.5 px-4 pl-8 cursor-pointer select-none"
                            onClick={() => toggleExpand(fakultas.id)}
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] text-gray-600">
                                {isFakultasOpen ? '▼' : '▶'}
                              </span>
                              <span>{fakultas.title}</span>
                            </div>
                          </td>
                          {fakultas.months.map((val, idx) => (
                            <td key={idx} className="py-2.5 px-2 text-center border-l border-gray-200 text-gray-900 font-bold">
                              {val.toLocaleString('id-ID')}
                            </td>
                          ))}
                          <td className="py-2.5 px-2 text-center border-l border-gray-200 text-gray-900 font-bold">
                            {fakultas.total.toLocaleString('id-ID')}
                          </td>
                        </tr>

                        {isFakultasOpen && fakultas.children?.map((prodi) => (
                          <tr key={prodi.id} className="hover:opacity-90 transition-opacity border-b border-gray-200 text-[12.5px]">
                            <td className="py-2 px-4 pl-14 text-gray-700 bg-white">
                              {prodi.title}
                            </td>
                            {prodi.months.map((val, idx) => (
                              <td
                                key={idx}
                                className={`py-2 px-2 text-center border-l border-gray-200 ${getHeatmapColor(val, false)}`}
                              >
                                {val}
                              </td>
                            ))}
                            <td className="py-2 px-2 text-center border-l border-gray-200 font-bold text-gray-900 bg-white">
                              {prodi.total}
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </tbody>
          </table>
        )}
      </div>

    </div>
  );
};

export default TabelFunnelBulanan;