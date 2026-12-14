import { useState } from "react";
import { Link } from "react-router-dom";
import fotoGedung from "../../assets/img/gedung.png";

export default function KartuInformasi({ item }) {
  const [imgError, setImgError] = useState(false);
  const href = item.slug ? `/informasi/${item.slug}` : `/informasi/${item.id}`;

  return (
    <Link
      to={href}
      className="group flex h-full flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden shrink-0">
        <img
          src={imgError || !item.gambar ? fotoGedung : item.gambar}
          alt={item.judul}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs sm:text-sm text-gray-500 mb-2">{item.tanggal}</p>
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-coklat-900 mb-4">
          {item.judul}
        </h3>
        <span className="mt-auto inline-flex w-fit px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 text-xs font-medium">
          {item.kategori}
        </span>
      </div>
    </Link>
  );
}
