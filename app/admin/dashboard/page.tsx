'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { getSystemStats, getUserManagementList } from '@/lib/admin/storage';
import type { SystemStats } from '@/lib/admin/types';

export default function AdminDashboard() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [recentUsers, setRecentUsers] = useState<any[]>([]);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    } else {
      loadData();
    }
  }, [isAdminAuthenticated, router]);

  const loadData = () => {
    const systemStats = getSystemStats();
    setStats(systemStats);

    const users = getUserManagementList();
    setRecentUsers(users.slice(0, 5));
  };

  if (!admin) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">仪表板</h1>
          <p className="text-indigo-300">系统概览和实时数据</p>
        </motion.div>

        {/* 统计卡片 */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">👥</span>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">{stats.totalUsers}</p>
                  <p className="text-sm text-blue-300">总用户数</p>
                </div>
              </div>
              <div className="text-xs text-blue-200">
                今日新增: +{stats.todayUsers}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">📜</span>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">{stats.totalPaipan}</p>
                  <p className="text-sm text-purple-300">排盘总数</p>
                </div>
              </div>
              <div className="text-xs text-purple-200">
                今日排盘: +{stats.todayPaipan}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/30"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">✅</span>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">{stats.activeUsers}</p>
                  <p className="text-sm text-green-300">活跃用户</p>
                </div>
              </div>
              <div className="text-xs text-green-200">
                活跃率: {stats.totalUsers > 0 ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0}%
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-amber-500/20 to-amber-600/20 backdrop-blur-sm rounded-xl p-6 border border-amber-500/30"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">📊</span>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">
                    {stats.totalUsers > 0 ? (stats.totalPaipan / stats.totalUsers).toFixed(1) : 0}
                  </p>
                  <p className="text-sm text-amber-300">人均排盘</p>
                </div>
              </div>
              <div className="text-xs text-amber-200">
                系统健康度: 良好
              </div>
            </motion.div>
          </div>
        )}

        {/* 内容区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 最新用户 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
          >
            <h2 className="text-xl font-bold text-white mb-4">最新用户</h2>
            <div className="space-y-3">
              {recentUsers.length === 0 ? (
                <p className="text-gray-400 text-center py-8">暂无用户数据</p>
              ) : (
                recentUsers.map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="flex items-center justify-between p-3 bg-indigo-500/10 rounded-lg hover:bg-indigo-500/20 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold">
                        {user.username[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium">{user.username}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-indigo-300">{user.paipanCount} 次排盘</p>
                      <p className="text-xs text-gray-400">
                        {new Date(user.createdAt).toLocaleDateString('zh-CN')}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>

          {/* 快捷操作 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
          >
            <h2 className="text-xl font-bold text-white mb-4">快捷操作</h2>
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/admin/users')}
                className="p-4 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition-all"
              >
                <div className="text-3xl mb-2">👥</div>
                <p className="text-white font-medium">用户管理</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/admin/records')}
                className="p-4 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg transition-all"
              >
                <div className="text-3xl mb-2">📜</div>
                <p className="text-white font-medium">排盘记录</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/admin/stats')}
                className="p-4 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg transition-all"
              >
                <div className="text-3xl mb-2">📈</div>
                <p className="text-white font-medium">数据统计</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/admin/settings')}
                className="p-4 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 rounded-lg transition-all"
              >
                <div className="text-3xl mb-2">⚙️</div>
                <p className="text-white font-medium">系统设置</p>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* 系统信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
        >
          <h2 className="text-xl font-bold text-white mb-4">系统信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">系统版本</p>
              <p className="text-white font-medium">v0.2.0</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">运行状态</p>
              <p className="text-green-400 font-medium">● 正常运行</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">数据存储</p>
              <p className="text-white font-medium">LocalStorage</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
