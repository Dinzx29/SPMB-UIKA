import { useState } from "react";
import Breadcrumb from "../../components/bersama/BreadCrumb";
import KartuInformasi from "../../components/informasi/KartuInformasi";
import BantuanBanner from "../../components/home/BantuanBanner";
import { INFORMASI } from "../../mocks/informasi";

const PER_HALAMAN = 8;

export default function Informasi({ homeHref = "/", homeLabel = "Beranda" }) {
  const [halaman, setHalaman] = useState(1);

  const totalHalaman = Math.max(1, Math.ceil(INFORMASI.length / PER_HALAMAN));
  const mulai = (halaman - 1) * PER_HALAMAN;
  const tampil = INFORMASI.slice(mulai, mulai + PER_HALAMAN);
  const akhir = Math.min(mulai + PER_HALAMAN, INFORMASI.length);

  const pindah = (nomor) => {
    setHalaman(Math.min(Math.max(nomor, 1), totalHalaman));
  };

  const tombolBase =
    "min-w-[40px] h-10 px-3 rounded-md border border-gray-300 text-gray-700 hover:border-gray-900 disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
        items={[
        { label: homeLabel, href: homeHref },
        { label: "Informasi Dan Pengumuman", active: true },
        ]}
      />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-white border border-gray-200 rounded-lg">
          {/* Judul */}
          <div className="px-8 py-8 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Informasi dan Pengumuman
            </h1>
            <p className="text-gray-600">
              Informasi pendaftaran dan pengumuman mengenai pendaftaran
            </p>
          </div>

          {/* Grid kartu */}
          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {tampil.map((item) => (
                <KartuInformasi key={item.id} item={item} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-600">
                Menampilkan <span className="font-semibold">{akhir - mulai}</span>{" "}
                dari{" "}
                <span className="font-semibold">{INFORMASI.length}</span>{" "}
                Informasi dan Pengumuman
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => pindah(1)}
                  disabled={halaman === 1}
                  className={tombolBase}
                  aria-label="Halaman pertama"
                >
                  «
                </button>
                <button
                  type="button"
                  onClick={() => pindah(halaman - 1)}
                  disabled={halaman === 1}
                  className={tombolBase}
                  aria-label="Halaman sebelumnya"
                >
                  ‹
                </button>

                {Array.from({ length: totalHalaman }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => pindah(n)}
                    className={`min-w-[40px] h-10 px-3 rounded-md border font-semibold ${
                      n === halaman
                        ? "bg-coklat-900 text-white border-coklat-900"
                        : "border-gray-300 text-gray-700 hover:border-gray-900"
                    }`}
                  >
                    {n}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => pindah(halaman + 1)}
                  disabled={halaman === totalHalaman}
                  className={tombolBase}
                  aria-label="Halaman berikutnya"
                >
                  ›
                </button>
                <button
                  type="button"
                  onClick={() => pindah(totalHalaman)}
                  disabled={halaman === totalHalaman}
                  className={tombolBase}
                  aria-label="Halaman terakhir"
                >
                  »
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BantuanBanner />
    </div>
  );
}