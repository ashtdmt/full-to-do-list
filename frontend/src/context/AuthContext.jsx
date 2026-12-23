import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await API.get('/auth/me');
          setUser(res.data.user);
        } catch (err) {
          logout();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await API.post('/auth/login', { email, password });
      const { token: authToken, user: userData } = res.data;
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
      setToken(authToken);
      setUser(userData);
      showNotification('Successfully logged in!', 'success');
      return true;
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Authentication failed.';
      showNotification(errorMsg, 'error');
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await API.post('/auth/register', { name, email, password });
      const { token: authToken, user: userData } = res.data;
      localStorage.setItem('token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
      setToken(authToken);
      setUser(userData);
      showNotification('Account created successfully!', 'success');
      return true;
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Registration failed.';
      showNotification(errorMsg, 'error');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    showNotification('Logged out successfully.', 'info');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, notification, showNotification, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
