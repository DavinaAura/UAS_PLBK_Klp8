import { createContext, useContext, useEffect, useState } from 'react';
import { getProfile } from '../services/authService';
import { login as loginService } from '../services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadProfile = async () => {
    try {
      const profile = await getProfile();
      setUser(profile);
    } catch (error) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('sb_token');
    if (token) {
      loadProfile();
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    const response = await loginService(credentials);
    if (response?.access) {
      const profile = await getProfile();
      setUser(profile);
      return profile;
    }
    if (response?.id) {
      setUser(response);
      return response;
    }
    return null;
  };

  const logout = () => {
    localStorage.removeItem('sb_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), isLoading, login, logout, loadProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
