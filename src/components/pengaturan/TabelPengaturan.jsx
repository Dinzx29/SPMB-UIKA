/** Alamat: /admin/pengaturan/periode | Page: PeriodePendaftaran.jsx | Bagian: Toolbar, tabel, & pagination */
export const PeriodeTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onAddClick,
  onBulkDeleteClick,
  paginatedData,
  filteredTotal,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  onToggleActiveStatus,
  onOpenDetail,
  onDeleteSingle,
  startIndex,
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
            placeholder="Cari Pengaturan"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[240px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Pengaturan"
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
          onClick={onAddClick}
          className="flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span className="text-[16px] leading-none">+</span>
          <span>Tambah</span>
        </button>

        <button
          type="button"
          onClick={onBulkDeleteClick}
          className="flex items-center gap-1.5 bg-[#dd4b39] hover:bg-[#c9302c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL UTAMA */}
    <div className="overflow-x-auto border border-slate-200">
      <table className="w-full text-left text-[13px] border-collapse min-w-[1040px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-bold">
            <th className="py-3 px-3 w-[44px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-3 px-4 border-r border-white">Nama Periode Pendaftaran</th>
            <th className="py-3 px-4 border-r border-white">Jalur Pendaftaran</th>
            <th className="py-3 px-4 border-r border-white">Waktu Pelaksanaan</th>
            <th className="py-3 px-3 w-[70px] text-center border-r border-white">Bayar</th>
            <th className="py-3 px-3 w-[95px] text-center border-r border-white">Status</th>
            <th className="py-3 px-4 w-[180px] border-r border-white">Funnel Pendaftaran</th>
            <th className="py-3 px-3 w-[115px] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-slate-700">
          {paginatedData.length > 0 ? (
            paginatedData.map((item) => {
              const isChecked = selectedIds.includes(item.id);
              return (
                <tr
                  key={item.id}
                  className={`transition-colors ${isChecked ? 'bg-sky-50/70' : 'bg-white hover:bg-slate-50/70'}`}
                >
                  <td className="py-3.5 px-3 text-center border-r border-slate-200 align-top">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleSelectRow(item.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 mt-0.5"
                    />
                  </td>

                  <td className="py-3.5 px-4 border-r border-slate-200 align-top font-medium text-slate-800">
                    {item.namaPeriode}
                  </td>

                  <td className="py-3.5 px-4 border-r border-slate-200 align-top">
                    <div className="font-bold text-slate-900 leading-snug">
                      {item.periode} - {item.gelombang}
                    </div>
                    <div className="text-slate-600 text-[12.5px] mt-0.5">
                      {item.jalur} - {item.sistemKuliah}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 border-r border-slate-200 align-top">
                    <div className="text-slate-800 text-[12.5px] mb-1">{item.waktuPelaksanaan}</div>
                    <span
                      className={`inline-block text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px] ${
                        item.pendaftaranDibuka ? 'bg-[#00a65a]' : 'bg-slate-500'
                      }`}
                    >
                      {item.pendaftaranDibuka ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 border-r border-slate-200 text-center align-top">
                    {item.bayar ? (
                      <span className="text-[#00a65a] font-bold text-[15px]" title="Berbayar / Aktif">
                        ✓
                      </span>
                    ) : (
                      <span className="text-rose-500 font-bold text-[14px]" title="Gratis">
                        ✕
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-3 border-r border-slate-200 text-center align-top">
                    <span
                      className={`inline-block text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px] ${
                        item.status === 'Aktif'
                          ? 'bg-[#00a65a]'
                          : item.status === 'Kadaluarsa'
                            ? 'bg-slate-500'
                            : 'bg-[#dd4b39]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 border-r border-slate-200 align-top text-[12.5px] text-slate-700 leading-relaxed">
                    <ul className="space-y-0.5">
                      <li>• <strong className="font-semibold text-slate-800">Peminat</strong> : {item.funnel.peminat}</li>
                      <li>• <strong className="font-semibold text-slate-800">Pendaftar</strong> : {item.funnel.pendaftar}</li>
                      <li>• <strong className="font-semibold text-slate-800">Lulus</strong> : {item.funnel.lulus}</li>
                      <li>• <strong className="font-semibold text-slate-800">Daftar Ulang</strong> : {item.funnel.daftarUlang}</li>
                      <li>• <strong className="font-semibold text-slate-800">Mahasiswa</strong> : {item.funnel.mahasiswa}</li>
                    </ul>
                  </td>

                  <td className="py-3.5 px-3 text-center align-top">
                    <div className="inline-flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleActiveStatus(item)}
                        title={item.status === 'Aktif' ? 'Nonaktifkan Periode' : 'Aktifkan Periode'}
                        className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenDetail(item, 'detail')}
                        title="Detail"
                        className="group relative w-7 h-7 rounded-[3px] bg-[#00c0ef] hover:bg-[#00acd6] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-9 left-1/2 -translate-x-1/2 bg-[#0f172a] text-white text-[11px] font-medium px-2.5 py-1 rounded shadow-md whitespace-nowrap">
                          Detail
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteSingle(item)}
                        title="Hapus Periode"
                        className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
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
              <td colSpan={8} className="py-10 text-center text-slate-500 text-[13.5px]">
                Belum ada data periode pendaftaran sesuai filter yang dipilih.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2 border-t border-slate-100 text-[13px] text-slate-600">
      <div>
        {filteredTotal > 0 ? (
          <>
            Menampilkan{' '}
            <strong className="text-slate-900">
              {startIndex + 1} - {Math.min(startIndex + paginatedData.length, filteredTotal)}
            </strong>{' '}
            dari <strong className="text-slate-900">{filteredTotal}</strong> data periode pendaftaran
          </>
        ) : (
          <>Menampilkan <strong className="text-slate-900">0</strong> dari <strong className="text-slate-900">0</strong> data periode pendaftaran</>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span>Tampilkan</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="border border-slate-300 rounded-sm px-2.5 py-1 text-[12.5px] bg-white outline-none cursor-pointer focus:border-[#004b87]"
          >
            <option value={10}>10 baris</option>
            <option value={25}>25 baris</option>
            <option value={50}>50 baris</option>
            <option value={100}>100 baris</option>
          </select>
        </div>

        <div className="inline-flex rounded-sm shadow-2xs">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => onPageChange(1)}
            className="px-2.5 py-1 border border-slate-300 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 rounded-l-sm text-xs font-semibold cursor-pointer disabled:cursor-default"
            title="Halaman Pertama"
          >
            «
          </button>
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => onPageChange(Math.max(1, safePage - 1))}
            className="px-2.5 py-1 border-y border-r border-slate-300 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold cursor-pointer disabled:cursor-default"
            title="Sebelumnya"
          >
            ‹
          </button>

          {paginationPages.map((pNum, idx) =>
            pNum === '...' ? (
              <span
                key={`dots-${idx}`}
                className="px-2.5 py-1 border-y border-r border-slate-300 bg-white text-slate-400 text-xs select-none"
              >
                ...
              </span>
            ) : (
              <button
                key={pNum}
                type="button"
                onClick={() => onPageChange(pNum)}
                className={`px-3 py-1 border-y border-r text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  safePage === pNum
                    ? 'border-[#004b87] bg-[#004b87] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {pNum}
              </button>
            )
          )}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
            className="px-2.5 py-1 border-y border-r border-slate-300 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold cursor-pointer disabled:cursor-default"
            title="Berikutnya"
          >
            ›
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(totalPages)}
            className="px-2.5 py-1 border-y border-r border-slate-300 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 rounded-r-sm text-xs font-semibold cursor-pointer disabled:cursor-default"
            title="Halaman Terakhir"
          >
            »
          </button>
        </div>
      </div>
    </div>
  </div>
);

/** Alamat: /admin/pengaturan/prodi | Page: ProgramStudi.jsx | Bagian: Tabel sebaran program studi & tombol Salin Data */
export const SebaranProdiTableSection = ({
  rows,
  editingRowId,
  editDraft,
  setEditDraft,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  onOpenSalinModal,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onOpenSalinModal}
        className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <span>Salin Data</span>
      </button>
    </div>

    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[920px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[55px] text-center border-r border-white">No.</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Program Studi</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[150px]">Jenis Pilihan</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[100px]">Kuota</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[100px]">Grade</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[150px]">Prefix NIM</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[160px]">Jumlah Urutan NIM</th>
            <th className="py-2.5 px-3 text-center w-[95px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.length > 0 ? (
            rows.map((row, idx) => {
              const isEditing = editingRowId === row.id;
              return (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 px-3 text-center text-gray-700 border-r border-gray-200">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-4 text-gray-800 font-medium border-r border-gray-200">
                    {row.programStudi}
                  </td>
                  <td className="py-2.5 px-4 text-center text-gray-700 border-r border-gray-200">
                    {isEditing ? (
                      <select
                        value={editDraft.jenisPilihan}
                        onChange={(e) => setEditDraft((d) => ({ ...d, jenisPilihan: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      >
                        <option value="Wajib">Wajib</option>
                        <option value="Pilihan">Pilihan</option>
                      </select>
                    ) : (
                      row.jenisPilihan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editDraft.kuota}
                        onChange={(e) => setEditDraft((d) => ({ ...d, kuota: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.kuota
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-700 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.grade}
                        onChange={(e) => setEditDraft((d) => ({ ...d, grade: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.grade
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center font-mono text-gray-800 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.prefixNim}
                        onChange={(e) => setEditDraft((d) => ({ ...d, prefixNim: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.prefixNim
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-center text-gray-800 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editDraft.jumlahUrutanNim}
                        onChange={(e) => setEditDraft((d) => ({ ...d, jumlahUrutanNim: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.jumlahUrutanNim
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
                        <>
                          <button
                            type="button"
                            onClick={() => onStartEdit(row)}
                            title="Edit"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRow(row)}
                            title="Hapus"
                            className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </>
                      )}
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
  </div>
);

/** Alamat: /admin/pengaturan/seleksi | Page: SeleksiPendaftaran.jsx | Bagian: Tabel seleksi pendaftaran */
export const SeleksiPendaftaranTableSection = ({
  rows,
  editingRowId,
  editDraft,
  setEditDraft,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10">
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[900px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 text-center border-r border-white">Seleksi Penerimaan</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[95px]">Urutan</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[150px]">Wajib Mengikuti?</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[140px]">Persentase (%)</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[130px]">Tgl. Mulai</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[130px]">Tgl. Selesai</th>
            <th className="py-2.5 px-3 text-center w-[95px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.length > 0 ? (
            rows.map((row) => {
              const isEditing = editingRowId === row.id;
              return (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 px-4 text-gray-800 font-medium border-r border-gray-200">
                    {row.seleksiPenerimaan}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="number"
                        min="1"
                        value={editDraft.urutan}
                        onChange={(e) => setEditDraft((d) => ({ ...d, urutan: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.urutan
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editDraft.wajibMengikuti)}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, wajibMengikuti: e.target.checked }))
                        }
                        className="w-4 h-4 cursor-pointer accent-[#00a65a]"
                      />
                    ) : row.wajibMengikuti ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editDraft.persentase}
                        onChange={(e) => setEditDraft((d) => ({ ...d, persentase: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      `${row.persentase}%`
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-700 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.tglMulai}
                        onChange={(e) => setEditDraft((d) => ({ ...d, tglMulai: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.tglMulai
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-700 border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.tglSelesai}
                        onChange={(e) => setEditDraft((d) => ({ ...d, tglSelesai: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.tglSelesai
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
                        <>
                          <button
                            type="button"
                            onClick={() => onStartEdit(row)}
                            title="Edit"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRow(row)}
                            title="Hapus"
                            className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </>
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
  </div>
);

/** Alamat: /admin/pengaturan/syarat | Page: SyaratSeleksi.jsx | Bagian: Tabel syarat seleksi & tombol Salin Data */
export const SyaratSeleksiTableSection = ({
  rows,
  editingRowId,
  editDraft,
  setEditDraft,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteRow,
  onOpenSalinModal,
}) => (
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onOpenSalinModal}
        className="flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <span>Salin Data</span>
      </button>
    </div>

    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[680px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 text-center border-r border-white">Syarat</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[110px]">Wajib?</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[125px] leading-tight">
              Unggah<br />Dokumen?
            </th>
            <th className="py-2.5 px-3 text-center w-[95px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.length > 0 ? (
            rows.map((row) => {
              const isEditing = editingRowId === row.id;
              return (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 px-4 text-gray-800 font-medium border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.syarat}
                        onChange={(e) => setEditDraft((d) => ({ ...d, syarat: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2.5 py-1 text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.syarat
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editDraft.wajib)}
                        onChange={(e) => setEditDraft((d) => ({ ...d, wajib: e.target.checked }))}
                        className="w-4 h-4 cursor-pointer accent-[#00a65a]"
                      />
                    ) : row.wajib ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center border-r border-gray-200">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editDraft.unggahDokumen)}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, unggahDokumen: e.target.checked }))
                        }
                        className="w-4 h-4 cursor-pointer accent-[#00a65a]"
                      />
                    ) : row.unggahDokumen ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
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
                        <>
                          <button
                            type="button"
                            onClick={() => onStartEdit(row)}
                            title="Edit"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRow(row)}
                            title="Hapus"
                            className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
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

/** Alamat: /admin/pengaturan/jadwal | Page: JadwalSeleksi.jsx | Bagian: Toolbar, tabel jadwal seleksi, & pagination */
export const JadwalSeleksiTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onBulkDeleteClick,
  paginatedData,
  filteredTotal,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  editingRowId,
  editDraft,
  setEditDraft,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteSingle,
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
            placeholder="Cari Pengaturan"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[240px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Pengaturan"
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
          onClick={onBulkDeleteClick}
          className="flex items-center gap-1.5 bg-[#dd4b39] hover:bg-[#c9302c] text-white px-4 h-[34px] rounded-sm text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Hapus</span>
        </button>
      </div>
    </div>

    {/* TABEL JADWAL */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[960px]">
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
            <th className="py-2.5 px-3 text-center border-r border-white leading-tight w-[130px]">
              Jenis<br />Program
            </th>
            <th className="py-2.5 px-4 text-center border-r border-white">Seleksi</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[110px]">Ruang</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[150px]">Jadwal Mulai</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[150px]">Jadwal Selesai</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[80px]">Kuota</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[85px]">Peserta</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[115px]">No. Ujian</th>
            <th className="py-2.5 px-3 text-center w-[90px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row) => {
              const isSelected = selectedIds.includes(row.id);
              const isEditing = editingRowId === row.id;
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
                  <td className="py-2.5 px-3 text-gray-800">{row.jenisProgram}</td>
                  <td className="py-2.5 px-4 text-gray-800 font-medium">{row.seleksi}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.ruang}
                        onChange={(e) => setEditDraft((d) => ({ ...d, ruang: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.ruang
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.jadwalMulai}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, jadwalMulai: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.jadwalMulai
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-700">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.jadwalSelesai}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, jadwalSelesai: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.jadwalSelesai
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editDraft.kuota}
                        onChange={(e) => setEditDraft((d) => ({ ...d, kuota: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.kuota
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800">{row.peserta}</td>
                  <td className="py-2.5 px-3 text-center font-mono text-gray-700">{row.noUjian}</td>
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
                        <>
                          <button
                            type="button"
                            onClick={() => onStartEdit(row)}
                            title="Edit"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSingle(row)}
                            title="Hapus"
                            className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </>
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
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0136 detik)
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

/** Alamat: /admin/pengaturan/ukt | Page: Ukt.jsx | Bagian: Toolbar, tabel kelompok & tarif UKT, & pagination */
export const UktTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  paginatedData,
  filteredTotal,
  startIndex,
  editingRowId,
  editDraft,
  setEditDraft,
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
  <div className="w-full bg-white rounded-sm shadow-2xs border border-slate-200 border-t-[3px] border-t-[#00a65a] p-5 relative z-10 space-y-4">
    {/* TOOLBAR ATAS */}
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
          placeholder="Cari Kelompok & Tarif UKT"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[210px] sm:w-[260px] placeholder-slate-400 focus:border-[#00a65a]"
        />
        <button
          type="submit"
          title="Cari Kelompok & Tarif UKT"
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

    {/* TABEL KELOMPOK & TARIF UKT */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[880px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[55px] text-center border-r border-white">No.</th>
            <th className="py-2.5 px-4 text-center border-r border-white">Unit</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[140px]">Gelombang</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[190px]">Kelompok UKT</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[120px]">KIP Kuliah?</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[160px]">Nominal Tarif</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[90px]">Kuota</th>
            <th className="py-2.5 px-3 text-center w-[90px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => {
              const isEditing = editingRowId === row.id;
              return (
                <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 px-3 text-center text-gray-700">{startIndex + idx + 1}</td>
                  <td className="py-2.5 px-4 text-gray-800 font-medium">{row.unit}</td>
                  <td className="py-2.5 px-4 text-center text-gray-700">{row.gelombang}</td>
                  <td className="py-2.5 px-4 text-gray-700">{row.kelompokUkt}</td>
                  <td className="py-2.5 px-3 text-center">
                    {isEditing ? (
                      <input
                        type="checkbox"
                        checked={Boolean(editDraft.kipKuliah)}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, kipKuliah: e.target.checked }))
                        }
                        className="w-4 h-4 cursor-pointer accent-[#00a65a]"
                      />
                    ) : row.kipKuliah ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-gray-800">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft.nominalTarif}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, nominalTarif: e.target.value }))
                        }
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-right text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.nominalTarif
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-800">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editDraft.kuota}
                        onChange={(e) => setEditDraft((d) => ({ ...d, kuota: e.target.value }))}
                        className="w-full border border-gray-300 rounded-sm px-2 py-1 text-center text-[12.5px] bg-white outline-none focus:border-[#004b87]"
                      />
                    ) : (
                      row.kuota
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
                        <>
                          <button
                            type="button"
                            onClick={() => onStartEdit(row)}
                            title="Edit"
                            className="w-7 h-7 rounded-[3px] bg-[#f39c12] hover:bg-[#e08e0b] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRow(row)}
                            title="Hapus"
                            className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c9302c] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </>
                      )}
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

    {/* FOOTER PAGINATION */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[230px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0032 detik)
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

