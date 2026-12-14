// src/components/beranda/HeroSection.jsx
import SearchJalurForm from './SearchJalurForm';
import fotoGedung from '../../assets/img/gedung.png';

export default function HeroSection({ prodi }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src={fotoGedung}
          alt="Gedung Universitas Ibn Khaldun Bogor"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/30" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pb-28 sm:pt-16">
        <h1 id="hero-title" className="max-w-4xl text-2xl font-bold leading-tight text-balance text-white sm:text-5xl">
          Portal Pendaftaran Mahasiswa Baru
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/90 sm:mt-4 sm:text-lg">
          Cari tahu informasi program studi, biaya kuliah, dan informasi pendaftaran di Universitas Ibn Khaldun.
        </p>
      </div>

      <div className="relative mx-auto -mt-16 max-w-7xl px-4 pb-6 sm:-mt-20 sm:px-6 sm:pb-10">
        <SearchJalurForm prodi={prodi} />
      </div>
    </section>
  );
}