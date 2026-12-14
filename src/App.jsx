import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './context/Login';

// Layout
import PortalLayout from './components/layout/PortalLayout';
import DashboardLayout from './components/ui/DashboardLayout';
import LayoutPendaftar from './components/camaba/LayoutPendaftar';

// Halaman Publik & Auth
import Beranda from './pages/public/Beranda';
import JalurPendaftaran from './pages/public/JalurPendaftaran';
import JalurDetail from './pages/public/JalurDetail';
import ProgramStudi from './pages/public/ProgramStudi';
import DetailProdi from './pages/public/DetailProdi';
import Informasi from './pages/public/Informasi';
import DetailInformasi from './pages/public/DetailInformasi';
import Masuk from './pages/auth/Masuk';

// Halaman Camaba
import DashboardPendaftar from './pages/camaba/Dashboard';
import HalamanSegera from './pages/camaba/HalamanSegera';
import Formulir from './pages/camaba/Formulir';
import Pembayaran from './pages/camaba/Pembayaran';
import Konfirmasi from './pages/camaba/Konfirmasi';
import AlamatKtp from './pages/camaba/AlamatKtp';
import DataOrangTua from './pages/camaba/DataOrangTua';
import AsalSekolah from './pages/camaba/AsalSekolah';
import PilihanProdi from './pages/camaba/PilihanProdi';
import Keuangan from './pages/camaba/Keuangan';
import ProgramStudiPendaftar from './pages/camaba/ProgramStudiPendaftar';
import BerkasAdministrasi from './pages/camaba/BerkasAdministrasi';
import PengumpulanData from './pages/camaba/PengumpulanData';
import HasilSeleksi from './pages/camaba/HasilSeleksi';
import DaftarUlang from './pages/camaba/DaftarUlang';
import PengumumanDaftarUlang from './pages/camaba/PengumumanDaftarUlang';
import RiwayatPenyakit from './pages/camaba/RiwayatPenyakit';

// Halaman Admin Utama
import AdminDashboard from './pages/admin/Dashboard';
import Pendaftar from './pages/admin/Pendaftar';
import DataPendaftar from './pages/admin/DataPendaftar';
import OneDayService from './pages/admin/OneDayService';
import OdsPencarianPendaftar from './pages/admin/OdsPencarianPendaftar';
import LeadsMaukuliah from './pages/admin/LeadsMaukuliah';
import LoginAs from './pages/admin/LoginAs';
import Profil from './pages/admin/Profil';

// Modul Rekognisi Pembelajaran Lampau (RPL)
import KesiapanRpl from './pages/admin/rpl/KesiapanRpl';
import DetailKesiapanRpl from './pages/admin/rpl/DetailKesiapanRpl';
import MasterAsesorRpl from './pages/admin/rpl/MasterAsesorRpl';
import SeleksiRpl from './pages/admin/rpl/SeleksiRpl';
import RekapPendaftarRpl from './pages/admin/rpl/laporan/RekapPendaftarRpl';
import SierraRpl from './pages/admin/rpl/laporan/SierraRpl';
import SkPenerimaanRpl from './pages/admin/rpl/laporan/SkPenerimaanRpl';
import HasilPenilaianRpl from './pages/admin/rpl/laporan/HasilPenilaianRpl';

// Modul Pengaturan SPMB
import PeriodePendaftaran from './pages/admin/pengaturan/PeriodePendaftaran';
import TambahPeriodePendaftaran from './pages/admin/pengaturan/TambahPeriodePendaftaran';
import DetailPeriodePendaftaran from './pages/admin/pengaturan/DetailPeriodePendaftaran';
import AdminProgramStudi from './pages/admin/pengaturan/ProgramStudi';
import SeleksiPendaftaran from './pages/admin/pengaturan/SeleksiPendaftaran';
import SyaratSeleksi from './pages/admin/pengaturan/SyaratSeleksi';
import JadwalSeleksi from './pages/admin/pengaturan/JadwalSeleksi';
import Ukt from './pages/admin/pengaturan/Ukt';
import PengaturanPmb from './pages/admin/pengaturan/PengaturanPmb';

