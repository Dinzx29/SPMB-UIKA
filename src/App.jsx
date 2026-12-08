import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './context/Login';
import DashboardLayout from './components/ui/DashboardLayout';
import AdminDashboard from './pages/admin/Dashboard';
import Pendaftar from './pages/admin/Pendaftar';
import DataPendaftar from './pages/admin/DataPendaftar'; // Import Detail/Tambah Pendaftar
import OneDayService from './pages/admin/OneDayService';
import OdsPencarianPendaftar from './pages/admin/OdsPencarianPendaftar'; //  Import Pencarian Pendaftar ODS
import LeadsMaukuliah from './pages/admin/LeadsMaukuliah'; // Import halaman Leads Maukuliah
import LoginAs from './pages/admin/LoginAs'; //  Import halaman Login As / Pencarian Pendaftar
import Profil from './pages/admin/Profil'; //Import halaman Lihat Profil Akun

// Import Modul & Laporan Rekognisi Pembelajaran Lampau (RPL) Terpisah & Rapi
import KesiapanRpl from './pages/admin/rpl/KesiapanRpl';
import DetailKesiapanRpl from './pages/admin/rpl/DetailKesiapanRpl';
import MasterAsesorRpl from './pages/admin/rpl/MasterAsesorRpl';
import SeleksiRpl from './pages/admin/rpl/SeleksiRpl';
import RekapPendaftarRpl from './pages/admin/rpl/laporan/RekapPendaftarRpl';
import SierraRpl from './pages/admin/rpl/laporan/SierraRpl';
import SkPenerimaanRpl from './pages/admin/rpl/laporan/SkPenerimaanRpl';
import HasilPenilaianRpl from './pages/admin/rpl/laporan/HasilPenilaianRpl';

// 🔥 Import Modul Pengaturan SPMB
import PeriodePendaftaran from './pages/admin/pengaturan/PeriodePendaftaran';
import TambahPeriodePendaftaran from './pages/admin/pengaturan/TambahPeriodePendaftaran';
import DetailPeriodePendaftaran from './pages/admin/pengaturan/DetailPeriodePendaftaran';
import ProgramStudi from './pages/admin/pengaturan/ProgramStudi';
import SeleksiPendaftaran from './pages/admin/pengaturan/SeleksiPendaftaran';
import SyaratSeleksi from './pages/admin/pengaturan/SyaratSeleksi';
import JadwalSeleksi from './pages/admin/pengaturan/JadwalSeleksi';
import Ukt from './pages/admin/pengaturan/Ukt';
import PengaturanPmb from './pages/admin/pengaturan/PengaturanPmb';

// 🔥 Import Modul Seleksi SPMB
import NilaiSeleksi from './pages/admin/seleksi/NilaiSeleksi';
import SyaratSeleksiMenu from './pages/admin/seleksi/SyaratSeleksi';
import PengisianNilai from './pages/admin/seleksi/PengisianNilai';
import KelengkapanSyarat from './pages/admin/seleksi/KelengkapanSyarat';
import UktPendaftar from './pages/admin/seleksi/UktPendaftar';
import KipKuliah from './pages/admin/seleksi/KipKuliah';

// 🔥 Import Modul Kelulusan SPMB
import RekomendasiProdi from './pages/admin/kelulusan/RekomendasiProdi';
import RegistrasiUlang from './pages/admin/kelulusan/RegistrasiUlang';
import GenerateMahasiswa from './pages/admin/kelulusan/GenerateMahasiswa';
import PembatalanNim from './pages/admin/kelulusan/PembatalanNim';

// 🔥 Import Modul Referensi SPMB (Terpisah & Rapi per Kategori)
import Gelombang from './pages/admin/referensi/pendaftaran/Gelombang';
import JalurPendaftaran from './pages/admin/referensi/pendaftaran/JalurPendaftaran';
import SistemKuliah from './pages/admin/referensi/pendaftaran/SistemKuliah';
import JenisProgram from './pages/admin/referensi/pendaftaran/JenisProgram';
import JenisPendaftaran from './pages/admin/referensi/pendaftaran/JenisPendaftaran';

import PengumumanInformasi from './pages/admin/referensi/berita/PengumumanInformasi';
import DetailPengumuman from './pages/admin/referensi/berita/DetailPengumuman';
import TautanLink from './pages/admin/referensi/berita/TautanLink';
import Broadcast from './pages/admin/referensi/berita/Broadcast';
import DetailBroadcast from './pages/admin/referensi/berita/DetailBroadcast';

