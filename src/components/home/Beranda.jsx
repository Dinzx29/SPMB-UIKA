import { Link } from 'react-router-dom';
import HeroPencarian from '../../components/home/HeroPencarian';
import InfoProdi from '../../components/home/InfoProdi';
import Pengumuman from '../../components/home/Pengumuman';
import BantuanBanner from '../../components/home/BantuanBanner';


const LANGKAH = [
  { judul: 'Pilih Jalur Pendaftaran', isi: 'Tentukan jalur masuk sesuai pilihan dan ketentuan kampus.' },
  { judul: 'Isi Formulir Pendaftaran', isi: 'Lengkapi data diri pada formulir secara benar.' },
  { judul: 'Bayar Biaya Pendaftaran', isi: 'Lakukan pembayaran sesuai petunjuk yang tersedia.' },
  { judul: 'Unggah Berkas & Ikuti Seleksi', isi: 'Kirim dokumen dan ikuti tahapan seleksi sesuai jadwal.' },
];

const Beranda = () => (
  <>
    <HeroPencarian />

    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
      <div className="grid gap-8 lg:grid-cols-3 -mt-12 relative">
        <div className="lg:col-span-2">
          <InfoProdi />
        </div>

        <aside className="space-y-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900">Brosur dan Informasi Biaya</h2>
            <p className="mt-2 text-sm text-gray-500">
              Brosur dan rincian biaya selama kuliah di Universitas Ibn Khaldun.
            </p>
            <Link
  to="/program-studi"
  className="inline-block mt-5 px-5 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-sm hover:bg-coklat-50"
>
  Lihat Detail
</Link>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900">Tata Cara Pendaftaran Mahasiswa Baru</h2>
            <ol className="mt-4 space-y-4 list-decimal pl-5">
              {LANGKAH.map((l) => (
                <li key={l.judul}>
                  <p className="font-semibold text-gray-900">{l.judul}</p>
                  <p className="text-sm text-gray-600 mt-1">{l.isi}</p>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      <Pengumuman />
      <BantuanBanner />
    </div>
  </>
);

export default Beranda;