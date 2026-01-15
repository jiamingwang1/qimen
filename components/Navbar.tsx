'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="glass-dark border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link href="/home">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="text-2xl"
              >
                ☯️
              </motion.span>
              <span className="font-bold text-lg gradient-text-gold">奇门遁甲</span>
            </motion.div>
          </Link>

          {/* 右侧菜单 */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass border border-gold-500/20 cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-ink-900 font-bold text-xs">
                    {user?.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:inline text-gold-400 font-medium text-sm">
                    {user?.username}
                  </span>
                  <svg className="w-3 h-3 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.button>

                {/* 下拉菜单 */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -5, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -5, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-44 glass rounded-xl overflow-hidden border border-white/10"
                    >
                      <Link href="/profile" onClick={() => setShowUserMenu(false)}>
                        <div className="px-4 py-2.5 hover:bg-white/5 transition-colors cursor-pointer border-b border-white/5">
                          <p className="text-sm text-gray-200 flex items-center gap-2">
                            <span>👤</span> 个人中心
                          </p>
                        </div>
                      </Link>
                      <Link href="/history" onClick={() => setShowUserMenu(false)}>
                        <div className="px-4 py-2.5 hover:bg-white/5 transition-colors cursor-pointer border-b border-white/5">
                          <p className="text-sm text-gray-200 flex items-center gap-2">
                            <span>📜</span> 排盘历史
                          </p>
                        </div>
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full px-4 py-2.5 hover:bg-red-500/10 transition-colors text-left"
                      >
                        <p className="text-sm text-red-400 flex items-center gap-2">
                          <span>🚪</span> 退出登录
                        </p>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-1.5 text-sm text-gold-400 hover:text-gold-300 transition-colors font-medium"
                  >
                    登录
                  </motion.button>
                </Link>
                <Link href="/register">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-1.5 text-sm bg-gold-500 text-ink-900 rounded-lg font-semibold hover:bg-gold-400 transition-colors"
                  >
                    注册
                  </motion.button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
