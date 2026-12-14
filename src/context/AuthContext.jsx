// src/context/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Menggunakan sessionStorage agar saat npm run dev atau tab browser baru dibuka,
    // pengguna selalu diarahkan ke halaman Login terlebih dahulu sesuai instruksi.
    const sessionUser = sessionStorage.getItem('spmb_user');
    if (sessionUser) {
      try {
        return JSON.parse(sessionUser);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [token, setToken] = useState(() => sessionStorage.getItem('token') || null);
  const [loading, setLoading] = useState(false);

  // ============================================================
  // LOGIN — Panggil authService.login(), simpan user & token
  // ============================================================
  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await authService.login(email, password);

      // Simpan user & token hanya di sessionStorage agar sesi terisolasi per tab
      setUser(data.user);
      setToken(data.token);
      sessionStorage.setItem('spmb_user', JSON.stringify(data.user));
      sessionStorage.setItem('token', data.token);

      return data; // return supaya komponen Login bisa navigasi
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // REGISTER — Panggil authService.register()
  // ============================================================
  const register = async (payload) => {
    setLoading(true);
    try {
      const data = await authService.register(payload);

      // Langsung login setelah register (opsional)
      setUser(data.user);
      setToken(data.token);
      sessionStorage.setItem('spmb_user', JSON.stringify(data.user));
      sessionStorage.setItem('token', data.token);

      return data;
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // LOGIN SESI — Dipakai untuk login langsung (misal login PIN Camaba)
  // ============================================================
  const loginSesi = (userData, sessionToken = 'camaba-session-token') => {
    const normalizedUser = {
      ...userData,
      role: (userData?.role || 'camaba').toLowerCase(),
    };
    setUser(normalizedUser);
    setToken(sessionToken);
    sessionStorage.setItem('spmb_user', JSON.stringify(normalizedUser));
    sessionStorage.setItem('token', sessionToken);
    return normalizedUser;
  };

  // ============================================================
  // LOGOUT — Hapus semua data sesi tab aktif dari state & sessionStorage
  // ============================================================
  const logout = () => {
    setUser(null);
    setToken(null);
    sessionStorage.removeItem('spmb_user');
    sessionStorage.removeItem('token');
  };

  // ============================================================
  // FETCH PROFILE — Panggil GET /me untuk validasi token saat mount
  // ============================================================
  const fetchProfile = async () => {
    try {
      const profile = await authService.getProfile();
      setUser(profile);
      sessionStorage.setItem('spmb_user', JSON.stringify(profile));
      return profile;
    } catch {
      // Jika BE offline tetapi user ada di sessionStorage, pertahankan sesi tab aktif
      const saved = sessionStorage.getItem('spmb_user');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setUser(parsed);
          return parsed;
        } catch {
          // ignore
        }
      }
      logout();
      return null;
    }
  };

  // Saat aplikasi pertama kali dimuat, cek apakah token masih valid
  useEffect(() => {
    if (!token || token.startsWith('camaba-')) return;
    let active = true;
    authService
      .getProfile()
      .then((profile) => {
        if (!active || !profile) return;
        setUser(profile);
        sessionStorage.setItem('spmb_user', JSON.stringify(profile));
      })
      .catch(() => {
        if (!active) return;
        const saved = sessionStorage.getItem('spmb_user');
        if (!saved) {
          logout();
        }
      });
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, loginSesi, register, logout, fetchProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
