/**
 * 用户数据本地存储
 * 注意：这是简化版本，实际生产环境应使用服务器端认证
 */

import { User, StoredUser } from './types';

const USERS_KEY = 'qimen_users';
const CURRENT_USER_KEY = 'qimen_current_user';

// 获取所有用户
export function getAllUsers(): StoredUser[] {
  if (typeof window === 'undefined') return [];
  const usersJson = localStorage.getItem(USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
}

// 保存所有用户
function saveAllUsers(users: StoredUser[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// 根据邮箱查找用户
export function findUserByEmail(email: string): StoredUser | null {
  const users = getAllUsers();
  return users.find(u => u.email === email) || null;
}

// 根据用户名查找用户
export function findUserByUsername(username: string): StoredUser | null {
  const users = getAllUsers();
  return users.find(u => u.username === username) || null;
}

// 创建新用户
export function createUser(username: string, email: string, password: string): User {
  const users = getAllUsers();
  
  // 检查是否已存在
  if (findUserByEmail(email)) {
    throw new Error('该邮箱已被注册');
  }
  if (findUserByUsername(username)) {
    throw new Error('该用户名已被使用');
  }
  
  const newUser: StoredUser = {
    id: Date.now().toString(),
    username,
    email,
    password, // 实际项目中应该使用bcrypt等加密
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  saveAllUsers(users);
  
  // 返回不包含密码的用户信息
  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
}

// 验证用户登录
export function validateUser(email: string, password: string): User | null {
  const user = findUserByEmail(email);
  if (!user) return null;
  
  // 简化的密码验证（实际应使用加密比对）
  if (user.password !== password) return null;
  
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

// 获取当前登录用户
export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const userJson = localStorage.getItem(CURRENT_USER_KEY);
  return userJson ? JSON.parse(userJson) : null;
}

// 设置当前登录用户
export function setCurrentUser(user: User | null): void {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

// 更新用户信息
export function updateUserInfo(userId: string, updates: Partial<User>): User | null {
  const users = getAllUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) return null;
  
  users[userIndex] = { ...users[userIndex], ...updates };
  saveAllUsers(users);
  
  const { password: _, ...userWithoutPassword } = users[userIndex];
  
  // 如果是当前用户，也更新当前用户信息
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    setCurrentUser(userWithoutPassword);
  }
  
  return userWithoutPassword;
}
