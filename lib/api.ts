// 前端API调用工具库

const API_BASE = '/api';

// 通用请求函数
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();
    
    if (data.success) {
      return { success: true, data };
    } else {
      return { success: false, error: data.error || '请求失败' };
    }
  } catch (error) {
    console.error('API请求错误:', error);
    return { success: false, error: '网络请求失败' };
  }
}

// ============ 用户相关API ============

export interface User {
  id: string;
  username: string;
  email: string;
  birthDate?: string;
  createdAt: string;
}

// 用户注册
export async function registerUser(data: {
  username: string;
  email: string;
  password: string;
  birthDate?: string;
}): Promise<{ success: boolean; user?: User; error?: string }> {
  const result = await request<{ user: User }>('/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, user: result.data.user };
  }
  return { success: false, error: result.error };
}

// 用户登录
export async function loginUser(data: {
  username: string;
  password: string;
}): Promise<{ success: boolean; user?: User; error?: string }> {
  const result = await request<{ user: User }>('/users/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, user: result.data.user };
  }
  return { success: false, error: result.error };
}

// 获取所有用户
export async function getUsers(): Promise<{ success: boolean; users?: User[]; error?: string }> {
  const result = await request<{ users: User[] }>('/users');
  
  if (result.success && result.data) {
    return { success: true, users: result.data.users };
  }
  return { success: false, error: result.error };
}

// 删除用户
export async function deleteUser(userId: string): Promise<{ success: boolean; error?: string }> {
  return request(`/users?id=${userId}`, { method: 'DELETE' });
}

// 修改用户密码
export async function changeUserPassword(data: {
  userId: string;
  oldPassword: string;
  newPassword: string;
}): Promise<{ success: boolean; error?: string }> {
  return request('/users/password', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ============ 管理员相关API ============

export interface Admin {
  id: string;
  username: string;
  role: 'admin' | 'super_admin';
  createdAt: string;
}

// 管理员登录
export async function loginAdmin(data: {
  username: string;
  password: string;
}): Promise<{ success: boolean; admin?: Admin; error?: string }> {
  const result = await request<{ admin: Admin }>('/admin/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, admin: result.data.admin };
  }
  return { success: false, error: result.error };
}

// 修改管理员密码
export async function changeAdminPassword(data: {
  adminId: string;
  oldPassword: string;
  newPassword: string;
}): Promise<{ success: boolean; error?: string }> {
  return request('/admin/password', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

// ============ 视频相关API ============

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

// 获取所有视频
export async function getVideos(): Promise<{ success: boolean; videos?: Video[]; error?: string }> {
  const result = await request<{ videos: Video[] }>('/videos');
  
  if (result.success && result.data) {
    return { success: true, videos: result.data.videos };
  }
  return { success: false, error: result.error };
}

// 添加视频
export async function addVideo(data: {
  title: string;
  description?: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  category?: string;
  uploadedBy?: string;
}): Promise<{ success: boolean; video?: Video; error?: string }> {
  const result = await request<{ video: Video }>('/videos', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, video: result.data.video };
  }
  return { success: false, error: result.error };
}

// 删除视频
export async function deleteVideo(videoId: string): Promise<{ success: boolean; error?: string }> {
  return request(`/videos?id=${videoId}`, { method: 'DELETE' });
}

// 更新视频（点赞、播放量等）
export async function updateVideo(data: {
  id: string;
  action?: 'view' | 'like' | 'unlike';
  [key: string]: any;
}): Promise<{ success: boolean; video?: Video; error?: string }> {
  const result = await request<{ video: Video }>('/videos', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, video: result.data.video };
  }
  return { success: false, error: result.error };
}

// ============ 工单相关API ============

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

export interface ChatMessage {
  id: string;
  feedbackId: string;
  sender: 'user' | 'admin';
  content: string;
  createdAt: string;
}

// 获取工单
export async function getFeedbacks(userId?: string): Promise<{ success: boolean; feedbacks?: Feedback[]; error?: string }> {
  const endpoint = userId ? `/feedbacks?userId=${userId}` : '/feedbacks';
  const result = await request<{ feedbacks: Feedback[] }>(endpoint);
  
  if (result.success && result.data) {
    return { success: true, feedbacks: result.data.feedbacks };
  }
  return { success: false, error: result.error };
}

// 创建工单
export async function createFeedback(data: {
  userId: string;
  username: string;
  type: 'bug' | 'suggestion' | 'question' | 'other';
  title: string;
  content: string;
  contact?: string;
}): Promise<{ success: boolean; feedback?: Feedback; error?: string }> {
  const result = await request<{ feedback: Feedback }>('/feedbacks', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, feedback: result.data.feedback };
  }
  return { success: false, error: result.error };
}

// 更新工单
export async function updateFeedback(data: {
  id: string;
  status?: 'pending' | 'processing' | 'resolved' | 'closed';
  reply?: string;
}): Promise<{ success: boolean; feedback?: Feedback; error?: string }> {
  const result = await request<{ feedback: Feedback }>('/feedbacks', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, feedback: result.data.feedback };
  }
  return { success: false, error: result.error };
}

