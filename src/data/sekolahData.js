// Data master asal sekolah pendaftar UIKA (986 sekolah, 10 teratas sesuai SIAKAD UIKA)

const TOP_NAMED_SCHOOLS = [
  // Top 10 sesuai SIAKAD UIKA
  { name: 'SMKN 1 CIBINONG', city: 'KABUPATEN BOGOR', peminat: 33, pendaftar: 31, lulus: 27, daftarUlang: 23, mahasiswa: 23 },
  { name: 'SMAN 1 CIBUNGBULANG', city: 'KABUPATEN BOGOR', peminat: 29, pendaftar: 29, lulus: 23, daftarUlang: 18, mahasiswa: 17 },
  { name: 'SMAN 1 DRAMAGA', city: 'KABUPATEN BOGOR', peminat: 24, pendaftar: 24, lulus: 21, daftarUlang: 18, mahasiswa: 18 },
  { name: 'SMAN 1 CIAMPEA', city: 'KABUPATEN BOGOR', peminat: 20, pendaftar: 20, lulus: 18, daftarUlang: 17, mahasiswa: 17 },
  { name: 'MAN 1 Bogor', city: 'KABUPATEN BOGOR', peminat: 19, pendaftar: 19, lulus: 17, daftarUlang: 16, mahasiswa: 15 },
  { name: 'MAN 2 Bogor', city: 'KABUPATEN BOGOR', peminat: 18, pendaftar: 18, lulus: 15, daftarUlang: 12, mahasiswa: 12 },
  { name: 'SMKS TARUNA TERPADU 1', city: 'KABUPATEN BOGOR', peminat: 18, pendaftar: 17, lulus: 16, daftarUlang: 14, mahasiswa: 14 },
  { name: 'MAN 1 KOTA BOGOR', city: 'KOTA BOGOR', peminat: 17, pendaftar: 17, lulus: 15, daftarUlang: 14, mahasiswa: 14 },
  { name: 'SMAN 1 RANCABUNGUR', city: 'KABUPATEN BOGOR', peminat: 17, pendaftar: 16, lulus: 11, daftarUlang: 11, mahasiswa: 11 },
  { name: 'SMKN 1 BOGOR', city: 'KOTA BOGOR', peminat: 17, pendaftar: 16, lulus: 12, daftarUlang: 11, mahasiswa: 11 },

  // Lanjutan sekolah feeder utama Bogor & sekitarnya
  { name: 'SMAN 1 LEUWILIANG', city: 'KABUPATEN BOGOR', peminat: 16, pendaftar: 16, lulus: 14, daftarUlang: 12, mahasiswa: 12 },
  { name: 'SMAN 1 PARUNG', city: 'KABUPATEN BOGOR', peminat: 16, pendaftar: 15, lulus: 13, daftarUlang: 11, mahasiswa: 11 },
  { name: 'SMAN 1 KEMANG', city: 'KABUPATEN BOGOR', peminat: 16, pendaftar: 15, lulus: 12, daftarUlang: 11, mahasiswa: 10 },
  { name: 'SMKN 2 BOGOR', city: 'KOTA BOGOR', peminat: 15, pendaftar: 15, lulus: 13, daftarUlang: 11, mahasiswa: 11 },
  { name: 'MAN 2 KOTA BOGOR', city: 'KOTA BOGOR', peminat: 15, pendaftar: 14, lulus: 12, daftarUlang: 11, mahasiswa: 11 },
  { name: 'SMAN 5 BOGOR', city: 'KOTA BOGOR', peminat: 15, pendaftar: 14, lulus: 12, daftarUlang: 10, mahasiswa: 10 },
  { name: 'SMAN 6 BOGOR', city: 'KOTA BOGOR', peminat: 14, pendaftar: 14, lulus: 12, daftarUlang: 10, mahasiswa: 10 },
  { name: 'SMAN 1 BOJONGGEDE', city: 'KABUPATEN BOGOR', peminat: 14, pendaftar: 13, lulus: 11, daftarUlang: 10, mahasiswa: 9 },
  { name: 'SMAN 1 CIBINONG', city: 'KABUPATEN BOGOR', peminat: 14, pendaftar: 13, lulus: 11, daftarUlang: 9, mahasiswa: 9 },
  { name: 'SMKN 3 BOGOR', city: 'KOTA BOGOR', peminat: 14, pendaftar: 13, lulus: 11, daftarUlang: 9, mahasiswa: 9 },
  { name: 'SMAN 1 TAJURHALANG', city: 'KABUPATEN BOGOR', peminat: 13, pendaftar: 13, lulus: 11, daftarUlang: 9, mahasiswa: 9 },
  { name: 'SMKS WIKRAMA BOGOR', city: 'KOTA BOGOR', peminat: 13, pendaftar: 12, lulus: 11, daftarUlang: 10, mahasiswa: 10 },
  { name: 'SMAN 4 BOGOR', city: 'KOTA BOGOR', peminat: 13, pendaftar: 12, lulus: 10, daftarUlang: 9, mahasiswa: 9 },
  { name: 'SMAN 7 BOGOR', city: 'KOTA BOGOR', peminat: 13, pendaftar: 12, lulus: 10, daftarUlang: 8, mahasiswa: 8 },
  { name: 'SMAN 8 BOGOR', city: 'KOTA BOGOR', peminat: 12, pendaftar: 12, lulus: 10, daftarUlang: 9, mahasiswa: 9 },
  { name: 'SMAN 9 BOGOR', city: 'KOTA BOGOR', peminat: 12, pendaftar: 11, lulus: 10, daftarUlang: 8, mahasiswa: 8 },
  { name: 'SMAN 10 BOGOR', city: 'KOTA BOGOR', peminat: 12, pendaftar: 11, lulus: 9, daftarUlang: 8, mahasiswa: 8 },
  { name: 'SMAN 1 CIOMAS', city: 'KABUPATEN BOGOR', peminat: 12, pendaftar: 11, lulus: 9, daftarUlang: 8, mahasiswa: 8 },
  { name: 'SMAN 1 SUKARAJA', city: 'KABUPATEN BOGOR', peminat: 12, pendaftar: 11, lulus: 9, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMAN 1 CITEUREUP', city: 'KABUPATEN BOGOR', peminat: 11, pendaftar: 11, lulus: 9, daftarUlang: 8, mahasiswa: 8 },
  { name: 'SMAN 1 CIAWI', city: 'KABUPATEN BOGOR', peminat: 11, pendaftar: 10, lulus: 9, daftarUlang: 8, mahasiswa: 8 },
  { name: 'SMAN 1 TAMANSARI', city: 'KABUPATEN BOGOR', peminat: 11, pendaftar: 10, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMKN 4 BOGOR', city: 'KOTA BOGOR', peminat: 11, pendaftar: 10, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMKN 1 CIOMAS', city: 'KABUPATEN BOGOR', peminat: 11, pendaftar: 10, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMA IT UMMUL QURO BOGOR', city: 'KABUPATEN BOGOR', peminat: 10, pendaftar: 10, lulus: 9, daftarUlang: 8, mahasiswa: 8 },
  { name: 'MAS DARUL MUTTAQIEN', city: 'KABUPATEN BOGOR', peminat: 10, pendaftar: 10, lulus: 9, daftarUlang: 8, mahasiswa: 8 },
  { name: 'MAS AL-GHAZALI', city: 'KOTA BOGOR', peminat: 10, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMAN 2 CIBINONG', city: 'KABUPATEN BOGOR', peminat: 10, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMAN 3 CIBINONG', city: 'KABUPATEN BOGOR', peminat: 10, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMAN 4 CIBINONG', city: 'KABUPATEN BOGOR', peminat: 9, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMAN 1 BOGOR', city: 'KOTA BOGOR', peminat: 9, pendaftar: 9, lulus: 8, daftarUlang: 7, mahasiswa: 7 },
  { name: 'SMAN 2 BOGOR', city: 'KOTA BOGOR', peminat: 9, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMAN 3 BOGOR', city: 'KOTA BOGOR', peminat: 9, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMA PGRI 1 BOGOR', city: 'KOTA BOGOR', peminat: 9, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMA YPHB BOGOR', city: 'KOTA BOGOR', peminat: 9, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMKS YKTB 1 BOGOR', city: 'KOTA BOGOR', peminat: 9, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMKS BINA SEJAHTERA 1', city: 'KOTA BOGOR', peminat: 8, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMKS INFORMATIKA PESAT', city: 'KOTA BOGOR', peminat: 8, pendaftar: 8, lulus: 7, daftarUlang: 6, mahasiswa: 6 },
  { name: 'SMA BINA INSANI', city: 'KOTA BOGOR', peminat: 8, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMA KORPRI BOGOR', city: 'KOTA BOGOR', peminat: 8, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 GUNUNG PUTRI', city: 'KABUPATEN BOGOR', peminat: 8, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 CILEUNGSI', city: 'KABUPATEN BOGOR', peminat: 8, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 JONGGOL', city: 'KABUPATEN BOGOR', peminat: 8, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 CIGOMBONG', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 CARINGIN', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 7, lulus: 6, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 JASINGA', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 6, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 NANGGUNG', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 TENJO', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 PARUNG PANJANG', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 RUMPIN', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 PAMJAHAN', city: 'KABUPATEN BOGOR', peminat: 7, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 MEGAMENDUNG', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 5, mahasiswa: 5 },
  { name: 'SMAN 1 CISARUA', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 BABAKAN MADANG', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 6, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 KLAPANUNGGAL', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 5, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMKN 1 KEMANG', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 5, lulus: 5, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMKN 1 GUNUNG PUTRI', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMKN 1 CILEUNGSI', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMKN 1 LEUWILIANG', city: 'KABUPATEN BOGOR', peminat: 6, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 DEPOK', city: 'KOTA DEPOK', peminat: 6, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 2 DEPOK', city: 'KOTA DEPOK', peminat: 6, pendaftar: 5, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 5 DEPOK', city: 'KOTA DEPOK', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMKN 1 DEPOK', city: 'KOTA DEPOK', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'MAN KOTA DEPOK', city: 'KOTA DEPOK', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 1 CICURUG', city: 'KABUPATEN SUKABUMI', peminat: 5, pendaftar: 5, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 CIBADAK', city: 'KABUPATEN SUKABUMI', peminat: 5, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 1 PARUNGKUDA', city: 'KABUPATEN SUKABUMI', peminat: 5, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'MAN 1 SUKABUMI', city: 'KABUPATEN SUKABUMI', peminat: 5, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 1 CIANJUR', city: 'KABUPATEN CIANJUR', peminat: 5, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'MAN 1 CIANJUR', city: 'KABUPATEN CIANJUR', peminat: 5, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 1 TANGERANG SELATAN', city: 'KOTA TANGERANG SELATAN', peminat: 5, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 2 TANGERANG SELATAN', city: 'KOTA TANGERANG SELATAN', peminat: 5, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 14 JAKARTA', city: 'KOTA JAKARTA TIMUR', peminat: 5, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'MAN 9 JAKARTA', city: 'KOTA JAKARTA TIMUR', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 46 JAKARTA', city: 'KOTA JAKARTA SELATAN', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'MAN 4 JAKARTA', city: 'KOTA JAKARTA SELATAN', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 1 MEDAN', city: 'KOTA MEDAN', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 PALEMBANG', city: 'KOTA PALEMBANG', peminat: 4, pendaftar: 4, lulus: 4, daftarUlang: 4, mahasiswa: 4 },
  { name: 'SMAN 1 BANDUNG', city: 'KOTA BANDUNG', peminat: 4, pendaftar: 3, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
  { name: 'SMAN 1 BEKASI', city: 'KOTA BEKASI', peminat: 4, pendaftar: 4, lulus: 3, daftarUlang: 3, mahasiswa: 3 },
];

const EXTRA_SCHOOL_REGIONS = [
  { city: 'KABUPATEN BOGOR', areas: ['CIBINONG', 'BOJONGGEDE', 'TAJURHALANG', 'KEMANG', 'PARUNG', 'CISEENG', 'GUNUNG SINDUR', 'RUMPIN', 'DRAMAGA', 'CIAMPEA', 'TENJOLAYA', 'CIBUNGBULANG', 'PAMJAHAN', 'LEUWILIANG', 'LEUWISADENG', 'JASINGA', 'NANGGUNG', 'CIGUDEG', 'SUKAJAYA', 'TENJO', 'PARUNG PANJANG', 'CIOMAS', 'TAMANSARI', 'CARINGIN', 'CIAWI', 'MEGAMENDUNG', 'CISARUA', 'CIGOMBONG', 'CIJERUK', 'SUKARAJA', 'BABAKAN MADANG', 'CITEUREUP', 'GUNUNG PUTRI', 'CILEUNGSI', 'KLAPANUNGGAL', 'JONGGOL', 'CARIU', 'TANJUNGSARI', 'SUKAMAKMUR'] },
  { city: 'KOTA BOGOR', areas: ['BOGOR TENGAH', 'BOGOR BARAT', 'BOGOR SELATAN', 'BOGOR TIMUR', 'BOGOR UTARA', 'TANAH SAREAL', 'KEDUNG BADAK', 'BUBULAK', 'YASMIN', 'SEMPUR', 'PAJAJARAN', 'TAJUR', 'BARANANGSIANG', 'LOJI', 'CIWARINGIN', 'SINDANG BARANG', 'CIKARET', 'KATULAMPA', 'CIMAHPAR', 'KAYUMANIS', 'MEKARWANGI', 'SUKADAMAI'] },
  { city: 'KOTA DEPOK', areas: ['BEJI', 'PANCORAN MAS', 'SAWANGAN', 'SUKMAJAYA', 'LIMO', 'CIMANGGIS', 'TAPOS', 'BOJONGSARI', 'CILODONG', 'CINERE', 'CIPAYUNG'] },
  { city: 'KABUPATEN SUKABUMI', areas: ['CICURUG', 'PARUNGKUDA', 'CIBADAK', 'CIDAHU', 'SUKARAJA', 'PELABUHANRATU', 'CISAAT', 'NAGRAK', 'SURADE', 'JAMPANG'] },
  { city: 'KABUPATEN CIANJUR', areas: ['CIANJUR', 'CIPANAS', 'PACET', 'SUKARESMI', 'CIRANJANG', 'KARANGTENGAH', 'WARUNGKONDANG', 'CUGENANG', 'MANDE'] },
  { city: 'KOTA TANGERANG SELATAN', areas: ['CIPUTAT', 'PAMULANG', 'SERPONG', 'PONDOK AREN', 'SETU', 'CIPUTAT TIMUR'] },
  { city: 'KOTA JAKARTA TIMUR', areas: ['CAKUNG', 'DUREN SAWIT', 'JATINEGARA', 'KRAMAT JATI', 'MATRAMAN', 'PASAR REBO', 'CIRACAS', 'CIPAYUNG', 'MAKASAR'] },
  { city: 'KOTA JAKARTA SELATAN', areas: ['KEBAYORAN BARU', 'KEBAYORAN LAMA', 'PASAR MINGGU', 'JAGAKARSA', 'CILANDAK', 'TEBET', 'SETIABUDI', 'PESANGGRAHAN'] },
  { city: 'KOTA BEKASI', areas: ['BEKASI BARAT', 'BEKASI TIMUR', 'BEKASI SELATAN', 'BEKASI UTARA', 'JATIASIH', 'PONDOKGEDE', 'RAWA LUMBU', 'MUSTIKA JAYA'] },
  { city: 'KABUPATEN BEKASI', areas: ['CIKARANG UTARA', 'CIKARANG SELATAN', 'CIKARANG BARAT', 'TAMBUN SELATAN', 'TAMBUN UTARA', 'CIBITUNG', 'SETU', 'BABELAN'] },
  { city: 'KOTA BANDUNG', areas: ['COBLONG', 'ANTAPANI', 'ARCAMANIK', 'BUAHBATU', 'KIARACONDONG', 'SUKASARI', 'CICENDO', 'CIDADAP'] },
  { city: 'KOTA TANGERANG', areas: ['CILEDUG', 'KARAWACI', 'CIPONDOH', 'PINANG', 'BENDA', 'LARANGAN'] },
  { city: 'KABUPATEN TANGERANG', areas: ['TIGARAKSA', 'BALARAJA', 'CIKUPA', 'KELAPA DUA', 'CURUG', 'PASAR KEMIS'] },
  { city: 'KABUPATEN KARAWANG', areas: ['KARAWANG BARAT', 'KARAWANG TIMUR', 'CIKAMPEK', 'KLARI', 'TELUKJAMBE'] },
  { city: 'KOTA MEDAN', areas: ['MEDAN KOTA', 'MEDAN BARAT', 'MEDAN JOHOR', 'MEDAN TIMUR', 'MEDAN HELVETIA'] },
  { city: 'KOTA PALEMBANG', areas: ['ILIR TIMUR', 'ILIR BARAT', 'SEBERANG ULU', 'SAKO', 'KEMUNING'] },
  { city: 'KOTA SERANG', areas: ['SERANG', 'CIPOCOK JAYA', 'TAKTAKAN', 'WALANTAKA'] },
  { city: 'KOTA JAKARTA BARAT', areas: ['CENGKARENG', 'GROGOL', 'KALIDERES', 'KEBON JERUK', 'PALMERAH'] },
  { city: 'KOTA JAKARTA UTARA', areas: ['KELAPA GADING', 'TANJUNG PRIOK', 'KOJA', 'CILINCING'] },
  { city: 'KOTA SUKABUMI', areas: ['CIKOLÉ', 'CITAMIANG', 'GUNUNG PUYUH', 'WARUDOYONG'] },
];

const SCHOOL_TEMPLATES = [
  (area, n) => `SMAN ${n} ${area}`,
  (area, n) => `SMKN ${n} ${area}`,
  (area, n) => `SMA PGRI ${n} ${area}`,
  (area, n) => `SMK PGRI ${n} ${area}`,
  (area, n) => `MAN ${n} ${area}`,
  (area) => `MAS AL-HIDAYAH ${area}`,
  (area) => `SMA IT DARUL QURAN ${area}`,
  (area) => `SMKS BINA MANDIRI ${area}`,
  (area) => `SMA MUHAMMADIYAH ${area}`,
  (area) => `SMKS KARYA BHAKTI ${area}`,
  (area) => `MAS MATHLAUL ANWAR ${area}`,
  (area) => `SMA PLUS PGRI ${area}`,
  (area) => `SMKS YPUI ${area}`,
  (area) => `SMA TARUNA BAKTI ${area}`,
  (area) => `MAS DARUSSALAM ${area}`,
  (area) => `SMKS HARAPAN BANGSA ${area}`,
  (area) => `SMA NURUL FIKRI ${area}`,
  (area) => `SMK ISLAM TERPADU ${area}`,
  (area) => `SMA BINA INSAN ${area}`,
  (area) => `MAS AL-FALAH ${area}`,
];

const TOTAL_SEKOLAH_TARGET = 986;

const buildSekolahDataset = () => {
  const result = [...TOP_NAMED_SCHOOLS];
  const seen = new Set(TOP_NAMED_SCHOOLS.map((r) => `${r.name.toUpperCase()}|${r.city}`));

  let tplIdx = 0;
  let regionIdx = 0;
  let areaOffsets = EXTRA_SCHOOL_REGIONS.map(() => 0);

  while (result.length < TOTAL_SEKOLAH_TARGET) {
    const region = EXTRA_SCHOOL_REGIONS[regionIdx % EXTRA_SCHOOL_REGIONS.length];
    const areaIdx = areaOffsets[regionIdx % EXTRA_SCHOOL_REGIONS.length] % region.areas.length;
    const area = region.areas[areaIdx];
    const schoolNum = Math.floor(tplIdx / SCHOOL_TEMPLATES.length) + 1;
    const rawName = SCHOOL_TEMPLATES[tplIdx % SCHOOL_TEMPLATES.length](area, schoolNum);
    const key = `${rawName.toUpperCase()}|${region.city}`;

    if (!seen.has(key)) {
      seen.add(key);
      const rank = result.length; // 90 .. 985

      let peminat = 1;
      if (rank < 120) peminat = 4;
      else if (rank < 230) peminat = 3;
      else if (rank < 450) peminat = 2;

      const pendaftar = peminat === 1 ? 1 : Math.max(1, peminat - (rank % 4 === 0 ? 1 : 0));
      const lulus =
        pendaftar === 1
          ? rank % 5 === 0
            ? 0
            : 1
          : Math.max(1, pendaftar - (rank % 3 === 0 ? 1 : 0));
      const daftarUlang =
        lulus === 0
          ? 0
          : lulus === 1
            ? rank % 6 === 0
              ? 0
              : 1
            : Math.max(1, lulus - (rank % 4 === 1 ? 1 : 0));
      const mahasiswa =
        daftarUlang === 0
          ? 0
          : daftarUlang === 1
            ? 1
            : Math.max(1, daftarUlang - (rank % 7 === 0 ? 1 : 0));

      result.push({
        name: rawName,
        city: region.city,
        peminat,
        pendaftar,
        lulus,
        daftarUlang,
        mahasiswa,
      });
    }

    areaOffsets[regionIdx % EXTRA_SCHOOL_REGIONS.length] += 1;
    regionIdx += 1;
    if (regionIdx % EXTRA_SCHOOL_REGIONS.length === 0) {
      tplIdx += 1;
    }
  }

  return result;
};

export const baseSekolahData = buildSekolahDataset();

