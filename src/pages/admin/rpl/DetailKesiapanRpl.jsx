import { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getProdiKode, getMataKuliahByProdi } from '../../../data/kesiapanData';

const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

const DetailKesiapanRpl = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prodi = location.state?.prodi || null;

  const coursesBySem = useMemo(() => getMataKuliahByProdi(prodi), [prodi]);
  const [searchMk, setSearchMk] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  // Modal Detail CPMK per Mata Kuliah (klik ikon mata di tabel semester)
  const [cpmkModal, setCpmkModal] = useState({
    isOpen: false,
    isAnimating: false,
    course: null,
  });

  const openCourseModal = (course) => {
    setCpmkModal({ isOpen: true, isAnimating: false, course });
    setTimeout(() => {
      setCpmkModal((prev) => ({ ...prev, isAnimating: true }));
    }, 20);
  };

  const closeCourseModal = () => {
    setCpmkModal((prev) => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setCpmkModal({ isOpen: false, isAnimating: false, course: null });
    }, 200);
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setAppliedSearch(searchMk.trim());
  };

  const handleResetSearch = () => {
    setSearchMk('');
    setAppliedSearch('');
  };

  const hasProdi = Boolean(prodi);
  const kodeProdi = hasProdi ? getProdiKode(prodi) : '';
  const tahunKurikulum = hasProdi ? prodi.kurikulum || prodi.tahunKurikulum || '20252' : '';

  const allCourses = Object.values(coursesBySem).flat();
  const totalSksWajib = hasProdi
    ? (prodi.sksWajib > 0
        ? prodi.sksWajib
        : allCourses.filter((c) => c.status === 'Wajib').reduce((sum, c) => sum + c.sks, 0))
    : 0;
  const totalSksPilihan = hasProdi
    ? (prodi.sksPilihan > 0
        ? prodi.sksPilihan
        : allCourses.filter((c) => c.status === 'Pilihan').reduce((sum, c) => sum + c.sks, 0))
    : 0;
  const rplCourses = allCourses.filter((c) => c.rpl === '✓');
  const totalRplLabel = hasProdi
    ? rplCourses.length > 0
      ? `${rplCourses.length} Mata Kuliah (${rplCourses.reduce((s, c) => s + c.sks, 0)} SKS)`
      : prodi.mataKuliahKonversi || '0 Mata Kuliah (0 SKS)'
    : '0 Mata Kuliah (0 SKS)';

  return (
    <div className="relative flex flex-col gap-5 w-full font-sans bg-[#f8fafc] p-4 sm:p-6 min-h-screen text-slate-800 animate-fadeIn">
      <div className="max-w-[1700px] w-full mx-auto flex flex-col gap-5">
        {/* HEADER & BREADCRUMB */}
        <div className="flex flex-col gap-2">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={() => navigate('/admin/rpl/kesiapan')}
              className="flex items-center gap-1.5 hover:text-slate-700 cursor-pointer transition-colors"
              title="Kembali"
            >
              <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-slate-400">›</span>
            <span>Rekognisi Pembelajaran Lampau</span>
            <span className="text-slate-400">›</span>
            <button
              type="button"
              onClick={() => navigate('/admin/rpl/kesiapan')}
              className="text-slate-700 hover:text-[#004b87] hover:underline font-semibold cursor-pointer transition-colors"
            >
              Kesiapan RPL dan Generate Mahasiswa
            </button>
            <span className="text-slate-400">›</span>
            <span className="text-slate-400">Detail Kesiapan RPL</span>
          </nav>

          <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
            Detail Kesiapan RPL
          </h2>
        </div>

        {/* KARTU UTAMA DETAIL KESIAPAN RPL */}
        <div className="w-full bg-white border border-gray-200 border-t-[3px] border-t-[#00a65a] rounded-sm p-5 shadow-xs space-y-4">
          {/* BOX INFORMASI RINGKAS BIRU LEMBUT */}
          <div className="w-full bg-[#edf5fd] rounded-sm px-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2.5 text-[13.5px]">
            <div className="space-y-2.5">
              <div className="flex items-baseline gap-4">
                <span className="w-40 shrink-0 font-semibold text-[#337ab7]">Kode Prodi</span>
                <span className="text-gray-800">{kodeProdi}</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="w-40 shrink-0 font-semibold text-[#337ab7]">Tahun Kurikulum</span>
                <span className="text-gray-800">{tahunKurikulum}</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="w-40 shrink-0 font-semibold text-[#337ab7]">Nama Unit</span>
                <span className="text-gray-800">{prodi?.nama || ''}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-baseline gap-4">
                <span className="w-44 shrink-0 font-semibold text-[#337ab7]">SKS MK Pilihan</span>
                <span className="text-gray-800">{totalSksPilihan} SKS</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="w-44 shrink-0 font-semibold text-[#337ab7]">SKS MK Wajib</span>
                <span className="text-gray-800">{totalSksWajib} SKS</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="w-44 shrink-0 font-semibold text-[#337ab7]">Total MK Konversi RPL</span>
                <span className="text-gray-800">{totalRplLabel}</span>
              </div>
            </div>
          </div>

          {/* BANNER INFORMASI KURIKULUM (SESUAI KONDISI PRODI) */}
          {hasProdi ? (
            <div className="w-full bg-[#e6f3fa] border border-[#b9def0] rounded-sm px-4 py-3 text-[13px] text-[#0c5460]">
              Kurikulum aktif telah ditetapkan. Anda dapat mengubahnya kapan saja sesuai kebutuhan program studi
            </div>
          ) : (
            <div className="w-full bg-[#fcf4db] border border-[#f5e7be] rounded-sm px-4 py-3 text-[13px] text-[#8a6d3b]">
              Kurikulum belum ditetapkan untuk program studi ini. Atur kurikulum terlebih dahulu untuk mulai melakukan pemetaan CPMK
            </div>
          )}

          {/* KOTAK PENCARIAN MATA KULIAH */}
          <div className="w-full bg-white border border-gray-200 border-t-[2px] border-t-[#00a65a] rounded-sm p-4 shadow-2xs">
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <input
                type="text"
                placeholder="Cari Mata Kuliah"
                value={searchMk}
                onChange={(e) => {
                  setSearchMk(e.target.value);
                  setAppliedSearch(e.target.value.trim());
                }}
                className="w-[210px] sm:w-[250px] h-[34px] border border-gray-300 rounded-l-sm px-3 text-[13px] text-gray-800 bg-white outline-none focus:border-[#00a65a] placeholder-gray-400"
              />
              <button
                type="submit"
                title="Cari Mata Kuliah"
                className="h-[34px] px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button
                type="button"
                title="Reset Pencarian"
                onClick={handleResetSearch}
                className="h-[34px] px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </form>
          </div>

          {/* DAFTAR SEMESTER 1 - 8 */}
          <div className="space-y-4 pt-1">
            {SEMESTERS.map((sem) => {
              const rawSemCourses = coursesBySem[sem] || [];
              const q = appliedSearch.toLowerCase();
              const filteredSemCourses = q
                ? rawSemCourses.filter(
                    (mk) =>
                      mk.kode.toLowerCase().includes(q) ||
                      mk.nama.toLowerCase().includes(q)
                  )
                : rawSemCourses;

              return (
                <div key={sem}>
                  <h3 className="text-[13.5px] font-bold text-[#1e3a5f] mb-2">
                    Semester {sem}
                  </h3>

                  {filteredSemCourses.length > 0 ? (
                    <div className="w-full overflow-x-auto border border-[#e2e8f0] rounded-none">
                      <table className="w-full text-left border-collapse min-w-[920px]">
                        <thead>
                          <tr className="bg-[#004b87] text-white text-[13px] font-bold">
                            <th className="py-2.5 px-3 w-[48px] border-r border-white">No</th>
                            <th className="py-2.5 px-3 w-[90px] border-r border-white">Kode</th>
                            <th className="py-2.5 px-3 border-r border-white">Mata Kuliah</th>
                            <th className="py-2.5 px-3 w-[70px] text-center border-r border-white">SKS</th>
                            <th className="py-2.5 px-3 w-[95px] text-center border-r border-white">Status</th>
                            <th className="py-2.5 px-3 w-[95px] text-center border-r border-white">Nilai Min.</th>
                            <th className="py-2.5 px-3 w-[125px] text-center border-r border-white">Status CPMK</th>
                            <th className="py-2.5 px-3 w-[190px] border-r border-white">Konsentrasi Bidang Studi</th>
                            <th className="py-2.5 px-3 w-[70px] text-center border-r border-white">RPL</th>
                            <th className="py-2.5 px-3 w-[75px] text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="text-[13px] text-gray-700 divide-y divide-[#e2e8f0]">
                          {filteredSemCourses.map((mk, idx) => (
                            <tr key={mk.id} className="bg-white hover:bg-gray-50/80 transition-colors">
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0]">{idx + 1}</td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-gray-800">{mk.kode}</td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-gray-900">{mk.nama}</td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-center">{mk.sks}</td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-center">
                                <span
                                  className={`text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px] inline-block ${
                                    mk.status === 'Wajib' ? 'bg-[#337ab7]' : 'bg-[#5bc0de]'
                                  }`}
                                >
                                  {mk.status}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-center">{mk.nilaiMin}</td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-center">
                                <span
                                  className={`text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px] inline-block ${
                                    mk.statusCpmk === 'Sudah Terisi' ? 'bg-[#00a65a]' : 'bg-[#dd4b39]'
                                  }`}
                                >
                                  {mk.statusCpmk}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0]">{mk.konsentrasi || '-'}</td>
                              <td className="py-2.5 px-3 border-r border-[#e2e8f0] text-center font-bold text-[#00a65a]">
                                {mk.rpl || '-'}
                              </td>
                              <td className="py-2.5 px-3 text-center">
                                <button
                                  type="button"
                                  onClick={() => openCourseModal(mk)}
                                  title="Detail CPMK"
                                  className="bg-[#00c0ef] hover:bg-[#00acd6] text-white p-1.5 rounded-[3px] inline-flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                  </svg>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="w-full border border-dashed border-gray-300 rounded-sm py-3 px-4 text-center text-[13px] text-gray-500 bg-white">
                      {appliedSearch
                        ? `Tidak ditemukan mata kuliah "${appliedSearch}" pada semester ini`
                        : 'Belum ada mata kuliah pada semester ini'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODAL DETAIL CPMK SESUAI PERSIS GAMBAR SIAKAD */}
      {cpmkModal.isOpen && cpmkModal.course && (
        <div
          className={`fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-2xs flex items-center justify-center p-4 transition-opacity duration-200 ${
            cpmkModal.isAnimating ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeCourseModal}
        >
          <div
            className={`bg-white rounded-lg shadow-2xl border border-gray-200 w-full max-w-[780px] overflow-hidden transform transition-all duration-200 ease-out ${
              cpmkModal.isAnimating ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-3'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Putih Bersih */}
            <div className="px-6 py-4 flex items-center justify-between bg-white">
              <h3 className="text-[18px] font-bold text-slate-900">Detail CPMK</h3>
              <button
                type="button"
                onClick={closeCourseModal}
                className="text-[#337ab7] hover:text-[#1e4ec2] text-xl font-semibold leading-none p-1 cursor-pointer transition-colors"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            <div className="px-6 pb-6 space-y-5">
              {/* Box Biru Muda Kode & Nama Mata Kuliah */}
              <div className="w-full bg-[#eef6fd] rounded-sm px-5 py-4 space-y-2.5 text-[13.5px]">
                <div className="flex items-baseline gap-4">
                  <span className="w-44 shrink-0 font-semibold text-[#3b6fd8]">Kode Mata Kuliah</span>
                  <span className="text-gray-800">{cpmkModal.course.kode}</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="w-44 shrink-0 font-semibold text-[#3b6fd8]">Nama Mata Kuliah</span>
                  <span className="text-gray-800">{cpmkModal.course.nama}</span>
                </div>
              </div>

              {/* Tabel CPMK */}
              <div className="w-full overflow-x-auto border-b-2 border-[#004b87]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#004b87] text-white text-[13px] font-bold">
                      <th className="py-2.5 px-3 w-[52px] border-r border-white">No.</th>
                      <th className="py-2.5 px-4 w-[140px] border-r border-white">Kode CPMK</th>
                      <th className="py-2.5 px-4">Deskripsi CPMK</th>
                    </tr>
                  </thead>
                  <tbody className="text-[13px] text-gray-700 divide-y divide-gray-200">
                    {(cpmkModal.course.cpmkList || []).length > 0 ? (
                      cpmkModal.course.cpmkList.map((cpmk, idx) => (
                        <tr key={cpmk.kode || idx} className="bg-white">
                          <td className="py-2.5 px-3 border-r border-gray-200">{idx + 1}</td>
                          <td className="py-2.5 px-4 border-r border-gray-200 font-medium text-gray-800">
                            {cpmk.kode || `CPMK-${idx + 1}`}
                          </td>
                          <td className="py-2.5 px-4 text-gray-800">
                            {typeof cpmk === 'string' ? cpmk : cpmk.deskripsi}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="bg-white">
                        <td colSpan={3} className="py-3.5 px-4 text-center text-gray-400 text-[13px]">
                          Belum ada data CPMK
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Tombol Tutup Oranye */}
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={closeCourseModal}
                  className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-4 py-2 rounded text-[13px] font-semibold transition-colors shadow-xs cursor-pointer"
                >
                  <span className="text-[12px] leading-none">✕</span>
                  <span>Tutup</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetailKesiapanRpl;
