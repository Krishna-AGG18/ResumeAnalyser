"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ApiService, UserProfile, setAuthToken, getAuthToken } from '../services/api';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'register';
  openSignInModal: () => void;
  openRegisterModal: () => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role?: 'candidate' | 'recruiter') => Promise<void>;
  loginAsDemoCandidate: () => Promise<void>;
  loginAsDemoRecruiter: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(getAuthToken());
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register'>('signin');

  // Verify and hydrate session on mount
  useEffect(() => {
    let isMounted = true;
    const initAuth = async () => {
      const storedToken = getAuthToken();
      if (!storedToken) {
        if (isMounted) setIsLoading(false);
        return;
      }

      try {
        const userProfile = await ApiService.getMe();
        if (isMounted) {
          if (userProfile) {
            setUser(userProfile);
          } else {
            // Token expired or invalid
            setAuthToken(null);
            setToken(null);
            setUser(null);
          }
        }
      } catch (err) {
        if (isMounted) {
          setAuthToken(null);
          setToken(null);
          setUser(null);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    initAuth();
    return () => {
      isMounted = false;
    };
  }, []);

  const openSignInModal = () => {
    setAuthModalMode('signin');
    setIsAuthModalOpen(true);
  };

  const openRegisterModal = () => {
    setAuthModalMode('register');
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = async (email: string, password: string) => {
    const res = await ApiService.login(email, password);
    setUser(res.user);
    setToken(res.token);
    setIsAuthModalOpen(false);
  };

  const register = async (name: string, email: string, password: string, role: 'candidate' | 'recruiter' = 'candidate') => {
    const res = await ApiService.register(name, email, password, role);
    setUser(res.user);
    setToken(res.token);
    setIsAuthModalOpen(false);
  };

  const loginAsDemoCandidate = async () => {
    await login('demo@resumeanalyser.ai', 'password123');
  };

  const loginAsDemoRecruiter = async () => {
    await login('recruiter@talent.ai', 'password123');
  };

  const logout = () => {
    ApiService.logout();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        isAuthModalOpen,
        authModalMode,
        openSignInModal,
        openRegisterModal,
        closeAuthModal,
        login,
        register,
        loginAsDemoCandidate,
        loginAsDemoRecruiter,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

