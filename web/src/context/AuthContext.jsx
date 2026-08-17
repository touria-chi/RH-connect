import { createContext, useState, useEffect } from 'react';
import { login as loginApi } from '../api/authApi';
import { saveToken, getToken, removeToken } from '../utils/tokenStorage';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await loginApi(email, password);
    saveToken(data.token);
    const userData = {
      email: data.email,
      role: data.role,
      mustChangePassword: data.mustChangePassword,
    };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const logout = () => {
    removeToken();
    localStorage.removeItem('user');
    setUser(null);
  };

  // Appelé après un changement de mot de passe réussi
  const setUserMustChangePassword = (value) => {
    setUser((prev) => {
      const updated = { ...prev, mustChangePassword: value };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, setUserMustChangePassword }}>
      {children}
    </AuthContext.Provider>
  );
};