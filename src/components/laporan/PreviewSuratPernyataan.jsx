import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { getActivePrinterRole } from '../../data/laporanData';

/** Alamat: /admin/laporan/kelulusan/surat-pernyataan | Komponen UI: Pratinjau Surat Pernyataan Mahasiswa Baru SIAKAD (rep_pernyataan) */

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

const PreviewSuratPernyataan = ({ records = [], gunakanKop = true, onClose }) => {
  const content = (
    <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-900 animate-fadeIn flex flex-col justify-between">
      <div>
        {/* TOP BAR MODE TAMPILKAN */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3.5 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-20">
          <div className="text-[17px] text-slate-600 font-normal">
            Laporan Surat Pernyataan Mahasiswa Baru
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

        {/* DOKUMEN SURAT PERNYATAAN MAHASISWA BARU PERSIS SIAKAD */}
        <div className="px-4 sm:px-8 py-6 space-y-12">
          {records.length === 0 && (
            <div className="max-w-[780px] mx-auto bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-3 px-4 rounded-xs text-[13px] font-semibold">
              Tidak ada data yang ditemukan
            </div>
          )}
          {records.map((rec) => (
            <article
              key={rec.kode}
              className="max-w-[780px] mx-auto bg-white text-[12.5px] text-slate-900 leading-[1.65] print:break-after-page"
            >
              {/* KOP UIKA */}
              {gunakanKop && (
                <div className="mb-6">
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

              {/* JUDUL SURAT */}
              <div className="text-center mb-7">
                <h1 className="text-[21px] font-bold text-slate-900">
                  Surat Pernyataan Mahasiswa Baru
                </h1>
              </div>

              {/* ISI SURAT */}
              <div className="space-y-4">
                <p>Yang bertanda tangan dibawah ini saya :</p>

                <table className="w-full text-[12.5px]">
                  <tbody>
                    <tr>
                      <td className="w-[165px] py-0.5 align-top">Nama Lengkap</td>
                      <td className="w-[14px] py-0.5 align-top">:</td>
                      <td className="py-0.5 uppercase">{rec.nama}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Kode Pendaftar</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5 tabular-nums">{rec.kode}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Tempat, Tanggal Lahir</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5">{rec.ttl}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Alamat</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5 uppercase">{rec.alamat}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Program Studi</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5">{rec.prodiDisplay}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">Email</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5">{rec.email}</td>
                    </tr>
                    <tr>
                      <td className="py-0.5 align-top">No. Handphone</td>
                      <td className="py-0.5 align-top">:</td>
                      <td className="py-0.5 tabular-nums">{rec.noHp}</td>
                    </tr>
                  </tbody>
                </table>

                <p className="pt-1">Dengan ini saya menyatakan :</p>

                <ol className="list-decimal pl-5 space-y-1">
                  <li>
                    Bersedia mematuhi semua ketentuan administrasi sebagaimana yang ditentukan oleh
                    Universitas Ibn Khaldun
                  </li>
                  <li>
                    Bersedia mematuhi semua peraturan disiplin, tata tertib dan etika mahasiswa di
                    lingkungan Universitas Ibn Khaldun
                  </li>
                  <li>
                    Bersedia mematuhi segala ketentuan berkenaan dengan hak dan kewajiban sebagai
                    mahasiswa Universitas Ibn Khaldun
                  </li>
                  <li>Bersedia menjaga nama baik almamater Universitas Ibn Khaldun</li>
                </ol>

                <p className="pt-1">
                  Demikian surat pernyataan ini dibuat dengan sesungguhnya tanpa ada paksaan dari
                  pihak manapun, untuk dapat dipergunakan sebagaimana mestinya.
                </p>
              </div>

              {/* TANDA TANGAN YANG MENYATAKAN */}
              <div className="mt-8 flex justify-end pr-6 sm:pr-14">
                <div className="w-[220px] text-left text-[12.5px] leading-relaxed">
                  <div>Bogor, {rec.tanggalCetak}</div>
                  <div>yang Menyatakan,</div>
                  <div className="h-[78px]" />
                  <div className="font-bold uppercase">{rec.nama}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* WATERMARK KIRI BAWAH */}
      <div className="px-6 py-3 text-[9px] text-slate-500 font-mono">
        Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
        siakad.uika-bogor.ac.id/spmb/rep_pernyataan
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewSuratPernyataan;

