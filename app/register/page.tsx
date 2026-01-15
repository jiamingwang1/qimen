'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (username.length < 3) {
      setError('用户名至少需要3个字符');
      return;
    }

    if (password.length < 6) {
      setError('密码至少需要6个字符');
      return;
    }

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setIsLoading(true);

    try {
      const result = await register(username, email, password);
      if (result.success) {
        router.push('/home');
      } else {
        setError(result.error || '注册失败，请重试');
      }
    } catch (err: any) {
      setError(err.message || '注册失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 relative z-10">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-ancient-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-star-400/10 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="text-5xl mb-3 inline-block"
          >
            ☯️
          </motion.div>
          <h1 className="text-2xl font-bold gradient-text-gold mb-2">加入我们</h1>
          <p className="text-gray-400 text-sm">开启您的玄学之旅</p>
        </div>

        {/* 注册表单 */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 border border-star-400/20"
        >
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-cinnabar-500/20 border border-cinnabar-500/30 rounded-lg text-cinnabar-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-4">
            {/* 用户名 */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">用户名</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                minLength={3}
                placeholder="选择一个用户名"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-star-400/50 focus:outline-none transition-all"
              />
              <p className="mt-1 text-xs text-gray-500">至少3个字符</p>
            </div>

            {/* 邮箱 */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">邮箱地址</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-star-400/50 focus:outline-none transition-all"
              />
            </div>

            {/* 密码 */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">密码</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-star-400/50 focus:outline-none transition-all"
              />
              <p className="mt-1 text-xs text-gray-500">至少6个字符</p>
            </div>

            {/* 确认密码 */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">确认密码</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-star-400/50 focus:outline-none transition-all"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileTap={{ scale: 0.98 }}
            className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all ${
              isLoading
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-star-400 to-star-500 text-cosmic-800 hover:shadow-glow-gold'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⏳
                </motion.span>
                注册中...
              </span>
            ) : (
              '🏮 注册账户'
            )}
          </motion.button>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              已有账户？
              <Link href="/login" className="text-star-400 hover:text-star-300 ml-1 font-medium">
                立即登录
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link href="/home" className="text-sm text-gray-500 hover:text-star-400 transition-colors">
              ← 返回首页
            </Link>
          </div>
        </motion.form>

        {/* 底部提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center text-xs text-gray-500"
        >
          <p>注册即表示您同意我们的服务条款和隐私政策</p>
          <p className="mt-2 text-star-400/70">⚠️ 本系统仅供学习研究使用</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
