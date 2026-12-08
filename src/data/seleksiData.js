// DATA MASTER & GENERATOR MODUL SELEKSI SPMB UNIVERSITAS IBN KHALDUN BOGOR
import { basePendaftarList } from './pendaftarData.js';

export const SELEKSI_JALUR_OPTIONS = [
  'SBMPTN',
  'SELEKSI MANDIRI',
  'RPL Transfer SKS',
  'RPL PEROLEHAN SKS',
  'PASCASARJANA (S2)',
  'PASCASARJANA (S3)',
  'BEASISWA KIP',
  'Jalur Prestasi',
  'PPG (Guru Tertentu)',
];

export const SELEKSI_GELOMBANG_OPTIONS = [
  'Gelombang 1',
  'Gelombang 2',
  'Gelombang 3',
  'KIP A',
  'KIP B',
  'KIP C',
];

export const SELEKSI_SISTEM_KULIAH_OPTIONS = [
  'Reguler',
  'Reguler Sore',
  'Karyawan',
  'Karyawan RPL YAPE',
];

export const SELEKSI_JENIS_PROGRAM_OPTIONS = [];

export const SELEKSI_STATUS_KELULUSAN_OPTIONS = [
  '-- Semua Status --',
  'Lulus',
  'Tidak Lulus',
  'Belum Dinilai',
];

export const SELEKSI_JENIS_LIST = [
  {
    value: "Hafalan (Penguasaan Hafalan Al-Qur'an 30 Juz)",
    komposisiLines: ['Hafalan', "Al-Qur'an", 'Juz 1 - 30', '(100.00%)'],
  },
  {
    value: "Kelancaran (Keterampilan dalam Membaca Al-Qur'an)",
    komposisiLines: ['Kelancaran', "Membaca Al-Qur'an", '(100.00%)'],
  },
  {
    value: "Pemahaman Al-Qur'an",
    komposisiLines: ['Pemahaman', "Al-Qur'an", '(100.00%)'],
  },
  {
    value: 'Ujian Tulis Berbasis Komputer (CBT)',
    komposisiLines: ['Nilai CBT', 'Potensi Akademik', '(100.00%)'],
  },
  {
    value: 'Wawancara',
    komposisiLines: ['Nilai', 'Wawancara', '(100.00%)'],
  },
  {
    value: 'Asesmen Portofolio RPL',
    komposisiLines: ['Nilai', 'Portofolio RPL', '(100.00%)'],
  },
];

export const SELEKSI_JENIS_OPTIONS = SELEKSI_JENIS_LIST.map((item) => item.value);

export const getSeleksiKomposisiLines = (seleksiValue) => {
  const found = SELEKSI_JENIS_LIST.find((item) => item.value === seleksiValue);
  return found ? found.komposisiLines : ['Nilai Komposisi', '(100.00%)'];
};

export const getPeriodeOptions = () => {
  const startYear = Math.max(2027, new Date().getFullYear());
  const opts = [];
  for (let y = startYear; y >= 2020; y -= 1) {
    opts.push(`${y} Genap`);
    opts.push(`${y} Ganjil`);
  }
  return opts;
};

const inferJenisProgram = (ketJalur = '') => {
  const lower = ketJalur.toLowerCase();
  if (lower.includes('rpl')) return 'Rekognisi Pembelajaran Lampau';
  if (lower.includes('pascasarjana') || lower.includes('(s2)') || lower.includes('(s3)')) {
    return 'Pascasarjana';
  }
  if (lower.includes('karyawan')) return 'Karyawan';
  return 'Reguler';
};

