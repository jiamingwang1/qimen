'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUserHistory, deleteHistory, type HistoryRecord } from '@/lib/history/storage';

export default function HistoryPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<HistoryRecord | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (user) {
      loadHistory();
    }
  }, [isAuthenticated, user, router]);

  const loadHistory = () => {
    if (user) {
      const records = getUserHistory(user.id);
      setHistory(records);
    }
  };

  const handleDelete = (recordId: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      deleteHistory(recordId);
      loadHistory();
      if (selectedRecord?.id === recordId) {
        setSelectedRecord(null);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            排盘历史
          </h1>
          <p className="text-purple-300">查看您保存的排盘记录</p>
        </motion.div>

        {history.length === 0 ? (
          // 空状态
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-2xl p-12 border-2 border-purple-500/30 text-center"
          >
            <div className="text-6xl mb-4">📜</div>
            <h3 className="text-xl font-bold text-white mb-2">还没有排盘记录</h3>
            <p className="text-purple-300 mb-6">开始您的第一次排盘吧！</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              开始排盘
            </motion.button>
          </motion.div>
        ) : (
          // 历史记录列表
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 左侧列表 */}
            <div className="lg:col-span-1 space-y-4">
              <AnimatePresence>
                {history.map((record, index) => (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedRecord(record)}
                    className={`
                      p-4 rounded-xl border-2 cursor-pointer transition-all
                      ${selectedRecord?.id === record.id
                        ? 'bg-gradient-to-br from-purple-600/40 to-pink-600/40 border-purple-400'
                        : 'bg-slate-800/60 border-purple-500/30 hover:border-purple-400/60'
                      }
                    `}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-white font-medium">
                          {record.paiPanResult.yinYangDun}{record.paiPanResult.juShu}局
                        </p>
                        <p className="text-sm text-purple-300">
                          {record.paiPanResult.jieQi} · {record.paiPanResult.shiChen}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(record.id);
                        }}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                    <p className="text-xs text-gray-400">
                      {formatDate(record.createdAt)}
                    </p>
                    {record.note && (
                      <p className="text-sm text-gray-300 mt-2 line-clamp-2">
                        📝 {record.note}
                      </p>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* 右侧详情 */}
            <div className="lg:col-span-2">
              {selectedRecord ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-slate-800/90 to-purple-900/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-500/30 shadow-2xl"
                >
                  {/* 详情标题 */}
                  <div className="mb-6 pb-4 border-b border-purple-500/30">
                    <h2 className="text-2xl font-bold text-amber-400 mb-2">
                      {selectedRecord.paiPanResult.yinYangDun}{selectedRecord.paiPanResult.juShu}局
                    </h2>
                    <p className="text-purple-300">
                      创建于 {formatDate(selectedRecord.createdAt)}
                    </p>
                  </div>

                  {/* 基本信息 */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-900/50 rounded-lg p-3 border border-cyan-500/30">
                      <div className="text-xs text-cyan-300 mb-1">节气</div>
                      <div className="text-lg font-bold text-amber-400">
                        {selectedRecord.paiPanResult.jieQi}
                      </div>
                    </div>

                    <div className="bg-slate-900/50 rounded-lg p-3 border border-purple-500/30">
                      <div className="text-xs text-purple-300 mb-1">时辰</div>
                      <div className="text-lg font-bold text-purple-400">
                        {selectedRecord.paiPanResult.shiChen}
                      </div>
                    </div>
                  </div>

                  {/* 四柱 */}
                  <div className="bg-gradient-to-r from-slate-900/70 to-purple-900/70 rounded-lg p-4 border border-purple-500/30 mb-6">
                    <div className="text-center text-sm text-purple-300 mb-3">四柱八字</div>
                    <div className="grid grid-cols-4 gap-2">
                      {['year', 'month', 'day', 'hour'].map((key, idx) => {
                        const label = ['年柱', '月柱', '日柱', '时柱'][idx];
                        const ganKey = `${key}Gan` as keyof typeof selectedRecord.paiPanResult.siZhu;
                        const zhiKey = `${key}Zhi` as keyof typeof selectedRecord.paiPanResult.siZhu;
                        return (
                          <div key={key} className="text-center">
                            <div className="text-xs text-cyan-300 mb-1">{label}</div>
                            <div className="flex flex-col items-center">
                              <span className="text-xl font-bold text-amber-400">
                                {selectedRecord.paiPanResult.siZhu[ganKey]}
                              </span>
                              <span className="text-xl font-bold text-orange-400">
                                {selectedRecord.paiPanResult.siZhu[zhiKey]}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 备注 */}
                  {selectedRecord.note && (
                    <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/30">
                      <div className="text-sm text-purple-300 mb-2">备注</div>
                      <p className="text-white">{selectedRecord.note}</p>
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="h-full flex items-center justify-center bg-slate-800/30 rounded-2xl border-2 border-dashed border-purple-500/30">
                  <div className="text-center text-gray-400">
                    <div className="text-4xl mb-2">👈</div>
                    <p>选择一条记录查看详情</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
