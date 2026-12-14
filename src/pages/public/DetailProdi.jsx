import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import BantuanBanner from "../../components/home/BantuanBanner";
import { PROGRAM_STUDI as programStudi } from "../../mocks/programStudi";
import fotoGedung from "../../assets/img/gedung.png";

const TABS = [
  { kode: "tentang", label: "Tentang" },
  { kode: "materi", label: "Materi" },
  { kode: "prospek", label: "Prospek karir" },
  { kode: "syarat", label: "Syarat & jadwal" },
  { kode: "biaya", label: "Biaya" },
];

export default function DetailProdi() {
  const { id } = useParams();
  const [tabAktif, setTabAktif] = useState("tentang");
  const [modalPeminat, setModalPeminat] = useState(false);
  const [peminatForm, setPeminatForm] = useState({ nama: "", email: "", hp: "" });
  const [peminatTerkirim, setPeminatTerkirim] = useState(false);

  const prodi = programStudi.find((p) => String(p.id) === id || p.slug === id);

  if (!prodi) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-coklat-900 text-white py-10 px-6">
          <div className="max-w-6xl mx-auto">
            <nav className="text-sm text-white/75 mb-3">
              <Link to="/" className="hover:text-white">Beranda</Link>
              <span className="mx-2">&gt;</span>
              <Link to="/program-studi" className="hover:text-white">Program Studi</Link>
              <span className="mx-2">&gt;</span>
              <span className="text-white">Tidak ditemukan</span>
            </nav>
            <h1 className="text-2xl font-bold">Program Studi Tidak Ditemukan</h1>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 py-16 text-center space-y-4">
          <p className="text-gray-600">Data program studi yang Anda cari belum tersedia.</p>
          <Link
            to="/program-studi"
            className="inline-block px-6 py-2.5 rounded-lg bg-coklat-900 text-white font-semibold text-sm hover:bg-coklat-800"
          >
            Kembali ke Daftar Program Studi
          </Link>
        </div>
      </div>
    );
  }

  const sudahBuka = prodi.statusJalur.toLowerCase().includes("sudah");
  const judulLengkap = `${prodi.jenis} ${prodi.nama} (${prodi.gelar})`;

  const pilihTab = (kode) => {
    setTabAktif(kode);
    const el = document.getElementById(kode);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const kirimPeminat = (e) => {
    e.preventDefault();
    if (!peminatForm.nama.trim() || !peminatForm.email.trim() || !peminatForm.hp.trim()) return;
    setPeminatTerkirim(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-brand-dark text-white">
        <img
          src={fotoGedung}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b1a08]/95 via-[#4a2e10]/90 to-[#5c3a12]/80" />

        <div className="relative max-w-6xl mx-auto px-6 pt-8 pb-20">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-white/75 mb-4 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-white">Beranda</Link>
            <span>&gt;</span>
            <Link to="/program-studi" className="hover:text-white">Program Studi</Link>
            <span>&gt;</span>
            <span className="text-white font-medium">{judulLengkap}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                {judulLengkap}
              </h1>
              <p className="mt-2.5 text-sm text-white/85">
                Fakultas : <span className="font-semibold text-white">{prodi.fakultas || "Universitas Ibn Khaldun"}</span>
              </p>
            </div>

            {prodi.akreditasi && (
              <span className="self-start shrink-0 px-4 py-1.5 rounded-full border border-white/60 bg-white/10 text-xs font-medium text-white">
                Akreditasi {prodi.akreditasi}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 3 Kartu Info Ringkas (Gelar, Masa Studi, Beban Studi) */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 -mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5 12.083 12.083 0 015.84 10.578L12 14z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Gelar Lulusan</p>
              <p className="text-base font-bold text-gray-900">{prodi.gelarSingkat || prodi.gelar}</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Masa Studi</p>
              <p className="text-base font-bold text-gray-900">{prodi.masaStudi || "± 4 tahun"}</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Beban Studi</p>
              <p className="text-base font-bold text-gray-900">{prodi.bebanStudi || "144 SKS"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigasi Seksi */}
      <div className="mt-6 border-b border-gray-200 bg-white sticky top-20 z-30">
        <div className="max-w-6xl mx-auto px-6 flex gap-6 overflow-x-auto hide-scrollbar">
          {TABS.map((t) => (
            <button
              key={t.kode}
              type="button"
              onClick={() => pilihTab(t.kode)}
              className={`shrink-0 py-3.5 text-sm border-b-2 transition-colors ${
                tabAktif === t.kode
                  ? "border-coklat-900 text-coklat-900 font-semibold"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Konten Utama 2 Kolom */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start">
        <div className="space-y-10 min-w-0">
          {/* Tentang program studi */}
          <section id="tentang" className="scroll-mt-36 space-y-3">
            <h2 className="text-xl font-bold text-gray-900">Tentang program studi</h2>
            <div className="space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              {prodi.tentangLead && (
                <p>
                  <span className="font-semibold text-gray-800">{prodi.tentangLead}</span>{" "}
                  {prodi.tentang?.[0]}
                </p>
              )}
              {prodi.tentang?.slice(prodi.tentangLead ? 1 : 0).map((paragraf, i) => (
                <p key={i}>{paragraf}</p>
              ))}
            </div>
          </section>

          {/* Materi pembelajaran */}
          <section id="materi" className="scroll-mt-36 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Materi pembelajaran</h2>
            <ul className="list-disc pl-5 space-y-2.5 text-sm text-gray-600 leading-relaxed">
              {(prodi.materi ?? []).map((it, i) => (
                <li key={i}>
                  <span className="font-semibold text-gray-800">{it.judul}:</span> {it.isi}
                </li>
              ))}
            </ul>
          </section>

          {/* Prospek Karir lulusan */}
          <section id="prospek" className="scroll-mt-36 space-y-3">
            <h2 className="text-xl font-bold text-gray-900">Prospek Karir lulusan</h2>
            <p className="text-sm text-gray-600">
              Bidang pekerjaan yang dapat diikuti lulusan program studi ini:
            </p>
            <div className="space-y-2.5">
              {(prodi.prospek ?? []).map((it, i) => (
                <div
                  key={i}
                  className="bg-slate-100/90 border border-slate-200/70 rounded-xl px-4 py-3 text-sm text-gray-600 leading-relaxed"
                >
                  <span className="font-semibold text-gray-900">{it.judul}:</span> {it.isi}
                </div>
              ))}
            </div>
          </section>

          {/* Syarat & jadwal */}
          <section id="syarat" className="scroll-mt-36 space-y-2">
            <h2 className="text-xl font-bold text-gray-900">Syarat &amp; jadwal</h2>
            {sudahBuka ? (
              <p className="text-sm text-gray-600 leading-relaxed">
                Jalur pendaftaran untuk program studi ini sedang dibuka. Silakan lihat daftar syarat dan jadwal seleksi pada halaman{" "}
                <Link to="/jalur" className="font-semibold text-coklat-900 hover:underline">
                  Jalur Pendaftaran
                </Link>
                .
              </p>
            ) : (
              <p className="text-sm text-gray-600 leading-relaxed">
                Informasi syarat dan jadwal seleksi untuk program studi ini akan ditampilkan setelah jalur pendaftaran dibuka.
              </p>
            )}
          </section>

          {/* Biaya */}
          <section id="biaya" className="scroll-mt-36 space-y-2">
            <h2 className="text-xl font-bold text-gray-900">Biaya</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Rincian biaya kuliah dapat dilihat di halaman{" "}
              <Link to="/jalur" className="font-semibold text-coklat-900 hover:underline">
                Biaya Kuliah
              </Link>
              .
            </p>
          </section>
        </div>

        {/* Sidebar Kanan */}
        <aside className="lg:sticky lg:top-36">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs space-y-4">
            {sudahBuka ? (
              <>
                <h3 className="text-base font-bold text-gray-900">Jalur pendaftaran dibuka</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Program studi ini sudah membuka pendaftaran. Pilih jalur seleksi dan mulai isi formulir pendaftaranmu.
                </p>
                <Link
                  to="/jalur"
                  className="block w-full py-3 rounded-lg bg-coklat-900 text-white text-center font-semibold text-sm hover:bg-coklat-800 transition-colors"
                >
                  Daftar Sekarang
                </Link>
              </>
            ) : (
              <>
                <h3 className="text-base font-bold text-gray-900">Belum ada jalur yang dibuka</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Tinggalkan data dirimu, tim PMB akan menghubungimu begitu pendaftaran program studi ini dibuka.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPeminatTerkirim(false);
                    setModalPeminat(true);
                  }}
                  className="w-full py-3 rounded-lg bg-coklat-900 text-white font-semibold text-sm hover:bg-coklat-800 transition-colors cursor-pointer"
                >
                  Daftar sebagai peminat
                </button>
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Bantuan Banner */}
      <div className="max-w-6xl mx-auto px-6 pb-14">
        <BantuanBanner />
      </div>

      {/* Modal Daftar Sebagai Peminat */}
      {modalPeminat && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Daftar Sebagai Peminat</h3>
                <p className="text-xs text-gray-500 mt-0.5">{judulLengkap}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalPeminat(false)}
                className="text-gray-400 hover:text-gray-700 text-lg leading-none"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            {peminatTerkirim ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800">
                  Terima kasih, <span className="font-semibold">{peminatForm.nama}</span>. Data Anda telah dicatat dan tim PMB akan menghubungi Anda saat jalur dibuka.
                </div>
                <button
                  type="button"
                  onClick={() => setModalPeminat(false)}
                  className="w-full py-2.5 rounded-lg bg-coklat-900 text-white font-semibold text-sm hover:bg-coklat-800"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={kirimPeminat} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={peminatForm.nama}
                    onChange={(e) => setPeminatForm((f) => ({ ...f, nama: e.target.value }))}
                    placeholder="Masukkan nama lengkap"
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-coklat-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={peminatForm.email}
                    onChange={(e) => setPeminatForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="nama@email.com"
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-coklat-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">No. WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={peminatForm.hp}
                    onChange={(e) => setPeminatForm((f) => ({ ...f, hp: e.target.value }))}
                    placeholder="08xxxxxxxxxx"
                    className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-coklat-900"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalPeminat(false)}
                    className="px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-coklat-900 text-white text-sm font-semibold hover:bg-coklat-800"
                  >
                    Kirim
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
