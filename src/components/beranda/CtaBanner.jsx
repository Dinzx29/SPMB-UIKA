// src/components/beranda/CtaBanner.jsx
import fotoGedung from '../../assets/img/gedung.png';

const WHATSAPP_URL = 'https://wa.me/6281119455590';

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden rounded-3xl">
      <img
        src={fotoGedung}
        alt="Gedung Universitas Ibn Khaldun Bogor"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b sm:bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-brand-dark/30" />

      <div className="grid gap-8 p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 id="cta-title" className="text-2xl font-bold text-white sm:text-3xl">
            Kami Siap Membantu Anda
          </h2>
          <p className="mt-3 max-w-xl text-white/85">
            Apabila kamu memiliki kendala atau pertanyaan, silakan hubungi kami!
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/80 bg-white/15 backdrop-blur-xs px-6 py-3 text-center font-semibold text-white hover:bg-white hover:text-brand-dark focus-visible:ring-2 focus-visible:ring-white"
          >
            WhatsApp <span className="sr-only">(membuka tab baru)</span>
          </a>
          
        </div>
      </div>
    </section>
  );
}