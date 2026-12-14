import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { getActivePrinterRole } from '../../data/laporanData';

/** Alamat: /admin/laporan/kelulusan/loa | Komponen UI: Pratinjau Letter of Acceptance (LoA) SIAKAD (rep_loa) */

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

const PreviewLoa = ({ records = [], gunakanKop = true, onClose }) => {
  const content = (
    <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between">
      <div>
        {/* TOP BAR MODE TAMPILKAN */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-20">
          <div className="text-[17px] text-slate-600 font-normal">
            Laporan Letter of Acceptance (LoA)
          </div>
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* DOKUMEN SURAT LOA PERSIS GAMBAR 6 & 7 SIAKAD */}
        <div className="px-4 sm:px-8 py-6 space-y-12">
          {records.length === 0 && (
            <div className="max-w-[780px] mx-auto bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-3 px-4 rounded-xs text-[13px] font-semibold">
              Tidak ada data yang ditemukan
            </div>
          )}
          {records.map((rec) => (
            <article
              key={rec.kode}
              className="max-w-[780px] mx-auto bg-white text-[12px] text-slate-900 leading-[1.6] print:break-after-page"
            >
              {/* KOP UIKA */}
              {gunakanKop && (
                <div className="mb-5">
                  <div className="flex items-center gap-4 pb-3">
                    <img
                      src={logoUika}
                      alt="Logo Universitas Ibn Khaldun"
                      className="w-[82px] h-[82px] object-contain shrink-0 ml-2"
                    />
                    <div className="text-center flex-1 pr-10 sm:pr-20">
                      <h2 className="text-[20px] font-bold text-[#1e293b] tracking-wide uppercase">
                        UNIVERSITAS IBN KHALDUN BOGOR
                      </h2>
                      <p className="text-[12px] text-slate-700 mt-0.5">
                        Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
                      </p>
                      <p className="text-[11.5px] text-slate-700 mt-0.5">
                        Website :uika-bogor.ac.id/ e-Mail :mail@uika-bogor.ac.id / Telepon
                        :0251-8356884
                      </p>
                    </div>
                  </div>
                  <div className="border-t-[2px] border-b border-slate-500 h-[4px]" />
                </div>
              )}

              {/* JUDUL SURAT & NOMOR */}
              <div className="text-center mb-7">
                <h1 className="text-[16px] font-bold text-slate-900 underline underline-offset-4">
                  Letter of Acceptance (LoA)
                </h1>
                <div className="text-[11.5px] text-slate-700 mt-1.5 tabular-nums">
                  NO : {rec.kode}
                </div>
              </div>

              {/* ISI SURAT */}
              <div className="space-y-3">
                <p>
                  <strong className="font-bold">Perihal :</strong> Penerimaan Mahasiswa Baru Tahun
                  Akademik {rec.tahunAkademikLabel}
                </p>

                <div>
                  <div>Kepada Penerima.</div>
                  <div className="font-bold uppercase">{rec.nama}</div>
                </div>

                <p className="indent-10 text-justify">
                  Berdasarkan hasil seleksi penerimaan mahasiswa baru jalur {rec.jalur}{' '}
                  {rec.gelombang}, sistem kuliah {rec.sistemKuliah}, dengan hasil , Anda telah
                  dinyatakan <strong className="font-bold">LULUS</strong> sebagai mahasiswa baru
                  pada tahun akademik {rec.tahunAkademikLabel}. Dengan keterangan sebagai berikut:
                </p>

                <table className="w-full max-w-[540px] text-[12px] my-2">
                  <tbody>
                    <tr>
                      <td className="w-[115px] py-0.5 align-top">Nama</td>
                      <td className="w-[14px] py-0.5 align-top">:</td>
                      <td className="py-0.5 uppercase">{rec.nama}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Kode Pendaftar</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5 tabular-nums">{rec.kode}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Program Studi</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5">{rec.prodiDisplay}</td>
                    </tr>
                  </tbody>
                </table>

                {/* BAGIAN RINCIAN PEMBAYARAN — HANYA MUNCUL JIKA ADA DATA PEMBAYARAN */}
                {rec.hasPembayaran && rec.tagihanList.length > 0 && (
                  <div className="space-y-3 pt-1">
                    <p className="indent-10 text-justify">
                      Selanjutnya Saudara/i diwajibkan untuk melakukan proses daftar ulang yang akan
                      dilaksanakan pada tanggal{' '}
                      <strong className="font-bold">{rec.jadwalDaftarUlang}</strong>. Untuk
                      informasi lebih lanjut silahkan hubungi bagian Administrasi.
                    </p>

                    <p>
                      Berikut kami lampirkan rincian biaya kuliah. Apabila terdapat tagihan yang
                      belum lunas, harap diselesaikan sebelum jatuh tempo.
                    </p>

                    <div className="overflow-x-auto pt-1">
                      <table className="w-full border-collapse border border-slate-800 text-[11.5px]">
                        <thead>
                          <tr className="bg-white text-slate-900 font-bold text-center">
                            <th className="border border-slate-800 px-2.5 py-1.5">Tagihan</th>
                            <th className="border border-slate-800 px-2.5 py-1.5 w-[135px]">
                              Tanggal Jatuh Tempo
                            </th>
                            <th className="border border-slate-800 px-2.5 py-1.5 w-[115px]">
                              Nominal Tagihan
                            </th>
                            <th className="border border-slate-800 px-2.5 py-1.5 w-[100px]">
                              Nominal Potongan
                            </th>
                            <th className="border border-slate-800 px-2.5 py-1.5 w-[115px]">
                              Nominal Bayar
                            </th>
                            <th className="border border-slate-800 px-2.5 py-1.5 w-[110px]">
                              Status Pembayaran
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rec.tagihanList.map((row, idx) => (
                            <tr key={`${row.nama}-${idx}`}>
                              <td className="border border-slate-800 px-2.5 py-1 align-top">
                                {row.nama}
                              </td>
                              <td className="border border-slate-800 px-2.5 py-1 align-top">
                                {row.jatuhTempo}
                              </td>
                              <td className="border border-slate-800 px-2.5 py-1 text-right tabular-nums align-top">
                                {row.nominalTagihan}
                              </td>
                              <td className="border border-slate-800 px-2.5 py-1 text-right tabular-nums align-top">
                                {row.nominalPotongan}
                              </td>
                              <td className="border border-slate-800 px-2.5 py-1 text-right tabular-nums align-top">
                                {row.nominalBayar}
                              </td>
                              <td className="border border-slate-800 px-2.5 py-1 text-center align-top">
                                {row.status}
                              </td>
                            </tr>
                          ))}
                          <tr className="font-bold">
                            <td colSpan={4} className="border border-slate-800 px-2.5 py-1.5">
                              Total
                            </td>
                            <td className="border border-slate-800 px-2.5 py-1.5 text-right tabular-nums">
                              {rec.totalBayar}
                            </td>
                            <td className="border border-slate-800 px-2.5 py-1.5" />
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <p className="indent-10 text-justify pt-1">
                  Demikian surat ini, atas perhatian dan kerjasamanya kami ucapkan terima kasih atas
                  kepercayaan saudara/i dalam memilih Universitas Ibn Khaldun sebagai tempat
                  menuntut ilmu.
                </p>
              </div>

              {/* TANDA TANGAN WAKIL REKTOR BIDANG AKADEMIK */}
              <div className="mt-8 flex justify-end">
                <div className="text-right text-[12px] leading-snug">
                  <div>Bogor, {rec.tanggalCetak}</div>
                  <div>Wakil Rektor Bidang Akademik</div>
                  <div className="my-2 flex justify-end pr-4">
                    <svg
                      className="w-[120px] h-[46px] text-slate-800"
                      viewBox="0 0 180 65"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 44 C26 18, 42 12, 48 26 C52 36, 40 46, 32 42 C24 38, 38 22, 62 24 C74 25, 70 38, 78 36 C86 34, 92 22, 102 28 C108 32, 114 36, 126 30 C138 24, 152 16, 162 24 C150 32, 132 44, 118 52" />
                      <path d="M55 48 C82 44, 116 42, 148 45" strokeWidth="1.1" />
                    </svg>
                  </div>
                  <div className="font-normal">Prof.Dr Hj. Maemunah Sa&apos;diyah, S. Ag., M. Ag</div>
                  <div className="tabular-nums">NIDN. 0329116803</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* WATERMARK KIRI BAWAH */}
      <div className="px-6 py-3 text-[9px] text-slate-500 font-mono">
        Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
        siakad.uika-bogor.ac.id/spmb/rep_loa
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewLoa;

