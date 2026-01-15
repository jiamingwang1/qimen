'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAdmin } from '@/contexts/AdminContext';

const menuItems = [
  { icon: '📊', label: '仪表板', path: '/admin/dashboard' },
  { icon: '👥', label: '用户管理', path: '/admin/users' },
  { icon: '📜', label: '排盘记录', path: '/admin/records' },
  { icon: '📺', label: '视频管理', path: '/admin/videos' },
  { icon: '📋', label: '工单管理', path: '/admin/feedbacks' },
  { icon: '📈', label: '数据统计', path: '/admin/stats' },
  { icon: '🤖', label: 'AI配置', path: '/admin/api-config' },
  { icon: '⚙️', label: '系统设置', path: '/admin/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { admin, adminLogout } = useAdmin();

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 to-indigo-900 border-r border-indigo-500/30 p-6 overflow-y-auto"
    >
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl">🛡️</span>
          <div>
            <h1 className="text-xl font-bold text-white">管理后台</h1>
            <p className="text-xs text-indigo-300">奇门遁甲系统</p>
          </div>
        </div>
      </div>

      {/* 管理员信息 */}
      {admin && (
        <div className="mb-6 p-4 bg-indigo-500/10 rounded-lg border border-indigo-500/30">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold">
              {admin.username[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{admin.username}</p>
              <p className="text-xs text-indigo-300 truncate">{admin.role === 'super_admin' ? '超级管理员' : '管理员'}</p>
            </div>
          </div>
        </div>
      )}

      {/* 菜单 */}
      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer
                  ${isActive
                    ? 'bg-indigo-500/20 border border-indigo-500/50 text-white'
                    : 'hover:bg-indigo-500/10 text-gray-300 hover:text-white'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* 快捷操作 */}
      <div className="space-y-2 border-t border-indigo-500/30 pt-6">
        <Link href="/">
          <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-500/10 text-gray-300 hover:text-white transition-all cursor-pointer"
          >
            <span className="text-xl">🏠</span>
            <span>返回前台</span>
          </motion.div>
        </Link>

        <motion.div
          whileHover={{ x: 4 }}
          onClick={adminLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/10 text-red-300 hover:text-red-200 transition-all cursor-pointer"
        >
          <span className="text-xl">🚪</span>
          <span>退出登录</span>
        </motion.div>
      </div>

      {/* 版本信息 */}
      <div className="mt-auto pt-6 text-center text-xs text-gray-500">
        <p>v0.2.0</p>
        <p className="mt-1">© 2026 奇门遁甲</p>
      </div>
    </motion.div>
  );
}
