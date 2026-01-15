'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  const features = [
    {
      icon: '🔮',
      title: '奇门排盘',
      desc: '精准推演天地玄机',
      path: '/paipan',
      color: 'gold',
    },
    {
      icon: '🎴',
      title: '周易卜卦',
      desc: '六十四卦指引迷津',
      path: '/divination',
      color: 'purple',
    },
    {
      icon: '🤖',
      title: 'AI 解读',
      desc: '智能分析卦象含义',
      path: '/ai-chat',
      color: 'cyan',
    },
    {
      icon: '📚',
      title: '视频教程',
      desc: '系统学习玄学知识',
      path: '/videos',
      color: 'gold',
    },
  ];

  const tools = [
    { icon: '📅', title: '择吉日', path: '/tools/jiri' },
    { icon: '⏰', title: '查时辰', path: '/tools/shichen' },
    { icon: '🧭', title: '方位指南', path: '/tools/fangwei' },
    { icon: '🌙', title: '农历转换', path: '/tools/nongli' },
  ];

  const getCardStyle = (color: string) => {
    const styles: Record<string, string> = {
      gold: 'border-gold-500/15 hover:border-gold-500/30 hover:bg-gold-500/5',
      purple: 'border-purple-500/15 hover:border-purple-500/30 hover:bg-purple-500/5',
      cyan: 'border-cyan-500/15 hover:border-cyan-500/30 hover:bg-cyan-500/5',
    };
    return styles[color] || styles.gold;
  };

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        {/* 顶部欢迎区域 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          {/* 太极动画 */}
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            <span className="text-6xl sm:text-7xl">☯️</span>
          </motion.div>

          <h1 className="text-2xl sm:text-4xl font-bold mb-2">
            <span className="gradient-text-gold">奇门遁甲</span>
          </h1>
          <p className="text-gray-400 text-sm">
            传承千年智慧 · 洞察天地玄机
          </p>
          {user && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gold-500/70 text-sm mt-2"
            >
              欢迎回来，{user.username}
            </motion.p>
          )}
        </motion.div>

        {/* 核心功能卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          {features.map((feature, index) => (
            <Link key={feature.path} href={feature.path}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  glass rounded-2xl p-5 border cursor-pointer
                  transition-all duration-300 ${getCardStyle(feature.color)}
                `}
              >
                <span className="text-3xl sm:text-4xl mb-3 block">{feature.icon}</span>
                <h3 className="text-white font-bold text-base sm:text-lg mb-1">{feature.title}</h3>
                <p className="text-gray-400 text-xs">{feature.desc}</p>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* 快捷工具 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
            <span className="text-gold-500">⚡</span> 快捷工具
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {tools.map((tool, index) => (
              <Link key={tool.path} href={tool.path}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + index * 0.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass rounded-xl p-3 text-center cursor-pointer border border-white/5 hover:border-gold-500/20 hover:bg-white/5 transition-all"
                >
                  <span className="text-xl sm:text-2xl block mb-1">{tool.icon}</span>
                  <span className="text-xs text-gray-300">{tool.title}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* 今日提示 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-gold rounded-2xl p-5"
        >
          <div className="flex items-start gap-3">
            <div className="text-3xl animate-float">💡</div>
            <div className="flex-1">
              <h3 className="text-gold-400 font-bold mb-2">今日提示</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                「天有时，地有利，人有为」—— 善用奇门遁甲，可知天时地利，趋吉避凶，把握人生机遇。
              </p>
              <Link href="/paipan">
                <motion.span
                  whileHover={{ x: 3 }}
                  className="inline-flex items-center gap-1 text-gold-500 text-sm mt-3 cursor-pointer"
                >
                  🔮 开启玄学之旅
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* 底部装饰 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-xs">
            玄天派 · 九天玄女传承 · 始于上古
          </p>
        </motion.div>
      </div>
    </div>
  );
}
