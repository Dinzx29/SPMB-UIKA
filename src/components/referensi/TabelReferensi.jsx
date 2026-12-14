/** Alamat: /admin/referensi/pendaftaran/gelombang | Page: Gelombang.jsx | Bagian: Tombol Tambah & tabel master Gelombang */
export const GelombangTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL GELOMBANG (PERSIS GAMBAR SIAKAD ms_gelombang) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[115px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Gelombang</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Masukkan Nama Gelombang"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ✓
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Gelombang"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Gelombang"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendaftaran/jalur-pendaftaran | Page: JalurPendaftaran.jsx | Bagian: Toolbar Kelompokkan/Tambah & tabel grup Jalur Pendaftaran */
export const JalurPendaftaranTableSection = ({
  kelompokRef,
  isKelompokOpen,
  onToggleKelompok,
  jenisPendaftaranOptions,
  onApplyKelompok,
  selectedIds,
  isAllSelected,
  onToggleSelectAll,
  onToggleSelectRow,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  groupedRows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => {
  const hasSelection = selectedIds.length > 0;

  return (
    <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
      {/* TOOLBAR KANAN: KELOMPOKKAN + TAMBAH JALUR PERSIS GAMBAR SIAKAD */}
      <div className="flex flex-wrap justify-end items-center gap-2">
        <div className="relative inline-flex" ref={kelompokRef}>
          <button
            type="button"
            onClick={onToggleKelompok}
            className={`inline-flex items-center h-[36px] rounded-[3px] text-[13px] font-semibold text-white transition-colors shadow-2xs overflow-hidden ${
              hasSelection
                ? 'bg-[#00c0ef] hover:bg-[#00acd6] cursor-pointer'
                : 'bg-[#9fd9eb] cursor-not-allowed'
            }`}
            title={
              hasSelection
                ? `Kelompokkan ${selectedIds.length} jalur terpilih`
                : 'Pilih minimal satu jalur terlebih dahulu'
            }
          >
            <span className="px-3.5">Kelompokkan</span>
            <span className="px-2.5 h-full flex items-center border-l border-white/30">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </span>
          </button>

          {isKelompokOpen && hasSelection && (
            <div className="absolute right-0 top-[calc(100%+4px)] w-[215px] bg-white border border-slate-200 rounded-sm shadow-lg py-1 z-40">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                Ubah Jenis Pendaftaran
              </div>
              {jenisPendaftaranOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onApplyKelompok(opt)}
                  className="w-full text-left px-3.5 py-2 text-[13px] text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah Jalur</span>
        </button>
      </div>

      {/* TABEL JALUR PENDAFTARAN (6 KOLOM BERGRUP PERSIS GAMBAR SIAKAD) */}
      <div className="overflow-x-auto border-b-2 border-[#004b87]">
        <table className="w-full text-left text-[13px] border-collapse min-w-[820px]">
          <thead>
            <tr className="bg-[#004b87] text-white font-semibold">
              <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={onToggleSelectAll}
                  className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
                />
              </th>
              <th className="py-2.5 px-3 w-[88px] text-center border-r border-white">Kode</th>
              <th className="py-2.5 px-4 min-w-[300px] text-center border-r border-white">
                Nama Jalur
              </th>
              <th className="py-2.5 px-4 w-[210px] text-center border-r border-white">
                Jenis Pendaftaran
              </th>
              <th className="py-2.5 px-4 min-w-[200px] text-center border-r border-white">
                Keterangan
              </th>
              <th className="py-2.5 px-3 w-[88px] text-center">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 bg-white">
            {isAdding && (
              <tr className="bg-[#eef7f2]">
                <td className="py-2 px-3 text-center text-slate-400">-</td>
                <td className="py-2 px-2.5">
                  <input
                    type="text"
                    value={newRow.kode}
                    onChange={(e) => onNewRowChange('kode', e.target.value)}
                    placeholder="Kode"
                    className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                  />
                </td>
                <td className="py-2 px-2.5">
                  <input
                    type="text"
                    value={newRow.nama}
                    onChange={(e) => onNewRowChange('nama', e.target.value)}
                    placeholder="Masukkan Nama Jalur Pendaftaran"
                    className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                  />
                </td>
                <td className="py-2 px-2.5">
                  <select
                    value={newRow.jenisPendaftaran}
                    onChange={(e) => onNewRowChange('jenisPendaftaran', e.target.value)}
                    className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                  >
                    {jenisPendaftaranOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2 px-2.5">
                  <input
                    type="text"
                    value={newRow.keterangan}
                    onChange={(e) => onNewRowChange('keterangan', e.target.value)}
                    placeholder="Keterangan (opsional)"
                    className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                  />
                </td>
                <td className="py-2 px-2.5 text-center">
                  <div className="inline-flex items-center justify-center gap-1">
                    <button
                      type="button"
                      onClick={onSaveAdd}
                      title="Simpan Jalur"
                      className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      ✓
                    </button>
                    <button
                      type="button"
                      onClick={onCancelAdd}
                      title="Batal"
                      className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {groupedRows.length > 0 ? (
              groupedRows.map((group) => (
                <JalurGroupFragment
                  key={group.label}
                  group={group}
                  selectedIds={selectedIds}
                  onToggleSelectRow={onToggleSelectRow}
                  editingId={editingId}
                  editRow={editRow}
                  onEditRowChange={onEditRowChange}
                  jenisPendaftaranOptions={jenisPendaftaranOptions}
                  onStartEdit={onStartEdit}
                  onSaveEdit={onSaveEdit}
                  onCancelEdit={onCancelEdit}
                  onDeleteRow={onDeleteRow}
                />
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-4 text-center text-gray-600 bg-[#f9fafb]">
                  Data kosong
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const JalurGroupFragment = ({
  group,
  selectedIds,
  onToggleSelectRow,
  editingId,
  editRow,
  onEditRowChange,
  jenisPendaftaranOptions,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <>
    <tr className="bg-[#f4f6f9]">
      <td colSpan={6} className="py-2.5 px-3 text-[13px] text-slate-800">
        <span className="font-bold">{group.label}</span>{' '}
        <span className="text-slate-500 font-normal">({group.rows.length} jalur)</span>
      </td>
    </tr>

    {group.rows.map((row) => {
      const isSelected = selectedIds.includes(row.id);
      const isEditing = editingId === row.id;
      return (
        <tr
          key={row.id}
          className={`transition-colors ${
            isSelected ? 'bg-blue-50/50' : 'bg-white hover:bg-slate-50/70'
          }`}
        >
          <td className="py-2.5 px-3 text-center">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onToggleSelectRow(row.id)}
              className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
            />
          </td>
          <td className="py-2.5 px-3 text-slate-700 tabular-nums">
            {isEditing ? (
              <input
                type="text"
                value={editRow.kode}
                onChange={(e) => onEditRowChange('kode', e.target.value)}
                className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
              />
            ) : (
              row.kode
            )}
          </td>
          <td className="py-2.5 px-4 text-slate-700">
            {isEditing ? (
              <input
                type="text"
                value={editRow.nama}
                onChange={(e) => onEditRowChange('nama', e.target.value)}
                className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
              />
            ) : (
              row.nama
            )}
          </td>
          <td className="py-2.5 px-4 text-slate-700">
            {isEditing ? (
              <select
                value={editRow.jenisPendaftaran}
                onChange={(e) => onEditRowChange('jenisPendaftaran', e.target.value)}
                className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
              >
                {jenisPendaftaranOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              row.jenisPendaftaran
            )}
          </td>
          <td className="py-2.5 px-4 text-slate-700">
            {isEditing ? (
              <input
                type="text"
                value={editRow.keterangan}
                onChange={(e) => onEditRowChange('keterangan', e.target.value)}
                className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
              />
            ) : (
              row.keterangan
            )}
          </td>
          <td className="py-2.5 px-3 text-center">
            {isEditing ? (
              <div className="inline-flex items-center justify-center gap-1">
                <button
                  type="button"
                  onClick={onSaveEdit}
                  title="Simpan Perubahan"
                  className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  ✓
                </button>
                <button
                  type="button"
                  onClick={onCancelEdit}
                  title="Batal Edit"
                  className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  ✕
                </button>
              </div>
            ) : (
              <div className="inline-flex items-center justify-center gap-1">
                <button
                  type="button"
                  onClick={() => onStartEdit(row)}
                  title="Edit Jalur Pendaftaran"
                  className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteRow(row)}
                  title="Hapus Jalur Pendaftaran"
                  className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            )}
          </td>
        </tr>
      );
    })}
  </>
);

/** Alamat: /admin/referensi/pendaftaran/sistem-kuliah | Page: SistemKuliah.jsx | Bagian: Tombol Tambah & tabel master Sistem Kuliah */
export const SistemKuliahTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL SISTEM KULIAH (4 KOLOM PERSIS GAMBAR SIAKAD ms_sistemkuliah) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[600px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[95px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 w-[31%] text-center border-r border-white">
              Nama Sistem Kuliah
            </th>
            <th className="py-2.5 px-4 text-center border-r border-white">Keterangan</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Masukkan Nama Sistem Kuliah"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.keterangan}
                  onChange={(e) => onNewRowChange('keterangan', e.target.value)}
                  placeholder="Keterangan (opsional)"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ✓
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.keterangan}
                        onChange={(e) => onEditRowChange('keterangan', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.keterangan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Sistem Kuliah"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Sistem Kuliah"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendaftaran/jenis-program | Page: JenisProgram.jsx | Bagian: Tabel master Jenis Program (4 kolom) */
export const JenisProgramTableSection = ({
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10">
    {/* TABEL JENIS PROGRAM (4 KOLOM PERSIS GAMBAR SIAKAD ms_jenisprogram) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[540px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[115px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Jenis Program</th>
            <th className="py-2.5 px-3 w-[100px] text-center border-r border-white">IPC?</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-[#f5f6f8]' : 'bg-white'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.ipc)}
                        onChange={(e) => onEditRowChange('ipc', e.target.checked)}
                        className="w-4 h-4 accent-[#00a65a] cursor-pointer align-middle"
                      />
                    ) : row.ipc ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#dd4b39] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Jenis Program"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Jenis Program"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendaftaran/jenis-pendaftaran | Page: JenisPendaftaran.jsx | Bagian: Tabel master Jenis Pendaftaran (5 kolom) */
export const JenisPendaftaranTableSection = ({
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10">
    {/* TABEL JENIS PENDAFTARAN (5 KOLOM PERSIS GAMBAR SIAKAD ms_jenispendaftaran) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[72px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 w-[21%] text-center border-r border-white">
              Nama Jenis Pendaftaran
            </th>
            <th className="py-2.5 px-4 w-[33%] text-center border-r border-white">Tanggal Awal</th>
            <th className="py-2.5 px-4 w-[33%] text-center border-r border-white">Tanggal Akhir</th>
            <th className="py-2.5 px-3 w-[70px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-[#f5f6f8]' : 'bg-white'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-3 text-slate-700 tabular-nums align-top">
                    {row.kode}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 leading-snug align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center text-slate-700 align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.tanggalAwal}
                        onChange={(e) => onEditRowChange('tanggalAwal', e.target.value)}
                        placeholder="cth: 01 Jan 2025"
                        className="w-full max-w-[200px] h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-center bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.tanggalAwal
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center text-slate-700 align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.tanggalAkhir}
                        onChange={(e) => onEditRowChange('tanggalAkhir', e.target.value)}
                        placeholder="cth: 31 Des 2025"
                        className="w-full max-w-[200px] h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-center bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.tanggalAkhir
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartEdit(row)}
                        title="Edit Jenis Pendaftaran"
                        className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={5} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/berita/pengumuman | Page: PengumumanInformasi.jsx | Bagian: Toolbar, tabel Daftar Pengumuman & Informasi (9 kolom), & pagination */
export const PengumumanTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenAddModal,
  onBulkDelete,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  paginatedData,
  filteredTotal,
  onOpenDetailModal,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[165px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Berita"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[250px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Berita"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH & HAPUS PERSIS GAMBAR SIAKAD */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenAddModal}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL BERITA PENGUMUMAN & INFORMASI (9 KOLOM PERSIS GAMBAR SIAKAD) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[1020px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-4 min-w-[260px] text-center border-r border-white">Judul</th>
            <th className="py-2.5 px-3 w-[95px] text-center border-r border-white">Jenis</th>
            <th className="py-2.5 px-3 w-[125px] text-center border-r border-white">Tanggal</th>
            <th className="py-2.5 px-4 w-[180px] text-center border-r border-white">Diposting</th>
            <th className="py-2.5 px-3 w-[115px] text-center border-r border-white leading-snug">
              Tampil di<br />Beranda?
            </th>
            <th className="py-2.5 px-3 w-[130px] text-center border-r border-white leading-snug">
              Tampil di<br />Pendaftaran?
            </th>
            <th className="py-2.5 px-3 w-[70px] text-center border-r border-white">Aktif?</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected
                      ? 'bg-blue-50/55'
                      : idx % 2 === 0
                        ? 'bg-[#f5f6f8] hover:bg-gray-50'
                        : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <td className="py-3 px-3 text-center align-top">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelectRow(row.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle mt-0.5"
                    />
                  </td>
                  <td className="py-3 px-4 text-slate-700 leading-snug align-top">{row.judul}</td>
                  <td className="py-3 px-3 text-slate-700 align-top">{row.jenis}</td>
                  <td className="py-3 px-3 text-center text-slate-700 leading-snug align-top">
                    <div>{row.tanggal}</div>
                    <div>{row.waktu}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700 leading-snug align-top">
                    {row.diposting}
                  </td>
                  <td className="py-3 px-3 text-center align-top">
                    {row.tampilBeranda ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center align-top">
                    {row.tampilPendaftaran ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center align-top">
                    {row.aktif ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center align-top">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetailModal(row)}
                        title="Lihat / Edit Detail Berita"
                        className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row)}
                        title="Hapus Berita"
                        className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={9} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[240px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0027 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/berita/tautan | Page: TautanLink.jsx | Bagian: Tombol Tambah & tabel master Tautan Terkait (4 kolom) */
export const TautanLinkTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL TAUTAN TERKAIT (4 KOLOM PERSIS GAMBAR SIAKAD ms_linkterkait) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[560px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[25%] text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-4 text-center border-r border-white">URL</th>
            <th className="py-2.5 px-3 w-[95px] text-center border-r border-white">Urutan</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Tautan"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.url}
                  onChange={(e) => onNewRowChange('url', e.target.value)}
                  placeholder="https://..."
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.urutan}
                  onChange={(e) => onNewRowChange('urutan', e.target.value)}
                  placeholder="Urutan"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ✓
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.url}
                        onChange={(e) => onEditRowChange('url', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.url
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.urutan}
                        onChange={(e) => onEditRowChange('urutan', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.urutan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Tautan"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Tautan"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/berita/broadcast | Page: Broadcast.jsx | Bagian: Toolbar, tabel Daftar Broadcast (5 kolom), & pagination */
export const BroadcastTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenAdd,
  onBulkDelete,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  paginatedData,
  filteredTotal,
  onOpenDetail,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[160px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Broadcast"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[250px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Broadcast"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH & HAPUS */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR BROADCAST (5 KOLOM PERSIS GAMBAR SIAKAD) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[760px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-4 w-[40%] text-center border-r border-white">
              Judul Broadcast
            </th>
            <th className="py-2.5 px-4 w-[32%] text-center border-r border-white">
              Total Penerima
            </th>
            <th className="py-2.5 px-4 w-[18%] text-center border-r border-white">Status</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected
                      ? 'bg-blue-50/55'
                      : idx % 2 === 0
                        ? 'bg-[#f5f6f8] hover:bg-gray-50'
                        : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 px-3 text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelectRow(row.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
                    />
                  </td>
                  <td className="py-2.5 px-4 text-slate-800 font-medium">{row.judul}</td>
                  <td className="py-2.5 px-4 text-center text-slate-700 tabular-nums">
                    {row.totalPenerima ?? 0}
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-xs text-[12px] font-semibold ${
                        row.status === 'Terkirim'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(row)}
                        title="Lihat / Edit Broadcast"
                        className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row)}
                        title="Hapus Broadcast"
                        className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={5} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[240px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0163 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/seleksi/jenis-seleksi | Page: JenisSeleksi.jsx | Bagian: Tombol Tambah & tabel master Jenis Seleksi (9 kolom) */
export const JenisSeleksiTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onOpenDetail,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL DAFTAR JENIS SELEKSI (9 KOLOM PERSIS GAMBAR SIAKAD ms_jenisseleksi) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[1040px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[108px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 min-w-[235px] text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-3 w-[120px] text-center border-r border-white">Kelulusan?</th>
            <th className="py-2.5 px-3 w-[110px] text-center border-r border-white leading-snug">
              Wajib<br />Mengikuti?
            </th>
            <th className="py-2.5 px-3 w-[125px] text-center border-r border-white leading-snug">
              Menggunakan<br />Ruangan?
            </th>
            <th className="py-2.5 px-3 w-[95px] text-center border-r border-white">Bebas Tes?</th>
            <th className="py-2.5 px-3 w-[68px] text-center border-r border-white">CBT?</th>
            <th className="py-2.5 px-3 w-[135px] text-center border-r border-white leading-snug">
              Upload Berkas<br />Sesuai Jadwal?
            </th>
            <th className="py-2.5 px-3 w-[108px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {/* BARIS TAMBAH INLINE PERSIS GAMBAR 3 SIAKAD */}
          {isAdding && (
            <tr className="bg-[#f5f6f8]">
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <select
                  value={newRow.kelulusan}
                  onChange={(e) => onNewRowChange('kelulusan', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                >
                  <option value="Nilai">Nilai</option>
                  <option value="Langsung">Langsung</option>
                </select>
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.wajibMengikuti)}
                  onChange={(e) => onNewRowChange('wajibMengikuti', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.menggunakanRuangan)}
                  onChange={(e) => onNewRowChange('menggunakanRuangan', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.bebasTes)}
                  onChange={(e) => onNewRowChange('bebasTes', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.cbt)}
                  onChange={(e) => onNewRowChange('cbt', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.uploadBerkas)}
                  onChange={(e) => onNewRowChange('uploadBerkas', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-2.5 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/35 transition-colors`}
                >
                  <td className="py-2.5 px-3 text-slate-700 align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 leading-snug align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-slate-700 align-top">
                    {isEditing ? (
                      <select
                        value={editRow.kelulusan}
                        onChange={(e) => onEditRowChange('kelulusan', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      >
                        <option value="Nilai">Nilai</option>
                        <option value="Langsung">Langsung</option>
                      </select>
                    ) : (
                      row.kelulusan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.wajibMengikuti)}
                        onChange={(e) => onEditRowChange('wajibMengikuti', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.wajibMengikuti ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.menggunakanRuangan)}
                        onChange={(e) => onEditRowChange('menggunakanRuangan', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.menggunakanRuangan ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.bebasTes)}
                        onChange={(e) => onEditRowChange('bebasTes', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.bebasTes ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.cbt)}
                        onChange={(e) => onEditRowChange('cbt', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.cbt ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.uploadBerkas)}
                        onChange={(e) => onEditRowChange('uploadBerkas', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.uploadBerkas ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(row)}
                          title="Detail Jenis Seleksi"
                          className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Jenis Seleksi"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Jenis Seleksi"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={9} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/seleksi/komposisi-seleksi | Page: KomposisiSeleksi.jsx | Bagian: Tombol Tambah & tabel master Komposisi Seleksi (3 kolom) */
export const KomposisiSeleksiTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL KOMPOSISI SELEKSI (3 KOLOM PERSIS GAMBAR SIAKAD ms_komposisi) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[155px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Masukkan Nama Komposisi Seleksi"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Komposisi Seleksi"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Komposisi Seleksi"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/seleksi/jenis-syarat | Page: JenisSyarat.jsx | Bagian: Tabel master Jenis Syarat (4 kolom) */
export const JenisSyaratTableSection = ({
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10">
    {/* TABEL JENIS SYARAT (4 KOLOM PERSIS GAMBAR SIAKAD ms_jenissyarat) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[540px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[115px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 w-[31%] text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-4 text-center border-r border-white">
              Kelompok Syarat Seleksi
            </th>
            <th className="py-2.5 px-3 w-[72px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-[#f5f6f8]' : 'bg-white'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.kode}</td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <textarea
                        rows={3}
                        value={editRow.kelompokText}
                        onChange={(e) => onEditRowChange('kelompokText', e.target.value)}
                        placeholder="Satu kelompok per baris (opsional)"
                        className="w-full border border-slate-300 rounded-xs p-2 text-[12.5px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : Array.isArray(row.kelompok) && row.kelompok.length > 0 ? (
                      <ul className="list-disc pl-5 space-y-0.5 text-slate-700">
                        {row.kelompok.map((item, kIdx) => (
                          <li key={kIdx}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartEdit(row)}
                        title="Edit Jenis Syarat"
                        className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

const formatPoinSyarat = (val) => {
  const num = Number(val);
  if (!Number.isFinite(num)) return '0,00';
  return num.toFixed(2).replace('.', ',');
};

/** Alamat: /admin/referensi/seleksi/syarat | Page: Syarat.jsx | Bagian: Toolbar, tabel master Syarat (8 kolom), & pagination */
export const SyaratTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenAdd,
  onBulkDelete,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  paginatedData,
  filteredTotal,
  onOpenDetail,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_syarat */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[135px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Syarat"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Syarat"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH & HAPUS */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR SYARAT (8 KOLOM PERSIS GAMBAR SIAKAD ms_syarat) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[980px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-3 w-[112px] text-center border-r border-white">
              Kode Syarat
            </th>
            <th className="py-2.5 px-4 min-w-[220px] text-center border-r border-white">
              Nama Syarat
            </th>
            <th className="py-2.5 px-3 w-[132px] text-center border-r border-white">
              Tipe Syarat
            </th>
            <th className="py-2.5 px-3 w-[152px] text-center border-r border-white">
              Kelompok Syarat
            </th>
            <th className="py-2.5 px-3 w-[115px] text-center border-r border-white">Poin</th>
            <th className="py-2.5 px-4 min-w-[245px] text-center border-r border-white">
              Daftar Pilihan Syarat
            </th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isSelected = selectedIds.includes(row.id);
              const pilihan = Array.isArray(row.pilihanSyarat) ? row.pilihanSyarat : [];
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected
                      ? 'bg-blue-50/55'
                      : idx % 2 === 0
                        ? 'bg-[#f5f6f8] hover:bg-gray-50'
                        : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 px-3 text-center align-top">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelectRow(row.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle mt-0.5"
                    />
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 align-top break-words">
                    {row.kode || ''}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {row.nama}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 align-top whitespace-nowrap">
                    {row.tipeSyarat || 'Upload Berkas'}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 align-top">
                    {row.kelompokSyarat || ''}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-700 align-top tabular-nums">
                    {formatPoinSyarat(row.poin)}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {pilihan.length > 0 ? (
                      <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] text-slate-700">
                        {pilihan.map((item) => (
                          <li key={item.id || item.nama}>{item.nama}</li>
                        ))}
                      </ul>
                    ) : (
                      ''
                    )}
                  </td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(row)}
                        title="Detail Syarat Seleksi"
                        className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row)}
                        title="Hapus Syarat"
                        className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={8} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD ms_syarat */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[240px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0022 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/seleksi/mata-pelajaran | Page: MataPelajaran.jsx | Bagian: Tombol Tambah & tabel master Mata Pelajaran (3 kolom) */
export const MataPelajaranTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_mapel */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL MATA PELAJARAN (3 KOLOM PERSIS GAMBAR SIAKAD ms_mapel) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Mata Pelajaran</th>
            <th className="py-2.5 px-3 w-[120px] text-center border-r border-white">Min. Lulus</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Masukkan Nama Mata Pelajaran"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="number"
                  step="any"
                  value={newRow.minLulus}
                  onChange={(e) => onNewRowChange('minLulus', e.target.value)}
                  placeholder="0"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="number"
                        step="any"
                        value={editRow.minLulus}
                        onChange={(e) => onEditRowChange('minLulus', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.minLulus !== '' && row.minLulus !== null && row.minLulus !== undefined
                        ? row.minLulus
                        : ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Mata Pelajaran"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Mata Pelajaran"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/seleksi/penilaian-rapor | Page: PenilaianRapor.jsx | Bagian: Tombol Tambah & tabel master Penilaian Rapor (6 kolom) */
export const PenilaianRaporTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  jenisPenilaianOptions,
  mataPelajaranOptions,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_penilaian */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL PENILAIAN RAPOR (6 KOLOM PERSIS GAMBAR SIAKAD ms_penilaian) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[880px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[108px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 min-w-[250px] text-center border-r border-white">
              Nama Penilaian
            </th>
            <th className="py-2.5 px-4 w-[195px] text-center border-r border-white">Penilaian</th>
            <th className="py-2.5 px-4 w-[185px] text-center border-r border-white">
              Mata Pelajaran
            </th>
            <th className="py-2.5 px-4 w-[215px] text-center border-r border-white">Keterangan</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-2.5 align-top">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5 align-top">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Penilaian"
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5 align-top">
                <select
                  value={newRow.penilaian}
                  onChange={(e) => onNewRowChange('penilaian', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                >
                  {jenisPenilaianOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="py-2 px-2.5 align-top">
                <select
                  value={newRow.mataPelajaran}
                  onChange={(e) => onNewRowChange('mataPelajaran', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                >
                  <option value="">-- Pilih Mata Pelajaran --</option>
                  {mataPelajaranOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="py-2 px-2.5 align-top">
                <textarea
                  rows={2}
                  value={newRow.keterangan}
                  onChange={(e) => onNewRowChange('keterangan', e.target.value)}
                  placeholder="Keterangan penilaian"
                  className="w-full border border-slate-300 rounded-xs px-2.5 py-1.5 text-[12.5px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5 text-center align-top">
                <div className="inline-flex items-center justify-center gap-1 pt-0.5">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <select
                        value={editRow.penilaian}
                        onChange={(e) => onEditRowChange('penilaian', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      >
                        {jenisPenilaianOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      row.penilaian
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <select
                        value={editRow.mataPelajaran}
                        onChange={(e) => onEditRowChange('mataPelajaran', e.target.value)}
                        className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      >
                        <option value="">-- Pilih Mata Pelajaran --</option>
                        {mataPelajaranOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      row.mataPelajaran || ''
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top whitespace-pre-line leading-relaxed">
                    {isEditing ? (
                      <textarea
                        rows={3}
                        value={editRow.keterangan}
                        onChange={(e) => onEditRowChange('keterangan', e.target.value)}
                        className="w-full border border-slate-300 rounded-xs px-2.5 py-1.5 text-[12.5px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.keterangan || ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Penilaian Rapor"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Penilaian Rapor"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={6} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/jenis-institusi | Page: JenisInstitusi.jsx | Bagian: Tombol Tambah & tabel master Jenis Institusi (2 kolom) */
export const JenisInstitusiTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_jenisinstitusi */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL DAFTAR JENIS INSTITUSI (2 KOLOM PERSIS GAMBAR SIAKAD ms_jenisinstitusi) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[360px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Masukkan Nama Jenis Institusi"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Jenis Institusi"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Jenis Institusi"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={2} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/sekolah | Page: Sekolah.jsx | Bagian: Toolbar, tabel Daftar Sekolah (7 kolom), & pagination */
export const SekolahTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenAdd,
  onBulkDelete,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  paginatedData,
  filteredTotal,
  onOpenDetail,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD list_sekolah */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[148px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Sekolah"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Sekolah"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH & HAPUS */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR SEKOLAH (7 KOLOM PERSIS GAMBAR SIAKAD list_sekolah) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[920px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-3 w-[112px] text-center border-r border-white">NPSN</th>
            <th className="py-2.5 px-4 min-w-[260px] text-center border-r border-white">
              Nama Sekolah
            </th>
            <th className="py-2.5 px-3 w-[108px] text-center border-r border-white">
              Akreditasi
            </th>
            <th className="py-2.5 px-4 w-[225px] text-center border-r border-white">
              Kota / Kabupaten
            </th>
            <th className="py-2.5 px-4 w-[195px] text-center border-r border-white">Provinsi</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected
                      ? 'bg-blue-50/55'
                      : idx % 2 === 0
                        ? 'bg-[#f5f6f8] hover:bg-gray-50'
                        : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 px-3 text-center align-top">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelectRow(row.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle mt-0.5"
                    />
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 align-top tabular-nums">{row.npsn}</td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">{row.nama}</td>
                  <td className="py-2.5 px-3 text-center text-slate-700 align-top">
                    {row.akreditasi || ''}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.kota}</td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.provinsi}</td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(row)}
                        title="Detail Sekolah"
                        className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row)}
                        title="Hapus Sekolah"
                        className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={7} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[245px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0028 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/perguruan-tinggi | Page: PerguruanTinggi.jsx | Bagian: Toolbar, tabel master Perguruan Tinggi (6 kolom), & pagination */
export const PerguruanTinggiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_universitas */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[148px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Perguruan Tinggi"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Perguruan Tinggi"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL PERGURUAN TINGGI (6 KOLOM PERSIS GAMBAR SIAKAD ms_universitas) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[920px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[115px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 min-w-[230px] text-center border-r border-white">
              Nama Universitas
            </th>
            <th className="py-2.5 px-4 min-w-[280px] text-center border-r border-white">Alamat</th>
            <th className="py-2.5 px-4 w-[185px] text-center border-r border-white">No Telp.</th>
            <th className="py-2.5 px-3 w-[72px] text-center border-r border-white">PMB?</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode PT"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Universitas"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.alamat}
                  onChange={(e) => onNewRowChange('alamat', e.target.value)}
                  placeholder="Alamat"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.noTelp}
                  onChange={(e) => onNewRowChange('noTelp', e.target.value)}
                  placeholder="No Telp."
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.pmb)}
                  onChange={(e) => onNewRowChange('pmb', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-2.5 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.alamat}
                        onChange={(e) => onEditRowChange('alamat', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.alamat || ''
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.noTelp}
                        onChange={(e) => onEditRowChange('noTelp', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.noTelp || ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.pmb)}
                        onChange={(e) => onEditRowChange('pmb', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.pmb ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Perguruan Tinggi"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Perguruan Tinggi"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={6} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD ms_universitas */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[245px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0123 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pendidikan/prodi-perguruan-tinggi | Page: ProdiPerguruanTinggi.jsx | Bagian: Toolbar, tabel master Prodi Perguruan Tinggi (6 kolom), & pagination */
export const ProdiPerguruanTinggiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  jenjangOptions,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_universitasprodi */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[138px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Prodi Perguruan Tinggi"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Prodi Perguruan Tinggi"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL PRODI PERGURUAN TINGGI (6 KOLOM PERSIS GAMBAR SIAKAD ms_universitasprodi) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[920px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[145px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 min-w-[235px] text-center border-r border-white">
              Nama Prodi
            </th>
            <th className="py-2.5 px-4 w-[165px] text-center border-r border-white">Jenjang</th>
            <th className="py-2.5 px-4 min-w-[220px] text-center border-r border-white">Alamat</th>
            <th className="py-2.5 px-4 w-[160px] text-center border-r border-white">No Telp.</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {/* BARIS TAMBAH INLINE PERSIS GAMBAR 2 SIAKAD ms_universitasprodi */}
          {isAdding && (
            <tr className="bg-[#f5f6f8]">
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <select
                  value={newRow.jenjang}
                  onChange={(e) => onNewRowChange('jenjang', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                >
                  {jenjangOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.alamat}
                  onChange={(e) => onNewRowChange('alamat', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.noTelp}
                  onChange={(e) => onNewRowChange('noTelp', e.target.value)}
                  className="w-full h-[32px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">
                    {isEditing ? (
                      <select
                        value={editRow.jenjang}
                        onChange={(e) => onEditRowChange('jenjang', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      >
                        {jenjangOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      row.jenjang
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.alamat}
                        onChange={(e) => onEditRowChange('alamat', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.alamat || ''
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.noTelp}
                        onChange={(e) => onEditRowChange('noTelp', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.noTelp || ''
                    )}
                  </td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Prodi Perguruan Tinggi"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Prodi Perguruan Tinggi"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={6} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD ms_universitasprodi */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[245px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0024 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/wilayah/negara | Page: Negara.jsx | Bagian: Toolbar, tabel master Negara (3 kolom), & pagination */
export const NegaraTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_negara */}
    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-7 text-[13px] text-slate-700 bg-white outline-none min-w-[116px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Negara"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-2.5 text-[13px] text-slate-700 bg-white outline-none w-[150px] sm:w-[175px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Negara"
            className="h-full px-2.5 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-2.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[34px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR NEGARA (3 KOLOM PERSIS GAMBAR SIAKAD ms_negara) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[112px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Nama Negara"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 font-medium">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Negara"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Negara"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD ms_negara */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2.5 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12px] text-slate-600">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0037 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[32px] pl-2.5 pr-7 text-[12.5px] text-slate-700 bg-white outline-none min-w-[96px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-2.5 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/wilayah/provinsi | Page: Provinsi.jsx | Bagian: Toolbar, tabel master Provinsi (3 kolom), & pagination */
export const ProvinsiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_propinsi */}
    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-7 text-[13px] text-slate-700 bg-white outline-none min-w-[116px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Provinsi"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-2.5 text-[13px] text-slate-700 bg-white outline-none w-[150px] sm:w-[175px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Provinsi"
            className="h-full px-2.5 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-2.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[34px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR PROVINSI (3 KOLOM PERSIS GAMBAR SIAKAD ms_propinsi) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[112px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Nama Provinsi"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Provinsi"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Provinsi"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD ms_propinsi */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2.5 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12px] text-slate-600">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0043 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[32px] pl-2.5 pr-7 text-[12.5px] text-slate-700 bg-white outline-none min-w-[96px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-2.5 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/wilayah/kota | Page: KotaKabupaten.jsx | Bagian: Toolbar, tabel master Kota / Kabupaten (6 kolom), & pagination */
export const KotaTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_kota */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[132px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Kota"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[240px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Kota"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR KOTA / KABUPATEN (6 KOLOM PERSIS GAMBAR SIAKAD ms_kota) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[92px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 min-w-[185px] text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-4 w-[178px] text-center border-r border-white">Latitude</th>
            <th className="py-2.5 px-4 w-[178px] text-center border-r border-white">Longitude</th>
            <th className="py-2.5 px-3 w-[68px] text-center border-r border-white">DTPK</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Kota / Kabupaten"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.latitude}
                  onChange={(e) => onNewRowChange('latitude', e.target.value)}
                  placeholder="Latitude"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-2.5">
                <input
                  type="text"
                  value={newRow.longitude}
                  onChange={(e) => onNewRowChange('longitude', e.target.value)}
                  placeholder="Longitude"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <input
                  type="checkbox"
                  checked={Boolean(newRow.dtpk)}
                  onChange={(e) => onNewRowChange('dtpk', e.target.checked)}
                  className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle"
                />
              </td>
              <td className="py-2 px-2.5 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-3 text-right text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums break-all">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.latitude}
                        onChange={(e) => onEditRowChange('latitude', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.latitude || ''
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums break-all">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.longitude}
                        onChange={(e) => onEditRowChange('longitude', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.longitude || ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editRow.dtpk)}
                        onChange={(e) => onEditRowChange('dtpk', e.target.checked)}
                        className="w-4 h-4 accent-[#004b87] cursor-pointer align-middle mt-1"
                      />
                    ) : row.dtpk ? (
                      <span className="text-[#00a65a] font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-[#f15a4a] font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Kota / Kabupaten"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Kota / Kabupaten"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={6} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[235px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0041 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/wilayah/kecamatan | Page: Kecamatan.jsx | Bagian: Toolbar, tabel master Kecamatan (3 kolom), & pagination */
export const KecamatanTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_kecamatan */}
    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-7 text-[13px] text-slate-700 bg-white outline-none min-w-[116px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Kecamatan"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-2.5 text-[13px] text-slate-700 bg-white outline-none w-[150px] sm:w-[175px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Kecamatan"
            className="h-full px-2.5 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-2.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[34px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL DAFTAR KECAMATAN (3 KOLOM PERSIS GAMBAR SIAKAD ms_kecamatan) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[124px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Nama Kecamatan"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Kecamatan"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Kecamatan"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2.5 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12px] text-slate-600">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0038 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[32px] pl-2.5 pr-7 text-[12.5px] text-slate-700 bg-white outline-none min-w-[96px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-2.5 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/biodata/agama | Page: Agama.jsx | Bagian: Tombol Tambah & tabel master Agama (3 kolom) */
export const AgamaTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_agama */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL AGAMA (3 KOLOM PERSIS GAMBAR SIAKAD ms_agama) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[400px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[112px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Agama</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Nama Agama"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Agama"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Agama"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/biodata/pekerjaan | Page: Pekerjaan.jsx | Bagian: Toolbar, tabel master Pekerjaan (3 kolom), & pagination */
export const PekerjaanTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_pekerjaan */}
    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-7 text-[13px] text-slate-700 bg-white outline-none min-w-[125px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Pekerjaan"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-2.5 text-[13px] text-slate-700 bg-white outline-none w-[150px] sm:w-[180px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Pekerjaan"
            className="h-full px-2.5 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-2.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[34px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL PEKERJAAN (3 KOLOM PERSIS GAMBAR SIAKAD ms_pekerjaan) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[440px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[112px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Pekerjaan</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Nama Pekerjaan"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Pekerjaan"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Pekerjaan"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD ms_pekerjaan */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2.5 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12px] text-slate-600">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0023 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[32px] pl-2.5 pr-7 text-[12.5px] text-slate-700 bg-white outline-none min-w-[96px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-2.5 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/biodata/penghasilan | Page: Penghasilan.jsx | Bagian: Tombol Tambah & tabel master Penghasilan (4 kolom) */
export const PenghasilanTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_penghasilan */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL PENGHASILAN (4 KOLOM PERSIS GAMBAR SIAKAD ms_penghasilan) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[480px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[112px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Penghasilan</th>
            <th className="py-2.5 px-3 w-[115px] text-center border-r border-white leading-snug">
              Poin KIP<br />Kuliah
            </th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Penghasilan"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="number"
                  step="any"
                  value={newRow.poinKip}
                  onChange={(e) => onNewRowChange('poinKip', e.target.value)}
                  placeholder="0"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right text-slate-700 align-top tabular-nums">
                    {isEditing ? (
                      <input
                        type="number"
                        step="any"
                        value={editRow.poinKip}
                        onChange={(e) => onEditRowChange('poinKip', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.poinKip ?? 0
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Penghasilan"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Penghasilan"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/biodata/jas-almamater | Page: JasAlmamater.jsx | Bagian: Tombol Tambah & tabel master Jas Almamater (3 kolom) */
export const JasAlmamaterTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_almamater */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL JAS ALMAMATER (3 KOLOM PERSIS GAMBAR SIAKAD ms_almamater) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[400px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[138px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Jas Almamater</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveAdd();
                    }
                  }}
                  placeholder="Ukuran Jas Almamater"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] uppercase bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            onSaveEdit();
                          }
                        }}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Jas Almamater"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Jas Almamater"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pelengkap/ruang | Page: Ruang.jsx | Bagian: Toolbar, tombol Generate & Tambah, tabel master Ruang (4 kolom), & pagination */
export const RuangTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenGenerate,
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  paginatedData,
  filteredTotal,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD ms_ruang */}
    <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-7 text-[13px] text-slate-700 bg-white outline-none min-w-[130px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Ruang"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[170px] sm:w-[210px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Ruang"
            className="h-full px-2.5 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-2.5 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: GENERATE & + TAMBAH */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenGenerate}
          className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
          </svg>
          <span>Generate</span>
        </button>

        <button
          type="button"
          onClick={onStartAdd}
          disabled={isAdding}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>
      </div>
    </div>

    {/* TABEL RUANG (4 KOLOM PERSIS GAMBAR SIAKAD ms_ruang) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[540px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[135px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-4 w-[135px] text-center border-r border-white">
              Daya Tampung
            </th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Ruang"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="number"
                  min="1"
                  value={newRow.dayaTampung}
                  onChange={(e) => onNewRowChange('dayaTampung', e.target.value)}
                  placeholder="20"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right text-slate-700 tabular-nums">
                    {isEditing ? (
                      <input
                        type="number"
                        min="1"
                        value={editRow.dayaTampung}
                        onChange={(e) => onEditRowChange('dayaTampung', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[13px] text-right bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.dayaTampung ?? 0
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Ruang"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Ruang"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2.5 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12px] text-slate-600">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0021 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[32px] pl-2.5 pr-7 text-[12.5px] text-slate-700 bg-white outline-none min-w-[96px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-2.5 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pelengkap/rekomendasi | Page: Rekomendasi.jsx | Bagian: Toolbar, tabel Pemberi Rekomendasi (6 kolom), & pagination */
export const RekomendasiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenAdd,
  onBulkDelete,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  paginatedData,
  filteredTotal,
  onOpenDetail,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD list_pemberirekomendasi */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[140px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Pemberi Rekomendasi"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Pemberi Rekomendasi"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH & HAPUS */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL PEMBERI REKOMENDASI (6 KOLOM PERSIS GAMBAR SIAKAD list_pemberirekomendasi) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[820px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-4 min-w-[260px] text-center border-r border-white">Nama</th>
            <th className="py-2.5 px-4 w-[185px] text-center border-r border-white">Nomor HP</th>
            <th className="py-2.5 px-4 w-[210px] text-center border-r border-white">Sekolah</th>
            <th className="py-2.5 px-4 w-[165px] text-center border-r border-white">
              Kode Referral
            </th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected
                      ? 'bg-blue-50/55'
                      : idx % 2 === 0
                        ? 'bg-white hover:bg-gray-50'
                        : 'bg-[#f5f6f8] hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 px-3 text-center align-top">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelectRow(row.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle mt-0.5"
                    />
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.nama}</td>
                  <td className="py-2.5 px-4 text-slate-700 align-top tabular-nums">
                    {row.nomorHp || ''}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.sekolah || ''}</td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.kodeReferral || ''}</td>
                  <td className="py-2.5 px-2.5 text-center align-top">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(row)}
                        title="Detail Pemberi Rekomendasi"
                        className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRow(row)}
                        title="Hapus Pemberi Rekomendasi"
                        className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={6} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[240px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0029 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pelengkap/pertanyaan-kuesioner | Page: PertanyaanKuesioner.jsx | Bagian: Toolbar, tabel master Kuesioner (7 kolom), & pagination */
export const KuesionerTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenAdd,
  onBulkDelete,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  paginatedData,
  filteredTotal,
  onOpenDetail,
  onDeleteRow,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS PERSIS GAMBAR SIAKAD list_pertanyaan */}
    <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[130px] cursor-pointer focus:border-[#00a65a]"
          >
            {searchCategoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        <form onSubmit={onSearchSubmit} className="flex items-center h-[34px]">
          <input
            type="text"
            placeholder="Cari Kuesioner"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[270px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Kuesioner"
            className="h-full px-3 bg-[#00a65a] hover:bg-[#008d4c] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            title="Reset Pencarian"
            onClick={onResetSearch}
            className="h-full px-3 bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-r-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </form>
      </div>

      {/* TOMBOL KANAN: + TAMBAH & HAPUS */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onOpenAdd}
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none font-bold">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[36px] rounded-[3px] text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL KUESIONER (7 KOLOM PERSIS GAMBAR SIAKAD list_pertanyaan) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[820px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-3 w-[74px] text-center border-r border-white">Kode</th>
            <th className="py-2.5 px-4 min-w-[340px] text-center border-r border-white">
              Pertanyaan
            </th>
            <th className="py-2.5 px-4 w-[165px] text-center border-r border-white">
              Jenis Pertanyaan
            </th>
            <th className="py-2.5 px-3 w-[82px] text-center border-r border-white">Wajib?</th>
            <th className="py-2.5 px-3 w-[72px] text-center border-r border-white">Poin</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected
                      ? 'bg-blue-50/55'
                      : idx % 2 === 0
                        ? 'bg-[#f5f6f8] hover:bg-gray-50'
                        : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 px-3 text-center align-top">
                    {!row.isDefault && (
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelectRow(row.id)}
                        className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle mt-0.5"
                      />
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 align-top tabular-nums">{row.kode}</td>
                  <td className="py-2.5 px-4 text-slate-700 align-top leading-snug">
                    {row.nama}
                    {row.isDefault ? ' [DEFAULT]' : ''}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 align-top">{row.jenis}</td>
                  <td className="py-2.5 px-3 text-center align-top">
                    {row.wajib ? (
                      <svg
                        className="w-4 h-4 text-[#00a65a] inline-block"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4 text-[#f15a4a] inline-block"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-700 align-top tabular-nums">
                    {row.poin !== '' && row.poin !== null && row.poin !== undefined ? row.poin : ''}
                  </td>
                  <td className="py-2.5 px-2.5 text-left align-top">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(row)}
                        title="Detail Pertanyaan"
                        className="w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      {!row.isDefault && (
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Pertanyaan"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={7} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION PERSIS GAMBAR SIAKAD list_pertanyaan */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[240px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0109 detik)
      </div>

      <div className="relative">
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-9 text-[13px] text-slate-700 bg-white outline-none min-w-[115px] cursor-pointer focus:border-[#00a65a]"
        >
          <option value={10}>10 baris</option>
          <option value={25}>25 baris</option>
          <option value={50}>50 baris</option>
          <option value={100}>100 baris</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="inline-flex items-center rounded-sm border border-slate-200 overflow-hidden text-[12.5px]">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {paginationPages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            className={`px-3 py-1.5 font-semibold cursor-pointer border-r border-slate-200 ${
              pageNum === safePage
                ? 'bg-[#004b87] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Berikutnya"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={safePage >= totalPages}
          className="px-2.5 py-1.5 bg-white hover:bg-slate-100 text-[#004b87] disabled:text-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Terakhir"
        >
          »
        </button>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/referensi/pelengkap/referensi-website | Page: ReferensiWebsite.jsx | Bagian: Tombol Tambah & tabel master Referensi Website (4 kolom) */
export const ReferensiWebsiteTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_refwebsite */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL REFERENSI WEBSITE (4 KOLOM PERSIS GAMBAR SIAKAD ms_refwebsite) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[600px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[160px] text-center border-r border-white">
              Kode Referensi
            </th>
            <th className="py-2.5 px-4 w-[180px] text-center border-r border-white">
              Nama Referensi
            </th>
            <th className="py-2.5 px-4 text-center border-r border-white">Url Website</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode Referensi"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Referensi"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.url}
                  onChange={(e) => onNewRowChange('url', e.target.value)}
                  placeholder="https://contoh-website.id"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-center">
                <div className="inline-flex items-center justify-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700 break-all">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.url}
                        onChange={(e) => onEditRowChange('url', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.url || ''
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Referensi Website"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row)}
                          title="Hapus Referensi Website"
                          className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={4} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/** Alamat: /admin/referensi/jenis-dokumen-rpl | Page: JenisDokumenRpl.jsx | Bagian: Tombol Tambah & tabel master Dokumen RPL (3 kolom) */
export const DokumenRplTableSection = ({
  onStartAdd,
  isAdding,
  newRow,
  onNewRowChange,
  onSaveAdd,
  onCancelAdd,
  rows,
  editingId,
  editRow,
  onEditRowChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-4 sm:p-5 relative z-10 space-y-3">
    {/* TOOLBAR KANAN: TOMBOL + TAMBAH PERSIS GAMBAR SIAKAD ms_dokumenrpl */}
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onStartAdd}
        disabled={isAdding}
        className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] disabled:opacity-60 text-white px-4 h-[36px] rounded-[3px] text-[13.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <span className="text-[16px] leading-none font-bold">+</span>
        <span>Tambah</span>
      </button>
    </div>

    {/* TABEL DOKUMEN RPL (3 KOLOM PERSIS GAMBAR SIAKAD ms_dokumenrpl) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[500px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 w-[43%] text-center border-r border-white">
              Kode Dokumen
            </th>
            <th className="py-2.5 px-4 text-center border-r border-white">Nama Dokumen</th>
            <th className="py-2.5 px-3 w-[86px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {isAdding && (
            <tr className="bg-[#eef7f2]">
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.kode}
                  onChange={(e) => onNewRowChange('kode', e.target.value)}
                  placeholder="Kode Dokumen (misal: KTP)"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3">
                <input
                  type="text"
                  value={newRow.nama}
                  onChange={(e) => onNewRowChange('nama', e.target.value)}
                  placeholder="Nama Dokumen"
                  className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                />
              </td>
              <td className="py-2 px-3 text-left">
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onSaveAdd}
                    title="Simpan"
                    className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onCancelAdd}
                    title="Batal"
                    className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          )}

          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingId === row.id;
              return (
                <tr
                  key={row.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#f5f6f8]'
                  } hover:bg-blue-50/40 transition-colors`}
                >
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.kode}
                        onChange={(e) => onEditRowChange('kode', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.kode
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editRow.nama}
                        onChange={(e) => onEditRowChange('nama', e.target.value)}
                        className="w-full h-[30px] border border-slate-300 rounded-xs px-2.5 text-[13px] bg-white outline-none focus:border-[#00a65a]"
                      />
                    ) : (
                      row.nama
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-left">
                    {isEditing ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={onSaveEdit}
                          title="Simpan Perubahan"
                          className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={onCancelEdit}
                          title="Batal Edit"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Dokumen RPL"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        {!row.isDefault && (
                          <button
                            type="button"
                            onClick={() => onDeleteRow(row)}
                            title="Hapus Dokumen RPL"
                            className="w-7 h-7 rounded-[3px] bg-[#f15a4a] hover:bg-[#dd4b39] text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={3} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

