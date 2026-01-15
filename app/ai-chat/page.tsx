'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { callDeepSeek, buildQimenQuery, type ChatMessage } from '@/lib/ai/deepseek';

export default function AiChatPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else {
      // 添加欢迎消息
      setMessages([
        {
          role: 'assistant',
          content: '您好！我是奇门遁甲AI助手，精通奇门遁甲、八字命理、择吉等传统文化知识。请问有什么可以帮助您的？',
        },
      ]);
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const queryMessages = buildQimenQuery(inputText);
      const response = await callDeepSeek([...messages, userMessage]);

      if (response.success && response.message) {
        const assistantMessage = response.message;
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant' as const,
            content: assistantMessage,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: `抱歉，${response.error || '系统出错了'}。请稍后重试或联系管理员配置API密钥。`,
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '抱歉，发生了错误。请稍后重试。',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    '如何看奇门遁甲的吉凶？',
    '什么是用神？',
    '如何选择婚嫁吉日？',
    '八门代表什么意思？',
    '如何判断方位吉凶？',
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-20 sm:pb-24 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto h-[calc(100vh-180px)] flex flex-col">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-4"
        >
          <div className="text-4xl sm:text-5xl mb-2">🤖</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-1">
            AI问答助手
          </h1>
          <p className="text-purple-300 text-sm">DeepSeek智能解答奇门遁甲问题</p>
        </motion.div>

        {/* 消息列表 */}
        <div className="flex-1 bg-slate-800/60 backdrop-blur-sm rounded-xl border border-purple-500/30 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 smooth-scroll">
            <AnimatePresence>
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] p-3 sm:p-4 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'bg-slate-700/80 text-gray-100'
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-1">
                      <span className="text-lg">
                        {msg.role === 'user' ? '👤' : '🤖'}
                      </span>
                      <span className="text-xs text-gray-300">
                        {msg.role === 'user' ? user.username : 'AI助手'}
                      </span>
                    </div>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-slate-700/80 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      🤖
                    </motion.div>
                    <span className="text-gray-300 text-sm">正在思考...</span>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* 快捷问题 */}
          {messages.length <= 1 && (
            <div className="p-4 border-t border-purple-500/30">
              <p className="text-xs text-gray-400 mb-2">快速提问：</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setInputText(question)}
                    className="px-3 py-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 rounded-full text-xs text-indigo-300 transition-all"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* 输入框 */}
          <div className="p-4 border-t border-purple-500/30">
            <div className="flex gap-2">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="输入您的问题... (Shift+Enter换行，Enter发送)"
                className="flex-1 px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none resize-none"
                rows={2}
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleSend}
                disabled={!inputText.trim() || isLoading}
                className="px-4 sm:px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                发送
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
