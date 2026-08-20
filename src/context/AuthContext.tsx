import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, LoginCredentials, RegisterData, ResetPasswordData } from '../types/auth';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isPremium: boolean;
  isAdmin: boolean;
  isEmailVerified: boolean;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; message?: string; demoCode?: string }>;
  sendOtp: (identifier: string, type: 'PHONE_LOGIN' | 'EMAIL_VERIFICATION' | 'PASSWORD_RESET') => Promise<{ success: boolean; message?: string; demoCode?: string }>;
  verifyOtp: (identifier: string, code: string, type?: 'PHONE_LOGIN' | 'EMAIL_VERIFICATION' | 'PASSWORD_RESET', extra?: any) => Promise<{ success: boolean; message?: string }>;
  forgotPassword: (identifier: string) => Promise<{ success: boolean; message?: string; demoCode?: string }>;
  resetPassword: (data: ResetPasswordData) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; message?: string }>;
  refreshUser: () => Promise<void>;
  switchDemoUser: (role: 'ADMIN' | 'PREMIUM' | 'FREE') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('dx_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch current user on mount or token change
  const refreshUser = async () => {
    const savedToken = localStorage.getItem('dx_token');
    if (!savedToken) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${savedToken}`
        }
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        setToken(savedToken);
      } else {
        localStorage.removeItem('dx_token');
        setUser(null);
        setToken(null);
      }
    } catch (e) {
      console.error('Failed to restore session:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      if (data.success && data.session) {
        localStorage.setItem('dx_token', data.session.token);
        setToken(data.session.token);
        setUser(data.session.user);
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Identifiants incorrects' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Erreur réseau lors de la connexion' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (resData.success && resData.session) {
        localStorage.setItem('dx_token', resData.session.token);
        setToken(resData.session.token);
        setUser(resData.session.user);
        return { success: true, message: resData.message, demoCode: resData.otpDemoCode };
      }
      return { success: false, message: resData.message || "Erreur lors de l'inscription" };
    } catch (e: any) {
      return { success: false, message: e.message || "Erreur lors de l'inscription" };
    } finally {
      setIsLoading(false);
    }
  };

  const sendOtp = async (identifier: string, type: 'PHONE_LOGIN' | 'EMAIL_VERIFICATION' | 'PASSWORD_RESET' = 'PHONE_LOGIN') => {
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, type })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false, message: e.message || 'Erreur envoi OTP' };
    }
  };

  const verifyOtp = async (identifier: string, code: string, type: 'PHONE_LOGIN' | 'EMAIL_VERIFICATION' | 'PASSWORD_RESET' = 'PHONE_LOGIN', extra: any = {}) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, code, type, ...extra })
      });
      const data = await res.json();
      if (data.success && data.session) {
        localStorage.setItem('dx_token', data.session.token);
        setToken(data.session.token);
        setUser(data.session.user);
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Code incorrect' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Erreur vérification' };
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (identifier: string) => {
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier })
      });
      return await res.json();
    } catch (e: any) {
      return { success: false, message: e.message || 'Erreur réinitialisation' };
    }
  };

  const resetPassword = async (data: ResetPasswordData) => {
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch (e: any) {
      return { success: false, message: e.message || 'Erreur mise à jour mot de passe' };
    }
  };

  const logout = async () => {
    const savedToken = localStorage.getItem('dx_token');
    if (savedToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${savedToken}` }
        });
      } catch (e) {
        console.error('Logout error:', e);
      }
    }
    localStorage.removeItem('dx_token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (updates: Partial<User>) => {
    const savedToken = localStorage.getItem('dx_token');
    if (!savedToken) return { success: false, message: 'Non authentifié' };

    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${savedToken}`
        },
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        return { success: true, message: 'Profil actualisé' };
      }
      return { success: false, message: data.message || 'Erreur mise à jour' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Erreur mise à jour profil' };
    }
  };

  // Instant demo account switcher for sandbox reviews
  const switchDemoUser = async (role: 'ADMIN' | 'PREMIUM' | 'FREE') => {
    if (role === 'ADMIN') {
      await login({ identifier: 'admin@diesel-x.com', password: 'Admin1234!' });
    } else if (role === 'PREMIUM') {
      await login({ identifier: 'jean.dupont@email.com', password: 'Vip12345!' });
    } else {
      await login({ identifier: 'amine.kader@email.com', password: 'Free12345!' });
    }
  };

  const isPremium = user?.role === 'PREMIUM' || user?.role === 'ADMIN';
  const isAdmin = user?.role === 'ADMIN';
  const isEmailVerified = !!user?.emailVerified;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!user,
        isPremium,
        isAdmin,
        isEmailVerified,
        login,
        register,
        sendOtp,
        verifyOtp,
        forgotPassword,
        resetPassword,
        logout,
        updateProfile,
        refreshUser,
        switchDemoUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
