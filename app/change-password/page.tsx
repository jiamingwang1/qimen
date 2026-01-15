'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { changeUserPassword, checkPasswordStrength } from '@/lib/auth/password';

export default function ChangePasswordPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!user) {
      setError('请先登录');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('两次输入的新密码不一致');
      return;
    }

    const strength = checkPasswordStrength(newPassword);
    if (strength.strength === 'weak') {
      setError(strength.message);
      return;
    }

    const result = changeUserPassword(user.id, oldPassword, newPassword);
    
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        logout();
        router.push('/login');
      }, 2000);
    } else {
      setError(result.message);
    }
  };

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-20 sm:pb-24 px-3 sm:px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* 页面标题 */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            修改密码
          </h1>
          <p className="text-purple-300 text-sm">保护您的账户安全</p>
        </div>

        {/* 修改密码表单 */}
        <div className="bg-gradient-to-br from-slate-800/90 to-purple-900/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-500/30 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 错误提示 */}
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* 成功提示 */}
            {success && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-green-500/20 border border-green-500/50 rounded-lg p-3 text-green-300 text-sm"
              >
                密码修改成功！即将跳转到登录页面...
              </motion.div>
            )}

            {/* 原密码 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                原密码
              </label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                placeholder="请输入原密码"
              />
            </div>

            {/* 新密码 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                新密码
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                placeholder="至少6个字符"
              />
              {newPassword && (
                <p className={`mt-1 text-xs ${
                  checkPasswordStrength(newPassword).strength === 'strong' ? 'text-green-400' :
                  checkPasswordStrength(newPassword).strength === 'medium' ? 'text-amber-400' :
                  'text-red-400'
                }`}>
                  {checkPasswordStrength(newPassword).message}
                </p>
              )}
            </div>

            {/* 确认新密码 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                确认新密码
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                placeholder="再次输入新密码"
              />
            </div>

            {/* 提交按钮 */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={success}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg shadow-lg transition-all disabled:opacity-50"
            >
              确认修改
            </motion.button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => router.back()}
              className="text-sm text-gray-400 hover:text-gray-300 transition-colors"
            >
              ← 返回
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
