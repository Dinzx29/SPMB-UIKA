import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import KartuInformasi from "../../components/informasi/KartuInformasi";
import BantuanBanner from "../../components/home/BantuanBanner";
import { INFORMASI } from "../../mocks/informasi";
import fotoGedung from "../../assets/img/gedung.png";

export default function DetailInformasi({ homeHref = "/", homeLabel = "Beranda" }) {
  const { id } = useParams();
  const [imgError, setImgError] = useState(false);
  const [salinTeks, setSalinTeks] = useState(false);
  const [offsetTerkait, setOffsetTerkait] = useState(0);

  const item = INFORMASI.find((x) => String(x.id) === id || x.slug === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Breadcrumb
          items={[
            { label: homeLabel, href: homeHref },
            { label: "Informasi dan Pengumuman", href: "/informasi" },
            { label: "Tidak ditemukan", active: true },
          ]}
        />
        <div className="max-w-6xl mx-auto px-6 py-16 text-center space-y-4">
          <p className="text-gray-600">Informasi atau pengumuman tidak ditemukan.</p>
          <Link
            to="/informasi"
            className="inline-block px-6 py-2.5 rounded-lg bg-coklat-900 text-white font-semibold text-sm hover:bg-coklat-800"
          >
            Kembali ke Informasi &amp; Pengumuman
          </Link>
        </div>
      </div>
    );
  }

  const terkaitSemua = INFORMASI.filter((x) => x.id !== item.id);
  const maxOffset = Math.max(0, terkaitSemua.length - 3);
  const safeOffset = Math.min(offsetTerkait, maxOffset);
  const beritaTerkait = terkaitSemua.slice(safeOffset, safeOffset + 3);

  const salinLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setSalinTeks(true);
    setTimeout(() => setSalinTeks(false), 2000);
  };

  const shareUrl = typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
  const shareTitle = encodeURIComponent(item.judul);

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
          { label: homeLabel, href: homeHref },
          { label: "Informasi dan Pengumuman", href: "/informasi" },
          { label: item.judul, active: true },
        ]}
      />

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Header 2 Kolom: Judul + Share di Kiri, Poster di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 font-medium">
                {item.kategori}
              </span>
              <span className="text-gray-500">{item.tanggal}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
              {item.judul}
            </h1>

            {/* Tombol Bagikan */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={salinLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                {salinTeks ? "Tersalin!" : "Bagikan"}
              </button>

              <a
                href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Bagikan ke WhatsApp"
                className="w-8 h-8 rounded-lg border border-gray-300 bg-white flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:border-emerald-300 text-xs font-semibold"
              >
                WA
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Bagikan ke Facebook"
                className="w-8 h-8 rounded-lg border border-gray-300 bg-white flex items-center justify-center text-gray-600 hover:text-blue-600 hover:border-blue-300 text-xs font-semibold"
              >
                FB
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Bagikan ke X"
                className="w-8 h-8 rounded-lg border border-gray-300 bg-white flex items-center justify-center text-gray-600 hover:text-gray-900 hover:border-gray-500 text-xs font-semibold"
              >
                X
              </a>
            </div>
          </div>

          {/* Gambar / Poster Utama */}
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
            <img
              src={imgError || !item.gambar ? fotoGedung : item.gambar}
              alt={item.judul}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Kartu Konten Artikel */}
        <article className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 items-start">
            {/* Sidebar Metadata Kiri */}
            <aside className="space-y-4 text-sm border-b lg:border-b-0 lg:border-r border-gray-100 pb-6 lg:pb-0 lg:pr-6">
              <div>
                <p className="text-xs text-gray-400">Penulis Artikel</p>
                <p className="font-semibold text-gray-800 mt-0.5">{item.penulis || "Universitas Ibn Khaldun"}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Tanggal Publikasi</p>
                <p className="font-semibold text-gray-800 mt-0.5">{item.tanggal}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Kategori</p>
                <p className="font-semibold text-gray-800 mt-0.5">{item.kategori}</p>
              </div>
            </aside>

            {/* Isi Artikel Kanan */}
            <div className="space-y-6 text-sm text-gray-700 leading-relaxed min-w-0">
              {item.ringkasan && (
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-gray-900">{item.judul}</h2>
                  <p>{item.ringkasan}</p>
                </div>
              )}

              {/* Tabel (jika ada) */}
              {item.tabel && (
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-gray-900">{item.tabel.judul}</h3>
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                        <tr>
                          {item.tabel.kolom.map((k) => (
                            <th key={k} className="px-4 py-3 font-semibold">{k}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {item.tabel.baris.map((row, idx) => (
                          <tr key={idx} className="hover:bg-gray-50/70">
                            {row.map((cell, ci) => (
                              <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-semibold text-gray-900" : "text-gray-600"}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Seksi-seksi Detail */}
              {(item.sections ?? []).map((sec, idx) => (
                <div key={idx} className="space-y-2.5">
                  <h3 className="text-base font-bold text-gray-900">{sec.judul}</h3>
                  {sec.deskripsi && <p>{sec.deskripsi}</p>}

                  {sec.tipe === "bullet" && (
                    <ul className="list-disc pl-5 space-y-1.5">
                      {sec.items.map((li, i) => (
                        <li key={i}>{li}</li>
                      ))}
                    </ul>
                  )}

                  {sec.tipe === "numbered" && (
                    <ol className="list-decimal pl-5 space-y-1.5">
                      {sec.items.map((li, i) => (
                        <li key={i}>{li}</li>
                      ))}
                    </ol>
                  )}

                  {sec.tipe === "jadwal" && (
                    <div className="space-y-3">
                      {sec.items.map((batch, i) => (
                        <div key={i}>
                          <p className="font-semibold text-gray-900">{batch.nama}</p>
                          {batch.detail.map((d, j) => (
                            <p key={j} className="text-gray-600">{d}</p>
                          ))}
                        </div>
                      ))}
                      {sec.catatan && (
                        <p className="text-xs text-gray-500 italic">{sec.catatan}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Informasi & Pendaftaran */}
              {item.kontak && (
                <div className="pt-4 border-t border-gray-100 space-y-2">
                  <h3 className="text-base font-bold text-gray-900">Informasi &amp; Pendaftaran</h3>
                  <p>
                    Bagi calon mahasiswa baru yang memenuhi persyaratan, silakan mendaftar melalui portal resmi SPMB UIKA Bogor.
                  </p>
                  <div className="text-xs sm:text-sm space-y-1 text-gray-700">
                    <p>Email: <span className="font-semibold">{item.kontak.email}</span></p>
                    <p>WhatsApp: <span className="font-semibold">{item.kontak.whatsapp}</span></p>
                    <p>Website: <span className="font-semibold">{item.kontak.website}</span></p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Berita Terkait */}
        {beritaTerkait.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-gray-900">Berita terkait</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOffsetTerkait((o) => Math.max(0, o - 1))}
                  disabled={safeOffset === 0}
                  aria-label="Berita terkait sebelumnya"
                  className="w-9 h-9 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-700 hover:border-gray-900 disabled:opacity-40 cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setOffsetTerkait((o) => Math.min(maxOffset, o + 1))}
                  disabled={safeOffset >= maxOffset}
                  aria-label="Berita terkait berikutnya"
                  className="w-9 h-9 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-700 hover:border-gray-900 disabled:opacity-40 cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {beritaTerkait.map((b) => (
                <KartuInformasi key={b.id} item={b} />
              ))}
            </div>
          </section>
        )}

        {/* Bantuan Banner (tanpa Petunjuk Pendaftaran) */}
        <BantuanBanner />
      </div>
    </div>
  );
}
