/** Alamat: /admin/kelulusan/rekomendasi-prodi | Page: RekomendasiProdi.jsx | Bagian: Toolbar, tabel rekomendasi prodi, pagination, & keterangan */
export const RekomendasiProdiTableSection = ({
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
  onOpenKuotaModal,
  paginatedData,
  filteredTotal,
  startIndex,
  selectedIds,
  isAllPageSelected,
  onToggleSelectAllPage,
  onToggleSelectRow,
  statusChoiceOptions,
  onUpdateRowStatus,
  onToggleRowSet,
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
            placeholder="Cari Kelulusan"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[200px] sm:w-[250px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Kelulusan"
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

      {/* DROPDOWN AKSI ORANYE -> KUOTA */}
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
          <div className="absolute right-0 top-[calc(100%+4px)] w-[165px] bg-white border border-slate-200 rounded-sm shadow-lg py-1.5 z-40">
            <button
              type="button"
              onClick={onOpenKuotaModal}
              className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Kuota
            </button>
          </div>
        )}
      </div>
    </div>

    {/* TABEL REKOMENDASI PRODI */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[1160px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-2.5 w-[40px] text-center border-r border-white">
              <input
                type="checkbox"
                checked={isAllPageSelected}
                onChange={onToggleSelectAllPage}
                className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
              />
            </th>
            <th className="py-2.5 px-2.5 w-[48px] text-center border-r border-white">No.</th>
            <th className="py-2.5 px-3 text-center border-r border-white min-w-[165px]">Pendaftar</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[125px]">Nomor Ujian</th>
            <th className="py-2.5 px-2.5 text-center border-r border-white w-[55px]">PIL</th>
            <th className="py-2.5 px-3 text-center border-r border-white min-w-[150px]">Program Studi</th>
            <th className="py-2.5 px-3 text-center border-r border-white min-w-[130px]">Seleksi</th>
            <th className="py-2.5 px-2.5 text-center border-r border-white w-[65px]">Nilai</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[115px]">Email Terkirim?</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[110px]">PJ Cadangan</th>
            <th className="py-2.5 px-2.5 text-center border-r border-white w-[55px]">SET</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[145px]">Status Lulusan</th>
            <th className="py-2.5 px-2.5 text-center w-[75px]">Aksi</th>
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
                    isSelected ? 'bg-blue-50/60' : 'bg-[#f9fafb] hover:bg-gray-50'
                  }`}
                >
                  <td className="py-2.5 px-2.5 text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelectRow(row.id)}
                      className="w-4 h-4 rounded-xs cursor-pointer accent-blue-600 align-middle"
                    />
                  </td>
                  <td className="py-2.5 px-2.5 text-center text-gray-700">{startIndex + idx + 1}</td>
                  <td className="py-2.5 px-3 text-gray-900 font-medium">{row.pendaftar}</td>
                  <td className="py-2.5 px-3 text-center font-mono text-gray-700">{row.nomorUjian}</td>
                  <td className="py-2.5 px-2.5 text-center text-gray-700">{row.pilAngka}</td>
                  <td className="py-2.5 px-3 text-gray-800">{row.programStudi}</td>
                  <td className="py-2.5 px-3 text-gray-700">{row.seleksi}</td>
                  <td className="py-2.5 px-2.5 text-center font-semibold text-gray-900 tabular-nums">
                    {row.nilai}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {row.emailTerkirim ? (
                      <span className="text-emerald-600 font-bold text-sm">✓</span>
                    ) : (
                      <span className="text-red-500 font-bold text-sm">✕</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.pjCadangan}</td>
                  <td className="py-2.5 px-2.5 text-center">
                    <input
                      type="checkbox"
                      checked={Boolean(row.setCadangan)}
                      onChange={() => onToggleRowSet(row.id)}
                      title="SET: Cadangan Disetujui"
                      className="w-4 h-4 cursor-pointer accent-[#00a65a] align-middle"
                    />
                  </td>
                  <td className="py-2 px-2.5">
                    <select
                      value={row.statusLulusan}
                      onChange={(e) => onUpdateRowStatus(row.id, e.target.value)}
                      className="w-full h-[30px] border border-slate-300 rounded-xs px-2 text-[12px] text-slate-700 bg-white outline-none focus:border-[#004b87] cursor-pointer"
                    >
                      {statusChoiceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2.5 px-2.5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateRowStatus(
                          row.id,
                          row.statusLulusan === 'Diterima' ? 'Rekomendasi' : 'Diterima'
                        )
                      }
                      title={row.statusLulusan === 'Diterima' ? 'Ubah ke Rekomendasi' : 'Setujui Diterima'}
                      className={`w-7 h-7 rounded-[3px] text-white inline-flex items-center justify-center cursor-pointer transition-colors ${
                        row.statusLulusan === 'Diterima'
                          ? 'bg-[#f39c12] hover:bg-[#e08e0b]'
                          : 'bg-[#00a65a] hover:bg-[#008d4c]'
                      }`}
                    >
                      ✓
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={13} className="py-3.5 text-center text-gray-600 bg-[#f9fafb]">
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
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.3496 detik)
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

    {/* BOX KETERANGAN KUNING PERSIS GAMBAR SIAKAD */}
    <div className="bg-[#fdf9e2] border-l-4 border-l-[#f3d27a] px-4 py-3.5 rounded-xs text-[13px] text-slate-700">
      <div className="font-bold text-slate-900 mb-1">Keterangan</div>
      <div>SET : Cadangan Disetujui</div>
    </div>
  </div>
);

/** Alamat: /admin/kelulusan/registrasi-ulang | Page: RegistrasiUlang.jsx | Bagian: Biodata pendaftar, tabel berkas daftar ulang, & tombol Simpan / Generate NIM */
export const RegistrasiUlangDetailSection = ({
  selectedPendaftar,
  berkasRows,
  canGenerateNim,
  onSaveRegistrasi,
  onGenerateNim,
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
              NIM
            </td>
            <td className="px-2 py-2.5 bg-white border-r border-slate-300 text-center text-slate-500">
              :
            </td>
            <td className="px-3.5 py-2.5 bg-white font-mono text-slate-800">
              {selectedPendaftar ? selectedPendaftar.nim : ''}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    {/* TABEL SYARAT BERKAS DAFTAR ULANG (5 KOLOM PERSIS GAMBAR SIAKAD) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[780px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-4 text-center border-r border-white w-[16%]">Syarat</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[16%]">Jumlah</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[20%]">Dokumen</th>
            <th className="py-2.5 px-4 text-center border-r border-white w-[24%]">Keterangan</th>
            <th className="py-2.5 px-4 text-center w-[24%]">Sesuai?</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {berkasRows.length > 0 ? (
            berkasRows.map((row) => (
              <tr key={row.id} className="bg-white hover:bg-slate-50/70">
                <td className="py-3 px-4 text-slate-800">{row.syarat}</td>
                <td className="py-3 px-4 text-center text-slate-700">{row.jumlah}</td>
                <td className="py-3 px-4 text-center text-[#00a65a]">{row.dokumen}</td>
                <td className="py-3 px-4 text-slate-700">{row.keterangan}</td>
                <td className="py-3 px-4 text-center text-slate-700">{row.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="py-3 text-center text-slate-600 bg-white">
                Tidak ada syarat berkas daftar ulang
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    {/* TOMBOL SIMPAN & GENERATE NIM */}
    {selectedPendaftar && (
      <div className="pt-1 sm:pl-[18%] flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSaveRegistrasi}
          className="w-full sm:w-[320px] h-[38px] bg-[#00a65a] hover:bg-[#008d4c] text-white rounded-sm text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          <span>Simpan</span>
        </button>

        {canGenerateNim && (
          <button
            type="button"
            onClick={onGenerateNim}
            className="w-full sm:w-[240px] h-[38px] bg-[#2c5fd5] hover:bg-[#1e4ec2] text-white rounded-sm text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-2xs cursor-pointer animate-fadeIn"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Generate NIM</span>
          </button>
        )}
      </div>
    )}
  </div>
);

/** Alamat: /admin/kelulusan/generate-mahasiswa | Page: GenerateMahasiswa.jsx | Bagian: Toolbar 4 aksi, tabel Generate Mahasiswa, & pagination */
export const GenerateMahasiswaTableSection = ({
  searchCategory,
  searchCategoryOptions,
  onSearchCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onResetSearch,
  onActionButtonClick,
  paginatedData,
  filteredTotal,
  startIndex,
  onRowGenerateNim,
  onRowGenerateMahasiswa,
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
            placeholder="Cari Kelulusan"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[195px] sm:w-[245px] placeholder-slate-400 focus:border-[#00a65a]"
          />
          <button
            type="submit"
            title="Cari Kelulusan"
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

      {/* 4 TOMBOL AKSI PERSIS GAMBAR SIAKAD */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onActionButtonClick('generate-nim')}
          title="Generate NIM"
          className="inline-flex items-center gap-1.5 bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✓</span>
          <span>NIM</span>
        </button>

        <button
          type="button"
          onClick={() => onActionButtonClick('generate-mahasiswa')}
          title="Generate Mahasiswa"
          className="inline-flex items-center gap-1.5 bg-[#00a65a] hover:bg-[#008d4c] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
          </svg>
          <span>Mahasiswa</span>
        </button>

        <button
          type="button"
          onClick={() => onActionButtonClick('batal-nim')}
          title="Batalkan NIM"
          className="inline-flex items-center gap-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <span>✕</span>
          <span>NIM</span>
        </button>

        <button
          type="button"
          onClick={() => onActionButtonClick('batal-mahasiswa')}
          title="Batalkan Mahasiswa"
          className="inline-flex items-center gap-1.5 bg-[#f15a4a] hover:bg-[#dd4b39] text-white px-3.5 h-[34px] rounded-sm text-[12.5px] font-semibold transition-colors shadow-2xs cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
          </svg>
          <span>Mahasiswa</span>
        </button>
      </div>
    </div>

    {/* TABEL GENERATE MAHASISWA (9 KOLOM) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[960px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[52px] text-center border-r border-white">No.</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[140px]">ID Pendaftar</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[165px]">Nama</th>
            <th className="py-2.5 px-2.5 text-center border-r border-white w-[55px]">L/P</th>
            <th className="py-2.5 px-4 text-center border-r border-white min-w-[190px]">Prodi Diterima</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[125px]">Daftar Ulang?</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[125px]">NIM</th>
            <th className="py-2.5 px-3 text-center border-r border-white w-[115px]">Mahasiswa?</th>
            <th className="py-2.5 px-3 text-center w-[90px]">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => (
              <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                <td className="py-2.5 px-3 text-center text-gray-700">{startIndex + idx + 1}</td>
                <td className="py-2.5 px-3 text-center font-mono text-gray-800">{row.idPendaftar}</td>
                <td className="py-2.5 px-4 text-gray-900 font-medium">{row.nama}</td>
                <td className="py-2.5 px-2.5 text-center text-gray-700">{row.lp}</td>
                <td className="py-2.5 px-4 text-gray-700">{row.prodiDiterima}</td>
                <td className="py-2.5 px-3 text-center">
                  {row.daftarUlang ? (
                    <span className="text-emerald-600 font-bold text-sm">✓</span>
                  ) : (
                    <span className="text-red-500 font-bold text-sm">✕</span>
                  )}
                </td>
                <td className="py-2.5 px-3 text-center font-mono text-gray-800">
                  {row.nim || '-'}
                </td>
                <td className="py-2.5 px-3 text-center">
                  {row.mahasiswa ? (
                    <span className="text-emerald-600 font-bold text-sm">✓</span>
                  ) : (
                    <span className="text-red-500 font-bold text-sm">✕</span>
                  )}
                </td>
                <td className="py-2.5 px-3 text-center">
                  <div className="inline-flex items-center justify-center gap-1">
                    <button
                      type="button"
                      onClick={() => onRowGenerateNim(row)}
                      title={row.nim ? 'Batalkan NIM' : 'Generate NIM'}
                      className={`w-7 h-7 rounded-[3px] text-white inline-flex items-center justify-center cursor-pointer transition-colors ${
                        row.nim
                          ? 'bg-[#f39c12] hover:bg-[#e08e0b]'
                          : 'bg-[#00c0ef] hover:bg-[#00acd6]'
                      }`}
                    >
                      {row.nim ? '✕' : '✓'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRowGenerateMahasiswa(row)}
                      title={row.mahasiswa ? 'Batalkan Mahasiswa' : 'Generate Mahasiswa'}
                      className={`w-7 h-7 rounded-[3px] text-white inline-flex items-center justify-center cursor-pointer transition-colors ${
                        row.mahasiswa
                          ? 'bg-[#f15a4a] hover:bg-[#dd4b39]'
                          : 'bg-[#00a65a] hover:bg-[#008d4c]'
                      }`}
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))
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
        Hal {filteredTotal === 0 ? '0/0' : `${safePage}/${totalPages}`} ({filteredTotal} data, 0.0602 detik)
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

/** Alamat: /admin/kelulusan/pembatalan-nim | Page: PembatalanNim.jsx | Bagian: Toolbar pencarian, tabel Daftar Batal NIM (4 kolom), & pagination */
export const PembatalanNimTableSection = ({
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
          placeholder="Cari Daftar Batal Nim"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          className="h-full border border-slate-300 rounded-l-sm px-3 text-[13px] text-slate-700 bg-white outline-none w-[195px] sm:w-[225px] placeholder-slate-400 focus:border-[#00a65a]"
        />
        <button
          type="submit"
          title="Cari Daftar Batal Nim"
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

    {/* TABEL DAFTAR BATAL NIM (4 KOLOM PERSIS GAMBAR SIAKAD) */}
    <div className="overflow-x-auto border-b-2 border-[#004b87]">
      <table className="w-full text-left text-[13px] border-collapse min-w-[580px]">
        <thead>
          <tr className="bg-[#004b87] text-white font-semibold">
            <th className="py-2.5 px-3 w-[16%] text-center border-r border-white">No.</th>
            <th className="py-2.5 px-4 w-[52%] text-center border-r border-white">Program Studi</th>
            <th className="py-2.5 px-4 w-[22%] text-center border-r border-white">NIM</th>
            <th className="py-2.5 px-3 w-[10%] text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, idx) => (
              <tr key={row.id} className="bg-[#f9fafb] hover:bg-gray-50 transition-colors">
                <td className="py-2.5 px-3 text-center text-gray-700">{startIndex + idx + 1}</td>
                <td className="py-2.5 px-4 text-gray-800">{row.programStudi}</td>
                <td className="py-2.5 px-4 text-center font-mono text-gray-800">{row.nim}</td>
                <td className="py-2.5 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => onDeleteRow(row)}
                    title="Hapus Data Batal NIM"
                    className="w-7 h-7 rounded-[3px] bg-[#dd4b39] hover:bg-[#c23321] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))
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
    <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-1">
      <div className="bg-[#eef5fb] px-3 py-1.5 rounded-xs text-[12.5px] text-slate-600 min-w-[230px]">
        Hal {safePage}/{totalPages} ({filteredTotal} data, 0.0079 detik)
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


