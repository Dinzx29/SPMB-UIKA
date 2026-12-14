// src/services/api.js
// ============================================================
// AXIOS API CONFIGURATION
// File pusat konfigurasi endpoint backend menggunakan Axios.
// URL diambil dari .env (VITE_API_URL) agar mudah diganti
// setiap kali URL Localtunnel / Server Backend berubah.
// ============================================================

import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'https://74e300f3cf6621.lhr.life/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
    // Wajib ada agar request tidak dicegat layar verifikasi Localtunnel
    'Bypass-Tunnel-Reminder': 'true',
  },
});

// Interceptor Request: otomatis pasang Bearer Token jika user sudah login
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor Response: rapikan pesan error dari backend / jaringan
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const serverMsg =
        error.response.data?.message ||
        error.response.data?.error ||
        `Error ${error.response.status}: ${error.response.statusText}`;
      return Promise.reject(new Error(serverMsg));
    }

    if (error.request) {
      return Promise.reject(
        new Error('Gagal terhubung ke server. Pastikan server Backend & Localtunnel masih aktif.')
      );
    }

    return Promise.reject(error);
  }
);

export { API_BASE };
export default api;
