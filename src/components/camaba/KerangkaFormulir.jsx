import { Link } from "react-router-dom";
import Stepper from "./Stepper";
import SidebarPendaftar from "./SidebarPendaftar";




// langkah: indeks stepper aktif (0 = Identitas Anda)
// sidebarAktif: indeks sidebar aktif (0 = Biodata)
// tanpaStepper: sembunyikan stepper, dipakai halaman Berkas Administrasi
export default function KerangkaFormulir({
  langkah = 0,
  sidebarAktif = 0,
  tanpaStepper = false,
  judul,
  children,
}) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
      {/* Sidebar */}
      <SidebarPendaftar aktif={sidebarAktif} />

      <div className="space-y-6 min-w-0">
        {/* Breadcrumb */}
        <nav className="bg-coklat-900 text-white rounded-lg px-5 py-3 text-sm">
          <Link to="/camaba/dashboard" className="hover:underline">Home</Link>
          <span className="mx-2">&gt;</span>
          <Link to="/camaba/dashboard" className="hover:underline">Biodata</Link>
          <span className="mx-2">&gt;</span>
          <span className="font-semibold">{judul}</span>
        </nav>

        {/* Stepper */}
        {!tanpaStepper && <Stepper langkah={langkah} />}
        

        <h2 className="text-2xl font-bold text-gray-900">{judul}</h2>

        {children}
      </div>
    </div>
  );
}