// 删除工单
export async function deleteFeedback(feedbackId: string): Promise<{ success: boolean; error?: string }> {
  return request(`/feedbacks?id=${feedbackId}`, { method: 'DELETE' });
}

// 获取聊天消息
export async function getChatMessages(feedbackId: string): Promise<{ success: boolean; messages?: ChatMessage[]; error?: string }> {
  const result = await request<{ messages: ChatMessage[] }>(`/feedbacks/chat?feedbackId=${feedbackId}`);
  
  if (result.success && result.data) {
    return { success: true, messages: result.data.messages };
  }
  return { success: false, error: result.error };
}

// 发送聊天消息
export async function sendChatMessage(data: {
  feedbackId: string;
  sender: 'user' | 'admin';
  content: string;
}): Promise<{ success: boolean; message?: ChatMessage; error?: string }> {
  const result = await request<{ message: ChatMessage }>('/feedbacks/chat', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, message: result.data.message };
  }
  return { success: false, error: result.error };
}

// ============ 排盘记录API ============

export interface PaipanRecord {
  id: string;
  userId: string;
  type: 'xuantian' | 'shijia';
  dateTime: string;
  result: any;
  createdAt: string;
}

// 获取排盘记录
export async function getRecords(userId?: string): Promise<{ success: boolean; records?: PaipanRecord[]; error?: string }> {
  const endpoint = userId ? `/records?userId=${userId}` : '/records';
  const result = await request<{ records: PaipanRecord[] }>(endpoint);
  
  if (result.success && result.data) {
    return { success: true, records: result.data.records };
  }
  return { success: false, error: result.error };
}

// 保存排盘记录
export async function saveRecord(data: {
  userId: string;
  type: 'xuantian' | 'shijia';
  dateTime: string;
  result: any;
}): Promise<{ success: boolean; record?: PaipanRecord; error?: string }> {
  const result = await request<{ record: PaipanRecord }>('/records', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  
  if (result.success && result.data) {
    return { success: true, record: result.data.record };
  }
  return { success: false, error: result.error };
}

// 删除排盘记录
export async function deleteRecord(recordId: string): Promise<{ success: boolean; error?: string }> {
  return request(`/records?id=${recordId}`, { method: 'DELETE' });
}

// ============ API配置 ============

// 获取API配置
export async function getApiConfigPublic(): Promise<{ success: boolean; config?: { deepseekApiKey: string; deepseekEnabled: boolean }; error?: string }> {
  const result = await request<{ config: { deepseekApiKey: string; deepseekEnabled: boolean } }>('/config');
  
  if (result.success && result.data) {
    return { success: true, config: result.data.config };
  }
  return { success: false, error: result.error };
}

// 获取完整API密钥（管理员用）
export async function getApiKeyFull(): Promise<{ success: boolean; apiKey?: string; enabled?: boolean; error?: string }> {
  const result = await request<{ apiKey: string; enabled: boolean }>('/config', {
    method: 'POST',
  });
  
  if (result.success && result.data) {
    return { success: true, apiKey: result.data.apiKey, enabled: result.data.enabled };
  }
  return { success: false, error: result.error };
}

// 更新API配置
export async function updateApiConfig(data: {
  deepseekApiKey?: string;
  deepseekEnabled?: boolean;
}): Promise<{ success: boolean; error?: string }> {
  return request('/config', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