import JenisSeleksi from './pages/admin/referensi/seleksi/JenisSeleksi';
import DetailJenisSeleksi from './pages/admin/referensi/seleksi/DetailJenisSeleksi';
import KomposisiSeleksi from './pages/admin/referensi/seleksi/KomposisiSeleksi';
import JenisSyarat from './pages/admin/referensi/seleksi/JenisSyarat';
import Syarat from './pages/admin/referensi/seleksi/Syarat';
import DetailSyarat from './pages/admin/referensi/seleksi/DetailSyarat';
import MataPelajaran from './pages/admin/referensi/seleksi/MataPelajaran';
import PenilaianRapor from './pages/admin/referensi/seleksi/PenilaianRapor';

import JenisInstitusi from './pages/admin/referensi/pendidikan/JenisInstitusi';
import Sekolah from './pages/admin/referensi/pendidikan/Sekolah';
import DetailSekolah from './pages/admin/referensi/pendidikan/DetailSekolah';
import PerguruanTinggi from './pages/admin/referensi/pendidikan/PerguruanTinggi';
import ProdiPerguruanTinggi from './pages/admin/referensi/pendidikan/ProdiPerguruanTinggi';

import Negara from './pages/admin/referensi/wilayah/Negara';
import Provinsi from './pages/admin/referensi/wilayah/Provinsi';
import KotaKabupaten from './pages/admin/referensi/wilayah/KotaKabupaten';
import Kecamatan from './pages/admin/referensi/wilayah/Kecamatan';

import Agama from './pages/admin/referensi/biodata/Agama';
import Pekerjaan from './pages/admin/referensi/biodata/Pekerjaan';
import Penghasilan from './pages/admin/referensi/biodata/Penghasilan';
import JasAlmamater from './pages/admin/referensi/biodata/JasAlmamater';

import Ruang from './pages/admin/referensi/pelengkap/Ruang';
import Rekomendasi from './pages/admin/referensi/pelengkap/Rekomendasi';
import DetailRekomendasi from './pages/admin/referensi/pelengkap/DetailRekomendasi';
import PertanyaanKuesioner from './pages/admin/referensi/pelengkap/PertanyaanKuesioner';
import DetailKuesioner from './pages/admin/referensi/pelengkap/DetailKuesioner';
import ReferensiWebsite from './pages/admin/referensi/pelengkap/ReferensiWebsite';

import JenisDokumenRpl from './pages/admin/referensi/JenisDokumenRpl';

// 🔥 Import Modul Laporan SPMB (Terpisah & Rapi per Kategori)
import LaporanBiodata from './pages/admin/laporan/pendaftar/LaporanBiodata';
import LaporanUkt from './pages/admin/laporan/pendaftar/LaporanUkt';
import LaporanBidikmisi from './pages/admin/laporan/pendaftar/LaporanBidikmisi';
import LaporanPerTahap from './pages/admin/laporan/pendaftar/LaporanPerTahap';
import LaporanBuktiPendaftaran from './pages/admin/laporan/pendaftar/LaporanBuktiPendaftaran';
import LaporanPilihanProdi from './pages/admin/laporan/pendaftar/LaporanPilihanProdi';
import LaporanPerekomendasi from './pages/admin/laporan/pendaftar/LaporanPerekomendasi';
import LaporanPerhitunganUkt from './pages/admin/laporan/pendaftar/LaporanPerhitunganUkt';

import LaporanJadwalSeleksi from './pages/admin/laporan/seleksi/LaporanJadwalSeleksi';
import LaporanDaftarHadir from './pages/admin/laporan/seleksi/LaporanDaftarHadir';
import LaporanKartuUjian from './pages/admin/laporan/seleksi/LaporanKartuUjian';
import LaporanNilaiSeleksi from './pages/admin/laporan/seleksi/LaporanNilaiSeleksi';
import LaporanPresensiRuangUjian from './pages/admin/laporan/seleksi/LaporanPresensiRuangUjian';
import LaporanSyaratSeleksi from './pages/admin/laporan/seleksi/LaporanSyaratSeleksi';
import LaporanRaporPendaftar from './pages/admin/laporan/seleksi/LaporanRaporPendaftar';

