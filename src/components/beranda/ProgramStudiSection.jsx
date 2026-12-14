// src/components/beranda/ProgramStudiSection.jsx
import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { JENJANG_OPTIONS } from '../../data/berandaData';

export default function ProgramStudiSection({ prodi }) {
  const uid = useId();
  const [aktif, setAktif] = useState('D4');
  const tabRefs = useRef({});

  const daftar = prodi.filter((p) => p.jenjang === aktif);
  const aktifLabel = JENJANG_OPTIONS.find((j) => j.value === aktif)?.label ?? '';

  // Navigasi keyboard sesuai pola WAI-ARIA tabs
  const handleKeyDown = (e, index) => {
    const total = JENJANG_OPTIONS.length;
    let next = null;
    if (e.key === 'ArrowRight') next = (index + 1) % total;
    if (e.key === 'ArrowLeft') next = (index - 1 + total) % total;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = total - 1;
    if (next === null) return;
    e.preventDefault();
    const target = JENJANG_OPTIONS[next].value;
    setAktif(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <section aria-labelledby={`${uid}-title`} className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <h2 id={`${uid}-title`} className="text-lg font-semibold text-slate-900">
        Informasi Program Studi
      </h2>

      <div role="tablist" aria-label="Jenjang pendidikan" className="hide-scrollbar mt-4 flex gap-2 overflow-x-auto border-b border-slate-200 pb-3">
        {JENJANG_OPTIONS.map((j, i) => {
          const selected = j.value === aktif;
          return (
            <button
              key={j.value}
              ref={(el) => { tabRefs.current[j.value] = el; }}
              type="button"
              role="tab"
              id={`${uid}-tab-${j.value}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setAktif(j.value)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`shrink-0 rounded-lg border px-4 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-brand ${
                selected
                  ? 'border-brand bg-brand-light font-medium text-brand'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {j.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${aktif}`}
        tabIndex={0}
        className="mt-5 space-y-3 focus-visible:outline-none"
      >
        {daftar.length === 0 ? (
          <p className="text-slate-600">Belum ada program studi untuk {aktifLabel}.</p>
        ) : (
          daftar.map((p) => (
            <article
              key={p.id}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-semibold text-slate-900">{p.nama}</h3>
                <p className="text-sm text-slate-600">
                  {p.jalurDibuka ? 'Jalur pendaftaran sedang dibuka' : 'Belum ada jalur pendaftaran yang dibuka'}
                </p>
              </div>
              <Link
  to={`/prodi/${p.id}`}
  className="shrink-0 rounded-lg border-2 border-brand px-4 py-2 text-center text-sm font-semibold text-brand hover:bg-brand hover:text-white focus-visible:ring-2 focus-visible:ring-brand"
>
  Lihat Detail
  <span className="sr-only"> {p.nama}</span>
</Link>
            </article>
          ))
        )}
      </div>
    </section>
  );
}