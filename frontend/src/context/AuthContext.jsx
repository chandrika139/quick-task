import React, { createContext, useState, useEffect } from 'react';
import { loginUser, registerUser } from '../api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('quicktask_user');
    const token = localStorage.getItem('quicktask_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await loginUser({ email, password });
    persistSession(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await registerUser({ name, email, password });
    persistSession(data);
    return data;
  };

  const persistSession = (data) => {
    const { token, ...userData } = data;
    localStorage.setItem('quicktask_token', token);
    localStorage.setItem('quicktask_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('quicktask_token');
    localStorage.removeItem('quicktask_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
