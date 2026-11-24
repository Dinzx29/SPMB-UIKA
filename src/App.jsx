import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './context/Login';
import DashboardLayout from './components/ui/DashboardLayout';
import AdminDashboard from './pages/admin/Dashboard';
import Pendaftar from './pages/admin/Pendaftar';
import DataPendaftar from './pages/admin/DataPendaftar'; // 🔥 Import Detail/Tambah Pendaftar
import OneDayService from './pages/admin/OneDayService';
import OdsPencarianPendaftar from './pages/admin/OdsPencarianPendaftar'; // 🔥 Import Pencarian Pendaftar ODS
import LeadsMaukuliah from './pages/admin/LeadsMaukuliah'; // 🔥 Import halaman Leads Maukuliah
import LoginAs from './pages/admin/LoginAs'; // 🔥 Import halaman Login As / Pencarian Pendaftar
import Profil from './pages/admin/Profil'; // 🔥 Import halaman Lihat Profil Akun

// 🔥 Import Modul & Laporan Rekognisi Pembelajaran Lampau (RPL) Terpisah & Rapi
import KesiapanRpl from './pages/admin/rpl/KesiapanRpl';
import DetailKesiapanRpl from './pages/admin/rpl/DetailKesiapanRpl';
import MasterAsesorRpl from './pages/admin/rpl/MasterAsesorRpl';
import SeleksiRpl from './pages/admin/rpl/SeleksiRpl';
import RekapPendaftarRpl from './pages/admin/rpl/RekapPendaftarRpl';
import SierraRpl from './pages/admin/rpl/SierraRpl';
import SkPenerimaanRpl from './pages/admin/rpl/SkPenerimaanRpl';
import HasilPenilaianRpl from './pages/admin/rpl/HasilPenilaianRpl';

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

// 🔥 Import Modul Referensi SPMB
import Gelombang from './pages/admin/referensi/Gelombang';
import JalurPendaftaran from './pages/admin/referensi/JalurPendaftaran';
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

// 🔥 Import Modul Laporan SPMB
import LaporanGenerator from './pages/admin/laporan/LaporanGenerator';
import LaporanManual from './pages/admin/laporan/LaporanManual';
import { LAPORAN_CONFIGS } from './data/laporanData';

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

          {/* 🔥 Rute Menu Laporan SPMB (Pendaftar, Seleksi, Kelulusan, Rekapitulasi, & Laporan Manual) */}
          {Object.keys(LAPORAN_CONFIGS).map((reportKey) => (
            <Route
              key={`lap-${reportKey}`}
              path={`/admin/laporan/${reportKey}`}
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <LaporanGenerator reportKey={reportKey} />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
          ))}
          {Object.entries(LAPORAN_CONFIGS).map(([reportKey, cfg]) => (
            <Route
              key={`lap-alias-${cfg.siakadPath}`}
              path={`/admin/${cfg.siakadPath}`}
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <LaporanGenerator reportKey={reportKey} />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
          ))}
          <Route path="/admin/laporan/manual" element={<ProtectedRoute><DashboardLayout><LaporanManual /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/list_laporanmanual" element={<ProtectedRoute><DashboardLayout><LaporanManual /></DashboardLayout></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;