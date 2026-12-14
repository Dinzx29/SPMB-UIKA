import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { PERIODE_PENDAFTARAN_DATA } from '../../../data/pengaturanData';
import {
  DetailPeriodeDataTab,
  DetailPeriodeSubTabs,
} from '../../../components/pengaturan/DetailPeriodeSections';
import { ModalKonfirmasiHapus } from '../../../components/pengaturan/ModalPengaturan';

/** Alamat: /admin/pengaturan/periode/detail | Komponen UI: src/components/pengaturan/ */

const SIDEBAR_TABS = [
  'Data Periode',
  'Jenis Program',
  'Tarif Formulir',
  'Program Studi',
  'Seleksi Pendaftaran',
  'Komposisi Seleksi',
  'Syarat Pendaftaran',
  'Kuesioner',
];

const MONTH_FULL_MAP = {
  Jan: 'Januari',
  Feb: 'Februari',
  Mar: 'Maret',
  Apr: 'April',
  Mei: 'Mei',
  Jun: 'Juni',
  Jul: 'Juli',
  Agu: 'Agustus',
  Sep: 'September',
  Okt: 'Oktober',
  Nov: 'November',
  Des: 'Desember',
};

const expandIndoDate = (shortStr, fallbackYear = '2026') => {
  const parts = shortStr.trim().split(/\s+/);
  if (parts.length < 2) return shortStr;
  const day = parts[0];
  const month = MONTH_FULL_MAP[parts[1]] || parts[1];
  const year = parts[2] || fallbackYear;
  return `${day} ${month} ${year}`;
};

const parseWaktuPelaksanaan = (waktu = '12 Okt - 31 Des 2026') => {
  const [rawStart = '12 Okt', rawEnd = '31 Des 2026'] = waktu.split(' - ');
  const endYearMatch = rawEnd.match(/\d{4}/);
  const endYear = endYearMatch ? endYearMatch[0] : '2026';
  const startFull = expandIndoDate(rawStart, endYear);
  const endFull = expandIndoDate(rawEnd, endYear);
  const nextYear = String(Number(endYear) + 1);
  return {
    tanggalMulai: startFull,
    tanggalAkhir: endFull,
    tanggalAkhirShort: rawEnd,
    tanggalAkhirFinalisasi: `31 Januari ${nextYear}`,
    tanggalAwalDaftarUlang: startFull,
    tanggalAkhirDaftarUlang: endFull,
    tanggalAkhirIso: `${endYear}-12-31`,
  };
};

