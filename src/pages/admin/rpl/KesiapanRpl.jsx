import React, { useState, useMemo } from 'react';
import FilterSection from '../../../components/kesiapan-rpl/FilterSection';
import TableKesiapan from '../../../components/kesiapan-rpl/TableKesiapan';
import ModalTambah from '../../../components/kesiapan-rpl/ModalTambah';
import ModalDetail from '../../../components/kesiapan-rpl/ModalDetail';
import { INITIAL_KESIAPAN_DATA } from '../../../data/kesiapanData';

const KesiapanRpl = () => {
  // State Filter
  const [periode, setPeriode] = useState('2026 Genap');
  const [tahunKurikulum, setTahunKurikulum] = useState('-- Semua Tahun Kurikulum --');
  const [jenjang, setJenjang] = useState('-- Semua Jenjang --');
  const [statusCpmk, setStatusCpmk] = useState('-- Semua Status CPMK --');
  const [unit, setUnit] = useState('Universitas Ibn Khaldun');

  // State Data Tabel
  const [data, setData] = useState(INITIAL_KESIAPAN_DATA);
  const [selectedIds, setSelectedIds] = useState([]);

  // State Modal & Notifikasi
  const [isModalTambahOpen, setIsModalTambahOpen] = useState(false);
  const [detailProdi, setDetailProdi] = useState(null);
  const [notification, setNotification] = useState(null);

  // State Custom Popup Alert (Pengganti alert browser "localhost says")
  const [alertModal, setAlertModal] = useState({
    isOpen: false,
    isAnimating: false,
    title: 'Pemberitahuan',
    message: '',
    type: 'warning', // 'warning' | 'info' | 'success'
  });

  const showAlert = (message, title = 'Pemberitahuan', type = 'warning') => {
    setAlertModal({ isOpen: true, isAnimating: false, title, message, type });
    setTimeout(() => {
      setAlertModal(prev => ({ ...prev, isAnimating: true }));
    }, 30);
  };

  const closeAlert = () => {
    setAlertModal(prev => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setAlertModal(prev => ({ ...prev, isOpen: false }));
    }, 250);
  };

  // State Custom Confirmation Modal (Pengganti window.confirm)
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    isAnimating: false,
    title: 'Konfirmasi Hapus Data',
    message: '',
    onConfirm: null,
  });

  const showConfirm = (title, message, onConfirm) => {
    setConfirmModal({
      isOpen: true,
      isAnimating: false,
      title,
      message,
      onConfirm
    });
    setTimeout(() => {
      setConfirmModal(prev => ({ ...prev, isAnimating: true }));
    }, 30);
  };

  const closeConfirm = () => {
    setConfirmModal(prev => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setConfirmModal(prev => ({ ...prev, isOpen: false, onConfirm: null }));
    }, 250);
  };

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Filter Data berdasarkan pilihan filter pengguna
  const filteredData = useMemo(() => {
    return data
      .map(fakultas => {
        // Cek filter Unit (Fakultas)
        if (unit !== 'Universitas Ibn Khaldun' && fakultas.fakultasNama !== unit) {
          return null;
        }

        // Filter Program Studi dalam fakultas ini
        const matchingProdi = fakultas.prodiList.filter(prodi => {
          if (jenjang !== '-- Semua Jenjang --' && prodi.jenjang !== jenjang) {
            return false;
          }
          if (statusCpmk !== '-- Semua Status CPMK --' && prodi.statusCpmk !== statusCpmk) {
            return false;
          }
          if (tahunKurikulum !== '-- Semua Tahun Kurikulum --' && prodi.tahunKurikulum !== tahunKurikulum) {
            return false;
          }
          return true;
        });

        if (matchingProdi.length === 0) return null;

        return {
          ...fakultas,
          prodiList: matchingProdi
        };
      })
      .filter(Boolean);
  }, [data, unit, jenjang, statusCpmk, tahunKurikulum]);

  // Handler Checkbox
  const handleToggleSelect = (prodiId) => {
    setSelectedIds(prev =>
      prev.includes(prodiId)
        ? prev.filter(id => id !== prodiId)
        : [...prev, prodiId]
    );
  };

  const handleToggleSelectFaculty = (fakultasId) => {
    const targetFaculty = filteredData.find(f => f.fakultasId === fakultasId);
    if (!targetFaculty) return;

    const prodiIds = targetFaculty.prodiList.map(p => p.id);
    const isAllFacultySelected = prodiIds.every(id => selectedIds.includes(id));

    if (isAllFacultySelected) {
      setSelectedIds(prev => prev.filter(id => !prodiIds.includes(id)));
    } else {
      setSelectedIds(prev => Array.from(new Set([...prev, ...prodiIds])));
    }
  };

  const handleToggleSelectAll = () => {
    const allProdiIds = filteredData.flatMap(f => f.prodiList.map(p => p.id));
    const isAllSelected = allProdiIds.length > 0 && allProdiIds.every(id => selectedIds.includes(id));

    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(allProdiIds);
    }
  };

  // Handler Hapus Single / Bulk dengan Custom Modal Konfirmasi
  const handleDeleteSingle = (prodiId) => {
    showConfirm(
      'Konfirmasi Hapus Data',
      'Apakah Anda yakin ingin menghapus data kesiapan program studi ini?',
      () => {
        setData(prev =>
          prev.map(f => ({
            ...f,
            prodiList: f.prodiList.filter(p => p.id !== prodiId)
          }))
        );
        setSelectedIds(prev => prev.filter(id => id !== prodiId));
        showNotification('Data program studi berhasil dihapus.', 'info');
      }
    );
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) {
      showAlert('Pilih data terlebih dahulu melalui kotak centang.', 'Pemberitahuan', 'warning');
      return;
    }

    showConfirm(
      'Konfirmasi Hapus Data',
      `Apakah Anda yakin ingin menghapus ${selectedIds.length} data kesiapan program studi yang dipilih? Data yang dihapus tidak dapat dipulihkan kembali.`,
      () => {
        setData(prev =>
          prev.map(f => ({
            ...f,
            prodiList: f.prodiList.filter(p => !selectedIds.includes(p.id))
          }))
        );
        setSelectedIds([]);
        showNotification(`${selectedIds.length} data berhasil dihapus.`, 'info');
      }
    );
  };

  // Handler Tambah / Update Prodi
  const handleSaveTambah = (newConfig) => {
    setData(prev =>
      prev.map(f => ({
        ...f,
        prodiList: f.prodiList.map(p => {
          if (p.id === newConfig.prodiId) {
            return {
              ...p,
              ...newConfig
            };
          }
          return p;
        })
      }))
    );
    showNotification('Konfigurasi kesiapan RPL prodi berhasil disimpan!');
  };

  return (
    <div className="relative flex flex-col gap-5 w-full font-sans bg-[#f8fafc] p-4 sm:p-6 min-h-screen text-slate-800">

      {/* Toast Notifikasi */}
      {notification && (
        <div className={`fixed top-4 right-4 z-[100] px-4 py-3 rounded-md shadow-lg text-white text-[13.5px] font-medium flex items-center gap-2 transition-all duration-300 animate-slideIn ${notification.type === 'info' ? 'bg-[#0f3b66]' : 'bg-emerald-600'
          }`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="max-w-[1700px] w-full mx-auto flex flex-col gap-5">

        {/* HEADER SECTION */}
        <div className="flex flex-col gap-2 pb-1 border-b border-slate-200/80">
          {/* Breadcrumb Sesuai Foto */}
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5 hover:text-slate-700 cursor-pointer transition-colors">
              <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Menu
            </span>
            <span className="text-slate-300">›</span>
            <span>Rekognisi Pembelajaran Lampau</span>
            <span className="text-slate-300">›</span>
            <span className="text-slate-800 font-semibold">Kesiapan RPL dan Generate Mahasiswa</span>
          </nav>

          {/* Judul Halaman Sesuai Foto */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
              Kesiapan RPL dan Generate Mahasiswa
            </h2>
          </div>
        </div>

        {/* KOTAK FILTER MODULAR */}
        <FilterSection
          periode={periode}
          setPeriode={setPeriode}
          tahunKurikulum={tahunKurikulum}
          setTahunKurikulum={setTahunKurikulum}
          jenjang={jenjang}
          setJenjang={setJenjang}
          statusCpmk={statusCpmk}
          setStatusCpmk={setStatusCpmk}
          unit={unit}
          setUnit={setUnit}
        />

        {/* TOMBOL AKSI ATAS TABEL: + Tambah & Hapus */}
        <div className="flex justify-end items-center gap-2.5 pt-1">
          <button
            onClick={() => setIsModalTambahOpen(true)}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 h-[36px] rounded-md text-[13px] font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-[0.98] cursor-pointer"
          >
            <span className="text-[17px] leading-none">+</span>
            <span>Tambah</span>
          </button>

          <button
            onClick={handleDeleteSelected}
            className={`flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white px-4 h-[36px] rounded-md text-[13px] font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-[0.98] cursor-pointer ${selectedIds.length === 0 ? 'opacity-90' : 'opacity-100'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Hapus {selectedIds.length > 0 ? `(${selectedIds.length})` : ''}</span>
          </button>
        </div>

        {/* TABEL DATA KESIAPAN MODULAR */}
        <TableKesiapan
          data={filteredData}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onToggleSelectFaculty={handleToggleSelectFaculty}
          onToggleSelectAll={handleToggleSelectAll}
          onViewDetail={(p) => setDetailProdi(p)}
          onDeleteProdi={handleDeleteSingle}
        />

      </div>

      {/* MODAL TAMBAH KONFIGURASI */}
      <ModalTambah
        isOpen={isModalTambahOpen}
        onClose={() => setIsModalTambahOpen(false)}
        onSave={handleSaveTambah}
        faculties={data}
      />

      {/* MODAL DETAIL CPMK & KONVERSI */}
      <ModalDetail
        isOpen={Boolean(detailProdi)}
        onClose={() => setDetailProdi(null)}
        prodi={detailProdi}
      />

      {/* ===== POP UP ALERT RAPI & FORMAL (PENGGANTI BROWSER ALERT "localhost:xxxx says") ===== */}
      {alertModal.isOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[200] flex items-center justify-center p-4 transition-opacity duration-300 ${alertModal.isAnimating ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={closeAlert}
        >
          <div
            className={`bg-white rounded-2xl shadow-2xl w-full max-w-[420px] overflow-hidden border border-slate-200 transform transition-all duration-300 flex flex-col items-center text-center p-7 ${alertModal.isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ikon Warning Amber / Info Sesuai Tipe */}
            {alertModal.type === 'warning' && (
              <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-400 flex items-center justify-center text-amber-500 mb-4 shadow-sm ring-4 ring-amber-50/80">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            )}

            {alertModal.type === 'info' && (
              <div className="w-16 h-16 rounded-full bg-sky-50 border-2 border-sky-400 flex items-center justify-center text-sky-500 mb-4 shadow-sm ring-4 ring-sky-50/80">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            )}

            {alertModal.type === 'success' && (
              <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center text-emerald-500 mb-4 shadow-sm ring-4 ring-emerald-50/80">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}

            <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
              {alertModal.title}
            </h3>
            <p className="text-[13.5px] text-slate-600 leading-relaxed max-w-[340px] mb-6">
              {alertModal.message}
            </p>

            <button
              type="button"
              onClick={closeAlert}
              className="w-full py-2.5 px-6 bg-[#0f3b66] hover:bg-[#0a2745] text-white rounded-lg font-semibold text-sm transition-all shadow-sm active:scale-[0.98] cursor-pointer"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}

      {/* ===== POP UP KONFIRMASI HAPUS DATA RAPI & FORMAL ===== */}
      {confirmModal.isOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[200] flex items-center justify-center p-4 transition-opacity duration-300 ${confirmModal.isAnimating ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={closeConfirm}
        >
          <div
            className={`bg-white rounded-2xl shadow-2xl w-full max-w-[440px] overflow-hidden border border-slate-200 transform transition-all duration-300 flex flex-col items-center text-center p-7 ${confirmModal.isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ikon Hapus Merah */}
            <div className="w-16 h-16 rounded-full bg-rose-50 border-2 border-rose-300 flex items-center justify-center text-rose-600 mb-4 shadow-sm ring-4 ring-rose-50/80">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
              {confirmModal.title}
            </h3>
            <p className="text-[13.5px] text-slate-600 leading-relaxed max-w-[340px] mb-6">
              {confirmModal.message}
            </p>

            <div className="flex items-center gap-3 w-full">
              <button
                type="button"
                onClick={closeConfirm}
                className="flex-1 py-2.5 px-4 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
              >
                Batalkan
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmModal.onConfirm) confirmModal.onConfirm();
                  closeConfirm();
                }}
                className="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm rounded-lg shadow-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default KesiapanRpl;