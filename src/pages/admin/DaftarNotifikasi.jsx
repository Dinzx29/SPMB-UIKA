import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { basePendaftarList } from '../../data/pendaftarData';

/** Alamat: /admin/daftar-notifikasi | Alias SIAKAD: /admin/daftar_notifikasi | Komponen UI: Halaman Daftar Notifikasi SIAKAD */

const READ_NOTIF_STORAGE_KEY = 'spmb_uika_read_notif_ids_v1';
const ITEMS_PER_PAGE = 10;

const DATE_BUCKETS = [
  '6 Desember 2026',
  '5 Desember 2026',
  '25 November 2026',
  '24 November 2026',
  '20 November 2026',
  '18 November 2026',
  '12 November 2026',
  '8 November 2026',
  '3 November 2026',
  '28 Oktober 2026',
  '21 Oktober 2026',
  '14 Oktober 2026',
];

const TIME_SLOTS = [
  '08:02',
  '20:18',
  '16:08',
  '12:17',
  '11:57',
  '19:22',
  '15:06',
  '14:35',
  '10:44',
  '09:15',
];

const parsePendaftarMeta = (item) => {
  const [periode = '2026 Ganjil', gelombang = 'Gelombang 1'] = (item.jalur || '').split(' - ');
  const jalurName = (item.ketJalur || 'SELEKSI MANDIRI').split(' - ')[0] || 'SELEKSI MANDIRI';
  return {
    periode: periode.trim(),
    gelombang: gelombang.trim(),
    jalur: jalurName.trim(),
  };
};

// Bangun daftar notifikasi dari seluruh data dummy basePendaftarList (tanpa membuat profil fiktif)
const ALL_NOTIFICATIONS = (() => {
  const periodOrder = [
    '2026 Ganjil',
    '2026 Genap',
    '2025 Ganjil',
    '2025 Genap',
    '2024 Ganjil',
    '2024 Genap',
  ];
  const unreadQuotaByPeriod = {
    '2026 Ganjil': 89,
    '2025 Ganjil': 14,
    '2026 Genap': 10,
    '2025 Genap': 0,
    '2024 Ganjil': 2,
    '2024 Genap': 0,
  };
  const unreadUsed = {};

  return basePendaftarList.map((item, idx) => {
    const { periode, gelombang, jalur } = parsePendaftarMeta(item);
    const used = unreadUsed[periode] || 0;
    const quota = unreadQuotaByPeriod[periode] ?? 0;
    const isInitiallyUnread = used < quota;
    if (isInitiallyUnread) unreadUsed[periode] = used + 1;

    const isPengumpulan = idx === 0 || idx % 4 === 0;
    const actionLabel = isPengumpulan ? 'Pengumpulan Data' : 'Perbaikan Data';
    const actionHint = isPengumpulan
      ? 'Segera lakukan verifikasi data pendaftar!'
      : 'Segera lakukan pengecekan data pendaftar!';

    // Urutkan tanggal masuk akal: item pertama di 6 Desember 2026, berikutnya di 5 Desember 2026, dst.
    const dateIdx =
      idx === 0
        ? 0
        : idx <= 4
          ? 1
          : Math.min(DATE_BUCKETS.length - 1, 2 + Math.floor((idx - 5) / 8));
    const periodRank = periodOrder.indexOf(periode);

    return {
      id: `notif-${item.id}`,
      pendaftar: item,
      nama: item.nama,
      inisial: item.inisial || (item.nama || 'PN').slice(0, 2).toUpperCase(),
      warna: item.warna || 'bg-sky-700',
      periode,
      gelombang,
      jalur,
      jalurSubtitle: `${jalur} - ${gelombang}`,
      actionLabel,
      actionHint,
      dateLabel: DATE_BUCKETS[dateIdx],
      timeLabel: TIME_SLOTS[idx % TIME_SLOTS.length],
      isInitiallyUnread,
      periodRank: periodRank === -1 ? 99 : periodRank,
      orderIndex: idx,
    };
  });
})();

const loadReadIds = () => {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(READ_NOTIF_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return new Set(parsed);
  } catch {
    // Gunakan default jika storage tidak dapat dibaca
  }
  return new Set();
};

const saveReadIds = (idSet) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(READ_NOTIF_STORAGE_KEY, JSON.stringify(Array.from(idSet)));
  } catch {
    // Abaikan jika storage penuh
  }
};