export const buildInitialNilaiSeleksiRows = () =>
  basePendaftarList.slice(0, 60).map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const isLulus = (p.filterStatuses || []).includes('Lulus');
    const isDinilai = isLulus || idx % 3 !== 0;
    const nilaiKomposisi = isDinilai ? (isLulus ? 82 + (idx % 15) : 64 + (idx % 18)) : null;

    return {
      id: `ns-${p.id}`,
      idPendaftar: p.kode || `262110${String(idx + 1).padStart(4, '0')}`,
      noUjian: `UJ-${p.kode || String(idx + 1).padStart(6, '0')}`,
      nama: p.nama,
      lp: idx % 2 === 0 ? 'L' : 'P',
      periode,
      gelombang,
      jalur,
      sistemKuliah,
      jenisProgram: inferJenisProgram(p.ketJalur),
      seleksi: SELEKSI_JENIS_LIST[idx % SELEKSI_JENIS_LIST.length].value,
      nilaiKomposisi,
      nilai: nilaiKomposisi,
      statusKelulusan:
        nilaiKomposisi === null
          ? 'Belum Dinilai'
          : nilaiKomposisi >= 70
            ? 'Lulus'
            : 'Tidak Lulus',
      keterangan:
        nilaiKomposisi === null
          ? '-'
          : nilaiKomposisi >= 70
            ? 'Memenuhi ambang batas kelulusan'
            : 'Belum memenuhi ambang batas',
      dokumen: isDinilai ? `BA_Seleksi_${p.kode || idx + 1}.pdf` : '',
    };
  });

export const SELEKSI_STATUS_DOKUMEN_OPTIONS = [
  '-- Semua Status --',
  'Sesuai',
  'Tidak Sesuai',
  'Menunggu Verifikasi',
  'Belum Diunggah',
];

const SYARAT_DOKUMEN_TEMPLATES = [
  { jenisSyarat: 'Administrasi', syarat: 'Ijazah / Surat Keterangan Lulus (SKL)', poinSyarat: 40 },
  { jenisSyarat: 'Administrasi', syarat: 'Kartu Keluarga & KTP / NIK', poinSyarat: 30 },
  { jenisSyarat: 'Administrasi', syarat: 'Transkrip Nilai / Rapor Terakhir', poinSyarat: 30 },
  { jenisSyarat: 'Daftar Ulang', syarat: 'Surat Pernyataan Mahasiswa Baru Bermaterai', poinSyarat: 50 },
];

export const buildInitialSyaratSeleksiRows = () =>
  basePendaftarList.slice(0, 60).map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const tpl = SYARAT_DOKUMEN_TEMPLATES[idx % SYARAT_DOKUMEN_TEMPLATES.length];
    const isSesuai = idx % 3 !== 2;
    const poinPilihan = isSesuai ? 2 : 1;

    return {
      id: `ss-${p.id}`,
      idPendaftar: p.kode || `262110${String(idx + 1).padStart(4, '0')}`,
      pendaftar: `${p.kode || `262110${String(idx + 1).padStart(4, '0')}`} - ${p.nama}`,
      periode,
      gelombang,
      jalur,
      sistemKuliah,
      jenisSyarat: tpl.jenisSyarat,
      syarat: tpl.syarat,
      dokumen: `Dokumen_${p.kode || idx + 1}.pdf`,
      keterangan: isSesuai ? 'Dokumen valid & terbaca jelas' : 'Perlu verifikasi ulang',
      status: isSesuai ? 'Sesuai' : 'Menunggu Verifikasi',
      poinSyarat: tpl.poinSyarat,
      poinPilihan,
      nilai: isSesuai ? tpl.poinSyarat * poinPilihan : null,
    };
  });

