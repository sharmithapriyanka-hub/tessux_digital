import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, { registerUnauthorizedHandler, setAccessToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(clearSession);

    const bootstrapSession = async () => {
      try {
        const res = await api.post('/api/auth/refresh');
        setAccessToken(res.data.accessToken);
        setUser(res.data.user);
      } catch {
        clearSession();
      } finally {
        setLoading(false);
      }
    };

    bootstrapSession();
  }, [clearSession]);

  const login = async (email, password) => {
    const res = await api.post('/api/auth/login', { email, password });
    setAccessToken(res.data.accessToken);
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } finally {
      clearSession();
    }
  };

  const updateUserState = (nextUser) => setUser(nextUser);

  const isAdmin = Boolean(user?.roles?.includes('Admin'));
  const isStaff = Boolean(user?.roles?.includes('Staff') || isAdmin);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, updateUserState, isAdmin, isStaff }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
