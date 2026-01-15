'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ProfilePage() {
  const { user, isAuthenticated, updateUser } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (user) {
      setUsername(user.username);
      setAvatar(user.avatar || '');
    }
  }, [isAuthenticated, user, router]);

  const handleSave = () => {
    if (user) {
      updateUser({ username, avatar });
      setIsEditing(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            个人中心
          </h1>
          <p className="text-purple-300">管理您的账户信息</p>
        </motion.div>

        {/* 用户信息卡片 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-800/90 to-purple-900/90 backdrop-blur-sm rounded-2xl p-8 border-2 border-purple-500/30 shadow-2xl mb-6"
        >
          {/* 头像 */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
              {user.username[0].toUpperCase()}
            </div>
          </div>

          {/* 用户信息 */}
          <div className="space-y-4">
            {/* 用户名 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                用户名
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              ) : (
                <p className="text-white text-lg">{user.username}</p>
              )}
            </div>

            {/* 邮箱（不可编辑） */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                邮箱地址
              </label>
              <p className="text-white text-lg">{user.email}</p>
              <p className="text-xs text-gray-400 mt-1">邮箱地址不可修改</p>
            </div>

            {/* 注册时间 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                注册时间
              </label>
              <p className="text-white text-lg">
                {new Date(user.createdAt).toLocaleString('zh-CN')}
              </p>
            </div>

            {/* 用户ID */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                用户ID
              </label>
              <p className="text-gray-400 text-sm font-mono">{user.id}</p>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            {isEditing ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium rounded-lg shadow-lg transition-all"
                >
                  保存修改
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsEditing(false);
                    setUsername(user.username);
                  }}
                  className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-all"
                >
                  取消
                </motion.button>
              </>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsEditing(true)}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                编辑资料
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* 统计信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="text-center">
              <div className="text-3xl mb-2">📜</div>
              <p className="text-2xl font-bold text-amber-400">-</p>
              <p className="text-sm text-purple-300 mt-1">排盘次数</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="text-center">
              <div className="text-3xl mb-2">⏱️</div>
              <p className="text-2xl font-bold text-amber-400">
                {Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24))}
              </p>
              <p className="text-sm text-purple-300 mt-1">注册天数</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="text-center">
              <div className="text-3xl mb-2">🌟</div>
              <p className="text-2xl font-bold text-amber-400">初学者</p>
              <p className="text-sm text-purple-300 mt-1">用户等级</p>
            </div>
          </div>
        </motion.div>

        {/* 快捷操作 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30"
        >
          <h3 className="text-lg font-bold text-amber-400 mb-4">快捷操作</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push('/history')}
              className="p-4 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg text-left transition-all"
            >
              <div className="text-2xl mb-2">📚</div>
              <p className="text-white font-medium">查看历史记录</p>
              <p className="text-sm text-gray-400 mt-1">浏览您的排盘历史</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push('/')}
              className="p-4 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg text-left transition-all"
            >
                <div className="text-2xl mb-2">🔮</div>
                <p className="text-white font-medium">开始排盘</p>
                <p className="text-sm text-gray-400 mt-1">创建新的奇门遁甲盘</p>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
