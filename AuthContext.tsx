import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => boolean;
  register: (user: User) => void;
  logout: () => void;
  updateProfile: (user: User) => void;
  sessionTimeLeft: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>(() => {
    const saved = localStorage.getItem('authState');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check if session is still valid on load
      if (parsed.loginTime && Date.now() - parsed.loginTime < SESSION_DURATION) {
        return parsed;
      }
    }
    return { user: null, isAuthenticated: false, loginTime: null };
  });

  const [sessionTimeLeft, setSessionTimeLeft] = useState<number>(0);

  useEffect(() => {
    localStorage.setItem('authState', JSON.stringify(state));
    
    if (state.isAuthenticated && state.loginTime) {
      const interval = setInterval(() => {
        const elapsed = Date.now() - (state.loginTime || 0);
        const remaining = Math.max(0, SESSION_DURATION - elapsed);
        setSessionTimeLeft(Math.floor(remaining / 1000));

        if (remaining <= 0) {
          logout();
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [state]);

  const register = (user: User) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  };

  const login = (email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: User) => u.email === email && u.password === password);
    
    if (user) {
      setState({
        user: { name: user.name, email: user.email },
        isAuthenticated: true,
        loginTime: Date.now()
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setState({ user: null, isAuthenticated: false, loginTime: null });
    localStorage.removeItem('authState');
  };

  const updateProfile = (updatedUser: User) => {
    // Update in localStorage users list
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex((u: User) => u.email === state.user?.email);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedUser };
      localStorage.setItem('users', JSON.stringify(users));
    }

    // Update current state
    setState(prev => ({
      ...prev,
      user: { name: updatedUser.name, email: updatedUser.email }
    }));
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, updateProfile, sessionTimeLeft }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
