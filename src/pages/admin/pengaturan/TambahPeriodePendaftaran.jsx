import { useState, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { INITIAL_KESIAPAN_DATA } from '../../../data/kesiapanData';
import { PERIODE_PENDAFTARAN_DATA } from '../../../data/pengaturanData';
import { ModalInfoValidasi } from '../../../components/pengaturan/ModalPengaturan';
import {
  FormDataPeriodeSection,
  JenisProgramSection,
  ProgramStudiTreeSection,
  SyaratPendaftaranSection,
  SeleksiPendaftaranSection,
} from '../../../components/pengaturan/TambahPeriodeSections';

/** Alamat: /admin/pengaturan/periode/tambah | Komponen UI: src/components/pengaturan/ */

const SYARAT_DEFAULT_LIST = [
  'Portopolio RPL',
  'Transkrip dari PT ASAL',
  'Pengalaman Kerja',
  'Sertifikat pendukung',
  'Fotocopy Kartu Bantuan Sosial (jika ada)',
  'Formulir Pendaftaran (Bidikmisi)',
  'Kepemilikan Tempat Tinggal (Bidikmisi)',
  'Luas Bangunan (Bidikmisi)',
  'Luas Tanah (Bidikmisi)',
  'Mandi Cuci Kakus (Bidikmisi)',
  'Sumber Listrik (Bidikmisi)',
  'Surat Keterangan Pindah',
  'Sertifikat/Surat Keterangan Hasil Tes IQ',
  'Sertifikat Pendukung RPL',
  'Pakta Integritas',
  'Biodata Mahasiswa (sesuai format PD DIKTI)',
  'Pas Foto (ukuran maksimal 100 KB dengan format file JPG',
  'Scan Ijazah S1',
  'Scan Transkrip Nilai S1 yang telah dilegalisir',
  'Scan Ijazah S2',
  'Fotocopy Bukti Prestasi (jika ada)',
  'Foto Rumah Tampak Depan Seutuhnya',
  'Foto Ruang Tamu',
  'Scan Transkip S2',
  'Scan Surat Keterangan Sehat (dari fasilitas layanan kesehatan)',
  'Scan Surat Keterangan Berkelakuan Baik dari Kepolisian',
  'Foto Pendaftar Bidikmisi bersama Orang Tua/ Wali',
  'Scan Surat Bebas Narkotika, Psikotropika, dan Zat adiktif lainnya/NAPZA (dari Puskesmas/RSUD setempat/Kepolisian/BNN)',
].map((nama, idx) => ({
  id: idx + 1,
  nama,
  wajib: false,
  administrasi: false,
  daftarUlang: false,
  ukt: false,
  pilihan: '-',
}));

const SIDEBAR_ITEMS = [
  { id: 'sec-data-periode', label: 'Data Periode' },
  { id: 'sec-jenis-program', label: 'Jenis Program' },
  { id: 'sec-program-studi', label: 'Program Studi' },
  { id: 'sec-seleksi', label: 'Seleksi Pendaftaran' },
  { id: 'sec-seleksi', label: 'Komposisi Seleksi' },
  { id: 'sec-syarat', label: 'Syarat Pendaftaran' },
  { id: 'sec-syarat', label: 'Kuesioner' },
];

const INITIAL_FORM_STATE = {
  periodePendaftaran: '',
  gelombang: '',
  jalurPendaftaran: '',
  namaJalurPendaftaran: '',
  sistemKuliah: '',
  jenisPendaftaran: '',
  jenjangPendidikan: '',
  prosesSeleksi: '',
  statusPeriode: '',
  tglMulai: '',
  tglBerakhir: '',
  tglAkhirFinalisasi: '',
  tglAwalDaftarUlang: '',
  tglAkhirDaftarUlang: '',
  makTahunMasuk: '',
  makTahunLulus: '',
  bukaKip: 'Tidak',
  konsentrasi: 'Tidak',
  periodeBerbayar: 'Tidak',
};

const REQUIRED_FIELDS = [
  'periodePendaftaran',
  'gelombang',
  'jalurPendaftaran',
  'namaJalurPendaftaran',
  'sistemKuliah',
  'jenisPendaftaran',
  'jenjangPendidikan',
  'prosesSeleksi',
  'statusPeriode',
  'tglMulai',
  'tglBerakhir',
  'tglAkhirFinalisasi',
  'tglAwalDaftarUlang',
  'tglAkhirDaftarUlang',
];

const TambahPeriodePendaftaran = () => {
  const navigate = useNavigate();
  const [activeSidebar, setActiveSidebar] = useState('Data Periode');
  const [quickSearch, setQuickSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isInfoAnimating, setIsInfoAnimating] = useState(false);

  const openInfoModal = () => {
    setIsInfoModalOpen(true);
    setIsInfoAnimating(true);
  };

  const closeInfoModal = () => {
    setIsInfoAnimating(false);
    setTimeout(() => setIsInfoModalOpen(false), 150);
  };

  const [form, setForm] = useState(INITIAL_FORM_STATE);
  const isFieldError = (field) => hasAttemptedSubmit && !String(form[field] || '').trim();
  const getFieldBorderClass = (field, bgClass = 'bg-white') =>
    isFieldError(field)
      ? `border-red-500 ${bgClass} focus:border-red-600`
      : `border-gray-300 ${bgClass} focus:border-[#004b87]`;

  const [jenisPrograms, setJenisPrograms] = useState([
    { id: 1, nama: '', jmlPilihanProdi: 1, jmlPilihanWajib: 1 },
  ]);

  const [expandedRoot, setExpandedRoot] = useState(true);
  const [expandedFaculties, setExpandedFaculties] = useState(() => {
    const map = {};
    INITIAL_KESIAPAN_DATA.forEach((f) => {
      map[f.fakultasId] = true;
    });
    return map;
  });
  const [selectedProdiIds, setSelectedProdiIds] = useState([]);

  const [syaratSearch, setSyaratSearch] = useState('');
  const [syaratKategori, setSyaratKategori] = useState('-- Pilih --');
  const [syaratList, setSyaratList] = useState(SYARAT_DEFAULT_LIST);

  const [seleksiRows, setSeleksiRows] = useState([
    { id: 1, namaSeleksi: '', urutan: 1, persentase: 0 },
  ]);

  const sectionRefs = useRef({});

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const periodeOptions = useMemo(() => {
    const startYear = Math.max(2027, new Date().getFullYear());
    const opts = [];
    for (let y = startYear; y >= 2020; y -= 1) {
      opts.push(`${y} Genap`);
      opts.push(`${y} Ganjil`);
    }
    return opts;
  }, []);

  const totalPersentase = useMemo(
    () => seleksiRows.reduce((sum, r) => sum + (Number(r.persentase) || 0), 0),
    [seleksiRows]
  );

  const filteredSyarat = useMemo(() => {
    const q = syaratSearch.trim().toLowerCase();
    return syaratList.filter((item) => {
      if (q && !item.nama.toLowerCase().includes(q)) return false;
      if (syaratKategori === 'Wajib' && !item.wajib) return false;
      if (syaratKategori === 'Administrasi' && !item.administrasi) return false;
      if (syaratKategori === 'Daftar Ulang' && !item.daftarUlang) return false;
      if (syaratKategori === 'Uang Kuliah Tunggal' && !item.ukt) return false;
      return true;
    });
  }, [syaratList, syaratSearch, syaratKategori]);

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
      setForm((prev) => ({
        ...prev,
        periodePendaftaran: match.periode,
        gelombang: match.gelombang,
        jalurPendaftaran: match.jalur,
        namaJalurPendaftaran: match.namaPeriode,
        sistemKuliah: match.sistemKuliah,
        statusPeriode: match.status,
        periodeBerbayar: match.bayar ? 'Ya' : 'Tidak',
      }));
      showToast(`Template "${match.namaPeriode}" (${match.periode}) dimuat.`);
    } else {
      showToast(`Periode "${quickSearch}" tidak ditemukan.`, 'warning');
    }
  };

  const handleSidebarClick = (item) => {
    setActiveSidebar(item.label);
    const el = sectionRefs.current[item.id];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setJenisPrograms([{ id: 1, nama: '', jmlPilihanProdi: 1, jmlPilihanWajib: 1 }]);
    setSelectedProdiIds([]);
    setSyaratList(SYARAT_DEFAULT_LIST);
    setSeleksiRows([{ id: 1, namaSeleksi: '', urutan: 1, persentase: 0 }]);
    setHasAttemptedSubmit(false);
    showToast('Isian form berhasil dibatalkan / direset.');
  };

  const handleSave = (e) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    const hasMissing = REQUIRED_FIELDS.some((f) => !String(form[f] || '').trim());
    if (hasMissing) {
      openInfoModal();
      return;
    }

    const newItem = {
      id: `custom-${Date.now()}`,
      kode: `PER-${Date.now().toString().slice(-4)}`,
      namaPeriode: form.namaJalurPendaftaran,
      periode: form.periodePendaftaran,
      gelombang: form.gelombang,
      jalur: form.jalurPendaftaran,
      sistemKuliah: form.sistemKuliah,
      waktuPelaksanaan:
        form.tglMulai && form.tglBerakhir
          ? `${form.tglMulai} - ${form.tglBerakhir}`
          : '12 Okt - 31 Des 2026',
      pendaftaranDibuka: form.statusPeriode === 'Aktif',
      bayar: form.periodeBerbayar === 'Ya',
      status: form.statusPeriode,
      funnel: { peminat: 0, pendaftar: 0, lulus: 0, daftarUlang: 0, mahasiswa: 0 },
    };

    showToast(`Periode "${form.namaJalurPendaftaran}" berhasil disimpan!`);
    setTimeout(() => {
      navigate('/admin/pengaturan/periode', { state: { newPeriode: newItem } });
    }, 900);
  };

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      <ModalInfoValidasi
        isOpen={isInfoModalOpen}
        isAnimating={isInfoAnimating}
        onClose={closeInfoModal}
      />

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
            <span className="text-slate-400">Tambah Periode Pendaftaran</span>
          </div>

          <div className="flex items-baseline gap-2.5">
            <h1 className="text-[24px] font-bold text-slate-900 tracking-tight">Pengaturan</h1>
            <span className="text-[15px] text-slate-400 font-light">Tambah Periode Pendaftaran</span>
          </div>
        </div>

        {/* CARD UTAMA */}
        <form
          onSubmit={handleSave}
          noValidate
          className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 space-y-6"
        >
          {/* TOOLBAR ATAS */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center h-[34px] rounded-sm overflow-hidden shadow-2xs">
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
                placeholder="Cari Periode Pendaftaran"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleQuickSearch(e);
                }}
                className="border-y border-gray-300 px-3 text-[13px] outline-none h-full bg-white text-gray-700 w-[190px] sm:w-[230px] placeholder-gray-400"
              />
              <button
                type="button"
                onClick={handleQuickSearch}
                title="Cari"
                className="bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/admin/pengaturan/periode')}
                className="flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <span>‹</span>
                <span>Kembali ke Daftar</span>
              </button>

              <button
                type="submit"
                className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
                <span>Simpan Data</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Batalkan</span>
              </button>
            </div>
          </div>

          {/* KONTEN 2 KOLOM: SIDEBAR KIRI + FORM & TABEL KANAN */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="w-full lg:w-[190px] shrink-0 bg-[#eef5fc] border border-[#dce8f5] rounded-sm overflow-hidden text-[12.5px]">
              {SIDEBAR_ITEMS.map((item) => {
                const isActive = activeSidebar === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSidebarClick(item)}
                    className={`w-full text-left px-3.5 py-2.5 border-b border-[#dce8f5] last:border-b-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#dbeafe] text-[#1e40af] font-semibold'
                        : 'text-[#6b8cae] hover:bg-[#e2effb] hover:text-[#1e3a5f]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 w-full space-y-8">
              <FormDataPeriodeSection
                sectionRef={(el) => {
                  sectionRefs.current['sec-data-periode'] = el;
                }}
                form={form}
                setForm={setForm}
                periodeOptions={periodeOptions}
                isFieldError={isFieldError}
                getFieldBorderClass={getFieldBorderClass}
              />

              <JenisProgramSection
                sectionRef={(el) => {
                  sectionRefs.current['sec-jenis-program'] = el;
                }}
                jenisPrograms={jenisPrograms}
                setJenisPrograms={setJenisPrograms}
              />

              <ProgramStudiTreeSection
                sectionRef={(el) => {
                  sectionRefs.current['sec-program-studi'] = el;
                }}
                expandedRoot={expandedRoot}
                setExpandedRoot={setExpandedRoot}
                expandedFaculties={expandedFaculties}
                setExpandedFaculties={setExpandedFaculties}
                selectedProdiIds={selectedProdiIds}
                setSelectedProdiIds={setSelectedProdiIds}
              />

              <SyaratPendaftaranSection
                sectionRef={(el) => {
                  sectionRefs.current['sec-syarat'] = el;
                }}
                syaratSearch={syaratSearch}
                setSyaratSearch={setSyaratSearch}
                syaratKategori={syaratKategori}
                setSyaratKategori={setSyaratKategori}
                filteredSyarat={filteredSyarat}
                setSyaratList={setSyaratList}
              />

              <SeleksiPendaftaranSection
                sectionRef={(el) => {
                  sectionRefs.current['sec-seleksi'] = el;
                }}
                seleksiRows={seleksiRows}
                setSeleksiRows={setSeleksiRows}
                totalPersentase={totalPersentase}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TambahPeriodePendaftaran;
