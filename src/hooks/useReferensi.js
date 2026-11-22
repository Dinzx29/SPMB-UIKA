import { useState, useEffect } from 'react';
import {
  GELOMBANG_STORAGE_KEY,
  GELOMBANG_UPDATED_EVENT,
  getGelombangOptions,
  JALUR_STORAGE_KEY,
  JALUR_UPDATED_EVENT,
  getJalurOptions,
  SISTEM_KULIAH_STORAGE_KEY,
  SISTEM_KULIAH_UPDATED_EVENT,
  getSistemKuliahOptions,
  JENIS_PROGRAM_STORAGE_KEY,
  JENIS_PROGRAM_UPDATED_EVENT,
  getJenisProgramOptions,
  JENIS_PENDAFTARAN_STORAGE_KEY,
  JENIS_PENDAFTARAN_UPDATED_EVENT,
  getJenisPendaftaranOptions,
  JENIS_SELEKSI_STORAGE_KEY,
  JENIS_SELEKSI_UPDATED_EVENT,
  getJenisSeleksiOptions,
  KOMPOSISI_SELEKSI_STORAGE_KEY,
  KOMPOSISI_SELEKSI_UPDATED_EVENT,
  getKomposisiSeleksiOptions,
  JENIS_SYARAT_STORAGE_KEY,
  JENIS_SYARAT_UPDATED_EVENT,
  getJenisSyaratOptions,
  getKelompokSyaratOptions,
  SYARAT_STORAGE_KEY,
  SYARAT_UPDATED_EVENT,
  getSyaratOptions,
  MATA_PELAJARAN_STORAGE_KEY,
  MATA_PELAJARAN_UPDATED_EVENT,
  getMataPelajaranOptions,
  PENILAIAN_RAPOR_STORAGE_KEY,
  PENILAIAN_RAPOR_UPDATED_EVENT,
  getPenilaianRaporOptions,
  JENIS_INSTITUSI_STORAGE_KEY,
  JENIS_INSTITUSI_UPDATED_EVENT,
  getJenisInstitusiOptions,
  SEKOLAH_STORAGE_KEY,
  SEKOLAH_UPDATED_EVENT,
  getSekolahOptions,
  PERGURUAN_TINGGI_STORAGE_KEY,
  PERGURUAN_TINGGI_UPDATED_EVENT,
  getPerguruanTinggiOptions,
  PRODI_PT_STORAGE_KEY,
  PRODI_PT_UPDATED_EVENT,
  getProdiPtOptions,
} from '../data/referensiData';

/** Hook sinkronisasi real-time daftar Gelombang dari menu Referensi → Pendaftaran → Gelombang */
export const useGelombangOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getGelombangOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getGelombangOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === GELOMBANG_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(GELOMBANG_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(GELOMBANG_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Jalur Pendaftaran dari menu Referensi → Pendaftaran → Jalur Pendaftaran */
export const useJalurOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getJalurOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getJalurOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JALUR_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JALUR_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JALUR_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Sistem Kuliah dari menu Referensi → Pendaftaran → Sistem Kuliah */
export const useSistemKuliahOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getSistemKuliahOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getSistemKuliahOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === SISTEM_KULIAH_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(SISTEM_KULIAH_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(SISTEM_KULIAH_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Jenis Program dari menu Referensi → Pendaftaran → Jenis Program */
export const useJenisProgramOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getJenisProgramOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getJenisProgramOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JENIS_PROGRAM_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JENIS_PROGRAM_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JENIS_PROGRAM_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Jenis Pendaftaran dari menu Referensi → Pendaftaran → Jenis Pendaftaran */
export const useJenisPendaftaranOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getJenisPendaftaranOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getJenisPendaftaranOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JENIS_PENDAFTARAN_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JENIS_PENDAFTARAN_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JENIS_PENDAFTARAN_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Jenis Seleksi dari menu Referensi → Seleksi → Jenis Seleksi */
export const useJenisSeleksiOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getJenisSeleksiOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getJenisSeleksiOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JENIS_SELEKSI_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JENIS_SELEKSI_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JENIS_SELEKSI_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Komposisi Seleksi dari menu Referensi → Seleksi → Komposisi Seleksi */
export const useKomposisiSeleksiOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getKomposisiSeleksiOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getKomposisiSeleksiOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === KOMPOSISI_SELEKSI_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(KOMPOSISI_SELEKSI_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(KOMPOSISI_SELEKSI_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Jenis Syarat dari menu Referensi → Seleksi → Jenis Syarat */
export const useJenisSyaratOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getJenisSyaratOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getJenisSyaratOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JENIS_SYARAT_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JENIS_SYARAT_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JENIS_SYARAT_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Kelompok Syarat (RPL) dari Jenis Syarat */
export const useKelompokSyaratOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getKelompokSyaratOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getKelompokSyaratOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JENIS_SYARAT_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JENIS_SYARAT_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JENIS_SYARAT_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Syarat dari menu Referensi → Seleksi → Syarat */
export const useSyaratOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getSyaratOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getSyaratOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === SYARAT_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(SYARAT_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(SYARAT_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Mata Pelajaran dari menu Referensi → Seleksi → Mata Pelajaran */
export const useMataPelajaranOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getMataPelajaranOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getMataPelajaranOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === MATA_PELAJARAN_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(MATA_PELAJARAN_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(MATA_PELAJARAN_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Penilaian Rapor dari menu Referensi → Seleksi → Penilaian Rapor */
export const usePenilaianRaporOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getPenilaianRaporOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getPenilaianRaporOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === PENILAIAN_RAPOR_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(PENILAIAN_RAPOR_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PENILAIAN_RAPOR_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Jenis Institusi dari menu Referensi → Pendidikan → Jenis Institusi */
export const useJenisInstitusiOptions = (prefix = null, jenjang = null) => {
  const [options, setOptions] = useState(() => getJenisInstitusiOptions(prefix, jenjang));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getJenisInstitusiOptions(prefix, jenjang));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === JENIS_INSTITUSI_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(JENIS_INSTITUSI_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(JENIS_INSTITUSI_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix, jenjang]);

  return options;
};

/** Hook sinkronisasi real-time daftar Sekolah dari menu Referensi → Pendidikan → Sekolah */
export const useSekolahOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getSekolahOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getSekolahOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === SEKOLAH_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(SEKOLAH_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(SEKOLAH_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Perguruan Tinggi dari menu Referensi → Pendidikan → Perguruan Tinggi */
export const usePerguruanTinggiOptions = (prefix = null) => {
  const [options, setOptions] = useState(() => getPerguruanTinggiOptions(prefix));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getPerguruanTinggiOptions(prefix));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === PERGURUAN_TINGGI_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(PERGURUAN_TINGGI_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PERGURUAN_TINGGI_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix]);

  return options;
};

/** Hook sinkronisasi real-time daftar Prodi Perguruan Tinggi dari menu Referensi → Pendidikan → Prodi Perguruan Tinggi */
export const useProdiPtOptions = (prefix = null, ptId = null) => {
  const [options, setOptions] = useState(() => getProdiPtOptions(prefix, ptId));

  useEffect(() => {
    const syncOptions = () => {
      setOptions(getProdiPtOptions(prefix, ptId));
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === PRODI_PT_STORAGE_KEY) {
        syncOptions();
      }
    };

    window.addEventListener(PRODI_PT_UPDATED_EVENT, syncOptions);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(PRODI_PT_UPDATED_EVENT, syncOptions);
      window.removeEventListener('storage', handleStorage);
    };
  }, [prefix, ptId]);

  return options;
};








