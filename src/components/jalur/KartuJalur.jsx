import { Link } from "react-router-dom";

const formatRupiah = (angka) => `Rp. ${angka.toLocaleString("id-ID")}`;

export default function KartuJalur({ jalur }) {
  const dibuka = jalur.status === "dibuka";

  return (
    <div className="relative bg-white border border-gray-200 rounded-lg px-6 pt-10 pb-6 flex flex-col md:flex-row gap-6">
      <span
        className={`absolute top-0 left-0 px-4 py-1 rounded-tl-lg rounded-br-lg text-sm font-semibold text-white ${
          dibuka ? "bg-green-500" : "bg-gray-400"
        }`}
      >
        {dibuka ? "Dibuka" : "Ditutup"}
      </span>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{jalur.nama}</h3>
        <span className="inline-block mt-3 px-3 py-1 rounded-md bg-gray-100 text-gray-700 text-sm">
          {jalur.sistem}
        </span>
      </div>

      <div className="md:w-80 md:border-l md:pl-6 border-gray-200 flex flex-col gap-3">
        <p className="text-gray-600">
          {jalur.mulai} - {jalur.selesai}
        </p>
        <p className="text-gray-600">
          Biaya Daftar{" "}
          <span className="font-semibold text-orange-500">
            {formatRupiah(jalur.biaya)}
          </span>
        </p>

        {dibuka ? (
          <Link
  to={`/jalur/${jalur.id}`}
  className="mt-2 text-center py-3 rounded-lg bg-coklat-900 text-white font-semibold hover:bg-coklat-800"
>
  Daftar Sekarang
</Link>
        ) : (
          <button
            type="button"
            disabled
            className="mt-2 py-3 rounded-lg bg-gray-300 text-white font-semibold cursor-not-allowed"
          >
            Pendaftaran Ditutup
          </button>
        )}
      </div>
    </div>
  );
}