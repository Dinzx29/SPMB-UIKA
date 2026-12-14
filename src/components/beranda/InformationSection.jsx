// src/components/beranda/InformasiSection.jsx
import { Link } from 'react-router-dom';
import fotoGedung from '../../assets/img/gedung.png';

const tanggalFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeZone: 'Asia/Jakarta',
});

export default function InformasiSection({ berita }) {
  return (
    <section aria-labelledby="info-title" className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="info-title" className="text-xl font-semibold text-slate-900">
          Informasi &amp; Pengumuman
        </h2>
        <Link to="/informasi" className="shrink-0 whitespace-nowrap text-sm font-semibold text-brand hover:underline">
          Lihat Semua Informasi <span aria-hidden="true">›</span>
        </Link>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {berita.map((b) => (
          <li key={b.id}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Link to={b.href} className="flex h-full flex-col focus-visible:ring-2 focus-visible:ring-brand">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={b.gambar}
                    alt={b.alt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fotoGedung;
                    }}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <time dateTime={b.tanggal} className="text-sm text-slate-500">
                    {tanggalFormat.format(new Date(b.tanggal))}
                  </time>
                  <h3 className="font-semibold leading-snug text-slate-900 group-hover:text-brand">{b.judul}</h3>
                  <span className="mt-auto inline-flex w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800">
                    {b.kategori}
                  </span>
                </div>
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}