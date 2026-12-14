import { useAuth } from "../../context/AuthContext";
import { bacaDraft } from "../../lib/pendaftaran";
import { JALUR } from "../../mocks/jalur";
import { PROGRAM_STUDI } from "../../mocks/programStudi";

const getInisial = (nama = "") =>
  nama
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join("") || "?";

const labelProdi = (p) => (p ? `${p.jenis} - ${p.nama} (${p.gelar})` : "-");

function Baris({ label, value }) {
  return (
    <div className="py-3 border-b border-dashed border-gray-200 last:border-0">
      <p className="text-sm text-gray-600">{label}</p>
      <div className="mt-0.5 text-sm font-semibold text-gray-900 break-words">{value || "-"}</div>
    </div>
  );
}

export default function PanelProfil({ onKeluar }) {
  const { user } = useAuth();
  const draft = bacaDraft();
  const f = draft?.formulir ?? {};
  const jalur = JALUR.find((j) => j.id === draft?.jalurId);

  const nama = f.nama || user?.nama || "Pendaftar";
  const pilihan = draft?.pilihanProdi ?? {};
  const prodi = [pilihan.pilihan1, pilihan.pilihan2, pilihan.pilihan3].map((id) =>
    PROGRAM_STUDI.find((p) => p.id === id)
  );

  return (
    // Tinggi panel dibatasi layar, bagian tengah bisa digulir
    <div className="w-[360px] max-w-[90vw] max-h-[calc(100vh-120px)] flex flex-col bg-white text-gray-900 rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header profil (tetap di atas) */}
      <div className="shrink-0 flex items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-11 h-11 shrink-0 rounded-full bg-coklat-900 text-white font-bold flex items-center justify-center">
            {getInisial(nama)}
          </span>
          <div className="min-w-0">
            <p className="font-semibold uppercase truncate">{nama}</p>
            <p className="text-sm text-gray-600">{draft?.idPendaftar ?? user?.id ?? "-"}</p>
          </div>
        </div>
      
      </div>

      {/* Data pendaftar (bagian ini yang bisa digulir) */}
      <div className="flex-1 min-h-0 overflow-y-auto px-5 py-1">
        <Baris label="Email" value={f.email || user?.email} />
        <Baris label="Periode pendaftaran" value={jalur?.periode} />
        <Baris label="Jalur pendaftaran" value={jalur?.nama} />
        <Baris label="Gelombang" value={jalur?.gelombang} />
        <Baris label="Sistem kuliah" value={jalur?.sistem} />
        <div className="py-3 border-b border-dashed border-gray-200">
          <p className="text-sm text-gray-600">Pilihan program studi</p>
          <ol className="mt-1 space-y-1 list-decimal pl-5 text-sm font-semibold text-gray-900">
            {prodi.map((p, i) => (
              <li key={i}>{labelProdi(p)}</li>
            ))}
          </ol>
        </div>
        <Baris label="Tanggal daftar" value={draft?.tanggalDaftar} />
      </div>

      {/* Tombol Keluar (tetap di bawah) */}
      <div className="shrink-0 px-5 py-4 border-t border-gray-100">
        <button
          type="button"
          onClick={onKeluar}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-200 text-red-600 font-semibold text-sm hover:bg-red-50"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Keluar
        </button>
      </div>
    </div>
  );
}