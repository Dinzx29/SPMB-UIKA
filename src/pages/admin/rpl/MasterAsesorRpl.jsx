import React, { useState, useMemo } from 'react';
import SearchableSelect from '../../../components/ui/SearchableSelect';
import { INITIAL_ASESOR_DATA } from '../../../data/rplData';
import { UNIT_OPTIONS } from '../../../data/kesiapanData';

const MasterAsesorRpl = () => {
  // Mode Tampilan: 'list' | 'detail' | 'edit'
  const [viewMode, setViewMode] = useState('list');
  const [currentAsesor, setCurrentAsesor] = useState(null);

  // State Data Asesor
  const [asesorList, setAsesorList] = useState(INITIAL_ASESOR_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [toolbarFilter, setToolbarFilter] = useState('-- Semua --');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [notification, setNotification] = useState(null);

  // State Form Edit Biodata Asesor (Sesuai Foto 2)
  const [editFormData, setEditFormData] = useState({
    noRegistrasi: '',
    asosiasiProfesi: '',
    noKeanggotaan: '',
    jabatanAsosiasi: '',
    alamatKantorAsosiasi: '',
    teleponAsosiasi: '',
    pekerjaan: '',
    namaInstansi: '',
    jabatanInstansi: '',
    bidangKeahlian: ''
  });

  // State Modal Tambah Asesor
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formNidn, setFormNidn] = useState('');
  const [formNama, setFormNama] = useState('');
  const [formHomebase, setFormHomebase] = useState('');
  const [formProdi, setFormProdi] = useState('S1 - Teknik Informatika');
  const [formFakultas, setFormFakultas] = useState('Fakultas Teknik Dan Sains');
  const [formNoSk, setFormNoSk] = useState('');
  const [formSertifikat, setFormSertifikat] = useState('');
  const [formDapatLogin, setFormDapatLogin] = useState(true);

  // State Modal Konfirmasi Hapus (Pengganti window.confirm)
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    isAnimating: false,
    item: null,
  });

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const prodiOptions = [
    'S1 - Teknik Informatika',
    'S1 - Pendidikan Agama Islam',
    'S1 - Manajemen',
    'S1 - Akuntansi',
    'S1 - Ilmu Hukum',
    'S1 - Pendidikan Matematika',
    'S1 - Pendidikan Bahasa Inggris',
    'S1 - Teknologi Pendidikan',
    'S1 - Pendidikan Masyarakat',
    'S1 - Kesehatan Masyarakat',
    'S1 - Teknik Sipil',
    'S2 - Pendidikan Agama Islam (S2)',
    'S2 - Ekonomi Syariah (S2)'
  ];

  const fakultasOptions = UNIT_OPTIONS.filter(u => u !== 'Universitas Ibn Khaldun');

  // Filter Data Berdasarkan Toolbar & Query
  const filteredData = useMemo(() => {
    return asesorList.filter((item) => {
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;

      if (toolbarFilter === 'Nama Pegawai') {
        return (
          item.nama.toLowerCase().includes(q) ||
          item.nidn.includes(q)
        );
      }

      if (toolbarFilter === 'Homebase') {
        return (item.homebase || '').toLowerCase().includes(q);
      }

      return (
        item.nama.toLowerCase().includes(q) ||
        item.nidn.includes(q) ||
        (item.homebase && item.homebase.toLowerCase().includes(q)) ||
        (item.prodi && item.prodi.toLowerCase().includes(q))
      );
    });
  }, [asesorList, searchQuery, toolbarFilter]);

  // Data terpaginasi untuk halaman aktif
  const displayedData = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredData.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredData, currentPage, rowsPerPage]);

  // Handler Buka Detail Asesor (Masuk ke Tampilan Foto 1)
  const handleOpenDetail = (item) => {
    setCurrentAsesor(item);
    setViewMode('detail');
  };

  // Handler Masuk ke Mode Edit (Masuk ke Tampilan Foto 2)
  const handleStartEdit = () => {
    if (!currentAsesor) return;
    setEditFormData({
      noRegistrasi: currentAsesor.noRegistrasi || '',
      asosiasiProfesi: currentAsesor.asosiasiProfesi || '',
      noKeanggotaan: currentAsesor.noKeanggotaan || '',
      jabatanAsosiasi: currentAsesor.jabatanAsosiasi || '',
      alamatKantorAsosiasi: currentAsesor.alamatKantorAsosiasi || '',
      teleponAsosiasi: currentAsesor.teleponAsosiasi || '',
      pekerjaan: currentAsesor.pekerjaan || '',
      namaInstansi: currentAsesor.namaInstansi || '',
      jabatanInstansi: currentAsesor.jabatanInstansi || '',
      bidangKeahlian: currentAsesor.bidangKeahlian || ''
    });
    setViewMode('edit');
  };

  // Handler Simpan Hasil Edit Biodata Asesor
  const handleSaveEdit = (e) => {
    e?.preventDefault();
    if (!currentAsesor) return;

    const updatedAsesor = {
      ...currentAsesor,
      ...editFormData
    };

    setAsesorList(prev => prev.map(item => item.id === currentAsesor.id ? updatedAsesor : item));
    setCurrentAsesor(updatedAsesor);
    setViewMode('detail');
    showNotification('Biodata asesor berhasil diperbarui!');
  };

  // Handler Batal Edit (Kembali ke Detail)
  const handleCancelEdit = () => {
    setViewMode('detail');
  };

  // Handler Kembali ke Daftar Tabel
  const handleBackToList = () => {
    setViewMode('list');
  };

  // Handler Buka & Tutup Modal Hapus
  const handleDeleteClick = (item) => {
    setDeleteModal({ isOpen: true, isAnimating: false, item });
    setTimeout(() => {
      setDeleteModal(prev => ({ ...prev, isAnimating: true }));
    }, 30);
  };

  const closeDeleteModal = () => {
    setDeleteModal(prev => ({ ...prev, isAnimating: false }));
    setTimeout(() => {
      setDeleteModal(prev => ({ ...prev, isOpen: false, item: null }));
    }, 250);
  };

  const handleConfirmDelete = () => {
    if (deleteModal.item) {
      setAsesorList((prev) => prev.filter((item) => item.id !== deleteModal.item.id));
      showNotification(`Asesor ${deleteModal.item.nama} berhasil dihapus.`, 'info');
    }
    closeDeleteModal();
  };

  // Handler Submit Tambah Asesor
  const handleAddAsesor = (e) => {
    e.preventDefault();
    if (!formNidn || !formNama) {
      alert('NIDN dan Nama Lengkap wajib diisi!');
      return;
    }

    const newAsesor = {
      id: Date.now(),
      nidn: formNidn.trim(),
      nama: formNama.trim().toUpperCase(),
      homebase: formHomebase.trim(),
      dapatLogin: formDapatLogin,
      prodi: formProdi,
      fakultas: formFakultas,
      noSk: formNoSk || `SK-ASESOR/UIKA/2026/${Math.floor(100 + Math.random() * 900)}`,
      sertifikat: formSertifikat || `BNSP-RPL-2026-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Aktif',
      noRegistrasi: '',
      asosiasiProfesi: '',
      noKeanggotaan: '',
      jabatanAsosiasi: '',
      alamatKantorAsosiasi: '',
      teleponAsosiasi: '',
      pekerjaan: '',
      namaInstansi: '',
      jabatanInstansi: '',
      bidangKeahlian: ''
    };

    setAsesorList((prev) => [newAsesor, ...prev]);
    setIsModalOpen(false);
    setFormNidn('');
    setFormNama('');
    setFormHomebase('');
    setFormNoSk('');
    setFormSertifikat('');
    showNotification(`Asesor ${newAsesor.nama} berhasil ditambahkan!`);
  };

  return (
    <div className="relative flex flex-col gap-4 w-full font-sans bg-[#f8fafc] p-4 sm:p-6 min-h-screen text-slate-800">
      
      {/* Toast Notifikasi */}
      {notification && (
        <div className={`fixed top-4 right-4 z-[100] px-4 py-3 rounded-md shadow-lg text-white text-[13.5px] font-medium flex items-center gap-2 transition-all duration-300 animate-slideIn ${
          notification.type === 'info' ? 'bg-[#0f3b66]' : 'bg-[#00a65a]'
        }`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="max-w-[1700px] w-full mx-auto flex flex-col gap-4">
        
        {/* ==================================================================== */}
        {/* TAMPILAN 1: MODE DETAIL ATAU EDIT BIODATA ASESOR (PERSIS SESUAI FOTO) */}
        {/* ==================================================================== */}
        {viewMode !== 'list' && currentAsesor && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            
            {/* Header & Breadcrumb Detail (Sesuai Foto 1 & 2) */}
            <div>
              <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-1.5">
                <svg className="w-4 h-4 cursor-pointer text-gray-600 hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="text-gray-400">›</span>
                <span className="text-gray-600">Rekognisi Pembelajaran Lampau</span>
                <span className="text-gray-400">›</span>
                <button onClick={handleBackToList} className="text-gray-600 hover:text-blue-700">Master Asesor RPL</button>
                <span className="text-gray-400">›</span>
                <span className="text-gray-700 font-medium">Detail Biodata Asesor</span>
              </div>
              <div className="flex items-baseline gap-3">
                <h2 className="text-2xl sm:text-[26px] font-bold text-[#1e293b] tracking-tight">
                  Master Asesor RPL
                </h2>
                <span className="text-[16px] text-gray-400 font-light">
                  Detail Biodata Asesor
                </span>
              </div>
            </div>

            {/* Kotak Card Utama (Border Top Hijau #00a65a Persis Foto) */}
            <div className="w-full bg-white border border-gray-200 border-t-[3px] border-t-[#00a65a] rounded-sm p-4 sm:p-5 shadow-xs relative">
              
              {/* Toolbar Atas Detail / Edit (Persis Foto 1 & 2) */}
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                
                {/* Kiri: Kolom Pencarian dengan Tombol Biru */}
                <div className="flex items-center h-[34px] rounded-sm border border-gray-300 bg-white overflow-hidden shadow-2xs w-full max-w-[320px]">
                  <input
                    type="text"
                    placeholder="Cari Master Asesor RPL"
                    className="h-full pl-3 pr-2 text-[13px] outline-none w-full text-gray-700 bg-transparent placeholder-gray-400"
                  />
                  <button
                    type="button"
                    className="bg-[#286090] hover:bg-[#204d74] text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>

                {/* Kanan: Tombol Aksi Sesuai Mode */}
                <div className="flex items-center gap-2">
                  
                  {/* Mode DETAIL (Foto 1): Kembali ke Daftar & Edit */}
                  {viewMode === 'detail' && (
                    <>
                      <button
                        type="button"
                        onClick={handleBackToList}
                        className="flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-medium transition-colors shadow-2xs cursor-pointer"
                      >
                        <span className="text-[14px]">‹</span>
                        <span>Kembali ke Daftar</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleStartEdit}
                        className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-medium transition-colors shadow-2xs cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                        <span>Edit</span>
                      </button>
                    </>
                  )}

                  {/* Mode EDIT (Foto 2): Kembali ke Daftar, Simpan & Batal */}
                  {viewMode === 'edit' && (
                    <>
                      <button
                        type="button"
                        onClick={handleBackToList}
                        className="flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-medium transition-colors shadow-2xs cursor-pointer"
                      >
                        <span className="text-[14px]">‹</span>
                        <span>Kembali ke Daftar</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-medium transition-colors shadow-2xs cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                        </svg>
                        <span>Simpan</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-medium transition-colors shadow-2xs cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Batal</span>
                      </button>
                    </>
                  )}

                </div>

              </div>

              {/* Grid 2 Kolom Formulir Detail / Edit (Persis Foto 1 & 2) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3.5">
                
                {/* Kolom Kiri */}
                <div className="space-y-3.5">
                  
                  {/* Nama Asesor (Teks tetap di kedua mode) */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Nama Asesor
                    </label>
                    <span className="text-[13px] text-gray-900 font-medium">
                      {currentAsesor.nama}
                    </span>
                  </div>

                  {/* Nomor Registrasi Asesor RPL */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Nomor Registrasi Asesor RPL
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.noRegistrasi}
                        onChange={(e) => setEditFormData({ ...editFormData, noRegistrasi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.noRegistrasi || ''}</span>
                    )}
                  </div>

                  {/* Nama Asosiasi/Organisasi Profesi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Nama Asosiasi/Organisasi Profesi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.asosiasiProfesi}
                        onChange={(e) => setEditFormData({ ...editFormData, asosiasiProfesi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.asosiasiProfesi || ''}</span>
                    )}
                  </div>

                  {/* Nomor Keanggotaan Asosiasi/Organisasi Profesi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Nomor Keanggotaan Asosiasi/Organisasi Profesi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.noKeanggotaan}
                        onChange={(e) => setEditFormData({ ...editFormData, noKeanggotaan: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.noKeanggotaan || ''}</span>
                    )}
                  </div>

                  {/* Jabatan dalam Asosiasi/Organisasi Profesi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Jabatan dalam Asosiasi/Organisasi Profesi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.jabatanAsosiasi}
                        onChange={(e) => setEditFormData({ ...editFormData, jabatanAsosiasi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.jabatanAsosiasi || ''}</span>
                    )}
                  </div>

                  {/* Alamat Kantor Asosiasi/Organisasi Profesi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Alamat Kantor Asosiasi/Organisasi Profesi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.alamatKantorAsosiasi}
                        onChange={(e) => setEditFormData({ ...editFormData, alamatKantorAsosiasi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.alamatKantorAsosiasi || ''}</span>
                    )}
                  </div>

                </div>

                {/* Kolom Kanan */}
                <div className="space-y-3.5">
                  
                  {/* Homebase */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Homebase
                    </label>
                    <span className="text-[13px] text-gray-900 font-medium">
                      {currentAsesor.homebase || currentAsesor.prodi || 'S1 - Pendidikan Bahasa Inggris'}
                    </span>
                  </div>

                  {/* Nomor Telepon/Fax Asosiasi/Organisasi Profesi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Nomor Telepon/Fax Asosiasi/Organisasi Profesi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.teleponAsosiasi}
                        onChange={(e) => setEditFormData({ ...editFormData, teleponAsosiasi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.teleponAsosiasi || ''}</span>
                    )}
                  </div>

                  {/* Pekerjaan */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Pekerjaan
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.pekerjaan}
                        onChange={(e) => setEditFormData({ ...editFormData, pekerjaan: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.pekerjaan || ''}</span>
                    )}
                  </div>

                  {/* Nama Instansi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Nama Instansi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.namaInstansi}
                        onChange={(e) => setEditFormData({ ...editFormData, namaInstansi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.namaInstansi || ''}</span>
                    )}
                  </div>

                  {/* Jabatan pada Instansi */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Jabatan pada Instansi
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.jabatanInstansi}
                        onChange={(e) => setEditFormData({ ...editFormData, jabatanInstansi: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.jabatanInstansi || ''}</span>
                    )}
                  </div>

                  {/* Bidang Keahlian/Profesi yang Ditekuni Selama Bekerja */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-gray-100 pb-3 min-h-[38px]">
                    <label className="sm:w-64 text-[13px] font-bold text-[#286090] shrink-0">
                      Bidang Keahlian/Profesi yang Ditekuni Selama Bekerja
                    </label>
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={editFormData.bidangKeahlian}
                        onChange={(e) => setEditFormData({ ...editFormData, bidangKeahlian: e.target.value })}
                        className="w-full max-w-[360px] h-[34px] border border-gray-300 rounded-sm px-3 text-[13px] text-gray-700 outline-none focus:border-blue-500 bg-white"
                      />
                    ) : (
                      <span className="text-[13px] text-gray-800">{currentAsesor.bidangKeahlian || ''}</span>
                    )}
                  </div>

                </div>

              </div>

            </div>

          </div>
        )}

        {/* ==================================================================== */}
        {/* TAMPILAN 2: DAFTAR TABEL MASTER ASESOR RPL (DEFAULT) */}
        {/* ==================================================================== */}
        {viewMode === 'list' && (
          <>
            {/* HEADER SECTION (PERSIS SEPERTI DI FOTO) */}
            <div>
              <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mb-1.5 font-normal">
                <svg className="w-4 h-4 cursor-pointer text-gray-600 hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="text-gray-400">›</span>
                <span className="text-gray-500 hover:text-gray-700 cursor-pointer">Rekognisi Pembelajaran Lampau</span>
                <span className="text-gray-400">›</span>
                <span className="text-gray-700 font-medium">Master Asesor RPL</span>
              </div>
              <h2 className="text-2xl sm:text-[26px] font-bold text-[#1e293b] tracking-tight">
                Master Asesor RPL
              </h2>
            </div>

            {/* CARD UTAMA (BORDER TOP HIJAU #00a65a PERSIS FOTO) */}
            <div className="w-full bg-white border border-gray-200 border-t-[3px] border-t-[#00a65a] rounded-sm p-4 sm:p-5 shadow-xs relative z-10 transition-all">

              {/* TOOLBAR ATAS: DROPDOWN, PENCARIAN & TOMBOL TAMBAH (PERSIS SEPERTI DI FOTO) */}
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-4">
                
                {/* Bagian Kiri: Dropdown Filter & Search Bar Terpadu */}
                <div className="flex flex-wrap items-center gap-2">
                  
                  {/* Dropdown Filter "-- Semua --" */}
                  <select
                    value={toolbarFilter}
                    onChange={(e) => setToolbarFilter(e.target.value)}
                    className="border border-gray-300 rounded-sm h-[34px] px-3 text-[13px] outline-none bg-white min-w-[140px] text-gray-700 cursor-pointer shadow-2xs hover:border-gray-400 focus:border-emerald-500"
                  >
                    <option value="-- Semua --">-- Semua --</option>
                    <option value="Nama Pegawai">Nama Pegawai</option>
                    <option value="Homebase">Homebase</option>
                  </select>

                  {/* Input Group Pencarian Terpadu dengan Tombol Hijau & Biru */}
                  <div className="flex items-center h-[34px] rounded-sm border border-gray-300 bg-white overflow-hidden shadow-2xs focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
                    <input
                      type="text"
                      placeholder="Cari Master Asesor RPL"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="h-full pl-3 pr-2 text-[13px] outline-none w-[200px] sm:w-[260px] text-gray-700 bg-transparent placeholder-gray-400"
                    />
                    <div className="flex items-center h-full border-l border-gray-300 shrink-0">
                      {/* Tombol Cari (Hijau) */}
                      <button
                        type="button"
                        title="Cari"
                        className="bg-[#00a65a] hover:bg-[#008d4c] text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </button>
                      {/* Tombol Reset (Biru Tua) */}
                      <button
                        type="button"
                        title="Reset Pencarian"
                        onClick={() => { setSearchQuery(''); setToolbarFilter('-- Semua --'); }}
                        className="bg-[#286090] hover:bg-[#204d74] text-white px-3.5 h-full flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                    </div>
                  </div>

                </div>

                {/* Bagian Kanan: Tombol + Tambah (Hijau) */}
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[34px] rounded-sm text-[13px] font-bold transition-colors shadow-2xs cursor-pointer"
                  >
                    <span className="text-[16px] leading-none font-bold">+</span>
                    <span>Tambah</span>
                  </button>
                </div>

              </div>

              {/* TABEL DATA ASESOR (WARNA & TATA LETAK PERSIS SEPERTI DI FOTO) */}
              <div className="overflow-x-auto border border-[#cbd5e1] rounded-sm">
                <table className="w-full text-left text-[13px] text-gray-700 border-collapse min-w-[950px]">
                  <thead>
                    <tr className="bg-[#004b87] text-white">
                      <th className="px-3 py-3 font-semibold border-r border-[#005a9c] w-[5%] text-center">
                        No.
                      </th>
                      <th className="px-4 py-3 font-semibold border-r border-[#005a9c] w-[50%] text-center">
                        Nama Pegawai
                      </th>
                      <th className="px-4 py-3 font-semibold border-r border-[#005a9c] w-[20%] text-center">
                        Homebase
                      </th>
                      <th className="px-3 py-3 font-semibold border-r border-[#005a9c] w-[13%] text-center">
                        Dapat Login?
                      </th>
                      <th className="px-3 py-3 font-semibold text-center w-[12%]">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedData.length > 0 ? (
                      displayedData.map((item, index) => {
                        const rowNumber = (currentPage - 1) * rowsPerPage + index + 1;
                        return (
                          <tr
                            key={item.id}
                            className={`border-b border-[#e5e7eb] transition-colors ${
                              index % 2 === 0 ? 'bg-white hover:bg-[#f1f5f9]' : 'bg-[#f9fafc] hover:bg-[#f1f5f9]'
                            }`}
                          >
                            {/* No. */}
                            <td className="px-3 py-3 text-center border-r border-[#e5e7eb] font-normal text-gray-700">
                              {rowNumber}
                            </td>

                            {/* Nama Pegawai: NIDN - NAMA */}
                            <td className="px-4 py-3 border-r border-[#e5e7eb] text-gray-900 font-normal">
                              <span>{item.nidn} - {item.nama}</span>
                            </td>

                            {/* Homebase */}
                            <td className="px-4 py-3 border-r border-[#e5e7eb] text-gray-700">
                              {item.homebase || ''}
                            </td>

                            {/* Dapat Login? (Centang Hijau Sesuai Foto) */}
                            <td className="px-3 py-3 text-center border-r border-[#e5e7eb]">
                              {item.dapatLogin !== false ? (
                                <span className="text-[#00a65a] font-bold text-[17px] leading-none select-none">
                                  ✔
                                </span>
                              ) : (
                                <span className="text-gray-400 font-bold text-[14px] leading-none select-none">
                                  -
                                </span>
                              )}
                            </td>

                            {/* Aksi: Tombol Mata Cyan & Tombol Sampah Merah (Persis Sesuai Foto) */}
                            <td className="px-3 py-3 text-center">
                              <div className="flex justify-center items-center gap-1.5">
                                {/* Tombol Detail (Cyan) -> Buka Tampilan Detail Biodata Asesor */}
                                <button
                                  type="button"
                                  title="Lihat Detail Biodata Asesor"
                                  onClick={() => handleOpenDetail(item)}
                                  className="bg-[#00c0ef] hover:bg-[#00acd6] text-white p-1.5 rounded-sm transition-colors shadow-2xs cursor-pointer"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                  </svg>
                                </button>

                                {/* Tombol Hapus (Merah) */}
                                <button
                                  type="button"
                                  title="Hapus Asesor"
                                  onClick={() => handleDeleteClick(item)}
                                  className="bg-[#dd4b39] hover:bg-[#c23321] text-white p-1.5 rounded-sm transition-colors shadow-2xs cursor-pointer"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-4 py-10 text-center text-gray-500 bg-white">
                          Tidak ada data asesor yang sesuai dengan pencarian.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION BAWAH TABEL (PERSIS SEPERTI DI FOTO) */}
              <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-3">
                
                {/* Badge Info Data */}
                <div className="bg-[#f0f4f8] border border-gray-200 rounded-sm px-3.5 py-1.5 w-full sm:w-auto">
                  <span className="text-[13px] text-gray-700">
                    Hal {currentPage}/4 ({asesorList.length > 39 ? asesorList.length : 39} data, 0.0064 detik)
                  </span>
                </div>

                {/* Kontrol Paginasi & Dropdown Baris */}
                <div className="flex flex-wrap items-center gap-3">
                  
                  {/* Dropdown 10 baris */}
                  <select
                    value={rowsPerPage}
                    onChange={(e) => {
                      setRowsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded-sm py-1.5 px-3 text-[13px] outline-none bg-white cursor-pointer hover:border-gray-400"
                  >
                    <option value="10">10 baris</option>
                    <option value="25">25 baris</option>
                    <option value="50">50 baris</option>
                    <option value="100">100 baris</option>
                  </select>

                  {/* Tombol Angka Halaman */}
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 rounded-l-sm text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                      «
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 border-t border-b border-gray-300 bg-white text-gray-500 hover:bg-gray-50 text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                      ‹
                    </button>

                    {[1, 2, 3, 4].map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1.5 border-t border-b border-gray-300 text-[13px] cursor-pointer transition-colors ${
                          currentPage === page
                            ? 'bg-[#004b87] text-white font-medium border-[#004b87]'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => setCurrentPage(prev => Math.min(4, prev + 1))}
                      disabled={currentPage === 4}
                      className="px-3 py-1.5 border-t border-b border-gray-300 bg-white text-gray-500 hover:bg-gray-50 text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                      ›
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentPage(4)}
                      disabled={currentPage === 4}
                      className="px-3 py-1.5 border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 rounded-r-sm text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                      »
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </>
        )}

      </div>

      {/* ===== MODAL TAMBAH ASESOR ===== */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4 transition-opacity"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#004b87] px-6 py-4 flex items-center justify-between text-white">
              <h3 className="text-[16px] font-bold">Tambah Data Asesor RPL</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-white/80 hover:text-white text-2xl font-bold leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddAsesor} className="p-6 space-y-4 text-[13px]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">NIDN / NIK *</label>
                  <input
                    type="text"
                    required
                    value={formNidn}
                    onChange={(e) => setFormNidn(e.target.value)}
                    placeholder="Contoh: 0416067004"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[13px] outline-none focus:border-[#004b87]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Homebase</label>
                  <input
                    type="text"
                    value={formHomebase}
                    onChange={(e) => setFormHomebase(e.target.value)}
                    placeholder="Contoh: S1 - Manajemen"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[13px] outline-none focus:border-[#004b87]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Nama Lengkap & Gelar *</label>
                <input
                  type="text"
                  required
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  placeholder="Contoh: INDAH SRI REDJEKI, S.Pd., M.Pd."
                  className="w-full border border-gray-300 rounded px-3 py-2 text-[13px] outline-none focus:border-[#004b87]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Program Studi</label>
                <SearchableSelect
                  options={prodiOptions}
                  value={formProdi}
                  onChange={setFormProdi}
                  placeholder="Pilih Program Studi..."
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Fakultas / Unit</label>
                <SearchableSelect
                  options={fakultasOptions}
                  value={formFakultas}
                  onChange={setFormFakultas}
                  placeholder="Pilih Fakultas..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Nomor SK Penugasan</label>
                  <input
                    type="text"
                    value={formNoSk}
                    onChange={(e) => setFormNoSk(e.target.value)}
                    placeholder="Contoh: SK-ASESOR/UIKA/2026/011"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[13px] outline-none focus:border-[#004b87]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">No. Sertifikat Asesor</label>
                  <input
                    type="text"
                    value={formSertifikat}
                    onChange={(e) => setFormSertifikat(e.target.value)}
                    placeholder="Contoh: BNSP-RPL-2026-0011"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-[13px] outline-none focus:border-[#004b87]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="dapatLogin"
                  checked={formDapatLogin}
                  onChange={(e) => setFormDapatLogin(e.target.checked)}
                  className="w-4 h-4 cursor-pointer accent-[#004b87] rounded"
                />
                <label htmlFor="dapatLogin" className="text-gray-700 font-medium cursor-pointer">
                  Dapat Login ke Sistem Penilaian RPL
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 text-[13px] font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#00a65a] hover:bg-[#008d4c] text-white font-bold rounded text-[13px] transition-colors shadow-2xs"
                >
                  Simpan Asesor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===== POP UP KONFIRMASI HAPUS ASESOR RAPI & FORMAL ===== */}
      {deleteModal.isOpen && (
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[200] flex items-center justify-center p-4 transition-opacity duration-300 ${
            deleteModal.isAnimating ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={closeDeleteModal}
        >
          <div
            className={`bg-white rounded-2xl shadow-2xl w-full max-w-[440px] overflow-hidden border border-slate-200 transform transition-all duration-300 flex flex-col items-center text-center p-7 ${
              deleteModal.isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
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
              Konfirmasi Hapus Asesor
            </h3>
            <p className="text-[13.5px] text-slate-600 leading-relaxed max-w-[340px] mb-6">
              Apakah Anda yakin ingin menghapus data asesor <strong>{deleteModal.item?.nama}</strong>? Data yang dihapus tidak dapat dipulihkan.
            </p>

            <div className="flex items-center gap-3 w-full">
              <button
                type="button"
                onClick={closeDeleteModal}
                className="flex-1 py-2.5 px-4 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
              >
                Batalkan
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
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

export default MasterAsesorRpl;