export const buildPengisianNilaiPendaftarMap = () => {
  const list = basePendaftarList.map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const statuses = p.filterStatuses || [];
    const isMahasiswa = statuses.includes('Sudah Memiliki NIM');
    const isLulus = statuses.includes('Lulus') || isMahasiswa;
    const prodiList = Array.isArray(p.prodi) && p.prodi.length > 0 ? p.prodi : [];
    const prodiDiterima = isLulus ? prodiList[0] || '' : '';
    const isRpl = jalur.toLowerCase().includes('rpl');
    const isPasca = jalur.includes('(S2)') || jalur.includes('(S3)');

    let hasilSeleksi = [];
    if (!isMahasiswa) {
      if (isRpl) {
        hasilSeleksi = [
          {
            id: `${p.id}-sel-1`,
            namaSeleksi: 'Seleksi Administrasi & Portofolio RPL',
            komposisi: 'Portofolio & CPMK (60.00%)',
            nilai: isLulus ? 84 : idx % 2 === 0 ? 78 : '',
            nilaiAkhir: isLulus ? 84 : idx % 2 === 0 ? 78 : '',
            statusKelulusan: isLulus ? 'Lulus' : idx % 2 === 0 ? 'Lulus' : 'Belum Dinilai',
            dokumen: `Portofolio_${p.kode}.pdf`,
            keterangan: isLulus ? 'Memenuhi standar asesmen RPL' : '-',
          },
          {
            id: `${p.id}-sel-2`,
            namaSeleksi: 'Wawancara Asesor RPL',
            komposisi: 'Wawancara (40.00%)',
            nilai: isLulus ? 88 : '',
            nilaiAkhir: isLulus ? 88 : '',
            statusKelulusan: isLulus ? 'Lulus' : 'Belum Dinilai',
            dokumen: isLulus ? `BA_Wawancara_${p.kode}.pdf` : '',
            keterangan: isLulus ? 'Direkomendasikan asesor' : '-',
          },
        ];
      } else if (isPasca) {
        hasilSeleksi = [
          {
            id: `${p.id}-sel-1`,
            namaSeleksi: 'Tes Potensi Akademik (TPA)',
            komposisi: 'TPA Pascasarjana (50.00%)',
            nilai: isLulus ? 85 : 74,
            nilaiAkhir: isLulus ? 85 : 74,
            statusKelulusan: 'Lulus',
            dokumen: `Hasil_TPA_${p.kode}.pdf`,
            keterangan: 'Lulus ambang batas TPA',
          },
          {
            id: `${p.id}-sel-2`,
            namaSeleksi: 'Wawancara Program Pascasarjana',
            komposisi: 'Wawancara (50.00%)',
            nilai: isLulus ? 86 : '',
            nilaiAkhir: isLulus ? 86 : '',
            statusKelulusan: isLulus ? 'Lulus' : 'Belum Dinilai',
            dokumen: '',
            keterangan: '-',
          },
        ];
      } else {
        hasilSeleksi = [
          {
            id: `${p.id}-sel-1`,
            namaSeleksi: "Hafalan (Penguasaan Hafalan Al-Qur'an 30 Juz)",
            komposisi: "Hafalan Al-Qur'an Juz 1 - 30 (100.00%)",
            nilai: isLulus ? 82 + (idx % 12) : idx % 3 === 0 ? '' : 72 + (idx % 10),
            nilaiAkhir: isLulus ? 82 + (idx % 12) : idx % 3 === 0 ? '' : 72 + (idx % 10),
            statusKelulusan: isLulus ? 'Lulus' : idx % 3 === 0 ? 'Belum Dinilai' : 'Lulus',
            dokumen: isLulus ? `BA_Seleksi_${p.kode}.pdf` : '',
            keterangan: isLulus ? 'Memenuhi syarat kelulusan' : '-',
          },
        ];
      }
    }

    return {
      id: p.id,
      kode: p.kode || `262110${String(idx + 1).padStart(4, '0')}`,
      nama: p.nama,
      inisial: p.inisial || (p.nama || 'P').slice(0, 2).toUpperCase(),
      warna: p.warna || 'bg-sky-700',
      prodiDiterima,
      informasi: `${periode} - ${jalur} - ${gelombang} - ${sistemKuliah}`,
      prodiPilihan: prodiList,
      isMahasiswa,
      hasilSeleksi,
    };
  });

  return list;
};

const PENDIDIKAN_ASAL_LIST = [
  'Universitas Kristen Krida Wacana - Strata 1 - Sastra Inggris',
  'Universitas Ibn Khaldun Bogor - Strata 1 - Pendidikan Agama Islam',
  'Universitas Pakuan - Strata 1 - Ilmu Hukum',
  'SMA Negeri 1 Bogor - SMA - IPA',
  'SMA Negeri 2 Bogor - SMA - IPS',
  'MAN 1 Kota Bogor - Madrasah Aliyah - IPA',
];

