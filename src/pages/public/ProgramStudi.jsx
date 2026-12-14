import { useState, useMemo } from "react";
import KartuProgram from "../../components/programStudi/KartuProgram";
import BantuanBanner from "../../components/home/BantuanBanner";
import { PROGRAM_STUDI, JENIS_PROGRAM } from "../../mocks/programStudi";
import Breadcrumb from "../../components/bersama/BreadCrumb";

export default function ProgramStudi() {
  const [jenisAktif, setJenisAktif] = useState("D4");
  const [cari, setCari] = useState("");

  // Filter program berdasarkan jenis dan pencarian
  const programTerfilter = useMemo(() => {
    return PROGRAM_STUDI.filter((program) => {
      const cocokJenis = jenisAktif === "Semua" || program.jenis === jenisAktif;
      const cocokCari =
        program.nama.toLowerCase().includes(cari.toLowerCase()) ||
        (program.gelar ?? "").toLowerCase().includes(cari.toLowerCase());
      return cocokJenis && cocokCari;
    });
  }, [jenisAktif, cari]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Breadcrumb
  items={[
    { label: "Beranda", href: "/" },
    { label: "Program Studi", active: true },
  ]}
/>

      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Informasi Program Studi
          </h1>
          <p className="text-gray-600 text-lg">
            Informasi program studi Universitas Ibn Khaldun
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Filter & Search */}
        <div className="bg-white rounded-lg p-6 mb-8 flex flex-col gap-4">
          {/* Tabs Filter */}
          <div className="flex flex-wrap gap-2">
  {JENIS_PROGRAM.map((j) => (
  <button
    key={j.kode}
    type="button"
    onClick={() => setJenisAktif(j.kode)}
    className={`px-4 py-2.5 rounded-lg border text-sm transition-colors ${
      jenisAktif === j.kode
        ? "bg-stone-100 border-coklat-900 text-coklat-900 font-medium"
        : "bg-white border-gray-300 text-gray-600 hover:border-gray-500"
    }`}
  >
    {j.label}
  </button>
))}
</div>

          {/* Search Bar */}
          <div className="relative">
            <svg
              className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Cari program studi..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900"
            />
          </div>
        </div>

        {/* Program List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {programTerfilter.length > 0 ? (
            programTerfilter.map((program) => (
              <KartuProgram key={program.id} program={program} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">
                Tidak ada program studi yang sesuai dengan pencarian Anda
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bantuan Banner */}
      <BantuanBanner />

      
    </div>
  );
}