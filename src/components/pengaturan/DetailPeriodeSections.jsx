import { useState } from 'react';
import { INITIAL_KESIAPAN_DATA } from '../../data/kesiapanData';
import { useSistemKuliahOptions } from '../../hooks/useReferensi';

const SistemKuliahDetailSelect = ({ value, onChange }) => {
  const options = useSistemKuliahOptions();
  return (
    <select
      value={value}
      onChange={onChange}
      className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 bg-white outline-none focus:border-[#004b87]"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
};

/** Alamat: /admin/pengaturan/periode/detail | Page: DetailPeriodePendaftaran.jsx | Bagian: Detail & sub-tab periode */

const DetailRow = ({ label, value, isBool = false, boolValue = false }) => (
  <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0 text-[13px] gap-4">
    <span className="w-40 shrink-0 text-[#337ab7] font-semibold leading-snug">{label}</span>
    <span className="flex-1 text-gray-800 leading-snug break-words">
      {isBool ? (
        boolValue ? (
          <span className="text-emerald-600 font-bold text-[15px] leading-none" title="Ya">
            ✓
          </span>
        ) : (
          <span className="text-rose-500 font-bold text-[14px] leading-none" title="Tidak">
            ✕
          </span>
        )
      ) : (
        value || ''
      )}
    </span>
  </div>
);

export const DetailPeriodeSummaryBanner = ({ detail }) => (
  <div className="bg-[#edf5fc] border border-[#dceaf8] rounded-sm px-5 py-3.5 mb-5 text-[13px] grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
    <div className="space-y-1.5">
      <div className="flex items-start gap-4">
        <span className="w-32 shrink-0 text-[#337ab7] font-medium">Periode</span>
        <span className="flex-1 text-gray-800">{detail.periode}</span>
      </div>
      <div className="flex items-start gap-4">
        <span className="w-32 shrink-0 text-[#337ab7] font-medium">Jalur Pendaftaran</span>
        <span className="flex-1 text-gray-800">{detail.jalur}</span>
      </div>
      <div className="flex items-start gap-4">
        <span className="w-32 shrink-0 text-[#337ab7] font-medium">Tanggal Awal</span>
        <span className="flex-1 text-gray-800">{detail.tanggalMulai}</span>
      </div>
    </div>

    <div className="space-y-1.5">
      <div className="flex items-start gap-4">
        <span className="w-32 shrink-0 text-[#337ab7] font-medium">Gelombang</span>
        <span className="flex-1 text-gray-800">{detail.gelombang}</span>
      </div>
      <div className="flex items-start gap-4">
        <span className="w-32 shrink-0 text-[#337ab7] font-medium">Sistem Kuliah</span>
        <span className="flex-1 text-gray-800">{detail.sistemKuliah}</span>
      </div>
      <div className="flex items-start gap-4">
        <span className="w-32 shrink-0 text-[#337ab7] font-medium">Tanggal Akhir</span>
        <span className="flex-1 text-gray-800">{detail.tanggalAkhir}</span>
      </div>
    </div>
  </div>
);

export const DetailPeriodeDataTab = ({
  detail,
  setDetail,
  isEditing,
  activeSubTab,
  setActiveSubTab,
  onToast,
}) => (
  <div className="space-y-5">
    <div className="bg-[#fdf6e2] border border-[#f5e5b8] rounded-sm px-4 py-2.5 text-[12.5px] text-[#7a6432]">
      Anda belum menambahkan data <strong>brosur pendaftaran</strong> untuk periode{' '}
      <strong>{detail.periode}</strong> , segera unggah brosur{' '}
      <button
        type="button"
        onClick={() => {
          setActiveSubTab('Keterangan');
          onToast?.(`Silakan unggah brosur pada tab Keterangan untuk periode ${detail.periode}.`);
        }}
        className="font-bold text-[#614d20] hover:underline cursor-pointer"
      >
        DI SINI
      </button>
    </div>

    {!isEditing ? (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 text-[13px]">
        <div>
          <DetailRow label="Nama" value={detail.namaPeriode} />
          <DetailRow label="Periode" value={detail.periode} />
          <DetailRow label="Gelombang" value={detail.gelombang} />
          <DetailRow label="Jalur" value={detail.jalur} />
          <DetailRow label="Sistem Kuliah" value={detail.sistemKuliah} />
        </div>
        <div>
          <DetailRow label="Jenis Pendaftaran" value={detail.jenisPendaftaran} />
          <DetailRow label="Jenjang Pendidikan" value={detail.jenjangPendidikan} />
          <DetailRow label="Proses Seleksi" value={detail.prosesSeleksi} />
          <DetailRow label="Status" value={detail.status} />
        </div>
      </div>
    ) : (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-3 text-[13px]">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Nama</label>
            <input
              type="text"
              value={detail.namaPeriode}
              onChange={(e) => setDetail((p) => ({ ...p, namaPeriode: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 outline-none focus:border-[#004b87]"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Periode</label>
            <input
              type="text"
              value={detail.periode}
              onChange={(e) => setDetail((p) => ({ ...p, periode: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 outline-none focus:border-[#004b87]"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Gelombang</label>
            <input
              type="text"
              value={detail.gelombang}
              onChange={(e) => setDetail((p) => ({ ...p, gelombang: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 outline-none focus:border-[#004b87]"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Jalur</label>
            <input
              type="text"
              value={detail.jalur}
              onChange={(e) => setDetail((p) => ({ ...p, jalur: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 outline-none focus:border-[#004b87]"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Sistem Kuliah</label>
            <SistemKuliahDetailSelect
              value={detail.sistemKuliah}
              onChange={(e) => setDetail((p) => ({ ...p, sistemKuliah: e.target.value }))}
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Jenis Pendaftaran</label>
            <input
              type="text"
              value={detail.jenisPendaftaran}
              onChange={(e) => setDetail((p) => ({ ...p, jenisPendaftaran: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 outline-none focus:border-[#004b87]"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Jenjang Pendidikan</label>
            <input
              type="text"
              value={detail.jenjangPendidikan}
              onChange={(e) => setDetail((p) => ({ ...p, jenjangPendidikan: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 outline-none focus:border-[#004b87]"
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Proses Seleksi</label>
            <select
              value={detail.prosesSeleksi}
              onChange={(e) => setDetail((p) => ({ ...p, prosesSeleksi: e.target.value }))}
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 bg-white outline-none focus:border-[#004b87]"
            >
              <option value="Seleksi Bersama">Seleksi Bersama</option>
              <option value="Seleksi Mandiri / Langsung">Seleksi Mandiri / Langsung</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <label className="sm:w-40 text-[#337ab7] font-semibold shrink-0">Status</label>
            <select
              value={detail.status}
              onChange={(e) =>
                setDetail((p) => ({
                  ...p,
                  status: e.target.value,
                  pendaftaranDibuka: e.target.value === 'Aktif',
                }))
              }
              className="flex-1 border border-gray-300 rounded-sm px-3 py-1.5 bg-white outline-none focus:border-[#004b87]"
            >
              <option value="Aktif">Aktif</option>
              <option value="Belum Aktif">Belum Aktif</option>
              <option value="Kadaluarsa">Kadaluarsa</option>
            </select>
          </div>
        </div>
      </div>
    )}

    <div className="pt-2">
      <div className="flex items-center gap-1">
        {['Pelengkap', 'Pengaturan', 'Keterangan'].map((subTab) => {
          const active = activeSubTab === subTab;
          return (
            <button
              key={subTab}
              type="button"
              onClick={() => setActiveSubTab(subTab)}
              className={`px-4 py-2 rounded-t-sm text-[13px] font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0073b7] text-white'
                  : 'bg-[#e5e7eb] hover:bg-gray-300 text-gray-600'
              }`}
            >
              {subTab}
            </button>
          );
        })}
      </div>

      <div className="border border-gray-200 rounded-b-sm rounded-tr-sm bg-white p-4">
        {activeSubTab === 'Pelengkap' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 text-[13px]">
            <div>
              <DetailRow label="Tanggal Mulai" value={detail.tanggalMulai} />
              <DetailRow label="Tanggal Akhir" value={detail.tanggalAkhir} />
              <DetailRow label="Tanggal Akhir Finalisasi" value={detail.tanggalAkhirFinalisasi} />
              <DetailRow label="Tanggal Awal Daftar Ulang" value={detail.tanggalAwalDaftarUlang} />
              <DetailRow label="Tanggal Akhir Daftar Ulang" value={detail.tanggalAkhirDaftarUlang} />
              <DetailRow label="Berbayar?" isBool boolValue={detail.bayar} />
              <DetailRow label="Konsentrasi" isBool boolValue={detail.konsentrasi} />
            </div>
            <div>
              <DetailRow label="Buka KIP Kuliah?" isBool boolValue={detail.bukaKip} />
              <DetailRow label="Poin KIP Kuliah Tertinggi" value={detail.poinKipTertinggi} />
              <DetailRow label="Kode Pendaftar" value={detail.kodePendaftarMask} />
              <DetailRow label="Jml. Kode Pendaftar" value={detail.jmlKodePendaftar} />
              <DetailRow label="No. Ujian" value={detail.noUjianMask} />
              <DetailRow label="Jml. No.Ujian" value={detail.jmlNoUjian} />
              <DetailRow label="No. Urut" value={detail.noUrut} />
              <DetailRow label="Penilaian Rapor?" isBool boolValue={detail.penilaianRapor} />
            </div>
          </div>
        )}

        {activeSubTab === 'Pengaturan' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 text-[13px]">
            <div>
              <DetailRow label="Pendaftaran Dibuka?" isBool boolValue={detail.pendaftaranDibuka} />
              <DetailRow label="Daftar Online?" isBool boolValue />
              <DetailRow label="Mak. Tahun Masuk" value="2026" />
            </div>
            <div>
              <DetailRow label="Mak. Tahun Lulus" value="2026" />
              <DetailRow label="Wajib Finalisasi Data?" isBool boolValue />
              <DetailRow label="Tampilkan Kelulusan?" isBool boolValue />
            </div>
          </div>
        )}

        {activeSubTab === 'Keterangan' && (
          <div className="text-[13px] text-gray-600 space-y-2 py-1">
            <p>
              Periode pendaftaran <strong>{detail.namaPeriode}</strong> ({detail.periode} —{' '}
              {detail.gelombang}) jalur <strong>{detail.jalur}</strong> sistem kuliah{' '}
              <strong>{detail.sistemKuliah}</strong>.
            </p>
            <p className="text-gray-500 italic">
              Belum ada dokumen brosur pendaftaran yang diunggah.
            </p>
          </div>
        )}
      </div>
    </div>
  </div>
);

export const DetailPeriodeSubTabs = ({ activeSidebar, detail, onToast }) => {
  const [tarifList, setTarifList] = useState(detail.tarifFormulirList || []);
  const [newTarifJenis, setNewTarifJenis] = useState(
    detail.jenisProgramList?.[0]?.nama || 'Rekognisi Pembelajaran Lampau'
  );
  const [newTarifNominal, setNewTarifNominal] = useState('');
  const [newTarifTanggal, setNewTarifTanggal] = useState(detail.tanggalAkhirIso || '2026-12-31');

  const handleAddTarif = () => {
    const cleanNum = Number(String(newTarifNominal).replace(/[^\d]/g, ''));
    if (!cleanNum) {
      onToast?.('Isi nominal tarif terlebih dahulu.', 'warning');
      return;
    }
    const formatted = `${cleanNum.toLocaleString('id-ID')},00`;
    setTarifList((prev) => [
      ...prev,
      {
        id: `tarif-${Date.now()}`,
        jenisProgram: newTarifJenis,
        nominal: formatted,
        tanggalAkhir: detail.tanggalAkhirShort || '31 Des 2026',
      },
    ]);
    setNewTarifNominal('');
    onToast?.('Tarif formulir berhasil ditambahkan.');
  };

  if (activeSidebar === 'Jenis Program') {
    return (
      <div>
        <DetailPeriodeSummaryBanner detail={detail} />
        <div className="overflow-x-auto border-b-2 border-[#004b87]">
          <table className="w-full text-left border-collapse text-[13px] min-w-[620px]">
            <thead>
              <tr className="bg-[#004b87] text-white font-semibold">
                <th className="py-2.5 px-4 border-r border-white text-center">Jenis Program</th>
                <th className="py-2.5 px-4 border-r border-white text-center">Jumlah Pilihan Prodi</th>
                <th className="py-2.5 px-4 border-r border-white text-center">Jumlah Pilihan Wajib</th>
                <th className="py-2.5 px-4 text-center">Keterangan</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(detail.jenisProgramList || []).map((row) => (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-gray-800 border-r border-gray-200">{row.nama}</td>
                  <td className="py-2.5 px-4 text-center text-gray-800 border-r border-gray-200">
                    {row.jmlPilihanProdi}
                  </td>
                  <td className="py-2.5 px-4 text-center text-gray-800 border-r border-gray-200">
                    {row.jmlPilihanWajib}
                  </td>
                  <td className="py-2.5 px-4 text-gray-700">{row.keterangan || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeSidebar === 'Tarif Formulir') {
    const jenisOptions = Array.from(
      new Set([
        ...(detail.jenisProgramList || []).map((j) => j.nama),
        'Rekognisi Pembelajaran Lampau',
        'Sarjana (S1)',
        'Magister (S2)',
        'Doktoral (S3)',
        'Profesi',
      ])
    );

    return (
      <div>
        <DetailPeriodeSummaryBanner detail={detail} />
        <div className="overflow-x-auto border-b-2 border-[#004b87]">
          <table className="w-full text-left border-collapse text-[13px] min-w-[680px]">
            <thead>
              <tr className="bg-[#004b87] text-white font-semibold">
                <th className="py-2.5 px-4 border-r border-white text-center">Jenis Program</th>
                <th className="py-2.5 px-4 border-r border-white text-center w-[200px]">Nominal Tarif</th>
                <th className="py-2.5 px-4 border-r border-white text-center w-[210px]">Tanggal Akhir</th>
                <th className="py-2.5 px-3 text-center w-[95px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr className="bg-white">
                <td className="py-2 px-3 border-r border-gray-200">
                  <select
                    value={newTarifJenis}
                    onChange={(e) => setNewTarifJenis(e.target.value)}
                    className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 text-[13px] bg-white outline-none focus:border-[#004b87]"
                  >
                    {jenisOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2 px-3 border-r border-gray-200">
                  <input
                    type="text"
                    placeholder="Nominal"
                    value={newTarifNominal}
                    onChange={(e) => setNewTarifNominal(e.target.value)}
                    className="w-full border border-gray-300 rounded-sm px-2.5 py-1.5 text-[13px] outline-none focus:border-[#004b87]"
                  />
                </td>
                <td className="py-2 px-3 border-r border-gray-200">
                  <div className="flex items-center border border-gray-300 rounded-sm overflow-hidden bg-white">
                    <span className="px-2 py-1.5 bg-gray-50 border-r border-gray-300 text-gray-500 text-xs">
                      📅
                    </span>
                    <input
                      type="date"
                      value={newTarifTanggal}
                      onChange={(e) => setNewTarifTanggal(e.target.value)}
                      className="flex-1 px-2 py-1 text-[13px] outline-none"
                    />
                  </div>
                </td>
                <td className="py-2 px-3 text-center">
                  <button
                    type="button"
                    onClick={handleAddTarif}
                    title="Simpan Tarif"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                </td>
              </tr>

              {tarifList.map((row) => (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-center text-gray-800 border-r border-gray-200">
                    {row.jenisProgram}
                  </td>
                  <td className="py-2.5 px-4 text-right text-gray-800 border-r border-gray-200 font-medium">
                    {row.nominal}
                  </td>
                  <td className="py-2.5 px-4 text-center text-gray-700 border-r border-gray-200">
                    {row.tanggalAkhir}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToast?.(`Edit tarif "${row.jenisProgram}" (${row.nominal})`)}
                        title="Edit Tarif"
                        className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTarifList((prev) => prev.filter((t) => t.id !== row.id));
                          onToast?.(`Tarif "${row.jenisProgram}" dihapus.`);
                        }}
                        title="Hapus Tarif"
                        className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeSidebar === 'Program Studi') {
    const prodiSample = INITIAL_KESIAPAN_DATA.flatMap((f) =>
      f.prodiList.slice(0, 2).map((p) => ({
        id: p.id,
        fakultas: f.fakultasNama,
        nama: p.nama,
        kuota: detail.jalur.includes('S3') ? 25 : detail.jalur.includes('S2') ? 40 : 80,
      }))
    );

    return (
      <div>
        <DetailPeriodeSummaryBanner detail={detail} />
        <div className="overflow-x-auto border-b-2 border-[#004b87]">
          <table className="w-full text-left border-collapse text-[13px] min-w-[620px]">
            <thead>
              <tr className="bg-[#004b87] text-white font-semibold">
                <th className="py-2.5 px-3 w-[55px] text-center border-r border-white">No.</th>
                <th className="py-2.5 px-4 border-r border-white">Fakultas</th>
                <th className="py-2.5 px-4 border-r border-white">Program Studi</th>
                <th className="py-2.5 px-4 text-center w-[110px]">Daya Tampung</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {prodiSample.map((row, idx) => (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50">
                  <td className="py-2.5 px-3 text-center border-r border-gray-200">{idx + 1}</td>
                  <td className="py-2.5 px-4 text-gray-700 border-r border-gray-200">{row.fakultas}</td>
                  <td className="py-2.5 px-4 font-medium text-gray-800 border-r border-gray-200">{row.nama}</td>
                  <td className="py-2.5 px-4 text-center text-gray-800">{row.kuota}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeSidebar === 'Seleksi Pendaftaran' || activeSidebar === 'Komposisi Seleksi') {
    const seleksiRows = [
      { no: 1, nama: 'Verifikasi Berkas & Portofolio', urutan: 1, bobot: '50%' },
      { no: 2, nama: 'Tes Potensi Akademik & Wawancara', urutan: 2, bobot: '50%' },
    ];
    return (
      <div>
        <DetailPeriodeSummaryBanner detail={detail} />
        <div className="overflow-x-auto border-b-2 border-[#004b87]">
          <table className="w-full text-left border-collapse text-[13px] min-w-[560px]">
            <thead>
              <tr className="bg-[#004b87] text-white font-semibold">
                <th className="py-2.5 px-3 w-[55px] text-center border-r border-white">No.</th>
                <th className="py-2.5 px-4 border-r border-white">Nama Seleksi</th>
                <th className="py-2.5 px-4 text-center border-r border-white w-[100px]">Urutan</th>
                <th className="py-2.5 px-4 text-center w-[140px]">Persentase (%)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {seleksiRows.map((r) => (
                <tr key={r.no} className="bg-[#f9fafb]">
                  <td className="py-2.5 px-3 text-center border-r border-gray-200">{r.no}</td>
                  <td className="py-2.5 px-4 text-gray-800 border-r border-gray-200">{r.nama}</td>
                  <td className="py-2.5 px-4 text-center border-r border-gray-200">{r.urutan}</td>
                  <td className="py-2.5 px-4 text-center font-semibold text-gray-800">{r.bobot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeSidebar === 'Syarat Pendaftaran') {
    const syaratRows = [
      { no: 1, nama: 'Scan KTP / Kartu Identitas', wajib: true, kategori: 'Administrasi' },
      { no: 2, nama: 'Scan Ijazah & Transkrip Nilai Terakhir', wajib: true, kategori: 'Administrasi' },
      { no: 3, nama: 'Pas Foto Berwarna Terbaru', wajib: true, kategori: 'Administrasi' },
      ...(detail.jalur.toUpperCase().includes('RPL')
        ? [{ no: 4, nama: 'Portofolio & Daftar Riwayat Hidup RPL', wajib: true, kategori: 'Administrasi' }]
        : []),
    ];
    return (
      <div>
        <DetailPeriodeSummaryBanner detail={detail} />
        <div className="overflow-x-auto border-b-2 border-[#004b87]">
          <table className="w-full text-left border-collapse text-[13px] min-w-[560px]">
            <thead>
              <tr className="bg-[#004b87] text-white font-semibold">
                <th className="py-2.5 px-3 w-[55px] text-center border-r border-white">No.</th>
                <th className="py-2.5 px-4 border-r border-white">Nama Syarat</th>
                <th className="py-2.5 px-4 text-center border-r border-white w-[100px]">Wajib</th>
                <th className="py-2.5 px-4 text-center w-[150px]">Jenis Syarat</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {syaratRows.map((s) => (
                <tr key={s.no} className="bg-[#f9fafb]">
                  <td className="py-2.5 px-3 text-center border-r border-gray-200">{s.no}</td>
                  <td className="py-2.5 px-4 text-gray-800 border-r border-gray-200">{s.nama}</td>
                  <td className="py-2.5 px-4 text-center border-r border-gray-200 text-emerald-600 font-bold">
                    ✓
                  </td>
                  <td className="py-2.5 px-4 text-center text-gray-700">{s.kategori}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div>
      <DetailPeriodeSummaryBanner detail={detail} />
      <div className="overflow-x-auto border-b-2 border-[#004b87]">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead>
            <tr className="bg-[#004b87] text-white font-semibold">
              <th className="py-2.5 px-4 border-r border-white w-[60px] text-center">No.</th>
              <th className="py-2.5 px-4 border-r border-white">Pertanyaan Kuesioner</th>
              <th className="py-2.5 px-4 text-center w-[130px]">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td colSpan={3} className="py-4 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

