/**
 * 管理员数据存储和管理
 */

import { Admin, StoredAdmin, SystemStats, UserManagement } from './types';
import { getAllUsers, type StoredUser } from '@/lib/auth/storage';
import { getUserHistory } from '@/lib/history/storage';

const ADMINS_KEY = 'qimen_admins';
const CURRENT_ADMIN_KEY = 'qimen_current_admin';

// 初始化默认管理员账户
function initDefaultAdmin() {
  const admins = getAllAdmins();
  if (admins.length === 0) {
    // 创建默认管理员
    const defaultAdmin: StoredAdmin = {
      id: 'admin_001',
      username: 'admin',
      email: 'admin@qimen.com',
      password: 'admin123', // 默认密码，实际应该加密
      role: 'super_admin',
      createdAt: new Date().toISOString(),
    };
    admins.push(defaultAdmin);
    saveAllAdmins(admins);
  }
}

// 获取所有管理员
export function getAllAdmins(): StoredAdmin[] {
  if (typeof window === 'undefined') return [];
  const adminsJson = localStorage.getItem(ADMINS_KEY);
  const admins = adminsJson ? JSON.parse(adminsJson) : [];
  return admins;
}

// 保存所有管理员
function saveAllAdmins(admins: StoredAdmin[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
}

// 根据邮箱查找管理员
export function findAdminByEmail(email: string): StoredAdmin | null {
  initDefaultAdmin();
  const admins = getAllAdmins();
  return admins.find(a => a.email === email) || null;
}

// 验证管理员登录
export function validateAdmin(email: string, password: string): Admin | null {
  initDefaultAdmin();
  const admin = findAdminByEmail(email);
  if (!admin) return null;
  
  if (admin.password !== password) return null;
  
  const { password: _, ...adminWithoutPassword } = admin;
  return adminWithoutPassword;
}

// 获取当前登录的管理员
export function getCurrentAdmin(): Admin | null {
  if (typeof window === 'undefined') return null;
  const adminJson = localStorage.getItem(CURRENT_ADMIN_KEY);
  return adminJson ? JSON.parse(adminJson) : null;
}

// 设置当前登录的管理员
export function setCurrentAdmin(admin: Admin | null): void {
  if (typeof window === 'undefined') return;
  if (admin) {
    localStorage.setItem(CURRENT_ADMIN_KEY, JSON.stringify(admin));
  } else {
    localStorage.removeItem(CURRENT_ADMIN_KEY);
  }
}

// 获取系统统计信息
export function getSystemStats(): SystemStats {
  if (typeof window === 'undefined') {
    return {
      totalUsers: 0,
      totalPaipan: 0,
      todayUsers: 0,
      todayPaipan: 0,
      activeUsers: 0,
    };
  }

  const users = getAllUsers();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let totalPaipan = 0;
  let todayPaipan = 0;
  let todayUsers = 0;

  users.forEach(user => {
    const history = getUserHistory(user.id);
    totalPaipan += history.length;

    // 统计今天的排盘
    const todayHistory = history.filter(record => {
      const recordDate = new Date(record.createdAt);
      return recordDate >= today;
    });
    todayPaipan += todayHistory.length;

    // 统计今天注册的用户
    const createdDate = new Date(user.createdAt);
    if (createdDate >= today) {
      todayUsers++;
    }
  });

  return {
    totalUsers: users.length,
    totalPaipan,
    todayUsers,
    todayPaipan,
    activeUsers: users.length, // 简化处理，所有用户都算活跃
  };
}

// 获取用户管理列表
export function getUserManagementList(): UserManagement[] {
  if (typeof window === 'undefined') return [];

  const users = getAllUsers();
  
  return users.map(user => {
    const history = getUserHistory(user.id);
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
      paipanCount: history.length,
      status: 'active' as const,
    };
  });
}

// 删除用户（管理员功能）
export function deleteUserByAdmin(userId: string): boolean {
  if (typeof window === 'undefined') return false;

  const usersJson = localStorage.getItem('qimen_users');
  const users: StoredUser[] = usersJson ? JSON.parse(usersJson) : [];
  
  const filteredUsers = users.filter(u => u.id !== userId);
  localStorage.setItem('qimen_users', JSON.stringify(filteredUsers));

  // 同时删除用户的历史记录
  const historyJson = localStorage.getItem('qimen_history');
  const history = historyJson ? JSON.parse(historyJson) : [];
  const filteredHistory = history.filter((record: any) => record.userId !== userId);
  localStorage.setItem('qimen_history', JSON.stringify(filteredHistory));

  return true;
}

// 更新用户状态（管理员功能）
export function updateUserStatus(userId: string, status: 'active' | 'suspended'): boolean {
  // 这里可以扩展用户状态管理
  return true;
}

// 获取用户详细信息（管理员功能）
export function getUserDetailByAdmin(userId: string) {
  const users = getAllUsers();
  const user = users.find(u => u.id === userId);
  if (!user) return null;

  const history = getUserHistory(userId);
  const { password: _, ...userWithoutPassword } = user;

  return {
    ...userWithoutPassword,
    paipanHistory: history,
    paipanCount: history.length,
  };
}
