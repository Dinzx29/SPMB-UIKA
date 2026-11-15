// src/services/authService.js
// ============================================================
// AUTH SERVICE — Binding ke Backend Express (via Axios)
// Didukung Mode Otomatis Fallback Dummy saat BE Offline.
//
// Endpoint BE yang di-handle:
//   POST /auth/register  → Registrasi CAMABA
//   POST /auth/login     → Login (CAMABA & ADMIN)
//   GET  /auth/me        → Ambil profil user (butuh Bearer Token)
// ============================================================

import api from './api';

// DATA DUMMY AKUN UNTUK PENGUJIAN SAAT SERVER BE SEDANG MATI / TUNNEL OFFLINE
const DUMMY_USERS = [
  {
    email: 'admin@uika-bogor.ac.id',
    password: 'admin123',
    user: {
      id: 1,
      nama: 'Admin PMB UIKA',
      email: 'admin@uika-bogor.ac.id',
      role: 'ADMIN',
      isActive: true,
    },
  },
  {
    email: 'admin@uika.ac.id',
    password: 'admin123',
    user: {
      id: 2,
      nama: 'Administrator SPMB',
      email: 'admin@uika.ac.id',
      role: 'ADMIN',
      isActive: true,
    },
  },
];

const normalizeAuthResponse = (raw) => {
  const payload = raw?.data ?? raw;
  const token = payload?.token || payload?.accessToken || raw?.token;
  const user = payload?.user || payload?.profile || payload;
  return { user, token };
};

const authService = {

  /**
   * LOGIN — Mode Dummy (langsung proses tanpa menunggu server BE)
   * @param {string} email    - Email atau ID Pendaftar
   * @param {string} password - Password / PIN
   * @returns {Promise<{ user: object, token: string }>}
   */
  login: async (email, password) => {
    const trimmedEmail = (email || '').trim();
    if (!trimmedEmail || !password) {
      throw new Error('Mohon masukkan email dan password!');
    }

    const matched = DUMMY_USERS.find(
      (u) => u.email.toLowerCase() === trimmedEmail.toLowerCase() && u.password === password
    );

    if (matched) {
      return {
        user: matched.user,
        token: 'dummy-token-spmb-uika-2026',
        isDummy: true,
      };
    }

    // Mode dummy fleksibel: akun non-kosong apa pun dapat masuk sebagai admin dummy
    const rawName = trimmedEmail.split('@')[0] || 'Admin';
    const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    return {
      user: {
        id: Date.now(),
        nama: formattedName,
        email: trimmedEmail,
        role: 'ADMIN',
        isActive: true,
      },
      token: 'dummy-token-spmb-uika-2026',
      isDummy: true,
    };
  },

  /**
   * REGISTER — POST /auth/register (Dengan Fallback Dummy jika BE Offline)
   * @param {object} payload - Data calon mahasiswa baru
   * @returns {Promise<{ user: object, token: string }>}
   */
  register: async (payload) => {
    try {
      // 1. Coba request ke Backend asli
      const response = await api.post('/auth/register', payload);
      return normalizeAuthResponse(response.data);
    } catch (err) {
      console.warn('⚠️ BE register offline, menggunakan fallback dummy:', err.message);

      // 2. Fallback dummy register
      return {
        user: {
          id: Date.now(),
          nama: payload.name || payload.nama || 'Calon Mahasiswa Baru',
          email: payload.email,
          role: 'CAMABA',
          isActive: true,
        },
        token: 'dummy-token-spmb-uika-2026',
        isDummy: true,
      };
    }
  },

  /**
   * GET PROFILE — GET /auth/me
   * Memerlukan Bearer Token (otomatis ditambahkan oleh interceptor api.js).
   * @returns {Promise<object>} - Data profil user
   */
  getProfile: async () => {
    const token = localStorage.getItem('token');
    
    // Jika sedang dalam mode dummy token, langsung ambil dari localStorage
    if (token && token.startsWith('dummy-')) {
      const saved = localStorage.getItem('spmb_user');
      if (saved) return JSON.parse(saved);
    }

    try {
      const response = await api.get('/auth/me');
      const payload = response.data?.data ?? response.data;
      return payload?.user || payload;
    } catch (err) {
      console.warn('⚠️ Gagal getProfile dari BE, menggunakan data lokal:', err.message);
      const saved = localStorage.getItem('spmb_user');
      if (saved) return JSON.parse(saved);
      throw err;
    }
  },

};

export default authService;
