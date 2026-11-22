// Opsi Filter
export const PERIODE_OPTIONS = [
  '2026 Genap',
  '2026 Ganjil',
  '2025 Genap',
  '2025 Ganjil',
  '2024 Genap',
  '2024 Ganjil'
];

export const TAHUN_KURIKULUM_OPTIONS = [
  '-- Semua Tahun Kurikulum --',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020'
];

export const JENJANG_OPTIONS = [
  '-- Semua Jenjang --',
  'S1',
  'S2',
  'S3',
  'Prof',
  'D3'
];

export const STATUS_CPMK_OPTIONS = [
  '-- Semua Status CPMK --',
  'Belum Terisi',
  'Sudah Terisi'
];

export const UNIT_OPTIONS = [
  'Universitas Ibn Khaldun',
  'Fakultas Keguruan dan Ilmu Pendidikan',
  'Fakultas Hukum',
  'Fakultas Ekonomi dan Bisnis',
  'Fakultas Agama Islam',
  'Fakultas Teknik dan Sains',
  'Sekolah Pascasarjana',
  'Fakultas Ilmu Kesehatan'
];

// Data Hirarki Lengkap Kesiapan RPL Sesuai SIAKAD UIKA: Universitas -> Fakultas -> Program Studi
export const INITIAL_KESIAPAN_DATA = [
  // 1. FAKULTAS KEGURUAN DAN ILMU PENDIDIKAN
  {
    fakultasId: 'FKIP',
    fakultasNama: 'Fakultas Keguruan dan Ilmu Pendidikan',
    prodiList: [
      {
        id: 'FKIP-01',
        nama: 'S1 - Pendidikan Vokasional Desain Fashion',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FKIP-02',
        nama: 'S1 - Pendidikan Matematika',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FKIP-03',
        nama: 'S1 - Teknologi Pendidikan',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FKIP-04',
        nama: 'S1 - Pendidikan Masyarakat',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FKIP-05',
        nama: 'Prof - Pendidikan Profesi Guru',
        jenjang: 'Prof',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FKIP-06',
        nama: 'S1 - Pendidikan Bahasa Inggris',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  },

  // 2. FAKULTAS HUKUM
  {
    fakultasId: 'FH',
    fakultasNama: 'Fakultas Hukum',
    prodiList: [
      {
        id: 'FH-01',
        nama: 'S2 - Hukum Bisnis (S2)',
        jenjang: 'S2',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FH-02',
        nama: 'S1 - Ilmu Hukum',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  },

  // 3. FAKULTAS EKONOMI DAN BISNIS
  {
    fakultasId: 'FEB',
    fakultasNama: 'Fakultas Ekonomi dan Bisnis',
    prodiList: [
      {
        id: 'FEB-01',
        nama: 'S1 - Manajemen',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FEB-02',
        nama: 'S1 - Bisnis Digital',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FEB-03',
        nama: 'S1 - Akuntansi',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FEB-04',
        nama: 'S1 - Perdagangan Internasional',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  },

  // 4. FAKULTAS AGAMA ISLAM
  {
    fakultasId: 'FAI',
    fakultasNama: 'Fakultas Agama Islam',
    prodiList: [
      {
        id: 'FAI-01',
        nama: 'S1 - Pendidikan Agama Islam',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-02',
        nama: 'S1 - Ahwal Al-Syakhshiyyah',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-03',
        nama: 'S1 - Ekonomi Syariah',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-04',
        nama: 'S1 - Manajemen Haji Dan Umroh',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-05',
        nama: 'S1 - Bimbingan Dan Konseling Pendidikan Islam',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-06',
        nama: 'S1 - Komunikasi Dan Penyiaran Islam',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-07',
        nama: 'S1 - Hukum Keluarga Islam',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-08',
        nama: "S1 - Ilmu Al-Qur'an Dan Tafsir",
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FAI-09',
        nama: 'S1 - Pendidikan Guru Madrasah Ibtidaiyah',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  },

  // 5. FAKULTAS TEKNIK DAN SAINS
  {
    fakultasId: 'FTS',
    fakultasNama: 'Fakultas Teknik dan Sains',
    prodiList: [
      {
        id: 'FTS-01',
        nama: 'S1 - Teknik Elektro',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FTS-02',
        nama: 'S1 - Teknik Mesin',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FTS-03',
        nama: 'S1 - Teknik Sipil',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FTS-04',
        nama: 'S1 - Ilmu Lingkungan',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FTS-05',
        nama: 'S1 - Rekayasa Pertanian Dan Biosistem',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FTS-06',
        nama: 'S1 - Teknik Informatika',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FTS-07',
        nama: 'S1 - Sistem Informasi',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  },

  // 6. SEKOLAH PASCASARJANA
  {
    fakultasId: 'PASCA',
    fakultasNama: 'Sekolah Pascasarjana',
    prodiList: [
      {
        id: 'PASCA-01',
        nama: 'S3 - Ekonomi Syariah (S3)',
        jenjang: 'S3',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'PASCA-02',
        nama: 'S2 - Ekonomi Syariah (S2)',
        jenjang: 'S2',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'PASCA-03',
        nama: 'S2 - Manajemen (S2)',
        jenjang: 'S2',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'PASCA-04',
        nama: 'S2 - Komunikasi Dan Penyiaran Islam (S2)',
        jenjang: 'S2',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'PASCA-05',
        nama: 'S3 - Pendidikan Agama Islam (S3)',
        jenjang: 'S3',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'PASCA-06',
        nama: 'S2 - Teknologi Pendidikan (S2)',
        jenjang: 'S2',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'PASCA-07',
        nama: 'S2 - Pendidikan Agama Islam (S2)',
        jenjang: 'S2',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  },

  // 7. FAKULTAS ILMU KESEHATAN (Termasuk S1 - Gizi Sesuai Permintaan)
  {
    fakultasId: 'FIK',
    fakultasNama: 'Fakultas Ilmu Kesehatan',
    prodiList: [
      {
        id: 'FIK-01',
        nama: 'S1 - Kesehatan Masyarakat',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      },
      {
        id: 'FIK-02',
        nama: 'S1 - Gizi',
        jenjang: 'S1',
        kurikulum: '',
        mataKuliahKonversi: '0 Mata Kuliah (0 SKS)',
        sksTotal: 0,
        sksWajib: 0,
        sksPilihan: 0,
        statusCpmk: 'Belum Terisi',
        tahunKurikulum: '2024'
      }
    ]
  }
];

const PRODI_KODE_MAP = {
  'FKIP-01': '82119',
  'FKIP-02': '84202',
  'FKIP-03': '86207',
  'FKIP-04': '86205',
  'FKIP-05': '86904',
  'FKIP-06': '88203',
  'FH-01': '74101',
  'FH-02': '74201',
  'FEB-01': '61201',
  'FEB-02': '61209',
  'FEB-03': '62201',
  'FEB-04': '61206',
  'FAI-01': '86208',
  'FAI-02': '74230',
  'FAI-03': '60202',
  'FAI-04': '61211',
  'FAI-05': '86201',
  'FAI-06': '70233',
  'FAI-07': '74231',
  'FAI-08': '76231',
  'FAI-09': '86232',
  'FTS-01': '20201',
  'FTS-02': '21201',
  'FTS-03': '22201',
  'FTS-04': '95201',
  'FTS-05': '41201',
  'FTS-06': '55201',
  'FTS-07': '57201',
  'PASCA-01': '60102',
  'PASCA-02': '60202',
  'PASCA-03': '61101',
  'PASCA-04': '70102',
  'PASCA-05': '86108',
  'PASCA-06': '86107',
  'PASCA-07': '86208',
  'FIK-01': '13201',
  'FIK-02': '13211',
};

export const getProdiKode = (prodi) => {
  if (!prodi) return '';
  return prodi.kodeProdi || PRODI_KODE_MAP[prodi.id] || prodi.id;
};

export const getMataKuliahByProdi = (prodi) => {
  if (!prodi) return {};
  const isFilled = prodi.statusCpmk === 'Sudah Terisi';

  if (prodi.jenjang === 'S3') {
    return {
      1: [
        {
          id: `${prodi.id}-mk1`,
          kode: 'PSD901',
          nama: 'Filsafat Ilmu & Epistemologi Islam',
          sks: 3,
          status: 'Wajib',
          nilaiMin: 'B',
          statusCpmk: prodi.statusCpmk || 'Belum Terisi',
          konsentrasi: '-',
          rpl: '-',
          cpmkList: isFilled
            ? [{ kode: 'CPMK-1', deskripsi: 'Menganalisis landasan filosofis keilmuan Islam kontemporer' }]
            : [],
        },
      ],
      2: [
        {
          id: `${prodi.id}-mk2`,
          kode: 'PSD902',
          nama: 'Metodologi Riset Disertasi Lanjutan',
          sks: 3,
          status: 'Wajib',
          nilaiMin: 'B',
          statusCpmk: prodi.statusCpmk || 'Belum Terisi',
          konsentrasi: '-',
          rpl: '-',
          cpmkList: isFilled
            ? [{ kode: 'CPMK-1', deskripsi: 'Merancang desain penelitian disertasi berbasis standar akademik' }]
            : [],
        },
      ],
    };
  }

  if (prodi.jenjang === 'S2') {
    return {
      1: [
        {
          id: `${prodi.id}-mk1`,
          kode: 'PPS801',
          nama: 'Metodologi Penelitian Lanjutan',
          sks: 3,
          status: 'Wajib',
          nilaiMin: 'B',
          statusCpmk: prodi.statusCpmk || 'Belum Terisi',
          konsentrasi: '-',
          rpl: '-',
          cpmkList: isFilled
            ? [{ kode: 'CPMK-1', deskripsi: 'Menyusun proposal riset ilmiah magister sesuai kaidah' }]
            : [],
        },
      ],
      2: [
        {
          id: `${prodi.id}-mk2`,
          kode: 'PPS802',
          nama: 'Kajian Teori & Isu Strategis Kontemporer',
          sks: 3,
          status: 'Wajib',
          nilaiMin: 'B',
          statusCpmk: prodi.statusCpmk || 'Belum Terisi',
          konsentrasi: '-',
          rpl: '-',
          cpmkList: isFilled
            ? [{ kode: 'CPMK-1', deskripsi: 'Mengevaluasi dinamika isu keilmuan dalam bidang studi' }]
            : [],
        },
      ],
    };
  }

  // Default MKDU UIKA untuk S1 / Prof sesuai tampilan SIAKAD
  return {
    1: [
      {
        id: `${prodi.id}-mk1`,
        kode: 'UIK107',
        nama: 'Bahasa Indonesia',
        sks: 2,
        status: 'Wajib',
        nilaiMin: 'C',
        statusCpmk: prodi.statusCpmk || 'Belum Terisi',
        konsentrasi: '-',
        rpl: '-',
        cpmkList: isFilled
          ? [{ kode: 'CPMK-1', deskripsi: 'Mampu menggunakan bahasa Indonesia yang baik dan benar dalam penulisan karya ilmiah' }]
          : [],
      },
    ],
    2: [
      {
        id: `${prodi.id}-mk2`,
        kode: 'UIK106',
        nama: 'Pendidikan Kewarganegaraan',
        sks: 2,
        status: 'Wajib',
        nilaiMin: 'C',
        statusCpmk: prodi.statusCpmk || 'Belum Terisi',
        konsentrasi: '-',
        rpl: '-',
        cpmkList: isFilled
          ? [{ kode: 'CPMK-1', deskripsi: 'Memahami hakikat identitas nasional, konstitusi, dan demokrasi Pancasila' }]
          : [],
      },
    ],
  };
};
