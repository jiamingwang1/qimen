'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginAdmin, type Admin } from '@/lib/api';

interface AdminContextType {
  admin: Admin | null;
  isAdminAuthenticated: boolean;
  adminLogin: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  adminLogout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_STORAGE_KEY = 'qimendunjia_current_admin';

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 初始化：检查本地存储的管理员信息（仅用于保持登录状态）
  useEffect(() => {
    try {
      const storedAdmin = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (storedAdmin) {
        setAdmin(JSON.parse(storedAdmin));
      }
    } catch (error) {
      console.error('读取管理员信息失败:', error);
    }
    setIsLoading(false);
  }, []);

  // 管理员登录
  const adminLogin = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await loginAdmin({ username, password });

      if (result.success && result.admin) {
        setAdmin(result.admin);
        localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(result.admin));
        return { success: true };
      }

      return { success: false, error: result.error || '登录失败' };
    } catch (error) {
      console.error('管理员登录失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  };

  // 管理员登出
  const adminLogout = () => {
    setAdmin(null);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  };

  const value: AdminContextType = {
    admin,
    isAdminAuthenticated: !!admin,
    adminLogin,
    adminLogout,
  };

  if (isLoading) {
    return null;
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
