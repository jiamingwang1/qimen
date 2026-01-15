'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { 
  createFeedback as createFeedbackApi, 
  getFeedbacks as getFeedbacksApi, 
  getChatMessages as getChatMessagesApi,
  sendChatMessage as sendChatMessageApi,
  type Feedback,
  type ChatMessage 
} from '@/lib/api';

const feedbackTypes = [
  { value: 'bug', label: '🐛 Bug报告', desc: '发现了系统问题' },
  { value: 'suggestion', label: '💡 功能建议', desc: '希望增加的功能' },
  { value: 'question', label: '❓ 使用疑问', desc: '使用中遇到的问题' },
  { value: 'other', label: '📝 其他', desc: '其他类型的反馈' },
];

const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: '待处理', color: 'bg-yellow-100 text-yellow-800' },
  processing: { label: '处理中', color: 'bg-blue-100 text-blue-800' },
  resolved: { label: '已解决', color: 'bg-green-100 text-green-800' },
  closed: { label: '已关闭', color: 'bg-gray-100 text-gray-800' },
};

export default function FeedbackPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'submit' | 'list' | 'chat'>('submit');
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // 提交表单
  const [formData, setFormData] = useState({
    type: 'suggestion' as 'bug' | 'suggestion' | 'question' | 'other',
    title: '',
    content: '',
    contact: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    loadFeedbacks();
  }, [isAuthenticated, router]);

  const loadFeedbacks = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const result = await getFeedbacksApi(user.id);
      if (result.success && result.feedbacks) {
        setFeedbacks(result.feedbacks);
      }
    } catch (error) {
      console.error('加载工单失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !formData.title.trim() || !formData.content.trim()) return;

    setIsSubmitting(true);
    
    try {
      const result = await createFeedbackApi({
        userId: user.id,
        username: user.username,
        type: formData.type,
        title: formData.title.trim(),
        content: formData.content.trim(),
        contact: formData.contact.trim(),
      });

      if (result.success) {
        setSubmitSuccess(true);
        setFormData({ type: 'suggestion', title: '', content: '', contact: '' });
        loadFeedbacks();

        setTimeout(() => {
          setSubmitSuccess(false);
          setActiveTab('list');
        }, 2000);
      } else {
        alert(result.error || '提交失败');
      }
    } catch (error) {
      alert('提交失败');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openChat = async (feedback: Feedback) => {
    setSelectedFeedback(feedback);
    try {
      const result = await getChatMessagesApi(feedback.id);
      if (result.success && result.messages) {
        setChatMessages(result.messages);
      }
    } catch (error) {
      console.error('加载聊天记录失败:', error);
    }
    setActiveTab('chat');
  };

  const handleSendMessage = async () => {
    if (!selectedFeedback || !newMessage.trim()) return;
    
    try {
      const result = await sendChatMessageApi({
        feedbackId: selectedFeedback.id,
        sender: 'user',
        content: newMessage.trim(),
      });

      if (result.success && result.message) {
        setChatMessages(prev => [...prev, result.message!]);
        setNewMessage('');
        loadFeedbacks();
      }
    } catch (error) {
      console.error('发送消息失败:', error);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 pb-20">
      {/* 头部 */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6 pb-8">
        <div className="max-w-lg mx-auto">
          <button 
            onClick={() => activeTab === 'chat' ? setActiveTab('list') : router.back()}
            className="mb-4 flex items-center gap-2 text-white/80 hover:text-white"
          >
            ← 返回
          </button>
          <h1 className="text-2xl font-bold">
            {activeTab === 'chat' ? '在线客服' : '反馈建议'}
          </h1>
          <p className="text-white/80 mt-1">
            {activeTab === 'chat' ? '与客服实时沟通' : '您的反馈是我们进步的动力'}
          </p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 -mt-4">
        {/* Tab切换 */}
        {activeTab !== 'chat' && (
          <div className="bg-white rounded-xl shadow-lg p-1 flex mb-4">
            <button
              onClick={() => setActiveTab('submit')}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'submit'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              提交反馈
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'list'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              我的工单 ({feedbacks.length})
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* 提交反馈 */}
          {activeTab === 'submit' && (
            <motion.div
              key="submit"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              {submitSuccess ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-green-600">提交成功！</h3>
                  <p className="text-gray-500 mt-2">我们会尽快处理您的反馈</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* 反馈类型 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      反馈类型
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {feedbackTypes.map((type) => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, type: type.value as any })}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${
                            formData.type === type.value
                              ? 'border-amber-500 bg-amber-50'
                              : 'border-gray-200 hover:border-amber-300'
                          }`}
                        >
                          <div className="font-medium">{type.label}</div>
                          <div className="text-xs text-gray-500">{type.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 标题 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      标题 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="简要描述您的问题或建议"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                      required
                    />
                  </div>

                  {/* 详细内容 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      详细描述 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      placeholder="请详细描述您遇到的问题或建议..."
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none"
                      required
                    />
                  </div>

                  {/* 联系方式 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      联系方式（选填）
                    </label>
                    <input
                      type="text"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="邮箱或手机号，方便我们联系您"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? '提交中...' : '提交反馈'}
                  </button>
                </form>
              )}
            </motion.div>
          )}

          {/* 工单列表 */}
          {activeTab === 'list' && (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-3"
            >
              {isLoading ? (
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                  <div className="text-6xl mb-4 animate-spin">📭</div>
                  <p className="text-gray-500">加载中...</p>
                </div>
              ) : feedbacks.length === 0 ? (
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                  <div className="text-6xl mb-4">📭</div>
                  <p className="text-gray-500">暂无工单记录</p>
                  <button
                    onClick={() => setActiveTab('submit')}
                    className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600"
                  >
                    提交反馈
                  </button>
                </div>
              ) : (
                feedbacks.map((feedback) => (
                  <motion.div
                    key={feedback.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-xl shadow-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${statusMap[feedback.status].color}`}>
                            {statusMap[feedback.status].label}
                          </span>
                          <span className="text-xs text-gray-400">
                            {feedbackTypes.find(t => t.value === feedback.type)?.label}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-800">{feedback.title}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{feedback.content}</p>
                    
                    {feedback.reply && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                        <div className="text-xs text-green-600 font-medium mb-1">客服回复：</div>
                        <p className="text-sm text-green-800">{feedback.reply}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{new Date(feedback.createdAt).toLocaleString('zh-CN')}</span>
                      <button
                        onClick={() => openChat(feedback)}
                        className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition-colors"
                      >
                        💬 联系客服
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* 在线客服聊天 */}
          {activeTab === 'chat' && selectedFeedback && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              {/* 工单信息 */}
              <div className="bg-gray-50 p-4 border-b">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusMap[selectedFeedback.status].color}`}>
                    {statusMap[selectedFeedback.status].label}
                  </span>
                </div>
                <h3 className="font-bold text-gray-800">{selectedFeedback.title}</h3>
              </div>

              {/* 聊天记录 */}
              <div className="h-80 overflow-y-auto p-4 space-y-3">
                {/* 初始问题 */}
                <div className="flex justify-end">
                  <div className="max-w-[80%] bg-amber-500 text-white rounded-2xl rounded-tr-sm px-4 py-2">
                    <p className="text-sm">{selectedFeedback.content}</p>
                    <div className="text-xs text-white/70 mt-1">
                      {new Date(selectedFeedback.createdAt).toLocaleTimeString('zh-CN')}
                    </div>
                  </div>
                </div>

                {/* 聊天消息 */}
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        msg.sender === 'user'
                          ? 'bg-amber-500 text-white rounded-tr-sm'
                          : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                      }`}
                    >
                      {msg.sender === 'admin' && (
                        <div className="text-xs text-amber-600 font-medium mb-1">客服</div>
                      )}
                      <p className="text-sm">{msg.content}</p>
                      <div className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                        {new Date(msg.createdAt).toLocaleTimeString('zh-CN')}
                      </div>
                    </div>
                  </div>
                ))}

                {chatMessages.length === 0 && (
                  <div className="text-center text-gray-400 py-8">
                    <div className="text-4xl mb-2">💬</div>
                    <p>客服会尽快回复您</p>
                  </div>
                )}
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
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 transition-all"
                  >
                    发送
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
