import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { getActivePrinterRole } from '../../data/laporanData';

/** Alamat: /admin/laporan/seleksi/kartu-ujian | Komponen UI: Cetak Laporan Kartu Ujian SIAKAD (rep_kartuujian) */

const getPrintTimestamp = () => {
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())} WIB`;
};

const PreviewKartuUjian = ({ records, gunakanKop, onClose }) => {
  const content = (
    <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between">
      <div>
        {/* TOP BAR MODE TAMPILKAN */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-20">
          <div className="text-[17px] text-slate-600 font-normal">Laporan Kartu Ujian</div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 bg-[#005580] hover:bg-[#004466] text-white px-3.5 h-[34px] rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Kembali ke Daftar</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-[#5bc0de] hover:bg-[#46b8da] text-white px-3.5 h-[34px] rounded-[3px] text-[13px] font-medium transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* KARTU UJIAN 2 KOLOM PERSIS SIAKAD rep_kartuujian */}
        <div className="px-4 py-7 space-y-6">
          {records.length === 0 ? (
            <div className="max-w-[780px] mx-auto bg-white border border-slate-200 rounded-sm p-8">
              <div className="bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-3 text-[13px] font-bold rounded-xs">
                Tidak ada data pendaftar yang ditemukan.
              </div>
            </div>
          ) : (
            records.map((rec) => (
              <div
                key={rec.kode}
                className="max-w-[780px] mx-auto bg-white border border-slate-900 overflow-hidden"
              >
                {/* BARIS HEADER 2 KOLOM */}
                {gunakanKop && (
                  <div className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-900 bg-[#f4f6f9]">
                    <div className="px-4 py-3 text-center md:border-r border-slate-900">
                      <img
                        src={logoUika}
                        alt="Logo Universitas Ibn Khaldun"
                        className="w-[46px] h-[46px] object-contain mx-auto mb-1"
                      />
                      <div className="text-[11px] font-bold text-slate-900 uppercase leading-tight">
                        KARTU UJIAN MASUK PERGURUAN TINGGI
                      </div>
                      <div className="text-[11px] font-bold text-slate-900 uppercase leading-tight mt-0.5">
                        {rec.jalurHeader}
                      </div>
                      <div className="text-[11px] text-slate-800 uppercase leading-tight mt-0.5">
                        UNIVERSITAS IBN KHALDUN
                      </div>
                      <div className="text-[11px] text-slate-800 uppercase leading-tight mt-0.5">
                        KARTU TANDA PESERTA UJIAN
                      </div>
                    </div>

                    <div className="px-4 py-3 text-center border-t md:border-t-0 border-slate-900">
                      <img
                        src={logoUika}
                        alt="Logo Universitas Ibn Khaldun"
                        className="w-[46px] h-[46px] object-contain mx-auto mb-1"
                      />
                      <div className="text-[11px] font-bold text-slate-900 uppercase leading-tight">
                        UJIAN MASUK PERGURUAN TINGGI
                      </div>
                      <div className="text-[11px] font-bold text-slate-900 uppercase leading-tight mt-0.5">
                        {rec.jalurHeader}
                      </div>
                      <div className="text-[11px] text-slate-800 uppercase leading-tight mt-0.5">
                        UNIVERSITAS IBN KHALDUN
                      </div>
                      <div className="text-[11px] text-slate-800 uppercase leading-tight mt-0.5">
                        KARTU TANDA PESERTA UJIAN
                      </div>
                    </div>
                  </div>
                )}

                {/* BARIS ISI 2 KOLOM */}
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* KOLOM KIRI: KOTAK PROFIL DUMMY & BIODATA */}
                  <div className="p-3.5 md:border-r border-slate-900 flex items-start justify-center">
                    <div className="w-[235px] border border-slate-900 bg-white">
                      {/* Profil Avatar sesuai data dummy (konsisten dengan Pendaftar & DataPendaftar) */}
                      <div className="p-2 flex items-center justify-center border-b border-slate-900 bg-white">
                        <div
                          className={`w-[126px] h-[154px] ${
                            rec.warna || 'bg-sky-700'
                          } text-white flex flex-col items-center justify-center rounded-2xs shadow-2xs select-none`}
                        >
                          <span className="text-[40px] font-bold tracking-wider">
                            {rec.inisial}
                          </span>
                          <span className="text-[9px] uppercase tracking-widest opacity-85 mt-1">
                            {rec.isFoto ? 'Foto Pendaftar' : 'Profil Pendaftar'}
                          </span>
                        </div>
                      </div>

                      {/* Tabel Biodata 5 Baris */}
                      <table className="w-full border-collapse text-[11px] text-slate-900">
                        <tbody>
                          <tr className="border-b border-slate-900">
                            <td className="px-1.5 py-1 border-r border-slate-900 whitespace-nowrap">
                              Kode Pendaftar
                            </td>
                            <td className="px-1 py-1 text-center border-r border-slate-900 w-[14px]">
                              :
                            </td>
                            <td className="px-1.5 py-1 font-bold break-all">{rec.kode}</td>
                          </tr>
                          <tr className="border-b border-slate-900">
                            <td className="px-1.5 py-1 border-r border-slate-900 whitespace-nowrap">
                              Nama
                            </td>
                            <td className="px-1 py-1 text-center border-r border-slate-900">:</td>
                            <td className="px-1.5 py-1 break-words">{rec.nama}</td>
                          </tr>
                          <tr className="border-b border-slate-900">
                            <td className="px-1.5 py-1 border-r border-slate-900 whitespace-nowrap">
                              Jenis Kelamin
                            </td>
                            <td className="px-1 py-1 text-center border-r border-slate-900">:</td>
                            <td className="px-1.5 py-1">{rec.jenisKelamin}</td>
                          </tr>
                          <tr className="border-b border-slate-900">
                            <td className="px-1.5 py-1 border-r border-slate-900 whitespace-nowrap">
                              Tanggal Lahir
                            </td>
                            <td className="px-1 py-1 text-center border-r border-slate-900">:</td>
                            <td className="px-1.5 py-1">{rec.tanggalLahir}</td>
                          </tr>
                          <tr>
                            <td className="px-1.5 py-1 border-r border-slate-900 whitespace-nowrap">
                              Lokasi Ujian
                            </td>
                            <td className="px-1 py-1 text-center border-r border-slate-900">:</td>
                            <td className="px-1.5 py-1">{rec.lokasiUjian}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* KOLOM KANAN: JADWAL UJIAN & PILIHAN PRODI */}
                  <div className="p-4 border-t md:border-t-0 border-slate-900 text-[11.5px] text-slate-900">
                    <table className="w-full border-collapse border border-slate-900 mb-5">
                      <thead>
                        <tr className="bg-[#a6a6a6] text-slate-900 font-bold text-center">
                          <th colSpan={3} className="py-1.5 px-2 border border-slate-900">
                            Jadwal Ujian
                          </th>
                        </tr>
                        <tr className="bg-[#a6a6a6] text-slate-900 font-bold text-center">
                          <th className="py-1.5 px-2 border border-slate-900 w-[26%]">Tanggal</th>
                          <th className="py-1.5 px-2 border border-slate-900 w-[27%]">Ruang</th>
                          <th className="py-1.5 px-2 border border-slate-900">Materi Ujian</th>
                        </tr>
                      </thead>
                      {rec.jadwalList && rec.jadwalList.length > 0 && (
                        <tbody>
                          {rec.jadwalList.map((j, idx) => (
                            <tr key={idx} className="bg-white">
                              <td className="py-1.5 px-2 border border-slate-900 text-center">
                                {j.tanggal}
                              </td>
                              <td className="py-1.5 px-2 border border-slate-900 text-center">
                                {j.ruang}
                              </td>
                              <td className="py-1.5 px-2 border border-slate-900">{j.materi}</td>
                            </tr>
                          ))}
                        </tbody>
                      )}
                    </table>

                    <div className="space-y-1 leading-relaxed">
                      <div>Pilihan Prodi Ujian :</div>
                      {rec.prodiList.map((prodi, idx) => (
                        <div key={`${prodi}-${idx}`}>
                          Pilihan {idx + 1}: {prodi}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* WATERMARK KIRI BAWAH */}
      <div className="px-6 py-3 text-[9px] text-slate-500 font-mono">
        Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
        siakad.uika-bogor.ac.id/spmb/rep_kartuujian
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewKartuUjian;