const DaftarNotifikasi = () => {
  const navigate = useNavigate();
  const [readIds, setReadIds] = useState(() => loadReadIds());
  const [selectedPeriode, setSelectedPeriode] = useState('ALL');
  const [selectedJalur, setSelectedJalur] = useState('ALL');
  const [expandedPeriodes, setExpandedPeriodes] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const isUnread = (notif) => notif.isInitiallyUnread && !readIds.has(notif.id);

  // Hitung daftar periode & jalur + jumlah notifikasi baru per periode/jalur
  const periodeGroups = useMemo(() => {
    const order = [
      '2025 Ganjil',
      '2026 Ganjil',
      '2025 Genap',
      '2026 Genap',
      '2024 Ganjil',
      '2024 Genap',
    ];
    const map = new Map();
    ALL_NOTIFICATIONS.forEach((n) => {
      const grp = map.get(n.periode) || {
        periode: n.periode,
        total: 0,
        unread: 0,
        jalurs: new Map(),
      };
      grp.total += 1;
      const unreadFlag = n.isInitiallyUnread && !readIds.has(n.id);
      if (unreadFlag) grp.unread += 1;

      const jCur = grp.jalurs.get(n.jalur) || { jalur: n.jalur, total: 0, unread: 0 };
      jCur.total += 1;
      if (unreadFlag) jCur.unread += 1;
      grp.jalurs.set(n.jalur, jCur);

      map.set(n.periode, grp);
    });

    return Array.from(map.values())
      .map((g) => ({
        ...g,
        jalurs: Array.from(g.jalurs.values()).sort(
          (a, b) => b.unread - a.unread || b.total - a.total
        ),
      }))
      .sort((a, b) => {
        const ia = order.indexOf(a.periode);
        const ib = order.indexOf(b.periode);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return b.periode.localeCompare(a.periode);
      });
  }, [readIds]);

  const totalAllUnread = useMemo(
    () => ALL_NOTIFICATIONS.filter((n) => n.isInitiallyUnread && !readIds.has(n.id)).length,
    [readIds]
  );

  const filteredNotifications = useMemo(() => {
    return ALL_NOTIFICATIONS.filter((n) => {
      if (selectedPeriode !== 'ALL' && n.periode !== selectedPeriode) return false;
      if (selectedJalur !== 'ALL' && n.jalur !== selectedJalur) return false;
      return true;
    });
  }, [selectedPeriode, selectedJalur]);

  const filteredUnreadCount = useMemo(
    () => filteredNotifications.filter((n) => n.isInitiallyUnread && !readIds.has(n.id)).length,
    [filteredNotifications, readIds]
  );

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pagedNotifications = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredNotifications.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredNotifications, safePage]);

  // Kelompokkan item pada halaman aktif berdasarkan tanggal (persis tampilan SIAKAD)
  const groupedByDate = useMemo(() => {
    const groups = [];
    let lastDate = null;
    pagedNotifications.forEach((item) => {
      if (item.dateLabel !== lastDate) {
        groups.push({ dateLabel: item.dateLabel, items: [item] });
        lastDate = item.dateLabel;
      } else {
        groups[groups.length - 1].items.push(item);
      }
    });
    return groups;
  }, [pagedNotifications]);

  const handleMarkAllRead = () => {
    const next = new Set(readIds);
    filteredNotifications.forEach((n) => {
      if (n.isInitiallyUnread) next.add(n.id);
    });
    setReadIds(next);
    saveReadIds(next);
  };

  const handleClickNotification = (notif) => {
    if (notif.isInitiallyUnread && !readIds.has(notif.id)) {
      const next = new Set(readIds);
      next.add(notif.id);
      setReadIds(next);
      saveReadIds(next);
    }
    navigate('/admin/seleksi/kelengkapan-syarat', {
      state: {
        pendaftarId: notif.pendaftar.id,
        pendaftarKode: notif.pendaftar.kode,
        pendaftarNama: notif.pendaftar.nama,
      },
    });
  };

  const handleSelectAll = () => {
    setSelectedPeriode('ALL');
    setSelectedJalur('ALL');
    setCurrentPage(1);
  };

  const handleTogglePeriode = (periode) => {
    setSelectedPeriode(periode);
    setSelectedJalur('ALL');
    setCurrentPage(1);
    setExpandedPeriodes((prev) => ({
      ...prev,
      [periode]: !prev[periode],
    }));
  };

  const handleSelectJalur = (periode, jalur) => {
    setSelectedPeriode(periode);
    setSelectedJalur(jalur);
    setCurrentPage(1);
  };

  const visiblePageNumbers = useMemo(() => {
    const maxButtons = 4;
    let start = Math.max(1, safePage - 1);
    let end = Math.min(totalPages, start + maxButtons - 1);
    if (end - start + 1 < maxButtons) {
      start = Math.max(1, end - maxButtons + 1);
    }
    const nums = [];
    for (let i = start; i <= end; i += 1) nums.push(i);
    return nums;
  }, [safePage, totalPages]);

  return (
    <div className="w-full bg-[#f4f6f9] min-h-screen pb-16 font-sans text-slate-800 animate-fadeIn">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-5">
        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-[12.5px] text-slate-500 mb-2">
          <Link
            to="/admin/dashboard"
            className="text-slate-500 hover:text-[#004b87] transition-colors inline-flex items-center"
            title="Dashboard"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
              <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
            </svg>
          </Link>
          <span className="text-slate-400">›</span>
          <span className="text-slate-600 font-medium">Daftar Notifikasi</span>
        </div>

        <h1 className="text-[22px] font-bold text-slate-900 tracking-tight mb-5">
          Daftar Notifikasi
        </h1>

        {/* KARTU UTAMA 2 KOLOM PERSIS SIAKAD */}
        <div className="bg-white rounded-md border border-slate-200 shadow-2xs grid grid-cols-1 lg:grid-cols-[315px_minmax(0,1fr)] lg:divide-x divide-slate-200 overflow-hidden">
          {/* KOLOM KIRI: FILTER NOTIFIKASI */}
          <aside className="p-5 border-b lg:border-b-0 border-slate-200 bg-white">
            <h2 className="text-[15px] font-bold text-slate-900 mb-5">Filter Notifikasi</h2>

            <div className="space-y-3">
              {/* SEMUA NOTIFIKASI */}
              <button
                type="button"
                onClick={handleSelectAll}
                className={`w-full flex items-center justify-between gap-2 px-4 py-3.5 rounded-md border text-[13.5px] font-semibold transition-all cursor-pointer ${
                  selectedPeriode === 'ALL'
                    ? 'bg-[#004b87] text-white border-[#004b87] shadow-xs'
                    : 'bg-[#f8f9fa] text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Semua Notifikasi</span>
                </span>
                {totalAllUnread > 0 && (
                  <span
                    className={`px-2.5 py-0.5 rounded-sm text-[11.5px] font-bold tabular-nums ${
                      selectedPeriode === 'ALL'
                        ? 'bg-white text-[#004b87]'
                        : 'bg-[#6c7a89] text-white'
                    }`}
                  >
                    {totalAllUnread} Baru
                  </span>
                )}
              </button>

              {/* DAFTAR PERIODE ACCORDION */}
              {periodeGroups.map((grp) => {
                const isPeriodeActive = selectedPeriode === grp.periode;
                const isExpanded = Boolean(expandedPeriodes[grp.periode]);
                return (
                  <div
                    key={grp.periode}
                    className={`rounded-md border transition-colors overflow-hidden ${
                      isPeriodeActive
                        ? 'border-[#004b87]/50 bg-[#f0f6fc]'
                        : 'border-slate-200 bg-[#f8f9fa]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleTogglePeriode(grp.periode)}
                      className="w-full flex items-center justify-between gap-2 px-4 py-3.5 text-[13.5px] font-medium text-slate-700 hover:bg-slate-100/70 transition-colors cursor-pointer"
                    >
                      <span className={isPeriodeActive ? 'font-bold text-[#004b87]' : ''}>
                        {grp.periode}
                      </span>
                      <span className="inline-flex items-center gap-2 shrink-0">
                        {grp.unread > 0 && (
                          <span className="px-2.5 py-0.5 rounded-sm bg-[#6c7a89] text-white text-[11px] font-bold tabular-nums">
                            {grp.unread} Baru
                          </span>
                        )}
                        <svg
                          className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-slate-200 bg-white divide-y divide-slate-100">
                        {grp.jalurs.map((j) => {
                          const isJalurActive =
                            selectedPeriode === grp.periode && selectedJalur === j.jalur;
                          return (
                            <button
                              key={`${grp.periode}-${j.jalur}`}
                              type="button"
                              onClick={() => handleSelectJalur(grp.periode, j.jalur)}
                              className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-[12.5px] transition-colors cursor-pointer ${
                                isJalurActive
                                  ? 'bg-[#e6f0fa] text-[#004b87] font-semibold'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <span className="truncate">{j.jalur}</span>
                              {j.unread > 0 && (
                                <span className="px-2 py-0.5 rounded-sm bg-slate-200 text-slate-700 text-[10.5px] font-bold shrink-0 tabular-nums">
                                  {j.unread}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          {/* KOLOM KANAN: DAFTAR NOTIFIKASI */}
          <section className="flex flex-col justify-between min-w-0">
            <div>
              {/* HEADER KANAN */}
              <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[15px] font-bold text-slate-900">Notifikasi</h2>
                  {filteredUnreadCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-sm bg-[#004b87] text-white text-[11.5px] font-bold tabular-nums">
                      {filteredUnreadCount} Baru
                    </span>
                  )}
                  {selectedPeriode !== 'ALL' && (
                    <span className="text-[12px] text-slate-500">
                      · {selectedPeriode}
                      {selectedJalur !== 'ALL' ? ` · ${selectedJalur}` : ''}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  disabled={filteredUnreadCount === 0}
                  className="text-[13px] font-semibold text-[#004b87] hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer disabled:cursor-default"
                >
                  Tandai Sudah Baca
                </button>
              </div>

              {/* LIST NOTIFIKASI TERKELOMPOK PER TANGGAL */}
              {groupedByDate.length === 0 ? (
                <div className="py-16 text-center text-[13.5px] text-slate-500">
                  Tidak ada data notifikasi untuk filter yang dipilih.
                </div>
              ) : (
                <div>
                  {groupedByDate.map((group) => (
                    <div key={group.dateLabel}>
                      <div className="px-5 py-3 bg-white border-b border-slate-100 text-[13px] font-bold text-slate-900">
                        {group.dateLabel}
                      </div>
                      <div className="divide-y divide-slate-200/70">
                        {group.items.map((item) => {
                          const unread = isUnread(item);
                          return (
                            <div
                              key={item.id}
                              onClick={() => handleClickNotification(item)}
                              className={`px-5 py-4 flex items-start gap-3.5 transition-colors cursor-pointer ${
                                unread
                                  ? 'bg-[#eff3f8] hover:bg-[#e5ecf5]'
                                  : 'bg-white hover:bg-slate-50'
                              }`}
                            >
                              {/* AVATAR DUMMY PENDAFTAR KONSISTEN + DOT ORANYE UNREAD */}
                              <div className="relative shrink-0 mt-0.5">
                                <div
                                  className={`w-10 h-10 rounded-full ${item.warna} text-white flex items-center justify-center font-semibold text-[13px] shadow-2xs`}
                                >
                                  {item.inisial}
                                </div>
                                {unread && (
                                  <span
                                    title="Belum dibaca"
                                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#f59e0b] ring-2 ring-white"
                                  />
                                )}
                              </div>

                              {/* KONTEN NOTIFIKASI */}
                              <div className="min-w-0 flex-1">
                                <div className="text-[12.5px] text-slate-500 leading-snug">
                                  {item.jalurSubtitle}
                                </div>
                                <p className="text-[13.5px] text-slate-700 leading-snug mt-1">
                                  <strong className="font-bold text-slate-900 uppercase">
                                    {item.nama}
                                  </strong>{' '}
                                  telah melakukan{' '}
                                  <strong className="font-bold text-[#004b87]">
                                    {item.actionLabel}
                                  </strong>
                                  . {item.actionHint}
                                </p>
                                <div className="text-[12px] text-slate-500 mt-2 tabular-nums">
                                  {item.timeLabel}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FOOTER PAGINATION PERSIS GAMBAR 4 SIAKAD */}
            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-[13px] text-slate-600">
                Menampilkan{' '}
                <strong className="font-bold text-slate-900 tabular-nums">
                  {pagedNotifications.length}
                </strong>{' '}
                dari{' '}
                <strong className="font-bold text-slate-900 tabular-nums">
                  {filteredNotifications.length}
                </strong>{' '}
                data notifikasi
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-1">
                  {safePage > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCurrentPage(1)}
                        title="Halaman Pertama"
                        className="w-8 h-8 rounded-md text-slate-600 hover:bg-slate-100 flex items-center justify-center text-[13px] cursor-pointer"
                      >
                        «
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        title="Sebelumnya"
                        className="w-8 h-8 rounded-md text-slate-600 hover:bg-slate-100 flex items-center justify-center text-[13px] cursor-pointer"
                      >
                        ‹
                      </button>
                    </>
                  )}

                  {visiblePageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCurrentPage(num)}
                      className={`w-8 h-8 rounded-md text-[13px] font-medium flex items-center justify-center transition-colors cursor-pointer tabular-nums ${
                        num === safePage
                          ? 'bg-[#004b87] text-white font-semibold shadow-2xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {num}
                    </button>
                  ))}

                  {safePage < totalPages && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        title="Berikutnya"
                        className="w-8 h-8 rounded-md text-slate-600 hover:bg-slate-100 flex items-center justify-center text-[13px] cursor-pointer"
                      >
                        ›
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentPage(totalPages)}
                        title="Halaman Terakhir"
                        className="w-8 h-8 rounded-md text-slate-600 hover:bg-slate-100 flex items-center justify-center text-[13px] cursor-pointer"
                      >
                        »
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DaftarNotifikasi;

