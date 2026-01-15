'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { changeAdminPassword, checkPasswordStrength } from '@/lib/auth/password';

export default function AdminChangePasswordPage() {
  const { admin, adminLogout, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAdminAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!admin) {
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

    const result = changeAdminPassword(admin.id, oldPassword, newPassword);
    
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        adminLogout();
        router.push('/admin/login');
      }, 2000);
    } else {
      setError(result.message);
    }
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
          <h1 className="text-3xl font-bold text-white mb-2">修改密码</h1>
          <p className="text-indigo-300">管理员账户密码修改</p>
        </motion.div>

        <div className="max-w-2xl">
          {/* 修改密码表单 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
          >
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

              {/* 当前账户 */}
              <div className="bg-indigo-500/10 rounded-lg p-4 border border-indigo-500/20">
                <p className="text-sm text-indigo-300">当前账户</p>
                <p className="text-white font-medium">{admin.email}</p>
              </div>

              {/* 原密码 */}
              <div>
                <label className="block text-sm font-medium text-indigo-300 mb-2">
                  原密码 <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                  placeholder="请输入原密码"
                />
              </div>

              {/* 新密码 */}
              <div>
                <label className="block text-sm font-medium text-indigo-300 mb-2">
                  新密码 <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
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
                <label className="block text-sm font-medium text-indigo-300 mb-2">
                  确认新密码 <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                  placeholder="再次输入新密码"
                />
              </div>

              {/* 提交按钮 */}
              <div className="flex gap-3 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={success}
                  className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg shadow-lg transition-all disabled:opacity-50"
                >
                  确认修改
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => router.back()}
                  className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-all"
                >
                  取消
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* 安全提示 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 bg-amber-500/10 border border-amber-500/30 rounded-xl p-4"
          >
            <h3 className="text-sm font-bold text-amber-400 mb-2">🔒 安全建议</h3>
            <ul className="space-y-1 text-xs text-gray-300">
              <li>• 密码至少6个字符，建议8个以上</li>
              <li>• 包含字母、数字和特殊字符更安全</li>
              <li>• 不要使用过于简单的密码</li>
              <li>• 定期更换密码保障安全</li>
              <li>• 修改后需要重新登录</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