// Modul Seleksi SPMB
import NilaiSeleksi from './pages/admin/seleksi/NilaiSeleksi';
import SyaratSeleksiMenu from './pages/admin/seleksi/SyaratSeleksi';
import PengisianNilai from './pages/admin/seleksi/PengisianNilai';
import KelengkapanSyarat from './pages/admin/seleksi/KelengkapanSyarat';
import UktPendaftar from './pages/admin/seleksi/UktPendaftar';
import KipKuliah from './pages/admin/seleksi/KipKuliah';

// Modul Kelulusan SPMB
import RekomendasiProdi from './pages/admin/kelulusan/RekomendasiProdi';
import RegistrasiUlang from './pages/admin/kelulusan/RegistrasiUlang';
import GenerateMahasiswa from './pages/admin/kelulusan/GenerateMahasiswa';
import PembatalanNim from './pages/admin/kelulusan/PembatalanNim';

// Modul Referensi SPMB
import Gelombang from './pages/admin/referensi/Gelombang';
import AdminJalurPendaftaran from './pages/admin/referensi/JalurPendaftaran';
import SistemKuliah from './pages/admin/referensi/SistemKuliah';
import JenisProgram from './pages/admin/referensi/JenisProgram';
import JenisPendaftaran from './pages/admin/referensi/JenisPendaftaran';
import PengumumanInformasi from './pages/admin/referensi/PengumumanInformasi';
import DetailPengumuman from './pages/admin/referensi/DetailPengumuman';
import TautanLink from './pages/admin/referensi/TautanLink';
import Broadcast from './pages/admin/referensi/Broadcast';
import DetailBroadcast from './pages/admin/referensi/DetailBroadcast';
import JenisSeleksi from './pages/admin/referensi/JenisSeleksi';
import DetailJenisSeleksi from './pages/admin/referensi/DetailJenisSeleksi';
import KomposisiSeleksi from './pages/admin/referensi/KomposisiSeleksi';
import JenisSyarat from './pages/admin/referensi/JenisSyarat';
import Syarat from './pages/admin/referensi/Syarat';
import DetailSyarat from './pages/admin/referensi/DetailSyarat';
import MataPelajaran from './pages/admin/referensi/MataPelajaran';
import PenilaianRapor from './pages/admin/referensi/PenilaianRapor';
import JenisInstitusi from './pages/admin/referensi/JenisInstitusi';
import Sekolah from './pages/admin/referensi/Sekolah';
import DetailSekolah from './pages/admin/referensi/DetailSekolah';
import PerguruanTinggi from './pages/admin/referensi/PerguruanTinggi';
import ProdiPerguruanTinggi from './pages/admin/referensi/ProdiPerguruanTinggi';
import Negara from './pages/admin/referensi/Negara';
import Provinsi from './pages/admin/referensi/Provinsi';
import KotaKabupaten from './pages/admin/referensi/KotaKabupaten';
import Kecamatan from './pages/admin/referensi/Kecamatan';
import Agama from './pages/admin/referensi/Agama';
import Pekerjaan from './pages/admin/referensi/Pekerjaan';
import Penghasilan from './pages/admin/referensi/Penghasilan';
import JasAlmamater from './pages/admin/referensi/JasAlmamater';
import Ruang from './pages/admin/referensi/Ruang';
import Rekomendasi from './pages/admin/referensi/Rekomendasi';
import DetailRekomendasi from './pages/admin/referensi/DetailRekomendasi';
import PertanyaanKuesioner from './pages/admin/referensi/PertanyaanKuesioner';
import DetailKuesioner from './pages/admin/referensi/DetailKuesioner';
import ReferensiWebsite from './pages/admin/referensi/ReferensiWebsite';
import JenisDokumenRpl from './pages/admin/referensi/JenisDokumenRpl';

// Modul Laporan SPMB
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

const homeFor = (role) => {
  const normalized = role?.toLowerCase();
  if (normalized === 'admin') return '/admin/dashboard';
  if (normalized === 'camaba') return '/camaba/dashboard';
  return null;
};

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  const normalizedRole = user?.role?.toLowerCase();

  if (!user) {
    const loginPath = allowedRoles?.includes('admin') ? '/login' : '/masuk';
    return <Navigate to={loginPath} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(normalizedRole)) {
    return <Navigate to={homeFor(normalizedRole) ?? '/'} replace />;
  }

  return children;
};

