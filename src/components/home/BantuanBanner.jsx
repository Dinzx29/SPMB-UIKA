import { SITE } from '../../mocks/site';
import Ikon from '../bersama/Ikon';
import fotoGedung from '../../assets/img/gedung.png';

// Memakai src/assets/img/footer.png (atau .jpg) jika ada. Jika belum, pakai gedung.png.
const gambarFooter =
  Object.values(
    import.meta.glob('../../assets/img/gedung.png', { eager: true, import: 'default' })
  )[0] ?? fotoGedung;

const tombol =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/80 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white hover:text-coklat-900 transition-colors';

const BantuanBanner = () => (
  <section className="relative mt-16 rounded-3xl overflow-hidden min-h-[240px]">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${gambarFooter})` }}
    />
    {/* Gelap di kiri supaya teks terbaca, foto terlihat jelas di kanan */}
    <div className="absolute inset-0 bg-gradient-to-r from-coklat-900 via-coklat-900/75 to-transparent" />

    <div className="relative p-8 md:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-white">
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold">Kami Siap Membantu Anda</h2>
        <p className="mt-3 text-gray-100 leading-relaxed">
          Apabila Anda memiliki kendala atau pertanyaan, silakan hubungi kami!
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className={tombol}
        >
          <Ikon nama="whatsapp" />
          WhatsApp
        </a>
        
      </div>
    </div>
  </section>
);

export default BantuanBanner;