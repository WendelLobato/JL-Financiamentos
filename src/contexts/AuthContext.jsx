// src/contexts/AuthContext.jsx
import { createContext, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const login = useCallback(async (email, password) => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const fakeUser = {
        id: 1,
        name: email.split('@')[0] || "Usuário JL",
        email: email,
        userType: "ADMIN",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=9E080F&color=ffffff`
      };
      
      localStorage.setItem('user', JSON.stringify(fakeUser));
      localStorage.setItem('token', 'dev-token');
      
      setUser(fakeUser);
      setLoading(false);
      
      return {
        success: true,
        user: fakeUser,
        token: 'dev-token'
      };
      
    } catch (error) {
      setLoading(false);
      return {
        success: false,
        message: 'Erro no login: ' + error.message
      };
    }
  }, []);
  
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  }, [navigate]);
  
  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};