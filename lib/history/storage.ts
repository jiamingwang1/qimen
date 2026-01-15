/**
 * 排盘历史记录存储
 */

import { PaiPanResult } from '@/lib/qimen/paipan';

export interface HistoryRecord {
  id: string;
  userId: string;
  paiPanResult: PaiPanResult;
  note?: string;
  createdAt: string;
}

const HISTORY_KEY = 'qimen_history';

// 获取用户的排盘历史
export function getUserHistory(userId: string): HistoryRecord[] {
  if (typeof window === 'undefined') return [];
  
  const historyJson = localStorage.getItem(HISTORY_KEY);
  const allHistory: HistoryRecord[] = historyJson ? JSON.parse(historyJson) : [];
  
  return allHistory
    .filter(record => record.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// 保存排盘记录
export function saveHistory(userId: string, paiPanResult: PaiPanResult, note?: string): HistoryRecord {
  if (typeof window === 'undefined') throw new Error('Cannot save in server environment');
  
  const historyJson = localStorage.getItem(HISTORY_KEY);
  const allHistory: HistoryRecord[] = historyJson ? JSON.parse(historyJson) : [];
  
  const newRecord: HistoryRecord = {
    id: Date.now().toString(),
    userId,
    paiPanResult,
    note,
    createdAt: new Date().toISOString(),
  };
  
  allHistory.push(newRecord);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(allHistory));
  
  return newRecord;
}

// 删除排盘记录
export function deleteHistory(recordId: string): boolean {
  if (typeof window === 'undefined') return false;
  
  const historyJson = localStorage.getItem(HISTORY_KEY);
  const allHistory: HistoryRecord[] = historyJson ? JSON.parse(historyJson) : [];
  
  const filteredHistory = allHistory.filter(record => record.id !== recordId);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filteredHistory));
  
  return true;
}

// 更新排盘记录备注
export function updateHistoryNote(recordId: string, note: string): boolean {
  if (typeof window === 'undefined') return false;
  
  const historyJson = localStorage.getItem(HISTORY_KEY);
  const allHistory: HistoryRecord[] = historyJson ? JSON.parse(historyJson) : [];
  
  const record = allHistory.find(r => r.id === recordId);
  if (!record) return false;
  
  record.note = note;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(allHistory));
  
  return true;
}

// 清空用户历史记录
export function clearUserHistory(userId: string): boolean {
  if (typeof window === 'undefined') return false;
  
  const historyJson = localStorage.getItem(HISTORY_KEY);
  const allHistory: HistoryRecord[] = historyJson ? JSON.parse(historyJson) : [];
  
  const filteredHistory = allHistory.filter(record => record.userId !== userId);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filteredHistory));
  
  return true;
}
