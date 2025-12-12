import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on component mount
    try {
      const storedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      // Only parse if storedUser exists and is not 'undefined'
      if (storedUser && storedUser !== 'undefined' && token && token !== 'undefined') {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } else {
        // Clean up invalid data
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      // Clean up on error
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    console.log('Logging in user:', userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

