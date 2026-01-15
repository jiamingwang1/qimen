// 服务器端JSON文件数据库
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

// 确保数据目录存在
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// 读取JSON文件
export function readData<T>(filename: string, defaultValue: T): T {
  ensureDataDir();
  const filepath = path.join(DATA_DIR, `${filename}.json`);
  
  if (!fs.existsSync(filepath)) {
    writeData(filename, defaultValue);
    return defaultValue;
  }
  
  try {
    const data = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return defaultValue;
  }
}

// 写入JSON文件
export function writeData<T>(filename: string, data: T): void {
  ensureDataDir();
  const filepath = path.join(DATA_DIR, `${filename}.json`);
  
  try {
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    throw error;
  }
}

// 用户数据类型
export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  birthDate?: string;
  createdAt: string;
}

// 管理员数据类型
export interface Admin {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'super_admin';
  createdAt: string;
}

// 视频数据类型
export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  category: string;
  views: number;
  likes: number;
  uploadedBy: string;
  createdAt: string;
}

// 工单数据类型
export interface Feedback {
  id: string;
  userId: string;
  username: string;
  type: 'bug' | 'suggestion' | 'question' | 'other';
  title: string;
  content: string;
  contact?: string;
  status: 'pending' | 'processing' | 'resolved' | 'closed';
  reply?: string;
  createdAt: string;
  updatedAt: string;
}

// 聊天消息类型
export interface ChatMessage {
  id: string;
  feedbackId: string;
  sender: 'user' | 'admin';
  content: string;
  createdAt: string;
}

// 排盘历史类型
export interface PaipanRecord {
  id: string;
  userId: string;
  type: 'xuantian' | 'shijia';
  dateTime: string;
  result: any;
  createdAt: string;
}

// API配置类型
export interface ApiConfig {
  deepseekApiKey: string;
  deepseekEnabled: boolean;
}

// 获取所有用户
export function getUsers(): User[] {
  return readData<User[]>('users', []);
}

// 保存用户
export function saveUsers(users: User[]): void {
  writeData('users', users);
}

// 获取所有管理员
export function getAdmins(): Admin[] {
  const admins = readData<Admin[]>('admins', []);
  // 如果没有管理员，创建默认超级管理员
  if (admins.length === 0) {
    const defaultAdmin: Admin = {
      id: 'admin_default',
      username: 'admin',
      password: 'admin123', // 默认密码，应该在首次登录后修改
      role: 'super_admin',
      createdAt: new Date().toISOString(),
    };
    saveAdmins([defaultAdmin]);
    return [defaultAdmin];
  }
  return admins;
}

// 保存管理员
export function saveAdmins(admins: Admin[]): void {
  writeData('admins', admins);
}

// 获取所有视频
export function getVideos(): Video[] {
  return readData<Video[]>('videos', []);
}

// 保存视频
export function saveVideos(videos: Video[]): void {
  writeData('videos', videos);
}

// 获取所有工单
export function getFeedbacks(): Feedback[] {
  return readData<Feedback[]>('feedbacks', []);
}

// 保存工单
export function saveFeedbacks(feedbacks: Feedback[]): void {
  writeData('feedbacks', feedbacks);
}

// 获取聊天消息
export function getChatMessages(): ChatMessage[] {
  return readData<ChatMessage[]>('chat_messages', []);
}

// 保存聊天消息
export function saveChatMessages(messages: ChatMessage[]): void {
  writeData('chat_messages', messages);
}

// 获取排盘记录
export function getPaipanRecords(): PaipanRecord[] {
  return readData<PaipanRecord[]>('paipan_records', []);
}

// 保存排盘记录
export function savePaipanRecords(records: PaipanRecord[]): void {
  writeData('paipan_records', records);
}

// 获取API配置
export function getApiConfig(): ApiConfig {
  return readData<ApiConfig>('api_config', {
    deepseekApiKey: '',
    deepseekEnabled: false,
  });
}

// 保存API配置
export function saveApiConfig(config: ApiConfig): void {
  writeData('api_config', config);
}
