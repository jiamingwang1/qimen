// 工单/反馈存储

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

const FEEDBACK_KEY = 'qimendunjia_feedbacks';
const CHAT_KEY = 'qimendunjia_feedback_chats';

// 获取所有工单
export function getAllFeedbacks(): Feedback[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(FEEDBACK_KEY);
  return data ? JSON.parse(data) : [];
}

// 获取用户的工单
export function getUserFeedbacks(userId: string): Feedback[] {
  return getAllFeedbacks().filter(f => f.userId === userId);
}

// 获取单个工单
export function getFeedbackById(id: string): Feedback | null {
  const feedbacks = getAllFeedbacks();
  return feedbacks.find(f => f.id === id) || null;
}

// 创建工单
export function createFeedback(feedback: Omit<Feedback, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Feedback {
  const feedbacks = getAllFeedbacks();
  const newFeedback: Feedback = {
    ...feedback,
    id: `fb_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  feedbacks.unshift(newFeedback);
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbacks));
  return newFeedback;
}

// 更新工单状态
export function updateFeedbackStatus(id: string, status: Feedback['status'], reply?: string): boolean {
  const feedbacks = getAllFeedbacks();
  const index = feedbacks.findIndex(f => f.id === id);
  if (index === -1) return false;
  
  feedbacks[index].status = status;
  feedbacks[index].updatedAt = new Date().toISOString();
  if (reply) {
    feedbacks[index].reply = reply;
  }
  
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbacks));
  return true;
}

// 删除工单
export function deleteFeedback(id: string): boolean {
  const feedbacks = getAllFeedbacks();
  const filtered = feedbacks.filter(f => f.id !== id);
  if (filtered.length === feedbacks.length) return false;
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(filtered));
  // 同时删除相关聊天记录
  const chats = getAllChats().filter(c => c.feedbackId !== id);
  localStorage.setItem(CHAT_KEY, JSON.stringify(chats));
  return true;
}

// 获取工单的聊天记录
export function getFeedbackChats(feedbackId: string): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(CHAT_KEY);
  const chats: ChatMessage[] = data ? JSON.parse(data) : [];
  return chats.filter(c => c.feedbackId === feedbackId);
}

// 获取所有聊天记录
function getAllChats(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(CHAT_KEY);
  return data ? JSON.parse(data) : [];
}

// 发送聊天消息
export function sendChatMessage(feedbackId: string, sender: 'user' | 'admin', content: string): ChatMessage {
  const chats = getAllChats();
  const newMessage: ChatMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    feedbackId,
    sender,
    content,
    createdAt: new Date().toISOString(),
  };
  chats.push(newMessage);
  localStorage.setItem(CHAT_KEY, JSON.stringify(chats));
  
  // 更新工单的更新时间
  const feedbacks = getAllFeedbacks();
  const index = feedbacks.findIndex(f => f.id === feedbackId);
  if (index !== -1) {
    feedbacks[index].updatedAt = new Date().toISOString();
    if (feedbacks[index].status === 'pending') {
      feedbacks[index].status = 'processing';
    }
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbacks));
  }
  
  return newMessage;
}

// 获取统计数据
export function getFeedbackStats() {
  const feedbacks = getAllFeedbacks();
  return {
    total: feedbacks.length,
    pending: feedbacks.filter(f => f.status === 'pending').length,
    processing: feedbacks.filter(f => f.status === 'processing').length,
    resolved: feedbacks.filter(f => f.status === 'resolved').length,
    closed: feedbacks.filter(f => f.status === 'closed').length,
  };
}
