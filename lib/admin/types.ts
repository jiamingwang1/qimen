/**
 * 管理员相关类型定义
 */

export interface Admin {
  id: string;
  username: string;
  email: string;
  role: 'super_admin' | 'admin';
  createdAt: string;
}

export interface AdminContextType {
  admin: Admin | null;
  isAdminAuthenticated: boolean;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  adminLogout: () => void;
}

export interface StoredAdmin extends Admin {
  password: string;
}

export interface SystemStats {
  totalUsers: number;
  totalPaipan: number;
  todayUsers: number;
  todayPaipan: number;
  activeUsers: number;
}

export interface UserManagement {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  lastLogin?: string;
  paipanCount: number;
  status: 'active' | 'suspended';
}