const buildPeriodeDetailState = (item) => {
  const base = item || PERIODE_PENDAFTARAN_DATA[0];
  const dates = parseWaktuPelaksanaan(base.waktuPelaksanaan);
  const jalurLower = (base.jalur || '').toLowerCase();
  const namaLower = (base.namaPeriode || '').toLowerCase();
  const yearCode = (base.periode || '2026').slice(2, 4);
  const semCode = (base.periode || '').toLowerCase().includes('genap') ? '2' : '1';

  const jenisPendaftaran = jalurLower.includes('transfer sks')
    ? 'RPL Transfer SKS'
    : jalurLower.includes('perolehan sks')
      ? 'RPL Perolehan SKS'
      : jalurLower.includes('ppg')
        ? 'PPG PGP/PLPG'
        : 'Peserta Didik Baru';

  const jenjangPendidikan =
    namaLower.includes('(s2)') || jalurLower.includes('(s2)')
      ? 'Magister (S2)'
      : namaLower.includes('(s3)') || jalurLower.includes('(s3)')
        ? 'Doktoral (S3)'
        : jalurLower.includes('ppg')
          ? 'Profesi'
          : 'Diploma / Sarjana (D1, D2, D3, D4, S1, STr)';

  const jenisProgramNama =
    jalurLower.includes('rpl')
      ? 'Rekognisi Pembelajaran Lampau'
      : jenjangPendidikan === 'Magister (S2)'
        ? 'Magister (S2)'
        : jenjangPendidikan === 'Doktoral (S3)'
          ? 'Doktoral (S3)'
          : jenjangPendidikan === 'Profesi'
            ? 'Profesi'
            : 'Sarjana (S1)';

  const nominalDefault =
    jenjangPendidikan === 'Doktoral (S3)'
      ? '750.000,00'
      : jalurLower.includes('rpl') || jenjangPendidikan === 'Magister (S2)'
        ? '500.000,00'
        : '300.000,00';

  const maskPrefix = `${yearCode}${semCode}11011****`;

  return {
    ...base,
    ...dates,
    jenisPendaftaran,
    jenjangPendidikan,
    prosesSeleksi: 'Seleksi Bersama',
    konsentrasi: false,
    bukaKip: jalurLower.includes('kip'),
    poinKipTertinggi: 0,
    kodePendaftarMask: maskPrefix,
    jmlKodePendaftar: 4,
    noUjianMask: maskPrefix,
    jmlNoUjian: 4,
    noUrut: '',
    penilaianRapor: false,
    jenisProgramList: [
      {
        id: 1,
        nama: jenisProgramNama,
        jmlPilihanProdi: 1,
        jmlPilihanWajib: 1,
        keterangan: '',
      },
    ],
    tarifFormulirList: [
      {
        id: 'tarif-1',
        jenisProgram: jenisProgramNama,
        nominal: nominalDefault,
        tanggalAkhir: dates.tanggalAkhirShort,
      },
    ],
  };
};

