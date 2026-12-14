import { createPortal } from 'react-dom';
import logoUika from '../../assets/img/logo.jpg';
import { getActivePrinterRole } from '../../data/laporanData';

/** Alamat: /admin/laporan/pendaftar/bukti-pendaftaran | Komponen UI: Cetak Bukti Pendaftaran SIAKAD (rep_cetakformulir) */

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

const PreviewBuktiPendaftaran = ({ records, gunakanKop, onClose }) => {
  const content = (
    <div className="fixed inset-0 z-[120] bg-white overflow-y-auto font-sans text-slate-800 animate-fadeIn flex flex-col justify-between">
      <div>
        {/* TOP BAR MODE TAMPILKAN */}
        <div className="bg-[#f5f6f8] border-b border-slate-200 px-6 sm:px-10 py-3 flex flex-wrap justify-between items-center gap-3 print:hidden sticky top-0 z-20">
          <div className="text-[17px] text-slate-600 font-normal">Bukti Pendaftar</div>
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

        {/* KARTU BUKTI PENDAFTARAN PERSIS GAMBAR 5 & 6 */}
        <div className="px-4 py-6 space-y-6">
          {records.length === 0 ? (
            <div className="max-w-[780px] mx-auto bg-white border border-slate-200 rounded-sm p-8">
              <div className="bg-[#fcf8e3] border border-[#faebcc] text-[#8a6d3b] text-center py-3 text-[13px] font-bold rounded-xs">
                Tidak ada data pendaftar yang ditemukan untuk parameter yang dipilih.
              </div>
            </div>
          ) : (
            records.map((rec) => (
              <div
                key={rec.idPendaftar}
                className="max-w-[780px] mx-auto bg-white border border-slate-200 rounded-sm p-6 sm:p-8 shadow-2xs print:shadow-none print:border-none"
              >
                {/* KOP HIJAU UNIVERSITAS IBN KHALDUN */}
                {gunakanKop && (
                  <div className="bg-[#5cb83a] px-4 py-3 flex items-center gap-3.5">
                    <div className="w-[62px] h-[62px] bg-white rounded-xs p-1 flex items-center justify-center shrink-0 shadow-2xs">
                      <img
                        src={logoUika}
                        alt="Logo UIKA"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-[17px] font-bold text-slate-900 leading-tight">
                        Universitas Ibn Khaldun
                      </div>
                      <div className="text-[11px] text-slate-900 mt-0.5">
                        Jl KH Sholeh Iskandar KM 2 Kedung Badak Bogor
                      </div>
                    </div>
                  </div>
                )}

                <h1 className="text-center text-[17px] font-bold text-slate-800 tracking-wide my-5">
                  BUKTI PENDAFTARAN
                </h1>

                {/* RINGKASAN ATAS DENGAN PROFIL DUMMY & 3 BARIS */}
                <div className="bg-[#f4f8fc] border border-[#e2ecf5] rounded-xs p-4 flex flex-col sm:flex-row gap-5 mb-6">
                  <div
                    className={`w-[114px] h-[144px] ${
                      rec.warna || 'bg-sky-700'
                    } border-2 border-white shadow-xs shrink-0 flex flex-col items-center justify-center text-white mx-auto sm:mx-0`}
                  >
                    <span className="text-[28px] font-bold tracking-wide">{rec.inisial}</span>
                    <span className="text-[9px] uppercase tracking-wider opacity-85 mt-1">
                      {rec.isFoto ? 'Foto Pendaftar' : 'Profil Pendaftar'}
                    </span>
                  </div>

                  <div className="flex-1 space-y-2.5 text-[12px]">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-2.5 border-b border-[#e2ecf5]">
                      <div>
                        <div className="text-[10px] text-slate-400">ID Pendaftar</div>
                        <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                          {rec.idPendaftar}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">PIN</div>
                        <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                          {rec.pin}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Tanggal Daftar</div>
                        <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                          {rec.tanggalDaftar}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Nama Lengkap</div>
                        <div className="font-medium text-slate-800 mt-0.5 uppercase">
                          {rec.namaLengkap}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-2.5 border-b border-[#e2ecf5]">
                      <div>
                        <div className="text-[10px] text-slate-400">Jalur Pendaftaran</div>
                        <div className="font-medium text-slate-800 mt-0.5">
                          {rec.jalurPendaftaran}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Gelombang</div>
                        <div className="font-medium text-slate-800 mt-0.5">{rec.gelombang}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Periode</div>
                        <div className="font-medium text-slate-800 mt-0.5">{rec.periode}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Sistem Kuliah</div>
                        <div className="font-medium text-slate-800 mt-0.5">
                          {rec.sistemKuliah}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div className="sm:col-span-3">
                        <div className="text-[10px] text-slate-400">Pilihan Program Studi 1</div>
                        <div className="font-medium text-slate-800 mt-0.5">
                          {rec.pilihanProdi1}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Prodi Diterima</div>
                        <div className="font-medium text-slate-800 mt-0.5">
                          {rec.prodiDiterima}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DATA CALON MAHASISWA */}
                <div className="mb-5">
                  <h2 className="text-[14px] font-bold text-slate-800 mb-3">
                    Data Calon Mahasiswa
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-3 text-[12px]">
                    <div>
                      <div className="text-[10px] text-slate-400">NIK / No. KTP</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.nik}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Agama</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.agama}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Alamat Sesuai KTP</div>
                      <div className="font-medium text-slate-800 mt-0.5 leading-snug">
                        {rec.alamatKtp}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400">Pekerjaan</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.pekerjaan}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Instansi Pekerjaan</div>
                      <div className="font-medium text-slate-800 mt-0.5">
                        {rec.instansiPekerjaan}
                      </div>
                    </div>
                    <div className="hidden sm:block" />

                    <div>
                      <div className="text-[10px] text-slate-400">Alamat Email</div>
                      <div className="font-medium text-slate-800 mt-0.5 break-all">
                        {rec.email}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Nomer Hp</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.noHp}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Nomer Telpon</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.noTelpon}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400">Tempat, Tanggal Lahir</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.ttl}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Jenis Kelamin</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.jenisKelamin}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 my-5" />

                {/* DATA ORANG TUA / WALI CALON MAHASISWA */}
                <div className="mb-5">
                  <h2 className="text-[14px] font-bold text-slate-800 mb-3">
                    Data Orang Tua / Wali Calon Mahasiswa
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[12px]">
                    <div>
                      <div className="text-[10px] text-slate-400">Nama Ibu</div>
                      <div className="font-medium text-slate-800 mt-0.5 uppercase">
                        {rec.namaIbu}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Nama Ayah</div>
                      <div className="font-medium text-slate-800 mt-0.5 uppercase">
                        {rec.namaAyah}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400">Alamat Ibu</div>
                      <div className="font-medium text-slate-800 mt-0.5 leading-snug">
                        {rec.alamatIbu}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Alamat Ayah</div>
                      <div className="font-medium text-slate-800 mt-0.5 leading-snug">
                        {rec.alamatAyah}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400">No. Telpon Ibu</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.noTelponIbu}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">No. Telpon Ayah</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.noTelponAyah}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400">Pekerjaan Ibu</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.pekerjaanIbu}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Pekerjaan Ayah</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.pekerjaanAyah}</div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400">Penghasilan Ibu</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.penghasilanIbu}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Penghasilan Ayah</div>
                      <div className="font-medium text-slate-800 mt-0.5">
                        {rec.penghasilanAyah}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 my-5" />

                {/* DATA SEKOLAH CALON MAHASISWA */}
                <div>
                  <h2 className="text-[14px] font-bold text-slate-800 mb-3">
                    Data Sekolah Calon Mahasiswa
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-3 text-[12px]">
                    <div>
                      <div className="text-[10px] text-slate-400">NISN</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.nisn}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Nama Sekolah</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.namaSekolah}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">NPSN</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.npsn}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Jurusan</div>
                      <div className="font-medium text-slate-800 mt-0.5">{rec.jurusan}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Tahun Lulus</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.tahunLulus}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Nilai Rata-rata</div>
                      <div className="font-medium text-slate-800 mt-0.5 tabular-nums">
                        {rec.nilaiRata}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* FOOTER WATERMARK PERSIS GAMBAR 5 & 6 */}
      <div className="px-4 sm:px-6 py-2.5 text-[9.5px] text-slate-600 font-mono">
        Dicetak oleh: {getActivePrinterRole()}, pada {getPrintTimestamp()} |
        siakad.uika-bogor.ac.id/spmb/rep_cetakformulir
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
};

export default PreviewBuktiPendaftaran;
