import React, { useState } from 'react';
import { JADWAL_SELEKSI_DATA } from '../../../data/pengaturanData';

const JadwalSeleksi = () => {
  const [dataList] = useState(JADWAL_SELEKSI_DATA);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = dataList.filter(item => 
    item.gelombang.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.jalur.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans">
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 pt-4">
        
        {/* BREADCRUMB */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-slate-400">›</span>
          <span className="hover:text-slate-700 cursor-pointer">Pengaturan</span>
          <span className="text-slate-400">›</span>
          <span className="text-slate-700 font-semibold">Jadwal Seleksi</span>
        </div>

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <h1 className="text-[22px] font-bold text-slate-900 tracking-tight">
            Pengaturan Jadwal Gelombang & Seleksi
          </h1>
          <button
            type="button"
            onClick={() => alert('Fitur tambah jadwal siap')}
            className="bg-[#00a65a] hover:bg-[#008d4c] text-white px-3.5 py-2 rounded text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            <span>Tambah Jadwal</span>
          </button>
        </div>

        {/* CARD TABEL */}
        <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-4 border-t-[#0073b7] overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <span className="text-xs text-slate-500 font-medium">
              Total Jadwal Gelombang: <strong className="text-slate-800">{filteredData.length}</strong>
            </span>
            <input
              type="text"
              placeholder="Cari Gelombang / Jalur..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-700 outline-none focus:border-sky-500 w-64"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-200 text-slate-800 font-bold">
                  <th className="py-3 px-4 w-[60px] text-center">No</th>
                  <th className="py-3 px-4 w-[160px]">Gelombang</th>
                  <th className="py-3 px-4 w-[150px]">Jalur Seleksi</th>
                  <th className="py-3 px-4">Periode Pendaftaran</th>
                  <th className="py-3 px-4 w-[140px]">Tgl Ujian CBT</th>
                  <th className="py-3 px-4 w-[140px]">Pengumuman</th>
                  <th className="py-3 px-4 w-[120px] text-center">Status</th>
                  <th className="py-3 px-4 w-[90px] text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 text-center text-slate-500">{idx + 1}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{item.gelombang}</td>
                    <td className="py-3 px-4 text-slate-700">{item.jalur}</td>
                    <td className="py-3 px-4 text-slate-600">
                      {item.tglMulai} s.d. {item.tglSelesai}
                    </td>
                    <td className="py-3 px-4 text-slate-800 font-medium">{item.tglUjian}</td>
                    <td className="py-3 px-4 text-sky-700 font-bold">{item.tglPengumuman}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        item.status === 'Berlangsung'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-sky-700 hover:text-sky-900 text-xs font-semibold hover:underline">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default JadwalSeleksi;

