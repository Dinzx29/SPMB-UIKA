import React, { useState } from 'react';
import { PERIODE_PENDAFTARAN_DATA } from '../../../data/pengaturanData';

const PeriodePendaftaran = () => {
  const [dataList] = useState(PERIODE_PENDAFTARAN_DATA);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = dataList.filter(item => 
    item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.kode.includes(searchQuery)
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
          <span className="text-slate-700 font-semibold">Periode Pendaftaran</span>
        </div>

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <h1 className="text-[22px] font-bold text-slate-900 tracking-tight">
            Periode Pendaftaran
          </h1>
          <button
            type="button"
            onClick={() => alert('Fitur tambah periode siap digunakan')}
            className="bg-[#00a65a] hover:bg-[#008d4c] text-white px-3.5 py-2 rounded text-[13px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            <span>Tambah Periode</span>
          </button>
        </div>

        {/* CARD TABEL */}
        <div className="bg-white rounded-sm shadow-2xs border border-slate-200 border-t-4 border-t-[#0073b7] overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <span className="text-xs text-slate-500 font-medium">
              Total Periode: <strong className="text-slate-800">{filteredData.length}</strong>
            </span>
            <input
              type="text"
              placeholder="Cari Periode..."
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
                  <th className="py-3 px-4 w-[120px]">Kode</th>
                  <th className="py-3 px-4">Nama Periode</th>
                  <th className="py-3 px-4 w-[160px]">Tgl Buka</th>
                  <th className="py-3 px-4 w-[160px]">Tgl Tutup</th>
                  <th className="py-3 px-4 w-[120px] text-center">Pendaftar</th>
                  <th className="py-3 px-4 w-[100px] text-center">Status</th>
                  <th className="py-3 px-4 w-[100px] text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 text-center text-slate-500">{idx + 1}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">{item.kode}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">{item.nama}</td>
                    <td className="py-3 px-4 text-slate-600">{item.tglBuka}</td>
                    <td className="py-3 px-4 text-slate-600">{item.tglTutup}</td>
                    <td className="py-3 px-4 text-center font-bold text-sky-700">{item.jumlahPendaftar}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        item.status === 'Aktif' 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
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

export default PeriodePendaftaran;

