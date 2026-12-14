// src/pages/publik/Beranda.jsx
import HeroSection from '../../components/beranda/HeroSection';
import ProgramStudiSection from '../../components/beranda/ProgramStudiSection';
import TataCaraCard from '../../components/beranda/TataCaraCard';
import InformasiSection from '../../components/beranda/InformationSection';
import CtaBanner from '../../components/beranda/CtaBanner';
import { BERANDA_DATA } from '../../data/berandaData';


export default function Beranda() {
  const { prodi, berita, langkah } = BERANDA_DATA;

  return (
    <main id="konten" className="overflow-x-hidden">
      <HeroSection prodi={prodi} />

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="min-w-0">
          <ProgramStudiSection prodi={prodi} />
        </div>
        <aside className="min-w-0">
          <TataCaraCard langkah={langkah} />
        </aside>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 pb-12 sm:space-y-12 sm:px-6 sm:pb-16">
        <InformasiSection berita={berita} />
        <CtaBanner />
      </div>
    </main>
  );

  
}

