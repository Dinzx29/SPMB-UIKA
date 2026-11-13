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

// 🔥 Import Modul & Laporan Rekognisi Pembelajaran Lampau (RPL) Terpisah & Rapi
import KesiapanRpl from './pages/admin/rpl/KesiapanRpl';
import MasterAsesorRpl from './pages/admin/rpl/MasterAsesorRpl';
import SeleksiRpl from './pages/admin/rpl/SeleksiRpl';
import RekapPendaftarRpl from './pages/admin/rpl/RekapPendaftarRpl';
import SierraRpl from './pages/admin/rpl/SierraRpl';
import SkPenerimaanRpl from './pages/admin/rpl/SkPenerimaanRpl';
import HasilPenilaianRpl from './pages/admin/rpl/HasilPenilaianRpl';

// 🔥 Import Modul Pengaturan SPMB
import PeriodePendaftaran from './pages/admin/pengaturan/PeriodePendaftaran';
import ProgramStudi from './pages/admin/pengaturan/ProgramStudi';
import SeleksiPendaftaran from './pages/admin/pengaturan/SeleksiPendaftaran';
import SyaratSeleksi from './pages/admin/pengaturan/SyaratSeleksi';
import JadwalSeleksi from './pages/admin/pengaturan/JadwalSeleksi';
import Ukt from './pages/admin/pengaturan/Ukt';
import PengaturanPmb from './pages/admin/pengaturan/PengaturanPmb';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
};

const PublicOnlyRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/admin/dashboard" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />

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

          {/* 🔥 Rute Login As */}
          <Route path="/admin/login_as" element={<ProtectedRoute><DashboardLayout><LoginAs /></DashboardLayout></ProtectedRoute>} />
          <Route path="/admin/login-as" element={<ProtectedRoute><DashboardLayout><LoginAs /></DashboardLayout></ProtectedRoute>} />

          {/* 🔥 Rute Modul Utama Rekognisi Pembelajaran Lampau (RPL) */}
          <Route path="/admin/rpl/kesiapan" element={<ProtectedRoute><DashboardLayout><KesiapanRpl /></DashboardLayout></ProtectedRoute>} />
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

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;