const DetailPeriodePendaftaran = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialItem = location.state?.periodeItem || PERIODE_PENDAFTARAN_DATA[0];

  const [detail, setDetail] = useState(() => buildPeriodeDetailState(initialItem));
  const [savedSnapshot, setSavedSnapshot] = useState(() => buildPeriodeDetailState(initialItem));
  const [activeSidebar, setActiveSidebar] = useState('Data Periode');
  const [activeSubTab, setActiveSubTab] = useState('Pelengkap');
  const [isEditing, setIsEditing] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2400);
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = quickSearch.trim().toLowerCase();
    if (!q) return;
    const match = PERIODE_PENDAFTARAN_DATA.find(
      (p) =>
        p.namaPeriode.toLowerCase().includes(q) ||
        p.jalur.toLowerCase().includes(q) ||
        p.periode.toLowerCase().includes(q)
    );
    if (match) {
      const next = buildPeriodeDetailState(match);
      setDetail(next);
      setSavedSnapshot(next);
      setIsEditing(false);
      showToast(`Menampilkan "${match.namaPeriode}" (${match.periode}).`);
    } else {
      showToast(`Periode "${quickSearch}" tidak ditemukan.`, 'warning');
    }
  };

  const openConfirmDelete = () => {
    setConfirmModal({
      isOpen: true,
      isAnimating: false,
      title: 'Konfirmasi Hapus Periode',
      message: `Apakah Anda yakin ingin menghapus "${detail.namaPeriode}" (${detail.periode} - ${detail.gelombang})?`,
      onConfirm: () => {
        setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
        showToast(`Periode "${detail.namaPeriode}" dihapus (simulasi).`);
        setTimeout(() => navigate('/admin/pengaturan/periode'), 900);
      },
    });
    setTimeout(() => setConfirmModal((prev) => ({ ...prev, isAnimating: true })), 20);
  };

  const closeConfirmModal = () => {
    setConfirmModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(
      () => setConfirmModal({ isOpen: false, isAnimating: false, title: '', message: '', onConfirm: null }),
      200
    );
  };

  const pageSubtitle =
    activeSidebar === 'Data Periode' ? 'Detail Periode Pendaftaran' : activeSidebar;

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      {toast &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`fixed top-5 right-5 z-[9998] px-4 py-2.5 rounded shadow-lg text-white text-[13.5px] flex items-center gap-2 animate-fadeIn ${
              toast.type === 'warning' ? 'bg-amber-600' : 'bg-[#00a65a]'
            }`}
          >
            <span>{toast.msg}</span>
          </div>,
          document.body
        )}

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-4 space-y-4">
        {/* BREADCRUMB & HEADER */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-2">
            <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-slate-400">›</span>
            <span className="hover:text-slate-700 cursor-pointer">Pengaturan</span>
            <span className="text-slate-400">›</span>
            <button
              type="button"
              onClick={() => navigate('/admin/pengaturan/periode')}
              className="hover:text-[#004b87] hover:underline font-medium cursor-pointer"
            >
              Periode Pendaftaran
            </button>
            <span className="text-slate-400">›</span>
            <span className="text-slate-400">{pageSubtitle}</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">{pageSubtitle}</span>
          </div>
        </div>

        {/* CARD UTAMA */}
        <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-5">
          {/* TOOLBAR ATAS */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-100">
            <form onSubmit={handleQuickSearch} className="flex items-center h-[34px] rounded-sm overflow-hidden shadow-2xs">
              <button
                type="button"
                onClick={() => navigate('/admin/pengaturan/periode')}
                title="Kembali ke Daftar"
                className="bg-[#f39c12] hover:bg-[#e08e0b] text-white px-2.5 h-full flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                </svg>
              </button>
              <input
                type="text"
                placeholder={activeSidebar === 'Data Periode' ? 'Cari Periode Daftar' : 'Cari Periode Pendaftaran'}
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                className="border-y border-gray-300 px-3 text-[13px] outline-none h-full bg-white text-gray-700 w-[190px] sm:w-[230px] placeholder-gray-400"
              />
              <button
                type="submit"
                title="Cari"
                className="bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/pengaturan/periode')}
                className="flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <span>‹</span>
                <span>Kembali ke Daftar</span>
              </button>

              {activeSidebar === 'Data Periode' &&
                (!isEditing ? (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate('/admin/pengaturan/periode/tambah')}
                      className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>+</span>
                      <span>Tambah Baru</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={openConfirmDelete}
                      className="flex items-center gap-1.5 bg-[#dd4b39] hover:bg-[#c9302c] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span>Hapus</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedSnapshot(detail);
                        setIsEditing(false);
                        showToast(`Perubahan periode "${detail.namaPeriode}" disimpan.`);
                      }}
                      className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>Simpan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDetail(savedSnapshot);
                        setIsEditing(false);
                      }}
                      className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
                    >
                      <span>Batal</span>
                    </button>
                  </>
                ))}
            </div>
          </div>

          {/* KONTEN 2 KOLOM: SIDEBAR KIRI + DETAIL KANAN */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="w-full lg:w-[190px] shrink-0 bg-[#eef5fc] border border-[#dce8f5] rounded-sm overflow-hidden text-[13px]">
              {SIDEBAR_TABS.map((tabName) => {
                const isActive = activeSidebar === tabName;
                return (
                  <button
                    key={tabName}
                    type="button"
                    onClick={() => {
                      setActiveSidebar(tabName);
                      setIsEditing(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 border-b border-[#dce8f5] last:border-b-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#dbeafe] text-[#1e40af] font-semibold'
                        : 'text-[#6b8cae] hover:bg-[#e2effb] hover:text-[#1e3a5f]'
                    }`}
                  >
                    {tabName}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 w-full">
              {activeSidebar === 'Data Periode' ? (
                <DetailPeriodeDataTab
                  detail={detail}
                  setDetail={setDetail}
                  isEditing={isEditing}
                  activeSubTab={activeSubTab}
                  setActiveSubTab={setActiveSubTab}
                  onToast={showToast}
                />
              ) : (
                <DetailPeriodeSubTabs
                  activeSidebar={activeSidebar}
                  detail={detail}
                  onToast={showToast}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <ModalKonfirmasiHapus confirmModal={confirmModal} onClose={closeConfirmModal} />
    </div>
  );
};

export default DetailPeriodePendaftaran;

