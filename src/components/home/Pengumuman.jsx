import { Link } from 'react-router-dom';
import { BERITA } from '../../mocks/beranda';

const formatTanggal = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

const Pengumuman = () => {
  const daftar = BERITA.filter((b) => b.aktif && b.beranda)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
    .slice(0, 3);

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Informasi & Pengumuman</h2>
        <Link to="/informasi" className="text-sm font-semibold text-coklat-900 hover:underline">
          Lihat Semua Informasi →
        </Link>
      </div>

      {daftar.length === 0 ? (
        <div className="p-8 rounded-2xl border border-dashed border-gray-300 text-center text-gray-500">
          Belum ada informasi terbaru
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {daftar.map((b) => (
            <Link
              key={b.id}
              to={`/informasi/${b.slug}`}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-coklat-800 to-coklat-900 flex items-center justify-center">
                {b.gambar ? (
                  <img src={b.gambar} alt={b.judul} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-sm text-white/70">Gambar belum tersedia</span>
                )}
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-500">{formatTanggal(b.tanggal)}</p>
                <h3 className="mt-2 font-bold text-gray-900 line-clamp-2 group-hover:text-coklat-800">
                  {b.judul}
                </h3>
                <span className="inline-block mt-3 px-3 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-medium">
                  {b.kategori}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Pengumuman;