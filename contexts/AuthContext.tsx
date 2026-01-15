'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, type User } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (username: string, email: string, password: string, birthDate?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'qimendunjia_current_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化：检查本地存储的用户信息（仅用于保持登录状态）
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('读取用户信息失败:', error);
    }
    setIsLoading(false);
  }, []);

  // 登录
  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await loginUser({ username, password });
      
      if (result.success && result.user) {
        setUser(result.user);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(result.user));
        return { success: true };
      }
      
      return { success: false, error: result.error || '登录失败' };
    } catch (error) {
      console.error('登录失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  };

  // 注册
  const register = async (
    username: string, 
    email: string, 
    password: string,
    birthDate?: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await registerUser({ username, email, password, birthDate });
      
      if (result.success && result.user) {
        setUser(result.user);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(result.user));
        return { success: true };
      }
      
      return { success: false, error: result.error || '注册失败' };
    } catch (error) {
      console.error('注册失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  };

  // 登出
  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
  };

  // 更新用户信息（本地更新）
  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-100 to-amber-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">☯️</div>
          <p className="text-amber-700">加载中...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
