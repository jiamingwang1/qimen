'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/contexts/AdminContext';
import Sidebar from '@/components/admin/Sidebar';
import {
  getFeedbacks as getFeedbacksApi,
  getChatMessages as getChatMessagesApi,
  updateFeedback as updateFeedbackApi,
  sendChatMessage as sendChatMessageApi,
  deleteFeedback as deleteFeedbackApi,
  type Feedback,
  type ChatMessage,
} from '@/lib/api';

const statusMap: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: '待处理', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  processing: { label: '处理中', color: 'text-blue-700', bg: 'bg-blue-100' },
  resolved: { label: '已解决', color: 'text-green-700', bg: 'bg-green-100' },
  closed: { label: '已关闭', color: 'text-gray-700', bg: 'bg-gray-100' },
};

const typeMap: Record<string, { label: string; icon: string }> = {
  bug: { label: 'Bug报告', icon: '🐛' },
  suggestion: { label: '功能建议', icon: '💡' },
  question: { label: '使用疑问', icon: '❓' },
  other: { label: '其他', icon: '📝' },
};

export default function AdminFeedbacksPage() {
  const router = useRouter();
  const { isAdminAuthenticated } = useAdmin();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, processing: 0, resolved: 0, closed: 0 });
  const [filter, setFilter] = useState<string>('all');
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [replyText, setReplyText] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
      return;
    }
    loadData();
  }, [isAdminAuthenticated, router]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const result = await getFeedbacksApi();
      if (result.success && result.feedbacks) {
        setFeedbacks(result.feedbacks);
        // 计算统计数据
        const newStats = {
          total: result.feedbacks.length,
          pending: result.feedbacks.filter(f => f.status === 'pending').length,
          processing: result.feedbacks.filter(f => f.status === 'processing').length,
          resolved: result.feedbacks.filter(f => f.status === 'resolved').length,
          closed: result.feedbacks.filter(f => f.status === 'closed').length,
        };
        setStats(newStats);
      }
    } catch (error) {
      console.error('加载工单失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredFeedbacks = filter === 'all' 
    ? feedbacks 
    : feedbacks.filter(f => f.status === filter);

  const openDetail = async (feedback: Feedback) => {
    setSelectedFeedback(feedback);
    setReplyText(feedback.reply || '');
    setShowChat(false);
    
    try {
      const result = await getChatMessagesApi(feedback.id);
      if (result.success && result.messages) {
        setChatMessages(result.messages);
      }
    } catch (error) {
      console.error('加载聊天记录失败:', error);
    }
  };

  const handleUpdateStatus = async (status: Feedback['status']) => {
    if (!selectedFeedback) return;
    
    try {
      const result = await updateFeedbackApi({
        id: selectedFeedback.id,
        status,
        reply: replyText.trim() || undefined,
      });

      if (result.success) {
        loadData();
        setSelectedFeedback({ ...selectedFeedback, status, reply: replyText.trim() || selectedFeedback.reply });
      }
    } catch (error) {
      console.error('更新状态失败:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!selectedFeedback || !newMessage.trim()) return;
    
    try {
      const result = await sendChatMessageApi({
        feedbackId: selectedFeedback.id,
        sender: 'admin',
        content: newMessage.trim(),
      });

      if (result.success && result.message) {
        setChatMessages(prev => [...prev, result.message!]);
        setNewMessage('');
        loadData();
      }
    } catch (error) {
      console.error('发送消息失败:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个工单吗？')) return;
    
    try {
      const result = await deleteFeedbackApi(id);
      if (result.success) {
        loadData();
        setSelectedFeedback(null);
      }
    } catch (error) {
      console.error('删除失败:', error);
    }
  };

  if (!isAdminAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />

      <div className="flex-1 ml-64">
        {/* 头部 */}
        <div className="bg-white shadow-sm border-b border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-800">工单管理</h1>
          <p className="text-gray-500 mt-1">查看和处理用户反馈</p>
        </div>

        <div className="p-6">
          {/* 统计卡片 */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <div 
              onClick={() => setFilter('all')}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${filter === 'all' ? 'ring-2 ring-amber-500' : 'hover:shadow-md'}`}
            >
              <div className="text-3xl font-bold text-gray-800">{stats.total}</div>
              <div className="text-gray-500 text-sm">全部工单</div>
            </div>
            <div 
              onClick={() => setFilter('pending')}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${filter === 'pending' ? 'ring-2 ring-yellow-500' : 'hover:shadow-md'}`}
            >
              <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-gray-500 text-sm">待处理</div>
            </div>
            <div 
              onClick={() => setFilter('processing')}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${filter === 'processing' ? 'ring-2 ring-blue-500' : 'hover:shadow-md'}`}
            >
              <div className="text-3xl font-bold text-blue-600">{stats.processing}</div>
              <div className="text-gray-500 text-sm">处理中</div>
            </div>
            <div 
              onClick={() => setFilter('resolved')}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${filter === 'resolved' ? 'ring-2 ring-green-500' : 'hover:shadow-md'}`}
            >
              <div className="text-3xl font-bold text-green-600">{stats.resolved}</div>
              <div className="text-gray-500 text-sm">已解决</div>
            </div>
            <div 
              onClick={() => setFilter('closed')}
              className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${filter === 'closed' ? 'ring-2 ring-gray-500' : 'hover:shadow-md'}`}
            >
              <div className="text-3xl font-bold text-gray-600">{stats.closed}</div>
              <div className="text-gray-500 text-sm">已关闭</div>
            </div>
          </div>

          <div className="flex gap-6">
            {/* 工单列表 */}
            <div className="flex-1 bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-bold text-gray-800">
                  {filter === 'all' ? '全部工单' : statusMap[filter]?.label} ({filteredFeedbacks.length})
                </h2>
              </div>

              <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                {isLoading ? (
                  <div className="p-8 text-center text-gray-400">
                    <div className="text-4xl mb-2 animate-spin">📭</div>
                    <p>加载中...</p>
                  </div>
                ) : filteredFeedbacks.length === 0 ? (
                  <div className="p-8 text-center text-gray-400">
                    <div className="text-4xl mb-2">📭</div>
                    <p>暂无工单</p>
                  </div>
                ) : (
                  filteredFeedbacks.map((feedback) => (
                    <div
                      key={feedback.id}
                      onClick={() => openDetail(feedback)}
                      className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedFeedback?.id === feedback.id ? 'bg-amber-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${statusMap[feedback.status].bg} ${statusMap[feedback.status].color}`}>
                            {statusMap[feedback.status].label}
                          </span>
                          <span className="text-sm text-gray-500">
                            {typeMap[feedback.type]?.icon} {typeMap[feedback.type]?.label}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(feedback.createdAt).toLocaleDateString('zh-CN')}
                        </span>
                      </div>
                      <h3 className="font-medium text-gray-800 mb-1">{feedback.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{feedback.content}</p>
                      <div className="mt-2 text-xs text-gray-400">
                        用户：{feedback.username}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* 工单详情 */}
            <AnimatePresence>
              {selectedFeedback && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="w-96 bg-white rounded-xl shadow-sm overflow-hidden"
                >
                  {/* 切换Tab */}
                  <div className="flex border-b border-gray-200">
                    <button
                      onClick={() => setShowChat(false)}
                      className={`flex-1 py-3 text-sm font-medium ${!showChat ? 'text-amber-600 border-b-2 border-amber-600' : 'text-gray-500'}`}
                    >
                      工单详情
                    </button>
                    <button
                      onClick={() => setShowChat(true)}
                      className={`flex-1 py-3 text-sm font-medium ${showChat ? 'text-amber-600 border-b-2 border-amber-600' : 'text-gray-500'}`}
                    >
                      在线沟通 ({chatMessages.length})
                    </button>
                  </div>

                  {!showChat ? (
                    /* 详情视图 */
                    <div className="p-4 space-y-4 max-h-[550px] overflow-y-auto">
                      {/* 状态 */}
                      <div className="flex items-center justify-between">
                        <span className={`px-3 py-1 rounded-full text-sm ${statusMap[selectedFeedback.status].bg} ${statusMap[selectedFeedback.status].color}`}>
                          {statusMap[selectedFeedback.status].label}
                        </span>
                        <button
                          onClick={() => handleDelete(selectedFeedback.id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          删除
                        </button>
                      </div>

                      {/* 基本信息 */}
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{selectedFeedback.title}</h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                          <span>{typeMap[selectedFeedback.type]?.icon} {typeMap[selectedFeedback.type]?.label}</span>
                          <span>·</span>
                          <span>{selectedFeedback.username}</span>
                        </div>
                      </div>

                      {/* 内容 */}
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-sm text-gray-500 mb-1">问题描述</div>
                        <p className="text-gray-700 whitespace-pre-wrap">{selectedFeedback.content}</p>
                      </div>

                      {/* 联系方式 */}
                      {selectedFeedback.contact && (
                        <div className="bg-blue-50 rounded-lg p-3">
                          <div className="text-sm text-blue-600 mb-1">联系方式</div>
                          <p className="text-blue-800">{selectedFeedback.contact}</p>
                        </div>
                      )}

                      {/* 时间 */}
                      <div className="text-xs text-gray-400 space-y-1">
                        <div>创建时间：{new Date(selectedFeedback.createdAt).toLocaleString('zh-CN')}</div>
                        <div>更新时间：{new Date(selectedFeedback.updatedAt).toLocaleString('zh-CN')}</div>
                      </div>

                      {/* 回复 */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          回复内容
                        </label>
                        <textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="输入回复内容..."
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none text-sm"
                        />
                      </div>

                      {/* 操作按钮 */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleUpdateStatus('processing')}
                          className="py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
                        >
                          标记处理中
                        </button>
                        <button
                          onClick={() => handleUpdateStatus('resolved')}
                          className="py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
                        >
                          标记已解决
                        </button>
                        <button
                          onClick={() => handleUpdateStatus('closed')}
                          className="py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm col-span-2"
                        >
                          关闭工单
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* 聊天视图 */
                    <div className="flex flex-col h-[550px]">
                      {/* 消息列表 */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {/* 初始问题 */}
                        <div className="flex justify-start">
                          <div className="max-w-[80%] bg-gray-100 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-2">
                            <div className="text-xs text-gray-500 mb-1">{selectedFeedback.username}</div>
                            <p className="text-sm">{selectedFeedback.content}</p>
                          </div>
                        </div>

                        {chatMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                                msg.sender === 'admin'
                                  ? 'bg-amber-500 text-white rounded-tr-sm'
                                  : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                              }`}
                            >
                              <div className={`text-xs mb-1 ${msg.sender === 'admin' ? 'text-white/70' : 'text-gray-500'}`}>
                                {msg.sender === 'admin' ? '客服' : selectedFeedback.username}
                              </div>
                              <p className="text-sm">{msg.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* 输入框 */}
                      <div className="p-4 border-t bg-gray-50">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="输入消息..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-amber-500 text-sm"
                          />
                          <button
                            onClick={handleSendMessage}
                            disabled={!newMessage.trim()}
                            className="px-4 py-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 disabled:opacity-50 text-sm"
                          >
                            发送
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