import LaporanRekomendasiProdi from './pages/admin/laporan/kelulusan/LaporanRekomendasiProdi';
import LaporanKelulusanPendaftar from './pages/admin/laporan/kelulusan/LaporanKelulusanPendaftar';
import LaporanDaftarUlang from './pages/admin/laporan/kelulusan/LaporanDaftarUlang';
import LaporanCetakKtm from './pages/admin/laporan/kelulusan/LaporanCetakKtm';
import LaporanLoa from './pages/admin/laporan/kelulusan/LaporanLoa';
import LaporanSuratPernyataan from './pages/admin/laporan/kelulusan/LaporanSuratPernyataan';
import LaporanDiterimaPerProdi from './pages/admin/laporan/kelulusan/LaporanDiterimaPerProdi';
import LaporanPembatalanNim from './pages/admin/laporan/kelulusan/LaporanPembatalanNim';

import LaporanRekapPendaftar from './pages/admin/laporan/rekapitulasi/LaporanRekapPendaftar';
import LaporanRekapSekolah from './pages/admin/laporan/rekapitulasi/LaporanRekapSekolah';
import LaporanRekapKota from './pages/admin/laporan/rekapitulasi/LaporanRekapKota';
import LaporanRekapProdi from './pages/admin/laporan/rekapitulasi/LaporanRekapProdi';
import LaporanKuotaUkt from './pages/admin/laporan/rekapitulasi/LaporanKuotaUkt';
import LaporanRekapBidikmisi from './pages/admin/laporan/rekapitulasi/LaporanRekapBidikmisi';
import LaporanRekapRekomendasiProdi from './pages/admin/laporan/rekapitulasi/LaporanRekapRekomendasiProdi';
import LaporanRekapKuesioner from './pages/admin/laporan/rekapitulasi/LaporanRekapKuesioner';
import LaporanPersentaseKuesioner from './pages/admin/laporan/rekapitulasi/LaporanPersentaseKuesioner';
import LaporanUkuranJas from './pages/admin/laporan/rekapitulasi/LaporanUkuranJas';
import LaporanRekapRekomendasi from './pages/admin/laporan/rekapitulasi/LaporanRekapRekomendasi';

