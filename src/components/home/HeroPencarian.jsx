import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { JENJANG, PRODI, SISTEM_KULIAH } from '../../mocks/beranda';
import StatusJalur from './StatusJalur';
import fotoGedung from '../../assets/img/gedung.png';

const selectClass =
  'w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-sm text-gray-800 focus:outline-none focus:border-coklat-800 focus:ring-2 focus:ring-coklat-100 disabled:bg-gray-100 disabled:text-gray-400';

const HeroPencarian = () => {
  const [jenjang, setJenjang] = useState('');
  const [prodi, setProdi] = useState('');
  const [sistem, setSistem] = useState('');
  const [hasil, setHasil] = useState(null); // null = belum pernah dicari

  // Pilihan prodi mengikuti jenjang yang dipilih
  const prodiPilihan = useMemo(
    () => PRODI.filter((p) => p.jenjang === jenjang),
    [jenjang]
  );

  const gantiJenjang = (nilai) => {
    setJenjang(nilai);
    setProdi('');
    setSistem('');
    setHasil(null);
  };

  const cari = () => {
    const data = PRODI.filter(
      (p) =>
        p.jenjang === jenjang &&
        (!prodi || String(p.id) === prodi) &&
        (!sistem || p.sistem.includes(sistem))
    );
    setHasil(data);
  };

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${fotoGedung})` }}
      />
      <div className="absolute inset-0 bg-coklat-900/80" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-14 pb-20 text-white">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Portal Pendaftaran Mahasiswa Baru
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-100 max-w-2xl">
          Cari tahu informasi program studi, biaya kuliah, dan informasi pendaftaran di
          Universitas Ibn Khaldun.
        </p>

        <div className="mt-10 bg-white rounded-2xl shadow-xl p-6 md:p-8 text-gray-900">
          <h2 className="text-xl font-bold">Cari Jalur Pendaftaran</h2>
          <p className="mt-1 text-sm text-gray-500">
            Temukan jalur pendaftaran sesuai dengan pilihan program studi yang diminati.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              className={selectClass}
              value={jenjang}
              onChange={(e) => gantiJenjang(e.target.value)}
              aria-label="Pilih jenjang"
            >
              <option value="">-- Pilih Jenjang --</option>
              {JENJANG.map((j) => (
                <option key={j.kode} value={j.kode}>{j.label}</option>
              ))}
            </select>

            <select
              className={selectClass}
              value={prodi}
              onChange={(e) => setProdi(e.target.value)}
              disabled={!jenjang}
              aria-label="Pilih program studi"
            >
              <option value="">-- Pilih Program Studi --</option>
              {prodiPilihan.map((p) => (
                <option key={p.id} value={p.id}>{p.nama}</option>
              ))}
            </select>

            <select
              className={selectClass}
              value={sistem}
              onChange={(e) => setSistem(e.target.value)}
              disabled={!jenjang}
              aria-label="Pilih sistem kuliah"
            >
              <option value="">-- Pilih Sistem Kuliah --</option>
              {SISTEM_KULIAH.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <button
              type="button"
              onClick={cari}
              disabled={!jenjang}
              className="h-12 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Cari Jalur Pendaftaran
            </button>
          </div>

          {hasil !== null && (
            <div className="mt-8 border-t border-gray-200 pt-6">
              {hasil.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Tidak ada jalur yang cocok. Coba ubah pilihan Anda.
                </p>
              ) : (
                <ul className="space-y-3">
                  {hasil.map((p) => (
                    <li
                      key={p.id}
                      className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-xl border border-gray-200"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">
                          {p.jenjang} - {p.nama}
                        </p>
                        <StatusJalur prodi={p} />
                      </div>
                      <Link
                        to={`/prodi/${p.id}`}
                        className="shrink-0 text-center px-5 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-sm hover:bg-coklat-50"
                      >
                        Lihat Detail
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              <Link
                to={`/jalur?jenjang=${jenjang}`}
                className="inline-block mt-5 text-sm font-semibold text-coklat-900 hover:underline"
              >
                Lihat semua di Halaman Jalur Pendaftaran →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroPencarian;