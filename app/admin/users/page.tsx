'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { getUsers, deleteUser, type User } from '@/lib/api';

export default function AdminUsersPage() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    } else {
      loadUsers();
    }
  }, [isAdminAuthenticated, router]);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const result = await getUsers();
      if (result.success && result.users) {
        setUsers(result.users);
      }
    } catch (error) {
      console.error('加载用户失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string, username: string) => {
    if (confirm(`确定要删除用户 "${username}" 吗？此操作不可恢复！`)) {
      try {
        const result = await deleteUser(userId);
        if (result.success) {
          loadUsers();
          if (selectedUser?.id === userId) {
            setSelectedUser(null);
          }
        } else {
          alert(result.error || '删除失败');
        }
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
  };

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1 className="text-3xl font-bold text-white mb-2">用户管理</h1>
          <p className="text-indigo-300">查看和管理所有注册用户</p>
        </motion.div>

        {/* 搜索和统计 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between gap-4"
        >
          <div className="flex-1 max-w-md">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索用户名或邮箱..."
              className="w-full px-4 py-3 bg-slate-800/60 border border-indigo-500/30 rounded-lg text-white placeholder-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            />
          </div>
          <div className="bg-indigo-500/20 px-6 py-3 rounded-lg border border-indigo-500/30">
            <p className="text-white">
              <span className="font-bold text-2xl">{users.length}</span>
              <span className="text-indigo-300 ml-2">位用户</span>
            </p>
          </div>
        </motion.div>

        {/* 用户列表 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧用户列表 */}
          <div className="lg:col-span-2 space-y-3">
            {isLoading ? (
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-12 border border-indigo-500/30 text-center">
                <div className="text-6xl mb-4 animate-spin">👥</div>
                <p className="text-gray-400">加载中...</p>
              </div>
            ) : (
              <AnimatePresence>
                {filteredUsers.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-12 border border-indigo-500/30 text-center"
                  >
                    <div className="text-6xl mb-4">🔍</div>
                    <p className="text-gray-400">没有找到匹配的用户</p>
                  </motion.div>
                ) : (
                  filteredUsers.map((user, index) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className={`
                        bg-slate-800/60 backdrop-blur-sm rounded-xl p-5 border transition-all cursor-pointer
                        ${
                          selectedUser?.id === user.id
                            ? 'border-indigo-400 shadow-lg shadow-indigo-500/20'
                            : 'border-indigo-500/30 hover:border-indigo-400/60'
                        }
                      `}
                      onClick={() => handleViewDetails(user)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                            {user.username[0].toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-white font-bold text-lg mb-1">
                              {user.username}
                            </h3>
                            <p className="text-gray-400 text-sm truncate mb-2">
                              {user.email}
                            </p>
                            <div className="flex items-center gap-4 text-xs">
                              <span className="text-green-400">● 正常</span>
                            </div>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteUser(user.id, user.username);
                          }}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          🗑️
                        </motion.button>
                      </div>
                      <div className="mt-3 pt-3 border-t border-indigo-500/20 text-xs text-gray-400">
                        注册时间: {new Date(user.createdAt).toLocaleString('zh-CN')}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            )}
          </div>

          {/* 右侧用户详情 */}
          <div className="lg:col-span-1">
            {selectedUser ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 sticky top-8"
              >
                <h2 className="text-xl font-bold text-white mb-4">用户详情</h2>

                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold mb-3">
                      {selectedUser.username[0].toUpperCase()}
                    </div>
                    <h3 className="text-white font-bold text-lg">{selectedUser.username}</h3>
                    <p className="text-gray-400 text-sm">{selectedUser.email}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">用户ID</p>
                      <p className="text-white font-mono text-sm break-all">{selectedUser.id}</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 mb-1">注册时间</p>
                      <p className="text-white">
                        {new Date(selectedUser.createdAt).toLocaleString('zh-CN')}
                      </p>
                    </div>

                    {selectedUser.birthDate && (
                      <div>
                        <p className="text-xs text-gray-400 mb-1">生日</p>
                        <p className="text-white">{selectedUser.birthDate}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs text-gray-400 mb-1">账户状态</p>
                      <span className="inline-block px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm">
                        ● 正常
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-800/30 rounded-xl p-12 border-2 border-dashed border-indigo-500/30 text-center sticky top-8">
                <div className="text-4xl mb-2">👈</div>
                <p className="text-gray-400">选择一个用户查看详情</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
