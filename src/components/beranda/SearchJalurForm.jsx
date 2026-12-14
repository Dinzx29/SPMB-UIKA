// src/components/beranda/SearchJalurForm.jsx
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { JENJANG_OPTIONS, SISTEM_OPTIONS } from '../../data/berandaData';

const selectClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:bg-slate-100 disabled:text-slate-400';

export default function SearchJalurForm({ prodi }) {
  const navigate = useNavigate();
  const [jenjang, setJenjang] = useState('');
  const [prodiId, setProdiId] = useState('');
  const [sistem, setSistem] = useState('');
  const [error, setError] = useState(null);

  const pilihanProdi = useMemo(
    () => prodi.filter((p) => p.jenjang === jenjang),
    [prodi, jenjang],
  );

  const handleJenjang = (value) => {
    setJenjang(value);
    setProdiId(''); // prodi di-reset jika jenjang berubah
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jenjang || !prodiId || !sistem) {
      setError('Lengkapi jenjang, program studi, dan sistem kuliah sebelum mencari.');
      return;
    }
    setError(null);
    const params = new URLSearchParams({ jenjang, prodi: prodiId, sistem });
    navigate(`/jalur?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="cari-jalur-title"
      className="rounded-2xl bg-white p-5 shadow-lg sm:p-6"
    >
      <h2 id="cari-jalur-title" className="text-lg font-semibold text-slate-900">
        Cari Jalur Pendaftaran
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Temukan jalur pendaftaran sesuai dengan pilihan program studi yang diminati.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1.4fr_1fr_auto] md:items-end">
        <div>
          <label htmlFor="filter-jenjang" className="sr-only">Jenjang</label>
          <select id="filter-jenjang" value={jenjang} onChange={(e) => handleJenjang(e.target.value)} className={selectClass}>
            <option value="">-- Pilih Jenjang --</option>
            {JENJANG_OPTIONS.map((j) => (
              <option key={j.value} value={j.value}>{j.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-prodi" className="sr-only">Program studi</label>
          <select
            id="filter-prodi"
            value={prodiId}
            onChange={(e) => setProdiId(e.target.value)}
            disabled={!jenjang}
            className={selectClass}
          >
            <option value="">-- Pilih Program Studi --</option>
            {pilihanProdi.map((p) => (
              <option key={p.id} value={p.id}>{p.nama}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-sistem" className="sr-only">Sistem kuliah</label>
          <select id="filter-sistem" value={sistem} onChange={(e) => setSistem(e.target.value)} className={selectClass}>
            <option value="">-- Pilih Sistem Kuliah --</option>
            {SISTEM_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          Cari Jalur Pendaftaran
        </button>
      </div>

      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </form>
  );
}