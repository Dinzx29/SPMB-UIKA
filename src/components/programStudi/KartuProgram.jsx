import { Link } from "react-router-dom";

export default function KartuProgram({ program }) {
  const sudahBuka = program.statusJalur.toLowerCase().includes("sudah");

  return (
    <div className="border border-gray-200 rounded-lg px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">
          {program.jenis} - {program.nama} ({program.gelar})
        </h3>
        <p className={`text-sm mt-1 ${sudahBuka ? "text-green-700" : "text-gray-500"}`}>
          {program.statusJalur}
        </p>
      </div>

      <Link
        to={`/prodi/${program.id}`}
        className="shrink-0 text-center px-6 py-2.5 rounded-lg border-2 border-coklat-900 text-coklat-900 font-semibold text-sm hover:bg-coklat-50"
      >
        Lihat Detail
      </Link>
    </div>
  );
}