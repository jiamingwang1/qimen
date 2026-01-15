'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from '@/components/admin/Sidebar';

export default function AdminSettingsPage() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAdminAuthenticated, router]);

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
          <h1 className="text-3xl font-bold text-white mb-2">系统设置</h1>
          <p className="text-indigo-300">配置和管理系统参数</p>
        </motion.div>

        {/* 管理员信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">管理员信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-400 mb-1">用户名</p>
              <p className="text-white font-medium">{admin.username}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">邮箱</p>
              <p className="text-white font-medium">{admin.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">角色</p>
              <span className="inline-block px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-indigo-300 text-sm">
                {admin.role === 'super_admin' ? '超级管理员' : '管理员'}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">创建时间</p>
              <p className="text-white font-medium">
                {new Date(admin.createdAt).toLocaleString('zh-CN')}
              </p>
            </div>
          </div>

          {/* 修改密码按钮 */}
          <Link href="/admin/change-password">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-medium rounded-lg shadow-lg transition-all"
            >
              🔐 修改管理员密码
            </motion.button>
          </Link>
        </motion.div>

        {/* 系统信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">系统信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <div>
              <p className="text-sm text-gray-400 mb-1">前端框架</p>
              <p className="text-white font-medium">Next.js 15</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">UI框架</p>
              <p className="text-white font-medium">Tailwind CSS</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">动画库</p>
              <p className="text-white font-medium">Framer Motion</p>
            </div>
          </div>
        </motion.div>

        {/* 数据管理 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">数据管理</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg text-left transition-all"
            >
              <div className="text-2xl mb-2">💾</div>
              <p className="text-white font-medium mb-1">导出数据</p>
              <p className="text-sm text-gray-400">导出所有用户和排盘数据</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg text-left transition-all"
            >
              <div className="text-2xl mb-2">📥</div>
              <p className="text-white font-medium mb-1">导入数据</p>
              <p className="text-sm text-gray-400">从文件导入数据</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 rounded-lg text-left transition-all"
            >
              <div className="text-2xl mb-2">🧹</div>
              <p className="text-white font-medium mb-1">清理缓存</p>
              <p className="text-sm text-gray-400">清理系统临时数据</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-lg text-left transition-all"
              onClick={() => {
                if (
                  confirm(
                    '⚠️ 警告：此操作将清空所有数据，包括用户、排盘记录等，且不可恢复！\n\n确定要继续吗？'
                  )
                ) {
                  if (confirm('再次确认：真的要清空所有数据吗？')) {
                    localStorage.clear();
                    alert('所有数据已清空！');
                    router.push('/admin/login');
                  }
                }
              }}
            >
              <div className="text-2xl mb-2">🗑️</div>
              <p className="text-white font-medium mb-1">清空数据</p>
              <p className="text-sm text-gray-400">⚠️ 危险操作，不可恢复</p>
            </motion.button>
          </div>
        </motion.div>

        {/* 安全提示 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6"
        >
          <h3 className="text-lg font-bold text-amber-400 mb-3">⚠️ 安全提示</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• 本系统使用 localStorage 存储数据，仅供学习和演示使用</li>
            <li>• 请勿在生产环境中使用本系统</li>
            <li>• 所有密码均以明文存储，请勿使用真实重要密码</li>
            <li>• 清除浏览器缓存将导致所有数据丢失</li>
            <li>• 建议定期导出数据进行备份</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
