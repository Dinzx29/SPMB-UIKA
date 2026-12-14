export default function FieldForm({ label, wajib = false, keterangan, error, children }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-900">
        {label}
        {wajib && <span className="text-red-500 ml-0.5">*</span>}
      </label>

      {keterangan && (
        <p className="text-xs text-gray-500 flex items-start gap-1.5">
          <span className="shrink-0 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
            i
          </span>
          {keterangan}
        </p>
      )}

      {children}

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}