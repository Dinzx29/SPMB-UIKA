import { SITE } from '../../mocks/site';

const TombolWhatsapp = () => {
  const pesan = encodeURIComponent('Saya tanya terkait pendaftaran');

  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=${pesan}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami lewat WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white text-sm font-semibold shadow-lg"
    >
      <span className="hidden sm:inline">Butuh Bantuan? Hubungi Kami!</span>
      <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4z" />
        </svg>
      </span>
    </a>
  );
};

export default TombolWhatsapp;