import { Link } from 'react-router-dom';
import logoUika from '../../assets/img/Logo.jpg';
import { SITE } from '../../mocks/site';
import Ikon from '../bersama/Ikon';

const sosial = [
  { nama: 'facebook', label: 'Facebook UIKA', href: SITE.sosial.facebook },
  { nama: 'tiktok', label: 'TikTok UIKA', href: SITE.sosial.tiktok },
  { nama: 'instagram', label: 'Instagram UIKA', href: SITE.sosial.instagram },
];

const tautan = 'hover:text-gray-900 transition-colors';

const PortalFooter = () => (
  <footer className="bg-white border-t border-gray-200 mt-16">
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <div className="flex items-center gap-3">
          <img src={logoUika} alt="Logo UIKA" className="w-12 h-12 object-contain" />
          <div className="leading-tight">
            <p className="text-xs text-gray-500">Seleksi Penerimaan Mahasiswa Baru</p>
            <p className="text-base font-bold text-gray-900">{SITE.nama}</p>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          {sosial.map((s) => (
            <a
              key={s.nama}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
            >
              <Ikon nama={s.nama} />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-base font-bold text-gray-900 mb-4">Kontak Kami</h3>
        <ul className="space-y-4 text-sm text-gray-600">
          <li className="flex gap-3">
            <Ikon nama="pin" className="w-5 h-5 shrink-0 text-gray-500 mt-0.5" />
            <span>{SITE.alamat}</span>
          </li>
          <li className="flex gap-3">
            <Ikon nama="phone" className="w-5 h-5 shrink-0 text-gray-500" />
            <a href={`tel:${SITE.telepon}`} className={tautan}>{SITE.telepon}</a>
          </li>
          <li className="flex gap-3">
            <Ikon nama="mail" className="w-5 h-5 shrink-0 text-gray-500" />
            <a href={`mailto:${SITE.email}`} className={tautan}>{SITE.email}</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-base font-bold text-gray-900 mb-4">Menu</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li><Link to="/" className={tautan}>Beranda</Link></li>
          <li><Link to="/prodi" className={tautan}>Program Studi</Link></li>
          <li><Link to="/informasi" className={tautan}>Informasi dan Pengumuman</Link></li>
          <li><Link to="/jalur" className={tautan}>Jalur Pendaftaran</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="text-base font-bold text-gray-900 mb-4">Tautan</h3>
        <ul className="space-y-3 text-sm text-gray-600">
          <li><a href={SITE.websiteUika} target="_blank" rel="noopener noreferrer" className={tautan}>Website UIKA</a></li>
          <li><a href={SITE.youtube} target="_blank" rel="noopener noreferrer" className={tautan}>YouTube Channel</a></li>
          <li><Link to="/kebijakan-privasi" className={tautan}>Kebijakan Privasi</Link></li>
          <li><Link to="/syarat-ketentuan" className={tautan}>Syarat dan Ketentuan</Link></li>
        </ul>
      </div>
    </div>

    <div className="border-t border-gray-100 py-5 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} Universitas Ibn Khaldun Bogor
    </div>
  </footer>
);

export default PortalFooter;