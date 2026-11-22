import { useState } from 'react';
import { createPortal } from 'react-dom';

const KUOTA_ROW_BG = {
  tersedia: 'bg-[#dff0d8]',
  cadangan: 'bg-[#fcf8e3]',
  melebihi: 'bg-[#f2dede]',
  sesuai: 'bg-white',
};

const KUOTA_LEGEND_ITEMS = [
  { key: 'tersedia', label: 'Kuota Tersedia', bgClass: 'bg-[#dff0d8]' },
  { key: 'cadangan', label: 'Terdapat Cadangan', bgClass: 'bg-[#fcf8e3]' },
  { key: 'melebihi', label: 'Melebihi Kuota', bgClass: 'bg-[#f2dede]' },
  { key: 'sesuai', label: 'Kuota Sesuai', bgClass: 'bg-white' },
];

/** Alamat: /admin/kelulusan/rekomendasi-prodi | Page: RekomendasiProdi.jsx | Modal Daftar Kuota / Daya Tampung Program Studi */
export const ModalDaftarKuotaProdi = ({
  isOpen,
  isAnimating,
  onClose,
  kuotaList,
}) => {
  const [activeLegend, setActiveLegend] = useState(null);

  if (!isOpen || typeof document === 'undefined') return null;

  const filteredKuota = activeLegend
    ? kuotaList.filter((item) => item.statusKuota === activeLegend)
    : kuotaList;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/55 backdrop-blur-[1px] ${
          isAnimating ? 'modal-backdrop-enter' : 'modal-backdrop-exit'
        }`}
      />

      <div
        className={`relative z-10 bg-white rounded-md shadow-2xl border border-gray-200 w-full max-w-[1140px] max-h-[88vh] flex flex-col overflow-hidden ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Putih */}
        <div className="px-6 pt-5 pb-4 flex items-center justify-between border-b border-slate-100 shrink-0">
          <h3 className="text-[19px] font-bold text-slate-900">
            Daftar Kuota / Daya Tampung Program Studi
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="text-[#1e3a8a] hover:text-[#1e40af] text-xl font-semibold leading-none cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        {/* Body Scrollable */}
        <div className="px-6 py-5 overflow-y-auto space-y-5">
          {/* Bar Legend 4 Status Kuota Persis Gambar SIAKAD */}
          <div className="flex justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-slate-200 border-b-2 border-b-[#004b87] overflow-hidden text-[13px] w-full max-w-[540px]">
              {KUOTA_LEGEND_ITEMS.map((item) => {
                const isActive = activeLegend === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveLegend(isActive ? null : item.key)}
                    title="Klik untuk memfilter status kuota"
                    className={`${item.bgClass} px-3 py-2.5 text-center text-slate-700 font-medium border-r last:border-r-0 border-slate-200 transition-all cursor-pointer leading-snug ${
                      isActive ? 'ring-2 ring-inset ring-[#004b87] font-bold' : 'hover:brightness-95'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tabel Daftar Kuota 13 Kolom */}
          <div className="overflow-x-auto border-b-2 border-[#004b87]">
            <table className="w-full text-left text-[12.5px] border-collapse min-w-[1040px]">
              <thead>
                <tr className="bg-[#004b87] text-white font-semibold">
                  <th className="py-3 px-2.5 text-center border-r border-white w-[42px]">No.</th>
                  <th className="py-3 px-3 text-center border-r border-white min-w-[185px]">Program Studi</th>
                  <th className="py-3 px-2.5 text-center border-r border-white w-[60px]">Grade</th>
                  <th className="py-2.5 px-2.5 text-center border-r border-white w-[80px] leading-snug">
                    Nilai<br />Terendah
                  </th>
                  <th className="py-2.5 px-2.5 text-center border-r border-white w-[80px] leading-snug">
                    Nilai<br />Tertinggi
                  </th>
                  <th className="py-2.5 px-2.5 text-center border-r border-white w-[70px] leading-snug">
                    Nilai<br />Rata-rata
                  </th>
                  <th className="py-2.5 px-2.5 text-center border-r border-white w-[78px] leading-snug">
                    Jumlah<br />Nilai<br />Lulus
                  </th>
                  <th className="py-2.5 px-2.5 text-center border-r border-white w-[85px] leading-snug">
                    Jumlah<br />Pendaftar
                  </th>
                  <th className="py-3 px-2.5 text-center border-r border-white w-[62px]">Kuota</th>
                  <th className="py-3 px-2.5 text-center border-r border-white w-[95px]">Rekomendasi</th>
                  <th className="py-3 px-2.5 text-center border-r border-white w-[72px]">Diterima</th>
                  <th className="py-3 px-2.5 text-center border-r border-white w-[78px]">Cadangan</th>
                  <th className="py-2.5 px-2.5 text-center w-[88px] leading-snug">
                    Cadangan<br />Disetujui
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredKuota.length > 0 ? (
                  filteredKuota.map((row, idx) => (
                    <tr
                      key={row.id}
                      className={`${KUOTA_ROW_BG[row.statusKuota] || 'bg-white'} text-slate-700`}
                    >
                      <td className="py-3 px-2.5 text-center align-top">{idx + 1}</td>
                      <td className="py-3 px-3 align-top leading-snug">{row.programStudi}</td>
                      <td className="py-3 px-2.5 text-center align-top">{row.grade}</td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.nilaiTerendah}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.nilaiTertinggi}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.nilaiRataRata}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.jumlahNilaiLulus}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.jumlahPendaftar}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">{row.kuota}</td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.rekomendasi}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.diterima}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.cadangan}
                      </td>
                      <td className="py-3 px-2.5 text-right align-top tabular-nums">
                        {row.cadanganDisetujui}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={13} className="py-4 text-center text-slate-500 bg-white">
                      Tidak ada data program studi untuk kategori kuota ini
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

/** Alamat: /admin/kelulusan/generate-mahasiswa | Modal Informasi / Konfirmasi SIAKAD */
export const ModalInformasiKelulusan = ({
  isOpen,
  isAnimating,
  mode = 'info',
  title = 'Informasi',
  message,
  onClose,
  onConfirm,
}) => {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-[1px] ${
          isAnimating ? 'modal-backdrop-enter' : 'modal-backdrop-exit'
        }`}
      />

      <div
        className={`relative z-10 bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-[380px] p-6 ${
          isAnimating ? 'modal-content-enter' : 'modal-content-exit'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-11 h-11 rounded-full bg-amber-100/80 flex items-center justify-center mb-4">
          <div className="w-8 h-8 rounded-full bg-[#f5b700] text-white flex items-center justify-center font-bold text-[15px]">
            i
          </div>
        </div>

        <h3 className="text-[17px] font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-[13.5px] text-slate-600 leading-relaxed mb-6">{message}</p>

        {mode === 'confirm' ? (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[13.5px] transition-colors cursor-pointer"
            >
              Batalkan
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="w-full py-2.5 rounded-md bg-[#2b529a] hover:bg-[#22427d] text-white font-semibold text-[13.5px] transition-colors cursor-pointer"
            >
              Ya, Yakin
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-md bg-[#2b529a] hover:bg-[#22427d] text-white font-semibold text-[13.5px] transition-colors cursor-pointer"
          >
            Ok
          </button>
        )}
      </div>
    </div>,
    document.body
  );
};

