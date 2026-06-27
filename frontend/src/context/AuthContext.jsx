import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService
      .profile()
      .then(({ data }) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const register = async (payload) => {
    const { data } = await authService.register(payload);
    setUser(data.user);
    toast.success('Account created');
  };

  const login = async (payload) => {
    const { data } = await authService.login(payload);
    setUser(data.user);
    toast.success('Welcome back');
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    toast.success('Signed out');
  };

  const value = useMemo(() => ({ user, loading, register, login, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
