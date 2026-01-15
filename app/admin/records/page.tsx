'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { getUserManagementList } from '@/lib/admin/storage';
import { getUserHistory, type HistoryRecord } from '@/lib/history/storage';

export default function AdminRecordsPage() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [allRecords, setAllRecords] = useState<HistoryRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<HistoryRecord | null>(null);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    } else {
      loadAllRecords();
    }
  }, [isAdminAuthenticated, router]);

  const loadAllRecords = () => {
    const users = getUserManagementList();
    const records: HistoryRecord[] = [];

    users.forEach((user) => {
      const userRecords = getUserHistory(user.id);
      records.push(...userRecords);
    });

    // 按时间倒序排列
    records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setAllRecords(records);
  };

  const getUserName = (userId: string) => {
    const users = getUserManagementList();
    const user = users.find((u) => u.id === userId);
    return user ? user.username : '未知用户';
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
          <h1 className="text-3xl font-bold text-white mb-2">排盘记录</h1>
          <p className="text-indigo-300">查看所有用户的排盘历史</p>
        </motion.div>

        {/* 统计信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="flex items-center justify-between">
              <span className="text-3xl">📜</span>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">{allRecords.length}</p>
                <p className="text-sm text-purple-300">总排盘数</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30">
            <div className="flex items-center justify-between">
              <span className="text-3xl">☯️</span>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">
                  {allRecords.filter((r) => r.paiPanResult.yinYangDun === '阳遁').length}
                </p>
                <p className="text-sm text-blue-300">阳遁排盘</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
            <div className="flex items-center justify-between">
              <span className="text-3xl">☯️</span>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">
                  {allRecords.filter((r) => r.paiPanResult.yinYangDun === '阴遁').length}
                </p>
                <p className="text-sm text-indigo-300">阴遁排盘</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 记录列表 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧列表 */}
          <div className="lg:col-span-2 space-y-3 max-h-[700px] overflow-y-auto pr-2">
            {allRecords.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-12 border border-indigo-500/30 text-center"
              >
                <div className="text-6xl mb-4">📜</div>
                <p className="text-gray-400">还没有排盘记录</p>
              </motion.div>
            ) : (
              allRecords.map((record, index) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  onClick={() => setSelectedRecord(record)}
                  className={`
                    bg-slate-800/60 backdrop-blur-sm rounded-xl p-5 border transition-all cursor-pointer
                    ${
                      selectedRecord?.id === record.id
                        ? 'border-indigo-400 shadow-lg shadow-indigo-500/20'
                        : 'border-indigo-500/30 hover:border-indigo-400/60'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">
                          {record.paiPanResult.yinYangDun === '阳遁' ? '☀️' : '🌙'}
                        </span>
                        <h3 className="text-white font-bold text-lg">
                          {record.paiPanResult.yinYangDun}{record.paiPanResult.juShu}局
                        </h3>
                      </div>
                      <div className="flex items-center gap-3 text-sm mb-2">
                        <span className="text-purple-300">
                          {record.paiPanResult.jieQi}
                        </span>
                        <span className="text-gray-400">·</span>
                        <span className="text-blue-300">{record.paiPanResult.shiChen}</span>
                      </div>
                      <p className="text-xs text-gray-400">
                        用户: {getUserName(record.userId)} · {new Date(record.createdAt).toLocaleString('zh-CN')}
                      </p>
                    </div>
                  </div>
                  {record.note && (
                    <div className="mt-3 pt-3 border-t border-indigo-500/20">
                      <p className="text-sm text-gray-300 line-clamp-2">📝 {record.note}</p>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </div>

          {/* 右侧详情 */}
          <div className="lg:col-span-1">
            {selectedRecord ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 sticky top-8"
              >
                <h2 className="text-xl font-bold text-white mb-4">排盘详情</h2>

                <div className="space-y-4">
                  <div className="text-center p-4 bg-indigo-500/10 rounded-lg">
                    <div className="text-4xl mb-2">
                      {selectedRecord.paiPanResult.yinYangDun === '阳遁' ? '☀️' : '🌙'}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {selectedRecord.paiPanResult.yinYangDun}{selectedRecord.paiPanResult.juShu}局
                    </h3>
                    <p className="text-indigo-300 text-sm">
                      {selectedRecord.paiPanResult.jieQi} · {selectedRecord.paiPanResult.shiChen}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 mb-2">四柱八字</p>
                    <div className="grid grid-cols-4 gap-2">
                      {['year', 'month', 'day', 'hour'].map((key) => {
                        const ganKey = `${key}Gan` as keyof typeof selectedRecord.paiPanResult.siZhu;
                        const zhiKey = `${key}Zhi` as keyof typeof selectedRecord.paiPanResult.siZhu;
                        return (
                          <div key={key} className="text-center bg-indigo-500/10 p-2 rounded">
                            <span className="block text-amber-400 font-bold">
                              {selectedRecord.paiPanResult.siZhu[ganKey]}
                            </span>
                            <span className="block text-orange-400 font-bold">
                              {selectedRecord.paiPanResult.siZhu[zhiKey]}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 mb-1">用户信息</p>
                    <p className="text-white">{getUserName(selectedRecord.userId)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 mb-1">创建时间</p>
                    <p className="text-white">
                      {new Date(selectedRecord.createdAt).toLocaleString('zh-CN')}
                    </p>
                  </div>

                  {selectedRecord.note && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">备注</p>
                      <p className="text-white bg-indigo-500/10 p-3 rounded-lg">
                        {selectedRecord.note}
                      </p>
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-gray-400 mb-1">记录ID</p>
                    <p className="text-gray-500 font-mono text-xs">{selectedRecord.id}</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-800/30 rounded-xl p-12 border-2 border-dashed border-indigo-500/30 text-center sticky top-8">
                <div className="text-4xl mb-2">👈</div>
                <p className="text-gray-400">选择一条记录查看详情</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
