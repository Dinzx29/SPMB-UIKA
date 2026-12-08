/** Alamat: /admin/seleksi/nilai | Page: NilaiSeleksi.jsx | Bagian: Toolbar, tabel nilai seleksi, & pagination */
export const NilaiSeleksiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenImportModal,
  komposisiHeaderLines,
  paginatedData,
  filteredTotal,
  editingRowId,
  editDraft,
  setEditDraft,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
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
            placeholder="Cari Seleksi"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[250px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Seleksi"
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

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenImportModal}
          className="flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <span>Import</span>
        </button>
      </div>
    </div>

    {/* TABEL NILAI SELEKSI */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[1020px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-3 px-3 text-center border-r border-white w-[125px]">ID Pendaftar</th>
            <th className="py-3 px-3 text-center border-r border-white w-[125px]">No. Ujian</th>
            <th className="py-3 px-4 text-center border-r border-white min-w-[170px]">Nama</th>
            <th className="py-3 px-2.5 text-center border-r border-white w-[55px]">L/P</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[120px] leading-snug">
              {komposisiHeaderLines.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </th>
            <th className="py-3 px-3 text-center border-r border-white w-[75px]">Nilai</th>
            <th className="py-3 px-3 text-center border-r border-white w-[115px] leading-snug">
              Status<br />Kelulusan
            </th>
            <th className="py-3 px-4 text-center border-r border-white min-w-[155px]">Keterangan</th>
            <th className="py-3 px-3 text-center border-r border-white w-[120px]">Dokumen</th>
            <th className="py-3 px-3 text-center w-[80px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row) => {
              const isEditing = editingRowId === row.id;
              return (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 px-3 text-center font-mono text-gray-800">{row.idPendaftar}</td>
                  <td className="py-2.5 px-3 text-center font-mono text-gray-700">{row.noUjian}</td>
                  <td className="py-2.5 px-4 text-gray-900 font-medium">{row.nama}</td>
                  <td className="py-2.5 px-2.5 text-center text-gray-700">{row.lp}</td>
                  <td className="py-2.5 px-3 text-center text-gray-800 tabular-nums">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={editDraft.nilaiKomposisi}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, nilaiKomposisi: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : row.nilaiKomposisi !== null ? (
                      Number(row.nilaiKomposisi).toFixed(2)
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center font-bold text-gray-900 tabular-nums">
                    {row.nilai !== null ? Number(row.nilai).toFixed(2) : '-'}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <select
                        value={editDraft.statusKelulusan}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, statusKelulusan: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-[12px] bg-white outline-none focus:border-[#004b87]"
                      >
                        <option value="Lulus">Lulus</option>
                        <option value="Tidak Lulus">Tidak Lulus</option>
                        <option value="Belum Dinilai">Belum Dinilai</option>
                      </select>
                    ) : (
                      <span
                        className={`inline-block px-2 py-0.5 rounded-xs text-[11px] font-semibold ${
                          row.statusKelulusan === 'Lulus'
                            ? 'bg-[#00a65a] text-white'
                            : row.statusKelulusan === 'Tidak Lulus'
                              ? 'bg-[#dd4b39] text-white'
                              : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {row.statusKelulusan}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-gray-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.keterangan}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, keterangan: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.keterangan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {row.dokumen ? (
                      <span className="text-[#337ab7] text-[12px] font-medium hover:underline cursor-pointer">
                        {row.dokumen}
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onSaveEdit(row.id)}
                            title="Simpan"
                            className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            ✓
                          </button>
                          <button
                            type="button"
                            onClick={onCancelEdit}
                            title="Batal"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            ↺
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Nilai"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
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
              <td colSpan={10} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[230px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0195 detik)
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

/** Alamat: /admin/seleksi/syarat | Page: SyaratSeleksi.jsx | Bagian: Toolbar, tabel syarat seleksi, & pagination */
export const SyaratSeleksiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenGenerateModal,
  onOpenBatalModal,
  paginatedData,
  filteredTotal,
  editingRowId,
  editDraft,
  setEditDraft,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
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
            placeholder="Cari Syarat Seleksi"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[250px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Syarat Seleksi"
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

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenGenerateModal}
          className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✓</span>
          <span>Generate Nilai</span>
        </button>

        <button
          type="button"
          onClick={onOpenBatalModal}
          className="flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✕</span>
          <span>Batal Nilai</span>
        </button>
      </div>
    </div>

    {/* TABEL SYARAT SELEKSI */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[980px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[200px]">Pendaftar</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[160px]">Syarat</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[135px]">Dokumen</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[155px]">Keterangan</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[115px]">Status</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[110px]">Poin Syarat</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[110px]">Poin Pilihan</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[80px]">Nilai</th>
            <th className="py-2.5 px-3 text-center w-[80px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row) => {
              const isEditing = editingRowId === row.id;
              return (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 px-4 text-gray-900 font-medium">{row.pendaftar}</td>
                  <td className="py-2.5 px-4 text-gray-800">{row.syarat}</td>
                  <td className="py-2.5 px-3 text-center">
                    {row.dokumen ? (
                      <span className="text-[#337ab7] text-[12px] font-medium hover:underline cursor-pointer">
                        {row.dokumen}
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-gray-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.keterangan}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, keterangan: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.keterangan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <select
                        value={editDraft.status}
                        onChange={(e) => setEditDraft((d) => ({ ...d, status: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-[12px] bg-white outline-none focus:border-[#004b87]"
                      >
                        <option value="Sesuai">Sesuai</option>
                        <option value="Tidak Sesuai">Tidak Sesuai</option>
                        <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                        <option value="Belum Diunggah">Belum Diunggah</option>
                      </select>
                    ) : (
                      <span
                        className={`inline-block px-2 py-0.5 rounded-xs text-[11px] font-semibold ${
                          row.status === 'Sesuai'
                            ? 'bg-[#00a65a] text-white'
                            : row.status === 'Tidak Sesuai'
                              ? 'bg-[#dd4b39] text-white'
                              : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {row.status}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800 tabular-nums">
                    {row.poinSyarat}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800 tabular-nums">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        value={editDraft.poinPilihan}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, poinPilihan: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.poinPilihan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center font-bold text-gray-900 tabular-nums">
                    {row.nilai !== null ? row.nilai : '-'}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onSaveEdit(row.id)}
                            title="Simpan"
                            className="w-7 h-7 rounded-[3px] bg-[#00a65a] hover:bg-[#008d4c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            ✓
                          </button>
                          <button
                            type="button"
                            onClick={onCancelEdit}
                            title="Batal"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            ↺
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onStartEdit(row)}
                          title="Edit Syarat"
                          className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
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
              <td colSpan={9} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
                Data kosong
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[230px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0225 detik)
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

/** Alamat: /admin/seleksi/pengisian-nilai | Page: PengisianNilai.jsx | Bagian: Biodata pendaftar & tabel Hasil Seleksi */
export const PengisianNilaiDetailSection = ({
  selectedPendaftar,
  hasilSeleksiRows,
  onUpdateRowField,
  onSaveNilai,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-5">
    {/* BIODATA PENDAFTAR */}
    <div className="overflow-x-auto border border-slate-300 border-b-2 border-b-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
        <tbody>
          <tr>
            {/* Kolom Foto */}
            <td
              rowSpan={3}
              className="w-[155px] p-3 bg-white border-r border-slate-300 align-middle text-center"
            >
              {selectedPendaftar ? (
                <div
                  className={`w-[126px] h-[152px] mx-auto rounded-xs flex flex-col items-center justify-center text-white shadow-2xs ${selectedPendaftar.warna}`}
                >
                  <span className="text-[36px] font-bold tracking-wider">
                    {selectedPendaftar.inisial}
                  </span>
                  <span className="text-[10.5px] text-white/85 mt-1 px-2 text-center truncate w-full">
                    {selectedPendaftar.kode}
                  </span>
                </div>
              ) : (
                <div className="w-[126px] h-[152px] mx-auto bg-slate-100 border border-slate-200 flex items-end justify-center overflow-hidden">
                  <svg
                    className="w-[116px] h-[136px] text-[#cfd8dc]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              )}
            </td>

            {/* Baris 1: ID Pendaftar & Prodi Diterima */}
            <td className="w-[130px] px-3.5 py-3 bg-[#f5f6f8] border-b border-r border-slate-300 text-slate-700">
              ID Pendaftar
            </td>
            <td className="w-[24px] px-2 py-3 bg-[#f5f6f8] border-b border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-3 bg-[#f5f6f8] border-b border-r border-slate-300 font-bold text-[#00a65a] w-[28%]">
              {selectedPendaftar ? selectedPendaftar.kode : ''}
            </td>
            <td className="w-[130px] px-3.5 py-3 bg-[#f5f6f8] border-b border-r border-slate-300 text-slate-700">
              Prodi Diterima
            </td>
            <td className="w-[24px] px-2 py-3 bg-[#f5f6f8] border-b border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-3 bg-[#f5f6f8] border-b border-slate-300 text-slate-800">
              {selectedPendaftar ? selectedPendaftar.prodiDiterima : ''}
            </td>
          </tr>

          <tr>
            {/* Baris 2: Nama & Informasi */}
            <td className="px-3.5 py-3.5 bg-white border-b border-r border-slate-300 text-slate-700 align-top">
              Nama
            </td>
            <td className="px-2 py-3.5 bg-white border-b border-r border-slate-300 text-center text-slate-500 align-top">
              :
            </td>
            <td className="px-3.5 py-3.5 bg-white border-b border-r border-slate-300 text-slate-800 uppercase align-top">
              {selectedPendaftar ? selectedPendaftar.nama : ''}
            </td>
            <td className="px-3.5 py-3.5 bg-white border-b border-r border-slate-300 text-slate-700 align-top">
              Informasi
            </td>
            <td className="px-2 py-3.5 bg-white border-b border-r border-slate-300 text-center text-slate-500 align-top">
              :
            </td>
            <td className="px-3.5 py-3.5 bg-white border-b border-slate-300 text-slate-700 align-top">
              {selectedPendaftar ? selectedPendaftar.informasi : '- - -'}
            </td>
          </tr>

          <tr>
            {/* Baris 3: Prodi Pilihan */}
            <td className="px-3.5 py-3.5 bg-[#f5f6f8] border-r border-slate-300 text-slate-700 align-top">
              Prodi Pilihan
            </td>
            <td className="px-2 py-3.5 bg-[#f5f6f8] border-r border-slate-300 text-center text-slate-500 align-top">
              :
            </td>
            <td className="px-3.5 py-3.5 bg-[#f5f6f8] border-r border-slate-300 text-slate-800 align-top">
              {selectedPendaftar && selectedPendaftar.prodiPilihan.length > 0 ? (
                <div className="space-y-1">
                  {selectedPendaftar.prodiPilihan.map((prodi, idx) => (
                    <div key={idx}>
                      Pilihan {idx + 1} : {prodi}
                    </div>
                  ))}
                </div>
              ) : (
                ''
              )}
            </td>
            <td colSpan={3} className="px-3.5 py-3.5 bg-[#f5f6f8]" />
          </tr>
        </tbody>
      </table>
    </div>

    {/* HASIL SELEKSI */}
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[16px] font-bold text-slate-900">Hasil Seleksi</h2>
        {selectedPendaftar && hasilSeleksiRows.length > 0 && !selectedPendaftar.isMahasiswa && (
          <button
            type="button"
            onClick={onSaveNilai}
            className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
          >
            <span>Simpan Nilai</span>
          </button>
        )}
      </div>

      <div className="overflow-x-auto border-b-2 border-[#004b87]">
        <table className="w-full text-left text-[13px] border-collapse min-w-[860px]">
          <thead>
            <tr className="bg-[#004b87] text-white font-semibold">
              <th
                rowSpan={2}
                className="py-2.5 px-4 text-center border-r border-white align-middle min-w-[180px]"
              >
                Nama Seleksi
              </th>
              <th
                colSpan={2}
                className="py-2 px-3 text-center border-r border-b border-white"
              >
                Nilai
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-3 text-center border-r border-white align-middle w-[125px]"
              >
                Nilai Akhir
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-3 text-center border-r border-white align-middle w-[185px]"
              >
                Status Kelulusan?
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-3 text-center border-r border-white align-middle w-[140px]"
              >
                Dokumen
              </th>
              <th
                rowSpan={2}
                className="py-2.5 px-4 text-center align-middle min-w-[160px]"
              >
                Keterangan
              </th>
            </tr>
            <tr className="bg-[#004b87] text-white font-semibold">
              <th className="py-2 px-3 text-center border-r border-white w-[145px]">
                Komposisi
              </th>
              <th className="py-2 px-3 text-center border-r border-white w-[85px]">Nilai</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {selectedPendaftar && hasilSeleksiRows.length > 0 ? (
              hasilSeleksiRows.map((row) => (
                <tr key={row.id} className="bg-white hover:bg-slate-50/70 transition-colors">
                  <td className="py-2.5 px-4 font-medium text-slate-800">{row.namaSeleksi}</td>
                  <td className="py-2.5 px-3 text-slate-700">{row.komposisi}</td>
                  <td className="py-2 px-2.5 text-center">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={row.nilai}
                      disabled={selectedPendaftar.isMahasiswa}
                      onChange={(e) => onUpdateRowField(row.id, 'nilai', e.target.value)}
                      placeholder="0"
                      className="w-[70px] border border-slate-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87] disabled:bg-slate-100"
                    />
                  </td>
                  <td className="py-2.5 px-3 text-center font-bold text-slate-900 tabular-nums">
                    {row.nilai !== '' && row.nilai !== null ? Number(row.nilai).toFixed(2) : '-'}
                  </td>
                  <td className="py-2 px-3 text-center">
                    <select
                      value={row.statusKelulusan}
                      disabled={selectedPendaftar.isMahasiswa}
                      onChange={(e) =>
                        onUpdateRowField(row.id, 'statusKelulusan', e.target.value)
                      }
                      className="w-full border border-slate-300 rounded-sm px-2 py-1 text-[12.5px] bg-white outline-none focus:border-[#004b87] disabled:bg-slate-100"
                    >
                      <option value="Lulus">Lulus</option>
                      <option value="Tidak Lulus">Tidak Lulus</option>
                      <option value="Belum Dinilai">Belum Dinilai</option>
                    </select>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {row.dokumen ? (
                      <span className="text-[#337ab7] text-[12px] font-medium hover:underline cursor-pointer">
                        {row.dokumen}
                      </span>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="py-2 px-3">
                    <input
                      type="text"
                      value={row.keterangan}
                      disabled={selectedPendaftar.isMahasiswa}
                      onChange={(e) => onUpdateRowField(row.id, 'keterangan', e.target.value)}
                      className="w-full border border-slate-300 rounded-sm px-2 py-1 text-[12.5px] bg-white outline-none focus:border-[#004b87] disabled:bg-slate-100"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-3 text-center text-slate-600 bg-white">
                  Belum Memiliki Seleksi
                </td>
                <td colSpan={2} className="py-3 bg-white" />
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/seleksi/kelengkapan-syarat | Page: KelengkapanSyarat.jsx | Bagian: Biodata, tabel berkas syarat, & Pendidikan */
export const KelengkapanSyaratDetailSection = ({
  selectedPendaftar,
  jenisSyaratFilter,
  onJenisSyaratChange,
  berkasRows,
  onDeleteFile,
  onUploadFile,
  onUpdateKeterangan,
  onUpdateStatus,
  onUpdateSubOption,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-5">
    {/* BIODATA PENDAFTAR (CENTERED PERSIS GAMBAR SIAKAD) */}
    <div className="max-w-[760px] mx-auto overflow-x-auto border border-slate-300 border-b-2 border-b-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[600px]">
        <tbody>
          <tr>
            <td
              rowSpan={6}
              className="w-[175px] p-3.5 bg-[#f5f6f8] border-r border-slate-300 align-top text-center"
            >
              {selectedPendaftar ? (
                <div
                  className={`w-[140px] h-[178px] mx-auto rounded-xs flex flex-col items-center justify-center text-white shadow-2xs ${selectedPendaftar.warna}`}
                >
                  <span className="text-[40px] font-bold tracking-wider">
                    {selectedPendaftar.inisial}
                  </span>
                  <span className="text-[11px] text-white/85 mt-1 px-2 text-center truncate w-full">
                    {selectedPendaftar.kode}
                  </span>
                </div>
              ) : (
                <div className="w-[140px] h-[155px] mx-auto bg-white border border-slate-200 flex items-end justify-center overflow-hidden">
                  <svg
                    className="w-[126px] h-[142px] text-[#cfd8dc]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              )}
            </td>

            <td className="w-[125px] px-3.5 py-2.5 bg-[#f5f6f8] border-b border-r border-slate-300 text-slate-700">
              ID Pendaftar
            </td>
            <td className="w-[24px] px-2 py-2.5 bg-[#f5f6f8] border-b border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-2.5 bg-[#f5f6f8] border-b border-slate-300 font-bold text-[#00a65a]">
              {selectedPendaftar ? selectedPendaftar.kode : ''}
            </td>
          </tr>

          <tr>
            <td className="px-3.5 py-2.5 bg-white border-b border-r border-slate-300 text-slate-700">
              Nama
            </td>
            <td className="px-2 py-2.5 bg-white border-b border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-2.5 bg-white border-b border-slate-300 text-slate-800 uppercase">
              {selectedPendaftar ? selectedPendaftar.nama : ''}
            </td>
          </tr>

          <tr>
            <td className="px-3.5 py-2.5 bg-[#f5f6f8] border-b border-r border-slate-300 text-slate-700 align-top">
              Prodi Pilihan
            </td>
            <td className="px-2 py-2.5 bg-[#f5f6f8] border-b border-r border-slate-300 text-center text-slate-500 align-top">
              :
            </td>
            <td className="px-3.5 py-2.5 bg-[#f5f6f8] border-b border-slate-300 text-slate-800">
              {selectedPendaftar && selectedPendaftar.prodiPilihan.length > 0 ? (
                <div className="space-y-0.5">
                  {selectedPendaftar.prodiPilihan.map((prodi, idx) => (
                    <div key={idx}>
                      Pilihan {idx + 1} : {prodi}
                    </div>
                  ))}
                </div>
              ) : (
                ''
              )}
            </td>
          </tr>

          <tr>
            <td className="px-3.5 py-2.5 bg-white border-b border-r border-slate-300 text-slate-700">
              Prodi Diterima
            </td>
            <td className="px-2 py-2.5 bg-white border-b border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-2.5 bg-white border-b border-slate-300 text-slate-800">
              {selectedPendaftar ? selectedPendaftar.prodiDiterima : ''}
            </td>
          </tr>

          <tr>
            <td className="px-3.5 py-2.5 bg-[#f5f6f8] border-b border-r border-slate-300 text-slate-700">
              Informasi
            </td>
            <td className="px-2 py-2.5 bg-[#f5f6f8] border-b border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-2.5 bg-[#f5f6f8] border-b border-slate-300 text-slate-700">
              {selectedPendaftar ? selectedPendaftar.informasi : '- - -'}
            </td>
          </tr>

          <tr>
            <td className="px-3.5 py-2.5 bg-white border-r border-slate-300 text-slate-700">
              Jenis Syarat
            </td>
            <td className="px-2 py-2.5 bg-white border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-2 bg-white">
              {selectedPendaftar ? (
                <select
                  value={jenisSyaratFilter}
                  onChange={(e) => onJenisSyaratChange(e.target.value)}
                  className="w-full h-[34px] border border-[#00a65a] rounded-xs px-3 text-[13px] text-slate-700 bg-white outline-none cursor-pointer"
                >
                  <option value="--Semua Jenis Syarat">--Semua Jenis Syarat</option>
                  <option value="Administrasi">Administrasi</option>
                </select>
              ) : (
                <select
                  disabled
                  value=""
                  className="w-full h-[34px] border border-slate-300 rounded-xs px-3 text-[13px] text-slate-500 bg-white outline-none"
                >
                  <option value="" />
                </select>
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    {/* TABEL BERKAS SYARAT (TAMPIL SETELAH PENDAFTAR DIPILIH) */}
    {selectedPendaftar && (
      <>
        <div className="overflow-x-auto border-b-2 border-[#004b87]">
          <table className="w-full text-left text-[13px] border-collapse min-w-[880px]">
            <thead>
              <tr className="bg-[#004b87] text-white font-semibold">
                <th className="py-2.5 px-4 text-center border-r border-white w-[34%]">Syarat</th>
                <th className="py-2.5 px-4 text-center border-r border-white w-[30%]">Dokumen</th>
                <th className="py-2.5 px-4 text-center border-r border-white w-[14%]">Keterangan</th>
                <th className="py-2.5 px-4 text-center w-[22%]">Sesuai?</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {berkasRows.map((row) => (
                <tr key={row.id} className="bg-white hover:bg-slate-50/40">
                  <td className="py-3.5 px-4 text-slate-700 align-top leading-relaxed">
                    <div>{row.syarat}</div>
                    {Array.isArray(row.subOptions) && row.subOptions.length > 0 && (
                      <select
                        value={row.selectedSubOption || row.subOptions[0]}
                        onChange={(e) => onUpdateSubOption?.(row.id, e.target.value)}
                        className="mt-2.5 w-full h-[34px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-slate-700 bg-white outline-none focus:border-[#004b87] cursor-pointer"
                      >
                        {row.subOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    {row.fileName && (
                      <div className="pb-2.5 mb-2.5 border-b border-slate-100">
                        <div className="text-[#00a65a] font-medium text-[13px] break-all">
                          {row.fileName}
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteFile(row.id)}
                          className="mt-1 inline-flex items-center gap-1 text-[#c9302c] hover:text-red-700 text-[12px] font-medium cursor-pointer"
                        >
                          <span>✕</span>
                          <span>Hapus File</span>
                        </button>
                      </div>
                    )}

                    <div>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onUploadFile(row.id, file.name);
                        }}
                        className="w-full text-[12px] text-slate-700 file:mr-2 file:py-0.5 file:px-2 file:rounded-xs file:border file:border-slate-400 file:bg-slate-100 file:text-slate-800 file:text-[12px] hover:file:bg-slate-200 cursor-pointer"
                      />
                      <p className="text-[11.5px] text-[#337ab7] mt-1 ml-2">
                        jpg, jpeg, pdf, doc, docx (maxsize: 2 MB)
                      </p>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 align-top">
                    <textarea
                      rows={2}
                      value={row.keterangan}
                      onChange={(e) => onUpdateKeterangan(row.id, e.target.value)}
                      className="w-full border border-slate-300 rounded-xs p-2 text-[12.5px] text-slate-700 bg-white outline-none focus:border-[#004b87] resize-none"
                    />
                  </td>
                  <td className="py-3.5 px-3 align-top">
                    <select
                      value={row.status}
                      onChange={(e) => onUpdateStatus(row.id, e.target.value)}
                      className="w-full h-[34px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-slate-700 bg-white outline-none focus:border-[#004b87] cursor-pointer"
                    >
                      <option value="Diproses">Diproses</option>
                      <option value="Sesuai">Sesuai</option>
                      <option value="Tidak Sesuai">Tidak Sesuai</option>
                      <option value="Ditangguhkan">Ditangguhkan</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SECTION BAWAH: PENDIDIKAN, PENGALAMAN KERJA, & SERTIFIKAT PERSIS GAMBAR 3 SIAKAD */}
        {(selectedPendaftar.extraSections && selectedPendaftar.extraSections.length > 0
          ? selectedPendaftar.extraSections
          : [
              {
                key: 'pendidikan',
                sectionTitle: 'Pendidikan',
                cardHeader: selectedPendaftar.pendidikanAsal,
                rows: [],
              },
            ]
        ).map((sec) => (
          <div key={sec.key} className="pt-2 space-y-2.5">
            <h3 className="text-[14px] font-bold text-slate-800">{sec.sectionTitle}</h3>
            <div className="border border-slate-200 rounded-xs overflow-hidden bg-white">
              <div className="bg-[#f5f6f8] border-b border-slate-200 px-4 py-2.5 text-[13px] font-bold text-slate-800">
                {sec.cardHeader}
              </div>
              <div className="overflow-x-auto border-b-2 border-[#004b87]">
                <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
                  <thead>
                    <tr className="bg-[#004b87] text-white font-semibold">
                      <th className="py-2.5 px-4 text-center border-r border-white w-[20%]">
                        Syarat
                      </th>
                      <th className="py-2.5 px-4 text-center border-r border-white w-[32%]">
                        Dokumen
                      </th>
                      <th className="py-2.5 px-4 text-center border-r border-white w-[23%]">
                        Keterangan
                      </th>
                      <th className="py-2.5 px-4 text-center w-[25%]">Sesuai?</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {sec.rows && sec.rows.length > 0 ? (
                      sec.rows.map((row) => (
                        <tr key={row.id} className="bg-white hover:bg-slate-50/40">
                          <td className="py-3.5 px-4 text-slate-700 align-top">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span>{row.syarat}</span>
                              {row.wajib && (
                                <span className="inline-block px-1.5 py-0.5 rounded-[2px] bg-[#f0ad4e] text-white text-[10.5px] font-bold leading-none">
                                  Wajib
                                </span>
                              )}
                            </div>
                            {row.subtitle && (
                              <div className="mt-2.5 text-[12px] italic text-slate-500">
                                {row.subtitle}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            {row.fileName && (
                              <div className="pb-2.5 mb-2.5 border-b border-slate-100">
                                <div className="inline-flex items-center gap-1.5 text-[#00a65a] font-medium text-[13px] break-all">
                                  <svg
                                    className="w-3.5 h-3.5 shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                                  </svg>
                                  <span>{row.fileName}</span>
                                </div>
                                <div>
                                  <button
                                    type="button"
                                    onClick={() => onDeleteFile(row.id)}
                                    className="mt-1 inline-flex items-center gap-1 text-[#c9302c] hover:text-red-700 text-[12px] font-medium cursor-pointer"
                                  >
                                    <span>✕</span>
                                    <span>Hapus File</span>
                                  </button>
                                </div>
                              </div>
                            )}
                            <div>
                              <input
                                type="file"
                                accept=".jpg,.jpeg,.pdf,.doc,.docx"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) onUploadFile(row.id, file.name);
                                }}
                                className="w-full text-[12px] text-slate-700 file:mr-2 file:py-0.5 file:px-2 file:rounded-xs file:border file:border-slate-400 file:bg-slate-100 file:text-slate-800 file:text-[12px] hover:file:bg-slate-200 cursor-pointer"
                              />
                              <p className="text-[11.5px] text-[#337ab7] mt-1 ml-2">
                                jpg, jpeg, pdf, doc, docx (maxsize: 2 MB)
                              </p>
                            </div>
                          </td>
                          <td className="py-3.5 px-3 align-top">
                            <textarea
                              rows={2}
                              value={row.keterangan}
                              onChange={(e) => onUpdateKeterangan(row.id, e.target.value)}
                              className="w-full border border-slate-300 rounded-xs p-2 text-[12.5px] text-slate-700 bg-white outline-none focus:border-[#004b87] resize-none"
                            />
                          </td>
                          <td className="py-3.5 px-3 align-top">
                            <select
                              value={row.status}
                              onChange={(e) => onUpdateStatus(row.id, e.target.value)}
                              className="w-full h-[34px] border border-slate-300 rounded-xs px-2.5 text-[13px] text-slate-700 bg-white outline-none focus:border-[#004b87] cursor-pointer"
                            >
                              <option value="Diproses">Diproses</option>
                              <option value="Sesuai">Sesuai</option>
                              <option value="Tidak Sesuai">Tidak Sesuai</option>
                              <option value="Ditangguhkan">Ditangguhkan</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-3 text-center text-slate-600 bg-white">
                          Belum ada syarat berkas untuk data ini
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}
      </>
    )}
  </div>
);

/** Alamat: /admin/seleksi/ukt-pendaftar | Page: UktPendaftar.jsx | Bagian: Toolbar, tabel UKT Pendaftar, & pagination */
export const UktPendaftarTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onOpenActionModal,
  paginatedData,
  filteredTotal,
  kelompokChoiceOptions,
  onUpdateRowKelompok,
  onToggleRowValid,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS */}
    <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <select
            value={searchCategory}
            onChange={(e) => onSearchCategoryChange(e.target.value)}
            className="appearance-none border border-slate-300 rounded-sm h-[34px] pl-3 pr-8 text-[13px] text-slate-700 bg-white outline-none min-w-[155px] cursor-pointer focus:border-[#00a65a]"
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
            placeholder="Cari UKT Pendaftar"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[195px] sm:w-[235px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari UKT Pendaftar"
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

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onOpenActionModal('generate')}
          className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✓</span>
          <span>Generate UKT</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenActionModal('batal')}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✕</span>
          <span>Batal UKT</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenActionModal('validasi')}
          className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✓</span>
          <span>Validasi UKT</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenActionModal('batal-validasi')}
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✕</span>
          <span>Batal Validasi UKT</span>
        </button>
      </div>
    </div>

    {/* TABEL UKT PENDAFTAR */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[920px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 text-center border-r border-white w-[145px]">ID Pendaftar</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[160px]">Nama</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[190px]">Prodi Diterima</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[115px] leading-tight">
              Jumlah<br />Dokumen
            </th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[85px]">Nilai</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[190px]">Kelompok UKT</th>
            <th className="py-2.5 px-3 text-center w-[95px]">Valid?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row) => (
              <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                <td className="py-2.5 px-3 text-center font-mono text-gray-800">{row.idPendaftar}</td>
                <td className="py-2.5 px-4 text-gray-900 font-medium">{row.nama}</td>
                <td className="py-2.5 px-4 text-gray-700">{row.prodiDiterima}</td>
                <td className="py-2.5 px-3 text-center text-gray-800 tabular-nums">
                  {row.jumlahDokumen}
                </td>
                <td className="py-2.5 px-3 text-center font-semibold text-gray-800 tabular-nums">
                  {row.nilai}
                </td>
                <td className="py-2 px-3">
                  <select
                    value={row.kelompokUkt}
                    onChange={(e) => onUpdateRowKelompok(row.id, e.target.value)}
                    className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[12.5px] text-slate-700 bg-white outline-none focus:border-[#004b87] cursor-pointer"
                  >
                    <option value="">-- Belum Ditentukan --</option>
                    {kelompokChoiceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => onToggleRowValid(row.id)}
                    title="Ubah Status Validasi UKT"
                    className="cursor-pointer inline-flex items-center justify-center w-6 h-6 rounded hover:bg-slate-200/70 transition-colors"
                  >
                    {row.valid ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
                    )}
                  </button>
                </td>
              </tr>
            ))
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
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[230px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0161 detik)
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

/** Alamat: /admin/seleksi/kip-kuliah | Page: KipKuliah.jsx | Bagian: Toolbar (dropdown Aksi), tabel KIP Kuliah, & pagination */
export const KipKuliahTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  aksiRef,
  isAksiOpen,
  onToggleAksiMenu,
  onSelectAksiOption,
  paginatedData,
  filteredTotal,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  onToggleSingleLulus,
  pageSize,
  onPageSizeChange,
  safePage,
  totalPages,
  paginationPages,
  onPageChange,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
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
            placeholder="Cari KIP Kuliah Pendaftar"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[205px] sm:w-[250px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari KIP Kuliah Pendaftar"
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

      {/* DROPDOWN AKSI ORANYE PERSIS GAMBAR SIAKAD */}
      <div className="relative flex justify-end" ref={aksiRef}>
        <button
          type="button"
          onClick={onToggleAksiMenu}
          className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
              clipRule="evenodd"
            />
          </svg>
          <span>Aksi</span>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </button>

        {isAksiOpen && (
          <div className="absolute right-0 top-[calc(100%+4px)] w-[185px] bg-white border border-slate-200 rounded-sm shadow-lg py-1.5 z-40">
            <button
              type="button"
              onClick={() => onSelectAksiOption('proses')}
              className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Proses Kelulusan
            </button>
            <button
              type="button"
              onClick={() => onSelectAksiOption('batalkan')}
              className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Batalkan Kelulusan
            </button>
          </div>
        )}
      </div>
    </div>

    {/* TABEL KIP KULIAH PENDAFTAR */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[920px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[46px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[160px]">ID Pendaftar</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[165px]">Nama</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[210px]">Prodi Diterima</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[125px] leading-tight">
              Jumlah<br />Dokumen
            </th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[90px]">Nilai</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[100px]">Lulus?</th>
            <th className="py-2.5 px-3 text-center w-[85px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected ? 'bg-blue-50/60' : 'bg-[#f9fafb] hover:bg-gray-50'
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
                  <td className="py-2.5 px-3 text-center font-mono text-gray-800">{row.idPendaftar}</td>
                  <td className="py-2.5 px-4 text-gray-900 font-medium">{row.nama}</td>
                  <td className="py-2.5 px-4 text-gray-700">{row.prodiDiterima}</td>
                  <td className="py-2.5 px-3 text-center text-gray-800 tabular-nums">
                    {row.jumlahDokumen}
                  </td>
                  <td className="py-2.5 px-3 text-center font-semibold text-gray-800 tabular-nums">
                    {row.nilai}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {row.lulus ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => onToggleSingleLulus(row.id)}
                      title={row.lulus ? 'Batalkan Kelulusan' : 'Proses Kelulusan'}
                      className={`w-7 h-7 rounded-[3px] text-white inline-flex items-center justify-center cursor-pointer transition-colors ${
                        row.lulus
                          ? 'bg-[#dd4b39] hover:bg-[#c9302c]'
                          : 'bg-[#00a65a] hover:bg-[#008d4c]'
                      }`}
                    >
                      {row.lulus ? '✕' : '✓'}
                    </button>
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

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[230px]">
        Hal {filteredTotal === 0 ? '0/0' : `${safePage}/${totalPages}`} ({filteredTotal} data, 0.0083 detik)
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
          disabled={filteredTotal === 0 || safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Pertama"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={filteredTotal === 0 || safePage <= 1}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer border-r border-slate-200"
          title="Halaman Sebelumnya"
        >
          ‹
        </button>
        {filteredTotal === 0 ? (
          <button
            type="button"
            disabled
            className="px-3 py-1.5 font-semibold bg-[#004b87] text-white border-r border-slate-200"
          >
            0
          </button>
        ) : (
          paginationPages.map((pageNum) => (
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
          ))
        )}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={filteredTotal === 0 || safePage >= totalPages}
          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          title="Halaman Berikutnya"
        >
          ›
        </button>
      </div>
    </div>
  </div>
);