import LaporanManual from './pages/admin/laporan/LaporanManual';
import DaftarNotifikasi from './pages/admin/DaftarNotifikasi';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Halaman Login selalu tampil di rute utama saat npm run dev dibuka */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route path="/admin/dashboard" element={<ProtectedRoute><DashboardLayout><AdminDashboard /></DashboardLayout></ProtectedRoute>} />

          <Route path="/admin/pendaftar" element={<ProtectedRoute><DashboardLayout><Pendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pendaftar" element={<ProtectedRoute><DashboardLayout><DataPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pendaftar/tambah" element={<ProtectedRoute><DashboardLayout><DataPendaftar /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute One Day Service */}
          <Route path="/admin/one_day_service" element={<ProtectedRoute><DashboardLayout><OneDayService /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ods_pencarianpendaftar" element={<ProtectedRoute><DashboardLayout><OdsPencarianPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/one_day_service/pencarian" element={<ProtectedRoute><DashboardLayout><OdsPencarianPendaftar /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Leads Maukuliah */}
          <Route path="/admin/list_leads" element={<ProtectedRoute><DashboardLayout><LeadsMaukuliah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pendaftar/list_leads" element={<ProtectedRoute><DashboardLayout><LeadsMaukuliah /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Login As & Profil Akun */}
          <Route path="/admin/login_as" element={<ProtectedRoute><DashboardLayout><LoginAs /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/login-as" element={<ProtectedRoute><DashboardLayout><LoginAs /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/profil" element={<ProtectedRoute><Profil /></ProtectedRoute>} />
          <Route path="/gate/profil" element={<ProtectedRoute><Profil /></ProtectedRoute>} />

          {/* 🔥 Rute Modul Utama Rekognisi Pembelajaran Lampau (RPL) */}
          <Route path="/admin/rpl/kesiapan" element={<ProtectedRoute><DashboardLayout><KesiapanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/data_kesiapan_rpl" element={<ProtectedRoute><DashboardLayout><DetailKesiapanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/data_kesiapan_rpl/detail" element={<ProtectedRoute><DashboardLayout><DetailKesiapanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_kesiapan_rpl" element={<ProtectedRoute><DashboardLayout><DetailKesiapanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_kesiapan_rpl" element={<ProtectedRoute><DashboardLayout><KesiapanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/list_kesiapan_rpl" element={<ProtectedRoute><DashboardLayout><KesiapanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/asesor" element={<ProtectedRoute><DashboardLayout><MasterAsesorRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/seleksi" element={<ProtectedRoute><DashboardLayout><SeleksiRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi_rpl" element={<ProtectedRoute><DashboardLayout><SeleksiRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/seleksi_rpl" element={<ProtectedRoute><DashboardLayout><SeleksiRpl /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Laporan-Laporan RPL */}
          <Route path="/admin/rpl/rekap-pendaftar" element={<ProtectedRoute><DashboardLayout><RekapPendaftarRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/repp_penerimaanrpl" element={<ProtectedRoute><DashboardLayout><RekapPendaftarRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_penerimaanrpl" element={<ProtectedRoute><DashboardLayout><RekapPendaftarRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/sierra" element={<ProtectedRoute><DashboardLayout><SierraRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/sk-penerimaan" element={<ProtectedRoute><DashboardLayout><SkPenerimaanRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/hasil-penilaian" element={<ProtectedRoute><DashboardLayout><HasilPenilaianRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/rpl/repp_hasilseleksirpl" element={<ProtectedRoute><DashboardLayout><HasilPenilaianRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_hasilseleksirpl" element={<ProtectedRoute><DashboardLayout><HasilPenilaianRpl /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Pengaturan SPMB */}
          <Route path="/admin/pengaturan/periode" element={<ProtectedRoute><DashboardLayout><PeriodePendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/periode/tambah" element={<ProtectedRoute><DashboardLayout><TambahPeriodePendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/periode/detail" element={<ProtectedRoute><DashboardLayout><DetailPeriodePendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_periode/detail" element={<ProtectedRoute><DashboardLayout><DetailPeriodePendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/add_periode" element={<ProtectedRoute><DashboardLayout><TambahPeriodePendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/periode_pendaftaran" element={<ProtectedRoute><DashboardLayout><PeriodePendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/prodi" element={<ProtectedRoute><DashboardLayout><ProgramStudi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/program_studi" element={<ProtectedRoute><DashboardLayout><ProgramStudi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/seleksi" element={<ProtectedRoute><DashboardLayout><SeleksiPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi_pendaftaran" element={<ProtectedRoute><DashboardLayout><SeleksiPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/syarat" element={<ProtectedRoute><DashboardLayout><SyaratSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/syarat_seleksi" element={<ProtectedRoute><DashboardLayout><SyaratSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/jadwal" element={<ProtectedRoute><DashboardLayout><JadwalSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/jadwal_seleksi" element={<ProtectedRoute><DashboardLayout><JadwalSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/ukt" element={<ProtectedRoute><DashboardLayout><Ukt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ukt" element={<ProtectedRoute><DashboardLayout><Ukt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan/pmb" element={<ProtectedRoute><DashboardLayout><PengaturanPmb /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/pengaturan_pmb" element={<ProtectedRoute><DashboardLayout><PengaturanPmb /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Seleksi SPMB */}
          <Route path="/admin/seleksi/nilai" element={<ProtectedRoute><DashboardLayout><NilaiSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_nilaiseleksi" element={<ProtectedRoute><DashboardLayout><NilaiSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi/syarat" element={<ProtectedRoute><DashboardLayout><SyaratSeleksiMenu /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_syaratseleksi" element={<ProtectedRoute><DashboardLayout><SyaratSeleksiMenu /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi/pengisian-nilai" element={<ProtectedRoute><DashboardLayout><PengisianNilai /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/set_nilaiseleksi" element={<ProtectedRoute><DashboardLayout><PengisianNilai /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi/kelengkapan-syarat" element={<ProtectedRoute><DashboardLayout><KelengkapanSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/set_syaratseleksi" element={<ProtectedRoute><DashboardLayout><KelengkapanSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi/ukt-pendaftar" element={<ProtectedRoute><DashboardLayout><UktPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/set_uktpendaftar" element={<ProtectedRoute><DashboardLayout><UktPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/seleksi/kip-kuliah" element={<ProtectedRoute><DashboardLayout><KipKuliah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/set_bidikmisi" element={<ProtectedRoute><DashboardLayout><KipKuliah /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Kelulusan SPMB */}
          <Route path="/admin/kelulusan/rekomendasi-prodi" element={<ProtectedRoute><DashboardLayout><RekomendasiProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_kelulusan" element={<ProtectedRoute><DashboardLayout><RekomendasiProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/kelulusan/registrasi-ulang" element={<ProtectedRoute><DashboardLayout><RegistrasiUlang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/set_registrasi" element={<ProtectedRoute><DashboardLayout><RegistrasiUlang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/kelulusan/generate-mahasiswa" element={<ProtectedRoute><DashboardLayout><GenerateMahasiswa /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/set_mahasiswa" element={<ProtectedRoute><DashboardLayout><GenerateMahasiswa /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/kelulusan/pembatalan-nim" element={<ProtectedRoute><DashboardLayout><PembatalanNim /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_batalnim" element={<ProtectedRoute><DashboardLayout><PembatalanNim /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Referensi SPMB */}
          <Route path="/admin/referensi/pendaftaran/gelombang" element={<ProtectedRoute><DashboardLayout><Gelombang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_gelombang" element={<ProtectedRoute><DashboardLayout><Gelombang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendaftaran/jalur-pendaftaran" element={<ProtectedRoute><DashboardLayout><JalurPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jalurpendaftaran" element={<ProtectedRoute><DashboardLayout><JalurPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendaftaran/sistem-kuliah" element={<ProtectedRoute><DashboardLayout><SistemKuliah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_sistemkuliah" element={<ProtectedRoute><DashboardLayout><SistemKuliah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendaftaran/jenis-program" element={<ProtectedRoute><DashboardLayout><JenisProgram /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jenisprogram" element={<ProtectedRoute><DashboardLayout><JenisProgram /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendaftaran/jenis-pendaftaran" element={<ProtectedRoute><DashboardLayout><JenisPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jenispendaftaran" element={<ProtectedRoute><DashboardLayout><JenisPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/pengumuman" element={<ProtectedRoute><DashboardLayout><PengumumanInformasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/pengumuman/tambah" element={<ProtectedRoute><DashboardLayout><DetailPengumuman /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/pengumuman/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailPengumuman /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_pengumuman" element={<ProtectedRoute><DashboardLayout><PengumumanInformasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pengumuman" element={<ProtectedRoute><DashboardLayout><DetailPengumuman /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/tautan" element={<ProtectedRoute><DashboardLayout><TautanLink /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_linkterkait" element={<ProtectedRoute><DashboardLayout><TautanLink /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/broadcast" element={<ProtectedRoute><DashboardLayout><Broadcast /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/broadcast/tambah" element={<ProtectedRoute><DashboardLayout><DetailBroadcast /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/berita/broadcast/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailBroadcast /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_broadcast" element={<ProtectedRoute><DashboardLayout><Broadcast /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_broadcast" element={<ProtectedRoute><DashboardLayout><DetailBroadcast /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/jenis-seleksi" element={<ProtectedRoute><DashboardLayout><JenisSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/jenis-seleksi/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailJenisSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jenisseleksi" element={<ProtectedRoute><DashboardLayout><JenisSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_jenisseleksi/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailJenisSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/komposisi-seleksi" element={<ProtectedRoute><DashboardLayout><KomposisiSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_komposisi" element={<ProtectedRoute><DashboardLayout><KomposisiSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/jenis-syarat" element={<ProtectedRoute><DashboardLayout><JenisSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jenissyarat" element={<ProtectedRoute><DashboardLayout><JenisSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/syarat" element={<ProtectedRoute><DashboardLayout><Syarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/syarat/tambah" element={<ProtectedRoute><DashboardLayout><DetailSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/syarat/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_syarat" element={<ProtectedRoute><DashboardLayout><Syarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_syarat" element={<ProtectedRoute><DashboardLayout><DetailSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_syarat/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailSyarat /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/mata-pelajaran" element={<ProtectedRoute><DashboardLayout><MataPelajaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_mapel" element={<ProtectedRoute><DashboardLayout><MataPelajaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/seleksi/penilaian-rapor" element={<ProtectedRoute><DashboardLayout><PenilaianRapor /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_penilaian" element={<ProtectedRoute><DashboardLayout><PenilaianRapor /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendidikan/jenis-institusi" element={<ProtectedRoute><DashboardLayout><JenisInstitusi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jenisinstitusi" element={<ProtectedRoute><DashboardLayout><JenisInstitusi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendidikan/sekolah" element={<ProtectedRoute><DashboardLayout><Sekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendidikan/sekolah/tambah" element={<ProtectedRoute><DashboardLayout><DetailSekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendidikan/sekolah/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailSekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_sekolah" element={<ProtectedRoute><DashboardLayout><Sekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_sekolah" element={<ProtectedRoute><DashboardLayout><DetailSekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_sekolah/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailSekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendidikan/perguruan-tinggi" element={<ProtectedRoute><DashboardLayout><PerguruanTinggi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_universitas" element={<ProtectedRoute><DashboardLayout><PerguruanTinggi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pendidikan/prodi-perguruan-tinggi" element={<ProtectedRoute><DashboardLayout><ProdiPerguruanTinggi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_universitasprodi" element={<ProtectedRoute><DashboardLayout><ProdiPerguruanTinggi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/wilayah/negara" element={<ProtectedRoute><DashboardLayout><Negara /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_negara" element={<ProtectedRoute><DashboardLayout><Negara /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/wilayah/provinsi" element={<ProtectedRoute><DashboardLayout><Provinsi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_propinsi" element={<ProtectedRoute><DashboardLayout><Provinsi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/wilayah/kota" element={<ProtectedRoute><DashboardLayout><KotaKabupaten /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_kota" element={<ProtectedRoute><DashboardLayout><KotaKabupaten /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/wilayah/kecamatan" element={<ProtectedRoute><DashboardLayout><Kecamatan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_kecamatan" element={<ProtectedRoute><DashboardLayout><Kecamatan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/biodata/agama" element={<ProtectedRoute><DashboardLayout><Agama /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_agama" element={<ProtectedRoute><DashboardLayout><Agama /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/biodata/pekerjaan" element={<ProtectedRoute><DashboardLayout><Pekerjaan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_pekerjaan" element={<ProtectedRoute><DashboardLayout><Pekerjaan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/biodata/penghasilan" element={<ProtectedRoute><DashboardLayout><Penghasilan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_penghasilan" element={<ProtectedRoute><DashboardLayout><Penghasilan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/biodata/jas-almamater" element={<ProtectedRoute><DashboardLayout><JasAlmamater /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_almamater" element={<ProtectedRoute><DashboardLayout><JasAlmamater /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/ruang" element={<ProtectedRoute><DashboardLayout><Ruang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_ruang" element={<ProtectedRoute><DashboardLayout><Ruang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi" element={<ProtectedRoute><DashboardLayout><Rekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi/tambah" element={<ProtectedRoute><DashboardLayout><DetailRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi/edit/:id" element={<ProtectedRoute><DashboardLayout><DetailRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_pemberirekomendasi" element={<ProtectedRoute><DashboardLayout><Rekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pemberirekomendasi" element={<ProtectedRoute><DashboardLayout><DetailRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pemberirekomendasi/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pemberirekomendasi/edit/:id" element={<ProtectedRoute><DashboardLayout><DetailRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner" element={<ProtectedRoute><DashboardLayout><PertanyaanKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/tambah" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/edit/:id" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/jawaban/:id" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_pertanyaan" element={<ProtectedRoute><DashboardLayout><PertanyaanKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pertanyaan" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pertanyaan/detail/:id" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/data_pertanyaan/edit/:id" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_jawaban/:id" element={<ProtectedRoute><DashboardLayout><DetailKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/pelengkap/referensi-website" element={<ProtectedRoute><DashboardLayout><ReferensiWebsite /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_refwebsite" element={<ProtectedRoute><DashboardLayout><ReferensiWebsite /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/referensi/jenis-dokumen-rpl" element={<ProtectedRoute><DashboardLayout><JenisDokumenRpl /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/ms_dokumenrpl" element={<ProtectedRoute><DashboardLayout><JenisDokumenRpl /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Laporan SPMB — Pendaftar */}
          <Route path="/admin/laporan/pendaftar/biodata" element={<ProtectedRoute><DashboardLayout><LaporanBiodata /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_pendaftar" element={<ProtectedRoute><DashboardLayout><LaporanBiodata /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/ukt" element={<ProtectedRoute><DashboardLayout><LaporanUkt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_uktpendaftar" element={<ProtectedRoute><DashboardLayout><LaporanUkt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/bidikmisi" element={<ProtectedRoute><DashboardLayout><LaporanBidikmisi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_pendaftarbidikmisi" element={<ProtectedRoute><DashboardLayout><LaporanBidikmisi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_bidikmisi" element={<ProtectedRoute><DashboardLayout><LaporanBidikmisi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/per-tahap" element={<ProtectedRoute><DashboardLayout><LaporanPerTahap /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_tahappendaftar" element={<ProtectedRoute><DashboardLayout><LaporanPerTahap /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/bukti-pendaftaran" element={<ProtectedRoute><DashboardLayout><LaporanBuktiPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_cetakformulir" element={<ProtectedRoute><DashboardLayout><LaporanBuktiPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_buktipendaftaran" element={<ProtectedRoute><DashboardLayout><LaporanBuktiPendaftaran /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/pilihan-prodi" element={<ProtectedRoute><DashboardLayout><LaporanPilihanProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_prodipendaftar" element={<ProtectedRoute><DashboardLayout><LaporanPilihanProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_pilihanprodi" element={<ProtectedRoute><DashboardLayout><LaporanPilihanProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/perekomendasi" element={<ProtectedRoute><DashboardLayout><LaporanPerekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_perekomendasi" element={<ProtectedRoute><DashboardLayout><LaporanPerekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/pendaftar/perhitungan-ukt" element={<ProtectedRoute><DashboardLayout><LaporanPerhitunganUkt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_hitunguktpendaftar" element={<ProtectedRoute><DashboardLayout><LaporanPerhitunganUkt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_hitungukt" element={<ProtectedRoute><DashboardLayout><LaporanPerhitunganUkt /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Laporan SPMB — Seleksi */}
          <Route path="/admin/laporan/seleksi/jadwal-seleksi" element={<ProtectedRoute><DashboardLayout><LaporanJadwalSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_jadwalseleksi" element={<ProtectedRoute><DashboardLayout><LaporanJadwalSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/seleksi/daftar-hadir" element={<ProtectedRoute><DashboardLayout><LaporanDaftarHadir /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_daftarhadir" element={<ProtectedRoute><DashboardLayout><LaporanDaftarHadir /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_absensiujian" element={<ProtectedRoute><DashboardLayout><LaporanDaftarHadir /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/seleksi/kartu-ujian" element={<ProtectedRoute><DashboardLayout><LaporanKartuUjian /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_kartuujian" element={<ProtectedRoute><DashboardLayout><LaporanKartuUjian /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/seleksi/nilai-seleksi" element={<ProtectedRoute><DashboardLayout><LaporanNilaiSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_nilaiseleksi" element={<ProtectedRoute><DashboardLayout><LaporanNilaiSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/seleksi/presensi-ruang-ujian" element={<ProtectedRoute><DashboardLayout><LaporanPresensiRuangUjian /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_presensiruang" element={<ProtectedRoute><DashboardLayout><LaporanPresensiRuangUjian /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/seleksi/syarat-seleksi" element={<ProtectedRoute><DashboardLayout><LaporanSyaratSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_syaratseleksi" element={<ProtectedRoute><DashboardLayout><LaporanSyaratSeleksi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/seleksi/rapor-pendaftar" element={<ProtectedRoute><DashboardLayout><LaporanRaporPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_raporpendaftar" element={<ProtectedRoute><DashboardLayout><LaporanRaporPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_nilairapor" element={<ProtectedRoute><DashboardLayout><LaporanRaporPendaftar /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Laporan SPMB — Kelulusan */}
          <Route path="/admin/laporan/kelulusan/rekomendasi-prodi" element={<ProtectedRoute><DashboardLayout><LaporanRekomendasiProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekomprodi" element={<ProtectedRoute><DashboardLayout><LaporanRekomendasiProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/daftar-ulang" element={<ProtectedRoute><DashboardLayout><LaporanDaftarUlang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_daftarulang" element={<ProtectedRoute><DashboardLayout><LaporanDaftarUlang /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/cetak-ktm" element={<ProtectedRoute><DashboardLayout><LaporanCetakKtm /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_cetakktm" element={<ProtectedRoute><DashboardLayout><LaporanCetakKtm /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_ktm" element={<ProtectedRoute><DashboardLayout><LaporanCetakKtm /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/loa" element={<ProtectedRoute><DashboardLayout><LaporanLoa /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_loa" element={<ProtectedRoute><DashboardLayout><LaporanLoa /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/surat-pernyataan" element={<ProtectedRoute><DashboardLayout><LaporanSuratPernyataan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_suratpernyataan" element={<ProtectedRoute><DashboardLayout><LaporanSuratPernyataan /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/kelulusan-pendaftar" element={<ProtectedRoute><DashboardLayout><LaporanKelulusanPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_kelulusan" element={<ProtectedRoute><DashboardLayout><LaporanKelulusanPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/diterima-per-prodi" element={<ProtectedRoute><DashboardLayout><LaporanDiterimaPerProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_diterimaprodi" element={<ProtectedRoute><DashboardLayout><LaporanDiterimaPerProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/kelulusan/pembatalan-nim" element={<ProtectedRoute><DashboardLayout><LaporanPembatalanNim /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_batalnim" element={<ProtectedRoute><DashboardLayout><LaporanPembatalanNim /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Laporan SPMB — Rekapitulasi */}
          <Route path="/admin/laporan/rekapitulasi/rekap-pendaftar" element={<ProtectedRoute><DashboardLayout><LaporanRekapPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekappendaftar" element={<ProtectedRoute><DashboardLayout><LaporanRekapPendaftar /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/rekap-sekolah" element={<ProtectedRoute><DashboardLayout><LaporanRekapSekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekapsekolah" element={<ProtectedRoute><DashboardLayout><LaporanRekapSekolah /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/rekap-kota" element={<ProtectedRoute><DashboardLayout><LaporanRekapKota /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekapkota" element={<ProtectedRoute><DashboardLayout><LaporanRekapKota /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/rekap-prodi" element={<ProtectedRoute><DashboardLayout><LaporanRekapProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekapprodi" element={<ProtectedRoute><DashboardLayout><LaporanRekapProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/kuota-ukt" element={<ProtectedRoute><DashboardLayout><LaporanKuotaUkt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_kuotaukt" element={<ProtectedRoute><DashboardLayout><LaporanKuotaUkt /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/bidikmisi" element={<ProtectedRoute><DashboardLayout><LaporanRekapBidikmisi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekapbidikmisi" element={<ProtectedRoute><DashboardLayout><LaporanRekapBidikmisi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/rekomendasi-prodi" element={<ProtectedRoute><DashboardLayout><LaporanRekapRekomendasiProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekaprekomprodi" element={<ProtectedRoute><DashboardLayout><LaporanRekapRekomendasiProdi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/rekap-kuesioner" element={<ProtectedRoute><DashboardLayout><LaporanRekapKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekapkuesioner" element={<ProtectedRoute><DashboardLayout><LaporanRekapKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/persentase-kuesioner" element={<ProtectedRoute><DashboardLayout><LaporanPersentaseKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_persentasekuesioner" element={<ProtectedRoute><DashboardLayout><LaporanPersentaseKuesioner /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/ukuran-jas" element={<ProtectedRoute><DashboardLayout><LaporanUkuranJas /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekapalmamater" element={<ProtectedRoute><DashboardLayout><LaporanUkuranJas /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/laporan/rekapitulasi/rekap-rekomendasi" element={<ProtectedRoute><DashboardLayout><LaporanRekapRekomendasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_rekaprekomendasi" element={<ProtectedRoute><DashboardLayout><LaporanRekapRekomendasi /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Menu Laporan SPMB — Laporan Manual */}
          <Route path="/admin/laporan/manual" element={<ProtectedRoute><DashboardLayout><LaporanManual /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/repp_laporan" element={<ProtectedRoute><DashboardLayout><LaporanManual /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_laporanmanual" element={<ProtectedRoute><DashboardLayout><LaporanManual /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Daftar Notifikasi */}
          <Route path="/admin/daftar-notifikasi" element={<ProtectedRoute><DashboardLayout><DaftarNotifikasi /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/daftar_notifikasi" element={<ProtectedRoute><DashboardLayout><DaftarNotifikasi /></DashboardLayout></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;