const PublicOnlyRoute = ({ children }) => {
  const { user } = useAuth();
  const path = user ? homeFor(user.role) : null;

  if (path) return <Navigate to={path} replace />;
  return children;
};

const AdminRoute = ({ children, withLayout = true }) => (
  <ProtectedRoute allowedRoles={['admin']}>
    {withLayout ? <DashboardLayout>{children}</DashboardLayout> : children}
  </ProtectedRoute>
);

const PendaftarRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['camaba']}>
    <LayoutPendaftar>{children}</LayoutPendaftar>
  </ProtectedRoute>
);

const LayoutAdaptif = ({ children }) => {
  const { user } = useAuth();
  return user?.role?.toLowerCase() === 'camaba' ? (
    <LayoutPendaftar>{children}</LayoutPendaftar>
  ) : (
    <PortalLayout>{children}</PortalLayout>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Portal Publik */}
          <Route
            path="/"
            element={
              <PortalLayout penuh>
                <Beranda />
              </PortalLayout>
            }
          />
          <Route
            path="/informasi"
            element={
              <PortalLayout>
                <Informasi />
              </PortalLayout>
            }
          />
          <Route
            path="/informasi/:id"
            element={
              <PortalLayout>
                <DetailInformasi />
              </PortalLayout>
            }
          />
          <Route
            path="/jalur"
            element={
              <PortalLayout>
                <JalurPendaftaran />
              </PortalLayout>
            }
          />
          <Route
            path="/jalur/:id"
            element={
              <PortalLayout>
                <JalurDetail />
              </PortalLayout>
            }
          />
          <Route
            path="/program-studi"
            element={
              <PortalLayout>
                <ProgramStudi />
              </PortalLayout>
            }
          />
          <Route
            path="/prodi/:id"
            element={
              <PortalLayout penuh>
                <DetailProdi />
              </PortalLayout>
            }
          />
          <Route
            path="/program-studi/:id"
            element={
              <PortalLayout penuh>
                <DetailProdi />
              </PortalLayout>
            }
          />

          {/* Autentikasi */}
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/admin/login"
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/masuk"
            element={
              <PublicOnlyRoute>
                <PortalLayout>
                  <Masuk />
                </PortalLayout>
              </PublicOnlyRoute>
            }
          />

          {/* Portal Camaba / Pendaftar */}
          <Route path="/camaba/dashboard" element={<PendaftarRoute><DashboardPendaftar /></PendaftarRoute>} />
          <Route path="/camaba/formulir" element={<LayoutAdaptif><Formulir /></LayoutAdaptif>} />
          <Route path="/camaba/konfirmasi" element={<LayoutAdaptif><Konfirmasi /></LayoutAdaptif>} />
          <Route path="/camaba/pembayaran" element={<LayoutAdaptif><Pembayaran /></LayoutAdaptif>} />
          <Route path="/camaba/program-studi" element={<PendaftarRoute><ProgramStudiPendaftar /></PendaftarRoute>} />
          <Route path="/camaba/keuangan" element={<PendaftarRoute><Keuangan /></PendaftarRoute>} />
          <Route
            path="/camaba/pengumuman"
            element={
              <PendaftarRoute>
                <Informasi homeHref="/camaba/dashboard" homeLabel="Home" />
              </PendaftarRoute>
            }
          />
          <Route
            path="/camaba/informasi-pendaftaran"
            element={
              <PendaftarRoute>
                <Informasi homeHref="/camaba/dashboard" homeLabel="Home" />
              </PendaftarRoute>
            }
          />
          <Route path="/camaba/riwayat-penyakit" element={<PendaftarRoute><RiwayatPenyakit /></PendaftarRoute>} />
          <Route path="/camaba/alamat-ktp" element={<PendaftarRoute><AlamatKtp /></PendaftarRoute>} />
          <Route path="/camaba/data-orang-tua" element={<PendaftarRoute><DataOrangTua /></PendaftarRoute>} />
          <Route path="/camaba/asal-sekolah" element={<PendaftarRoute><AsalSekolah /></PendaftarRoute>} />
          <Route path="/camaba/pilihan-prodi" element={<PendaftarRoute><PilihanProdi /></PendaftarRoute>} />
          <Route path="/camaba/berkas-administrasi" element={<PendaftarRoute><BerkasAdministrasi /></PendaftarRoute>} />
          <Route path="/camaba/pengumpulan-data" element={<PendaftarRoute><PengumpulanData /></PendaftarRoute>} />
          <Route path="/camaba/hasil-seleksi" element={<PendaftarRoute><HasilSeleksi /></PendaftarRoute>} />
          <Route path="/camaba/seleksi" element={<PendaftarRoute><HasilSeleksi /></PendaftarRoute>} />
          <Route path="/camaba/daftar-ulang" element={<PendaftarRoute><DaftarUlang /></PendaftarRoute>} />
          <Route path="/camaba/pengumuman-daftar-ulang" element={<PendaftarRoute><PengumumanDaftarUlang /></PendaftarRoute>} />
          <Route path="/camaba/dokumen" element={<PendaftarRoute><HalamanSegera judul="Dokumen" /></PendaftarRoute>} />
          <Route path="/camaba/status" element={<PendaftarRoute><HalamanSegera judul="Status Pendaftaran" /></PendaftarRoute>} />
          <Route path="/camaba/profil" element={<PendaftarRoute><HalamanSegera judul="Profil" /></PendaftarRoute>} />

          {/* Portal Admin SPMB */}
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/camaba" element={<AdminRoute><Pendaftar /></AdminRoute>} />
          <Route path="/admin/pendaftar" element={<AdminRoute><Pendaftar /></AdminRoute>} />
          <Route path="/admin/data_pendaftar" element={<AdminRoute><DataPendaftar /></AdminRoute>} />
          <Route path="/admin/camaba/tambah" element={<AdminRoute><DataPendaftar /></AdminRoute>} />

          {/* One Day Service */}
          <Route path="/admin/one_day_service" element={<AdminRoute><OneDayService /></AdminRoute>} />
          <Route path="/admin/ods_pencarianpendaftar" element={<AdminRoute><OdsPencarianPendaftar /></AdminRoute>} />
          <Route path="/admin/one_day_service/pencarian" element={<AdminRoute><OdsPencarianPendaftar /></AdminRoute>} />

          {/* Leads Maukuliah */}
          <Route path="/admin/list_leads" element={<AdminRoute><LeadsMaukuliah /></AdminRoute>} />
          <Route path="/admin/camaba/list_leads" element={<AdminRoute><LeadsMaukuliah /></AdminRoute>} />

          {/* Login As & Profil Akun */}
          <Route path="/admin/login_as" element={<AdminRoute><LoginAs /></AdminRoute>} />
          <Route path="/admin/login-as" element={<AdminRoute><LoginAs /></AdminRoute>} />
          <Route path="/admin/profil" element={<AdminRoute withLayout={false}><Profil /></AdminRoute>} />
          <Route path="/gate/profil" element={<AdminRoute withLayout={false}><Profil /></AdminRoute>} />

          {/* Modul RPL */}
          <Route path="/admin/rpl/kesiapan" element={<AdminRoute><KesiapanRpl /></AdminRoute>} />
          <Route path="/admin/rpl/data_kesiapan_rpl" element={<AdminRoute><DetailKesiapanRpl /></AdminRoute>} />
          <Route path="/admin/rpl/data_kesiapan_rpl/detail" element={<AdminRoute><DetailKesiapanRpl /></AdminRoute>} />
          <Route path="/admin/data_kesiapan_rpl" element={<AdminRoute><DetailKesiapanRpl /></AdminRoute>} />
          <Route path="/admin/list_kesiapan_rpl" element={<AdminRoute><KesiapanRpl /></AdminRoute>} />
          <Route path="/admin/rpl/list_kesiapan_rpl" element={<AdminRoute><KesiapanRpl /></AdminRoute>} />
          <Route path="/admin/rpl/asesor" element={<AdminRoute><MasterAsesorRpl /></AdminRoute>} />
          <Route path="/admin/rpl/seleksi" element={<AdminRoute><SeleksiRpl /></AdminRoute>} />
          <Route path="/admin/seleksi_rpl" element={<AdminRoute><SeleksiRpl /></AdminRoute>} />
          <Route path="/admin/rpl/seleksi_rpl" element={<AdminRoute><SeleksiRpl /></AdminRoute>} />

          {/* Laporan RPL */}
          <Route path="/admin/rpl/rekap-pendaftar" element={<AdminRoute><RekapPendaftarRpl /></AdminRoute>} />
          <Route path="/admin/rpl/rekap-camaba" element={<AdminRoute><RekapPendaftarRpl /></AdminRoute>} />
          <Route path="/admin/rpl/repp_penerimaanrpl" element={<AdminRoute><RekapPendaftarRpl /></AdminRoute>} />
          <Route path="/admin/repp_penerimaanrpl" element={<AdminRoute><RekapPendaftarRpl /></AdminRoute>} />
          <Route path="/admin/rpl/sierra" element={<AdminRoute><SierraRpl /></AdminRoute>} />
          <Route path="/admin/rpl/sk-penerimaan" element={<AdminRoute><SkPenerimaanRpl /></AdminRoute>} />
          <Route path="/admin/rpl/hasil-penilaian" element={<AdminRoute><HasilPenilaianRpl /></AdminRoute>} />
          <Route path="/admin/rpl/repp_hasilseleksirpl" element={<AdminRoute><HasilPenilaianRpl /></AdminRoute>} />
          <Route path="/admin/repp_hasilseleksirpl" element={<AdminRoute><HasilPenilaianRpl /></AdminRoute>} />

          {/* Menu Pengaturan SPMB */}
          <Route path="/admin/pengaturan/periode" element={<AdminRoute><PeriodePendaftaran /></AdminRoute>} />
          <Route path="/admin/pengaturan/periode/tambah" element={<AdminRoute><TambahPeriodePendaftaran /></AdminRoute>} />
          <Route path="/admin/pengaturan/periode/detail" element={<AdminRoute><DetailPeriodePendaftaran /></AdminRoute>} />
          <Route path="/admin/data_periode/detail" element={<AdminRoute><DetailPeriodePendaftaran /></AdminRoute>} />
          <Route path="/admin/add_periode" element={<AdminRoute><TambahPeriodePendaftaran /></AdminRoute>} />
          <Route path="/admin/periode_pendaftaran" element={<AdminRoute><PeriodePendaftaran /></AdminRoute>} />
          <Route path="/admin/pengaturan/prodi" element={<AdminRoute><AdminProgramStudi /></AdminRoute>} />
          <Route path="/admin/program_studi" element={<AdminRoute><AdminProgramStudi /></AdminRoute>} />
          <Route path="/admin/pengaturan/seleksi" element={<AdminRoute><SeleksiPendaftaran /></AdminRoute>} />
          <Route path="/admin/seleksi_pendaftaran" element={<AdminRoute><SeleksiPendaftaran /></AdminRoute>} />
          <Route path="/admin/pengaturan/syarat" element={<AdminRoute><SyaratSeleksi /></AdminRoute>} />
          <Route path="/admin/syarat_seleksi" element={<AdminRoute><SyaratSeleksi /></AdminRoute>} />
          <Route path="/admin/pengaturan/jadwal" element={<AdminRoute><JadwalSeleksi /></AdminRoute>} />
          <Route path="/admin/jadwal_seleksi" element={<AdminRoute><JadwalSeleksi /></AdminRoute>} />
          <Route path="/admin/pengaturan/ukt" element={<AdminRoute><Ukt /></AdminRoute>} />
          <Route path="/admin/ukt" element={<AdminRoute><Ukt /></AdminRoute>} />
          <Route path="/admin/pengaturan/pmb" element={<AdminRoute><PengaturanPmb /></AdminRoute>} />
          <Route path="/admin/pengaturan_pmb" element={<AdminRoute><PengaturanPmb /></AdminRoute>} />

          {/* Menu Seleksi SPMB */}
          <Route path="/admin/seleksi/nilai" element={<AdminRoute><NilaiSeleksi /></AdminRoute>} />
          <Route path="/admin/list_nilaiseleksi" element={<AdminRoute><NilaiSeleksi /></AdminRoute>} />
          <Route path="/admin/seleksi/syarat" element={<AdminRoute><SyaratSeleksiMenu /></AdminRoute>} />
          <Route path="/admin/list_syaratseleksi" element={<AdminRoute><SyaratSeleksiMenu /></AdminRoute>} />
          <Route path="/admin/seleksi/pengisian-nilai" element={<AdminRoute><PengisianNilai /></AdminRoute>} />
          <Route path="/admin/set_nilaiseleksi" element={<AdminRoute><PengisianNilai /></AdminRoute>} />
          <Route path="/admin/seleksi/kelengkapan-syarat" element={<AdminRoute><KelengkapanSyarat /></AdminRoute>} />
          <Route path="/admin/set_syaratseleksi" element={<AdminRoute><KelengkapanSyarat /></AdminRoute>} />
          <Route path="/admin/seleksi/ukt-pendaftar" element={<AdminRoute><UktPendaftar /></AdminRoute>} />
          <Route path="/admin/seleksi/ukt-camaba" element={<AdminRoute><UktPendaftar /></AdminRoute>} />
          <Route path="/admin/set_uktpendaftar" element={<AdminRoute><UktPendaftar /></AdminRoute>} />
          <Route path="/admin/seleksi/kip-kuliah" element={<AdminRoute><KipKuliah /></AdminRoute>} />
          <Route path="/admin/set_bidikmisi" element={<AdminRoute><KipKuliah /></AdminRoute>} />

          {/* Menu Kelulusan SPMB */}
          <Route path="/admin/kelulusan/rekomendasi-prodi" element={<AdminRoute><RekomendasiProdi /></AdminRoute>} />
          <Route path="/admin/list_kelulusan" element={<AdminRoute><RekomendasiProdi /></AdminRoute>} />
          <Route path="/admin/kelulusan/registrasi-ulang" element={<AdminRoute><RegistrasiUlang /></AdminRoute>} />
          <Route path="/admin/set_registrasi" element={<AdminRoute><RegistrasiUlang /></AdminRoute>} />
          <Route path="/admin/kelulusan/generate-mahasiswa" element={<AdminRoute><GenerateMahasiswa /></AdminRoute>} />
          <Route path="/admin/set_mahasiswa" element={<AdminRoute><GenerateMahasiswa /></AdminRoute>} />
          <Route path="/admin/kelulusan/pembatalan-nim" element={<AdminRoute><PembatalanNim /></AdminRoute>} />
          <Route path="/admin/ms_batalnim" element={<AdminRoute><PembatalanNim /></AdminRoute>} />

          {/* Menu Referensi SPMB */}
          <Route path="/admin/referensi/pendaftaran/gelombang" element={<AdminRoute><Gelombang /></AdminRoute>} />
          <Route path="/admin/ms_gelombang" element={<AdminRoute><Gelombang /></AdminRoute>} />
          <Route path="/admin/referensi/pendaftaran/jalur-pendaftaran" element={<AdminRoute><AdminJalurPendaftaran /></AdminRoute>} />
          <Route path="/admin/ms_jalurpendaftaran" element={<AdminRoute><AdminJalurPendaftaran /></AdminRoute>} />
          <Route path="/admin/referensi/pendaftaran/sistem-kuliah" element={<AdminRoute><SistemKuliah /></AdminRoute>} />
          <Route path="/admin/ms_sistemkuliah" element={<AdminRoute><SistemKuliah /></AdminRoute>} />
          <Route path="/admin/referensi/pendaftaran/jenis-program" element={<AdminRoute><JenisProgram /></AdminRoute>} />
          <Route path="/admin/ms_jenisprogram" element={<AdminRoute><JenisProgram /></AdminRoute>} />
          <Route path="/admin/referensi/pendaftaran/jenis-pendaftaran" element={<AdminRoute><JenisPendaftaran /></AdminRoute>} />
          <Route path="/admin/ms_jenispendaftaran" element={<AdminRoute><JenisPendaftaran /></AdminRoute>} />
          <Route path="/admin/referensi/berita/pengumuman" element={<AdminRoute><PengumumanInformasi /></AdminRoute>} />
          <Route path="/admin/referensi/berita/pengumuman/tambah" element={<AdminRoute><DetailPengumuman /></AdminRoute>} />
          <Route path="/admin/referensi/berita/pengumuman/detail/:id" element={<AdminRoute><DetailPengumuman /></AdminRoute>} />
          <Route path="/admin/list_pengumuman" element={<AdminRoute><PengumumanInformasi /></AdminRoute>} />
          <Route path="/admin/data_pengumuman" element={<AdminRoute><DetailPengumuman /></AdminRoute>} />
          <Route path="/admin/referensi/berita/tautan" element={<AdminRoute><TautanLink /></AdminRoute>} />
          <Route path="/admin/ms_linkterkait" element={<AdminRoute><TautanLink /></AdminRoute>} />
          <Route path="/admin/referensi/berita/broadcast" element={<AdminRoute><Broadcast /></AdminRoute>} />
          <Route path="/admin/referensi/berita/broadcast/tambah" element={<AdminRoute><DetailBroadcast /></AdminRoute>} />
          <Route path="/admin/referensi/berita/broadcast/detail/:id" element={<AdminRoute><DetailBroadcast /></AdminRoute>} />
          <Route path="/admin/list_broadcast" element={<AdminRoute><Broadcast /></AdminRoute>} />
          <Route path="/admin/data_broadcast" element={<AdminRoute><DetailBroadcast /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/jenis-seleksi" element={<AdminRoute><JenisSeleksi /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/jenis-seleksi/detail/:id" element={<AdminRoute><DetailJenisSeleksi /></AdminRoute>} />
          <Route path="/admin/ms_jenisseleksi" element={<AdminRoute><JenisSeleksi /></AdminRoute>} />
          <Route path="/admin/data_jenisseleksi/detail/:id" element={<AdminRoute><DetailJenisSeleksi /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/komposisi-seleksi" element={<AdminRoute><KomposisiSeleksi /></AdminRoute>} />
          <Route path="/admin/ms_komposisi" element={<AdminRoute><KomposisiSeleksi /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/jenis-syarat" element={<AdminRoute><JenisSyarat /></AdminRoute>} />
          <Route path="/admin/ms_jenissyarat" element={<AdminRoute><JenisSyarat /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/syarat" element={<AdminRoute><Syarat /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/syarat/tambah" element={<AdminRoute><DetailSyarat /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/syarat/detail/:id" element={<AdminRoute><DetailSyarat /></AdminRoute>} />
          <Route path="/admin/ms_syarat" element={<AdminRoute><Syarat /></AdminRoute>} />
          <Route path="/admin/data_syarat" element={<AdminRoute><DetailSyarat /></AdminRoute>} />
          <Route path="/admin/data_syarat/detail/:id" element={<AdminRoute><DetailSyarat /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/mata-pelajaran" element={<AdminRoute><MataPelajaran /></AdminRoute>} />
          <Route path="/admin/ms_mapel" element={<AdminRoute><MataPelajaran /></AdminRoute>} />
          <Route path="/admin/referensi/seleksi/penilaian-rapor" element={<AdminRoute><PenilaianRapor /></AdminRoute>} />
          <Route path="/admin/ms_penilaian" element={<AdminRoute><PenilaianRapor /></AdminRoute>} />
          <Route path="/admin/referensi/pendidikan/jenis-institusi" element={<AdminRoute><JenisInstitusi /></AdminRoute>} />
          <Route path="/admin/ms_jenisinstitusi" element={<AdminRoute><JenisInstitusi /></AdminRoute>} />
          <Route path="/admin/referensi/pendidikan/sekolah" element={<AdminRoute><Sekolah /></AdminRoute>} />
          <Route path="/admin/referensi/pendidikan/sekolah/tambah" element={<AdminRoute><DetailSekolah /></AdminRoute>} />
          <Route path="/admin/referensi/pendidikan/sekolah/detail/:id" element={<AdminRoute><DetailSekolah /></AdminRoute>} />
          <Route path="/admin/list_sekolah" element={<AdminRoute><Sekolah /></AdminRoute>} />
          <Route path="/admin/data_sekolah" element={<AdminRoute><DetailSekolah /></AdminRoute>} />
          <Route path="/admin/data_sekolah/detail/:id" element={<AdminRoute><DetailSekolah /></AdminRoute>} />
          <Route path="/admin/referensi/pendidikan/perguruan-tinggi" element={<AdminRoute><PerguruanTinggi /></AdminRoute>} />
          <Route path="/admin/ms_universitas" element={<AdminRoute><PerguruanTinggi /></AdminRoute>} />
          <Route path="/admin/referensi/pendidikan/prodi-perguruan-tinggi" element={<AdminRoute><ProdiPerguruanTinggi /></AdminRoute>} />
          <Route path="/admin/ms_universitasprodi" element={<AdminRoute><ProdiPerguruanTinggi /></AdminRoute>} />
          <Route path="/admin/referensi/wilayah/negara" element={<AdminRoute><Negara /></AdminRoute>} />
          <Route path="/admin/ms_negara" element={<AdminRoute><Negara /></AdminRoute>} />
          <Route path="/admin/referensi/wilayah/provinsi" element={<AdminRoute><Provinsi /></AdminRoute>} />
          <Route path="/admin/ms_propinsi" element={<AdminRoute><Provinsi /></AdminRoute>} />
          <Route path="/admin/referensi/wilayah/kota" element={<AdminRoute><KotaKabupaten /></AdminRoute>} />
          <Route path="/admin/ms_kota" element={<AdminRoute><KotaKabupaten /></AdminRoute>} />
          <Route path="/admin/referensi/wilayah/kecamatan" element={<AdminRoute><Kecamatan /></AdminRoute>} />
          <Route path="/admin/ms_kecamatan" element={<AdminRoute><Kecamatan /></AdminRoute>} />
          <Route path="/admin/referensi/biodata/agama" element={<AdminRoute><Agama /></AdminRoute>} />
          <Route path="/admin/ms_agama" element={<AdminRoute><Agama /></AdminRoute>} />
          <Route path="/admin/referensi/biodata/pekerjaan" element={<AdminRoute><Pekerjaan /></AdminRoute>} />
          <Route path="/admin/ms_pekerjaan" element={<AdminRoute><Pekerjaan /></AdminRoute>} />
          <Route path="/admin/referensi/biodata/penghasilan" element={<AdminRoute><Penghasilan /></AdminRoute>} />
          <Route path="/admin/ms_penghasilan" element={<AdminRoute><Penghasilan /></AdminRoute>} />
          <Route path="/admin/referensi/biodata/jas-almamater" element={<AdminRoute><JasAlmamater /></AdminRoute>} />
          <Route path="/admin/ms_almamater" element={<AdminRoute><JasAlmamater /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/ruang" element={<AdminRoute><Ruang /></AdminRoute>} />
          <Route path="/admin/ms_ruang" element={<AdminRoute><Ruang /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi" element={<AdminRoute><Rekomendasi /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi/tambah" element={<AdminRoute><DetailRekomendasi /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi/detail/:id" element={<AdminRoute><DetailRekomendasi /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/rekomendasi/edit/:id" element={<AdminRoute><DetailRekomendasi /></AdminRoute>} />
          <Route path="/admin/list_pemberirekomendasi" element={<AdminRoute><Rekomendasi /></AdminRoute>} />
          <Route path="/admin/data_pemberirekomendasi" element={<AdminRoute><DetailRekomendasi /></AdminRoute>} />
          <Route path="/admin/data_pemberirekomendasi/detail/:id" element={<AdminRoute><DetailRekomendasi /></AdminRoute>} />
          <Route path="/admin/data_pemberirekomendasi/edit/:id" element={<AdminRoute><DetailRekomendasi /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner" element={<AdminRoute><PertanyaanKuesioner /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/tambah" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/detail/:id" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/edit/:id" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/pertanyaan-kuesioner/jawaban/:id" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/list_pertanyaan" element={<AdminRoute><PertanyaanKuesioner /></AdminRoute>} />
          <Route path="/admin/data_pertanyaan" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/data_pertanyaan/detail/:id" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/data_pertanyaan/edit/:id" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/ms_jawaban/:id" element={<AdminRoute><DetailKuesioner /></AdminRoute>} />
          <Route path="/admin/referensi/pelengkap/referensi-website" element={<AdminRoute><ReferensiWebsite /></AdminRoute>} />
          <Route path="/admin/ms_refwebsite" element={<AdminRoute><ReferensiWebsite /></AdminRoute>} />
          <Route path="/admin/referensi/jenis-dokumen-rpl" element={<AdminRoute><JenisDokumenRpl /></AdminRoute>} />
          <Route path="/admin/ms_dokumenrpl" element={<AdminRoute><JenisDokumenRpl /></AdminRoute>} />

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
