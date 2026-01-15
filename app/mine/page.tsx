'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function MinePage() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const menuItems = [
    { icon: '📜', title: '排盘历史', desc: '查看您的排盘记录', path: '/history' },
    { icon: '🤖', title: 'AI问答助手', desc: '智能解读卦象', path: '/ai-chat', highlight: true },
    { icon: '📺', title: '视频教程', desc: '系统学习玄学知识', path: '/videos' },
    { icon: '💬', title: '意见反馈', desc: '帮助我们改进', path: '/feedback' },
    { icon: '⚙️', title: '个人设置', desc: '账户和应用设置', path: '/profile' },
    { icon: '🔐', title: '修改密码', desc: '更新您的密码', path: '/change-password' },
    { icon: 'ℹ️', title: '关于我们', desc: '了解奇门遁甲', path: '/about' },
    { icon: '💝', title: '支持本站', desc: '您的支持是我们的动力', path: '/support', special: true },
  ];

  const handleLogout = () => {
    logout();
    router.push('/home');
  };

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 relative z-10">
      <div className="max-w-2xl mx-auto">
        {/* 用户信息卡片 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-gold rounded-2xl p-6 mb-6"
        >
          {isAuthenticated && user ? (
            <div className="flex items-center gap-4">
              {/* 头像 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-star-400 to-star-600 flex items-center justify-center text-3xl font-bold text-cosmic-800 border-4 border-star-300 shadow-glow-gold"
              >
                {user.username[0].toUpperCase()}
              </motion.div>
              
              <div className="flex-1">
                <h2 className="text-xl font-bold text-white mb-1">{user.username}</h2>
                <p className="text-gray-400 text-sm">{user.email}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-star-400/20 text-star-400 text-xs rounded-full border border-star-400/30">
                    {Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24))} 天
                  </span>
                </div>
              </div>

              <Link href="/profile">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 glass rounded-xl text-sm text-gray-300 hover:text-white transition-colors"
                >
                  编辑
                </motion.button>
              </Link>
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="text-5xl mb-4">👤</div>
              <p className="text-gray-400 mb-4">登录后享受更多功能</p>
              <div className="flex gap-3 justify-center">
                <Link href="/login">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-gradient-to-r from-star-400 to-star-500 text-cosmic-800 rounded-xl font-semibold"
                  >
                    登录
                  </motion.button>
                </Link>
                <Link href="/register">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 glass text-gray-300 rounded-xl font-medium"
                  >
                    注册
                  </motion.button>
                </Link>
              </div>
            </div>
          )}
        </motion.div>

        {/* 统计数据 */}
        {isAuthenticated && user && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-3 mb-6"
          >
            {[
              { label: '排盘次数', value: '-' },
              { label: '注册天数', value: Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)).toString() },
              { label: '等级', value: '初学者' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + index * 0.05 }}
                className="glass rounded-xl p-4 text-center"
              >
                <div className="text-xl font-bold text-star-400 mb-1">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* 菜单列表 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          {menuItems.map((item, index) => (
            <Link key={item.path} href={item.path}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.03 }}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                  item.highlight 
                    ? 'glass border border-ancient-400/30 hover:border-ancient-400/50' 
                    : item.special
                    ? 'glass border border-cinnabar-400/30 hover:border-cinnabar-400/50'
                    : 'glass hover:bg-white/10'
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <div className="flex-1">
                  <h3 className={`font-medium ${
                    item.highlight ? 'text-ancient-400' : item.special ? 'text-cinnabar-400' : 'text-white'
                  }`}>{item.title}</h3>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* 退出登录 */}
        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6"
          >
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              className="w-full py-3 glass rounded-xl text-cinnabar-400 font-medium hover:bg-cinnabar-500/10 transition-colors flex items-center justify-center gap-2"
            >
              <span>🚪</span> 退出登录
            </motion.button>
          </motion.div>
        )}

        {/* 版本信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-xs">奇门遁甲 v2.0.0</p>
          <p className="text-gray-600 text-xs mt-1">玄天派 · 九天玄女传承</p>
        </motion.div>
      </div>
    </div>
  );
}
