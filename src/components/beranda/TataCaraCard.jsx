// src/components/beranda/TataCaraCard.jsx
export default function TataCaraCard({ langkah }) {
  return (
    <section aria-labelledby="tata-cara-title" className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 id="tata-cara-title" className="text-lg font-semibold text-slate-900">
        Tata Cara Pendaftaran Mahasiswa Baru
      </h2>
      <ol className="mt-4 list-decimal space-y-4 pl-5 marker:font-semibold marker:text-slate-700">
        {langkah.map((l) => (
          <li key={l.judul}>
            <p className="font-semibold text-slate-700">{l.judul}</p>
            <p className="text-sm leading-relaxed text-slate-600">{l.deskripsi}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}