const buildDefaultKelengkapanBerkas = (kode, nama) => {
  const firstName = (nama || 'PENDAFTAR').split(' ')[0].toUpperCase();
  return [
    {
      id: `${kode}-berkas-1`,
      jenisSyarat: 'Administrasi',
      syarat: 'Biodata Mahasiswa (sesuai format PD DIKTI)',
      fileName: `${kode} - FORMDIKTI.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-2`,
      jenisSyarat: 'Administrasi',
      syarat: 'KTP',
      fileName: `${kode} - KTP.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-3`,
      jenisSyarat: 'Administrasi',
      syarat: 'Pakta Integritas',
      fileName: `${kode} - PI.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-4`,
      jenisSyarat: 'Administrasi',
      syarat: 'Pas Foto (ukuran maksimal 100 KB dengan format file JPG',
      fileName: `WhatsApp Image 2026-02-23 at 09.25.47.jpeg`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-5`,
      jenisSyarat: 'Administrasi',
      syarat: 'Scan Ijazah S1',
      fileName: `${kode} - IJZ_S1.jpeg`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-6`,
      jenisSyarat: 'Administrasi',
      syarat:
        'Scan Surat Bebas Narkotika, Psikotropika, dan Zat adiktif lainnya/NAPZA (dari Puskesmas/RSUD',
      fileName: `${kode} - SBN.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-7`,
      jenisSyarat: 'Administrasi',
      syarat: 'Scan Surat Keterangan Berkelakuan Baik dari Kepolisian',
      fileName: `${kode} - SKBK.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-8`,
      jenisSyarat: 'Administrasi',
      syarat: 'Scan Surat Keterangan Sehat (dari fasilitas layanan kesehatan)',
      fileName: `${kode} - SKES.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-9`,
      jenisSyarat: 'Administrasi',
      syarat: 'Scan Transkrip Nilai S1 yang telah dilegalisir',
      fileName: `TRANSCRIPT NILAI S1 ${firstName}.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-berkas-10`,
      jenisSyarat: 'Administrasi',
      syarat: 'Scan NPWP (bagi yang memiliki)',
      fileName: `${kode} - NPWP.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
  ];
};

const stripProdiPrefix = (name = '') =>
  String(name)
    .replace(/^(D\d|S1|S2|S3|Prof)\s*[-–]?\s+/i, '')
    .trim();

const PENGALAMAN_KERJA_POOL = [
  'Helper - PT Mutiara Global Industri (2026 - sekarang)',
  'Staff Administrasi - PT Bogor Sejahtera Mandiri (2024 - sekarang)',
  'Teknisi Produksi - PT Karya Nusantara Teknik (2023 - sekarang)',
  'Operator QC - PT Indofood Sukses Makmur (2024 - sekarang)',
  'Staff Operasional - CV Bina Utama Bogor (2025 - sekarang)',
];

const SERTIFIKAT_POOL = [
  'Ijazah - Dinas pendidikan',
  'Sertifikat Kompetensi Keahlian - BNSP',
  'Sertifikat Pelatihan Kerja - Balai Latihan Kerja Bogor',
  'Sertifikat Penghargaan Profesi - Dinas Pendidikan',
];

const buildRplKelengkapanBerkas = (kode, nama = 'PENDAFTAR') => {
  const upperNama = String(nama || 'PENDAFTAR').toUpperCase();
  return [
    {
      id: `${kode}-rpl-1`,
      jenisSyarat: 'Administrasi',
      syarat: 'Ijazah atau Fotocopy Ijazah yang telah dilegalisir',
      fileName: `${kode} - IJAZAH.jpg`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-rpl-2`,
      jenisSyarat: 'Administrasi',
      syarat: 'Kartu Keluarga',
      fileName: `${kode} - KK.jpg`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-rpl-3`,
      jenisSyarat: 'Administrasi',
      syarat: 'KTP',
      fileName: `${kode} - KTP.jpg`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-rpl-4`,
      jenisSyarat: 'Administrasi',
      syarat: 'Pasfoto Formal Warna Terbaru (Tidak Selfie)',
      fileName: `${kode} - FOTO.jpg`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-rpl-5`,
      jenisSyarat: 'Administrasi',
      syarat: 'Pengalaman Kerja',
      subOptions: ['CV', 'Surat Keterangan Kerja', 'SK Pengangkatan'],
      selectedSubOption: 'CV',
      fileName: `CV ${upperNama}.pdf`,
      keterangan: '',
      status: 'Diproses',
    },
    {
      id: `${kode}-rpl-6`,
      jenisSyarat: 'Administrasi',
      syarat: 'Portopolio RPL',
      fileName: `IMG-20251104-WA0003.jpg`,
      keterangan: '',
      status: 'Diproses',
    },
  ];
};

const buildKelengkapanExtraSections = (kode, nama, pendidikanAsal, idx, isRplOrPasca) => {
  const upperNama = String(nama || 'PENDAFTAR').toUpperCase();
  const pengalamanTitle = PENGALAMAN_KERJA_POOL[idx % PENGALAMAN_KERJA_POOL.length];
  const sertifikatTitle = SERTIFIKAT_POOL[idx % SERTIFIKAT_POOL.length];

  if (isRplOrPasca) {
    return [
      {
        key: 'pendidikan',
        sectionTitle: 'Pendidikan',
        cardHeader: pendidikanAsal,
        rows: [
          {
            id: `${kode}-extra-pend-1`,
            syarat: 'Portopolio RPL',
            wajib: true,
            subtitle: 'Portopolio RPL',
            fileName: 'IMG-20251104-WA0003.jpg',
            keterangan: '',
            status: 'Diproses',
          },
        ],
      },
      {
        key: 'pengalaman',
        sectionTitle: 'Pengalaman Kerja',
        cardHeader: pengalamanTitle,
        rows: [
          {
            id: `${kode}-extra-kerja-1`,
            syarat: 'Pengalaman Kerja',
            wajib: true,
            subtitle: 'CV',
            fileName: `CV ${upperNama}.pdf`,
            keterangan: '',
            status: 'Diproses',
          },
        ],
      },
      {
        key: 'sertifikat',
        sectionTitle: 'Sertifikat',
        cardHeader: sertifikatTitle,
        rows: [
          {
            id: `${kode}-extra-sert-1`,
            syarat: 'Sertifikat pendukung',
            wajib: true,
            subtitle: 'Sertifikat pendukung',
            fileName: `${kode} - SERTIFIKAT.pdf`,
            keterangan: '',
            status: 'Diproses',
          },
        ],
      },
    ];
  }

  return [
    {
      key: 'pendidikan',
      sectionTitle: 'Pendidikan',
      cardHeader: pendidikanAsal,
      rows: [
        {
          id: `${kode}-extra-pend-1`,
          syarat: 'Ijazah / Surat Keterangan Lulus',
          wajib: true,
          subtitle: 'Ijazah / SKL',
          fileName: `${kode} - IJAZAH.jpg`,
          keterangan: '',
          status: 'Diproses',
        },
      ],
    },
    {
      key: 'pengalaman',
      sectionTitle: 'Pengalaman Kerja',
      cardHeader: pengalamanTitle,
      rows: [
        {
          id: `${kode}-extra-kerja-1`,
          syarat: 'Pengalaman Kerja',
          wajib: true,
          subtitle: 'CV',
          fileName: `CV ${upperNama}.pdf`,
          keterangan: '',
          status: 'Diproses',
        },
      ],
    },
    {
      key: 'sertifikat',
      sectionTitle: 'Sertifikat',
      cardHeader: sertifikatTitle,
      rows: [
        {
          id: `${kode}-extra-sert-1`,
          syarat: 'Sertifikat pendukung',
          wajib: true,
          subtitle: 'Sertifikat pendukung',
          fileName: `${kode} - SERTIFIKAT.pdf`,
          keterangan: '',
          status: 'Diproses',
        },
      ],
    },
  ];
};

export const buildKelengkapanSyaratPendaftarList = () =>
  basePendaftarList.map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const statuses = p.filterStatuses || [];
    const isMahasiswa = statuses.includes('Sudah Memiliki NIM');
    const isLulus = statuses.includes('Lulus') || isMahasiswa;
    const prodiList = (Array.isArray(p.prodi) && p.prodi.length > 0 ? p.prodi : []).map(
      stripProdiPrefix
    );
    const prodiDiterima = isLulus ? prodiList[0] || '' : '';
    const kode = p.kode || `262110${String(idx + 1).padStart(4, '0')}`;
    const isRplOrPasca =
      jalur.toUpperCase().includes('RPL') ||
      jalur.toUpperCase().includes('PASCASARJANA');
    const pendidikanAsal = PENDIDIKAN_ASAL_LIST[idx % PENDIDIKAN_ASAL_LIST.length];

    return {
      id: p.id,
      kode,
      nama: p.nama,
      inisial: p.inisial || (p.nama || 'P').slice(0, 2).toUpperCase(),
      warna: p.warna || 'bg-sky-700',
      prodiDiterima,
      informasi: `${periode} - ${jalur} - ${gelombang} - ${sistemKuliah}`,
      prodiPilihan: prodiList,
      isMahasiswa,
      pendidikanAsal,
      berkasList: isRplOrPasca
        ? buildRplKelengkapanBerkas(kode, p.nama)
        : buildDefaultKelengkapanBerkas(kode, p.nama),
      extraSections: buildKelengkapanExtraSections(kode, p.nama, pendidikanAsal, idx, isRplOrPasca),
    };
  });

export const SELEKSI_PRODI_OPTIONS = [
  'D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
  '-- Semua Program Studi --',
  'S1 - Pendidikan Vokasional Desain Fashion',
  'S1 - Pendidikan Matematika',
  'S1 - Teknologi Pendidikan',
  'S1 - Pendidikan Masyarakat',
  'Prof - Pendidikan Profesi Guru',
  'S1 - Pendidikan Bahasa Inggris',
  'S2 - Hukum Bisnis (S2)',
  'S1 - Ilmu Hukum',
  'S1 - Manajemen',
  'S1 - Bisnis Digital',
  'S1 - Akuntansi',
  'S1 - Perdagangan Internasional',
  'S1 - Ekonomi Syariah',
  'S1 - Manajemen Haji Dan Umroh',
  'S1 - Bimbingan Dan Konseling Pendidikan Islam',
  'S1 - Komunikasi Dan Penyiaran Islam',
  'S1 - Hukum Keluarga Islam',
  "S1 - Ilmu Al-Qur'an Dan Tafsir",
  'S1 - Pendidikan Agama Islam',
  'S1 - Pendidikan Guru Madrasah Ibtidaiyah',
  'S1 - Teknik Elektro',
  'S1 - Teknik Mesin',
  'S1 - Teknik Sipil',
  'S1 - Ilmu Lingkungan',
  'S1 - Rekayasa Pertanian Dan Biosistem',
  'S1 - Teknik Informatika',
  'S1 - Sistem Informasi',
  'S3 - Ekonomi Syariah (S3)',
  'S2 - Ekonomi Syariah (S2)',
  'S2 - Manajemen (S2)',
  'S2 - Komunikasi Dan Penyiaran Islam (S2)',
  'S3 - Pendidikan Agama Islam (S3)',
  'S2 - Teknologi Pendidikan (S2)',
  'S2 - Pendidikan Agama Islam (S2)',
  'S1 - Kesehatan Masyarakat',
  'S1 - Gizi',
];

export const SELEKSI_KELOMPOK_UKT_OPTIONS = [
  '-- Semua Kelompok UKT --',
  'Kelompok 1 (Reguler)',
  'Kelompok 2 (Reguler)',
  'Kelompok KIP Kuliah',
  'Pascasarjana',
];

export const buildInitialUktPendaftarRows = () =>
  basePendaftarList.slice(0, 80).map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'SELEKSI MANDIRI - Reguler').split(' - ');
    const jalur = ketParts[0] || 'SELEKSI MANDIRI';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const prodiDiterima = (Array.isArray(p.prodi) && p.prodi[0]) || 'S1 - Manajemen';
    const isKip = jalur.toLowerCase().includes('kip');
    const isPasca = jalur.includes('(S2)') || jalur.includes('(S3)');
    const defaultKelompok = isKip
      ? 'Kelompok KIP Kuliah'
      : isPasca
        ? 'Pascasarjana'
        : idx % 2 === 0
          ? 'Kelompok 1 (Reguler)'
          : 'Kelompok 2 (Reguler)';

    return {
      id: `ukt-${p.id}`,
      idPendaftar: p.kode || `262110${String(idx + 1).padStart(4, '0')}`,
      nik: `3201${String(100000000000 + idx * 13791).slice(0, 12)}`,
      nama: p.nama,
      periode,
      gelombang,
      jalur,
      sistemKuliah,
      prodiDiterima,
      jumlahDokumen: 3 + (idx % 4),
      nilai: 75 + (idx % 20),
      kelompokUkt: idx % 4 === 0 ? '' : defaultKelompok,
      valid: idx % 3 === 0,
    };
  });

export const SELEKSI_PRODI_DITERIMA_TREE = [
  '-- Semua Prodi Diterima --',
  'Universitas Ibn Khaldun',
  '-- Fakultas Keguruan dan Ilmu Pendidikan',
  '--- S1 - Pendidikan Vokasional Desain Fashion',
  '--- S1 - Pendidikan Matematika',
  '--- S1 - Teknologi Pendidikan',
  '--- S1 - Pendidikan Masyarakat',
  '--- Prof - Pendidikan Profesi Guru',
  '--- S1 - Pendidikan Bahasa Inggris',
  '-- Fakultas Hukum',
  '--- S2 - Hukum Bisnis (S2)',
  '--- S1 - Ilmu Hukum',
  '-- Fakultas Ekonomi dan Bisnis',
  '--- S1 - Manajemen',
  '--- S1 - Bisnis Digital',
  '--- D4 - Perbankan dan Keuangan Digital (Sarjana Terapan)',
  '--- S1 - Akuntansi',
  '--- S1 - Perdagangan Internasional',
  '-- Fakultas Agama Islam',
  '--- S1 - Ekonomi Syariah',
  '--- S1 - Manajemen Haji dan Umrah',
  '--- S1 - Bimbingan dan Konseling Pendidikan Islam',
  '--- S1 - Komunikasi dan Penyiaran Islam',
  '--- S1 - Hukum Keluarga Islam',
  '--- S1 - Hukum Keluarga Islam (Nunggu Migrasi)',
  '--- S1 - Ilmu Al-Qur`an dan Tafsir',
  '--- S1 - Pendidikan Agama Islam',
  '--- S1 - Pendidikan Guru Madrasah Ibtidaiyah',
  '-- Fakultas Teknik dan Sains',
  '--- S1 - Teknik Elektro',
  '--- S1 - Teknik Mesin',
  '--- S1 - Teknik Sipil',
  '--- S1 - Ilmu Lingkungan',
  '--- S1 - Rekayasa Pertanian dan Biosistem',
  '--- S1 - Teknik Informatika',
  '--- S1 - Sistem Informasi',
  '-- Sekolah Pascasarjana',
  '--- S3 - Ekonomi Syariah (S3)',
  '--- S2 - Ekonomi Syariah (S2)',
  '--- S2 - Manajemen (S2)',
  '--- S2 - Komunikasi dan Penyiaran Islam (S2)',
  '--- S3 - Pendidikan Agama Islam (S3)',
  '--- S2 - Teknologi Pendidikan (S2)',
  '--- S2 - Pendidikan Agama Islam (S2)',
  '-- Fakultas Ilmu Kesehatan',
  '--- S1 - Kesehatan Masyarakat',
  '--- S1 - Gizi',
];

export const buildInitialKipKuliahRows = () =>
  basePendaftarList.slice(0, 80).map((p, idx) => {
    const [periode = '2026 Genap', gelombang = 'Gelombang 1'] = (p.jalur || '').split(' - ');
    const ketParts = (p.ketJalur || 'BEASISWA KIP - Reguler').split(' - ');
    const jalur = ketParts[0] || 'BEASISWA KIP';
    const sistemKuliah = ketParts[1] || 'Reguler';
    const prodiDiterima = (Array.isArray(p.prodi) && p.prodi[0]) || 'S1 - Manajemen';
    const isLulus = (p.filterStatuses || []).includes('Lulus');

    return {
      id: `kip-${p.id}`,
      idPendaftar: p.kode || `262110${String(idx + 1).padStart(4, '0')}`,
      nik: `3201${String(100000000000 + idx * 14923).slice(0, 12)}`,
      nama: p.nama,
      periode,
      gelombang,
      jalur,
      sistemKuliah,
      prodiDiterima,
      jumlahDokumen: 4 + (idx % 3),
      nilai: 76 + (idx % 19),
      lulus: isLulus,
    };
  });

