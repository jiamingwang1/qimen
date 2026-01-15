/**
 * 密码管理功能
 */

import { getAllUsers, findUserByEmail, type StoredUser } from './storage';
import { getAllAdmins, findAdminByEmail, type StoredAdmin } from '@/lib/admin/storage';

const USERS_KEY = 'qimen_users';
const ADMINS_KEY = 'qimen_admins';

// 用户修改密码
export function changeUserPassword(
  userId: string,
  oldPassword: string,
  newPassword: string
): { success: boolean; message: string } {
  if (typeof window === 'undefined') {
    return { success: false, message: '无法在服务器环境中执行' };
  }

  if (newPassword.length < 6) {
    return { success: false, message: '新密码至少需要6个字符' };
  }

  const users = getAllUsers();
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return { success: false, message: '用户不存在' };
  }

  const user = users[userIndex];

  // 验证旧密码
  if (user.password !== oldPassword) {
    return { success: false, message: '原密码错误' };
  }

  // 更新密码
  users[userIndex].password = newPassword;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true, message: '密码修改成功' };
}

// 管理员修改密码
export function changeAdminPassword(
  adminId: string,
  oldPassword: string,
  newPassword: string
): { success: boolean; message: string } {
  if (typeof window === 'undefined') {
    return { success: false, message: '无法在服务器环境中执行' };
  }

  if (newPassword.length < 6) {
    return { success: false, message: '新密码至少需要6个字符' };
  }

  const admins = getAllAdmins();
  const adminIndex = admins.findIndex(a => a.id === adminId);

  if (adminIndex === -1) {
    return { success: false, message: '管理员不存在' };
  }

  const admin = admins[adminIndex];

  // 验证旧密码
  if (admin.password !== oldPassword) {
    return { success: false, message: '原密码错误' };
  }

  // 更新密码
  admins[adminIndex].password = newPassword;
  localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));

  return { success: true, message: '密码修改成功' };
}

// 密码强度检查
export function checkPasswordStrength(password: string): {
  strength: 'weak' | 'medium' | 'strong';
  message: string;
} {
  if (password.length < 6) {
    return { strength: 'weak', message: '密码太短，至少需要6个字符' };
  }

  let score = 0;
  
  // 长度
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  
  // 包含数字
  if (/\d/.test(password)) score++;
  
  // 包含字母
  if (/[a-zA-Z]/.test(password)) score++;
  
  // 包含特殊字符
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 2) {
    return { strength: 'weak', message: '密码强度：弱' };
  } else if (score <= 3) {
    return { strength: 'medium', message: '密码强度：中等' };
  } else {
    return { strength: 'strong', message: '密码强度：强' };
  }
}
