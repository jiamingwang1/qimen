'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import JiuGongGrid from '@/components/JiuGongGrid';
import PaiPanInfo from '@/components/PaiPanInfo';
import DateTimePicker from '@/components/DateTimePicker';
import LegendPanel from '@/components/LegendPanel';
import { qimenPaiPan, type PaiPanResult } from '@/lib/qimen/paipan';
import { shijiaPaiPan, type ShijiaPaiPanResult } from '@/lib/qimen/shijia-paipan';
import { useAuth } from '@/contexts/AuthContext';
import { saveHistory } from '@/lib/history/storage';

function PaiPanContent() {
  const searchParams = useSearchParams();
  const method = searchParams?.get('method') || 'xuantian';
  
  const [paiPanResult, setPaiPanResult] = useState<PaiPanResult | ShijiaPaiPanResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showLegend, setShowLegend] = useState(false);
  const [saveNote, setSaveNote] = useState('');
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const now = new Date();
    handlePaiPan(now);
  }, [method]);

  const handlePaiPan = (date: Date) => {
    setIsLoading(true);
    setTimeout(() => {
      const result = method === 'shijia' ? shijiaPaiPan(date) : qimenPaiPan(date);
      setPaiPanResult(result);
      setIsLoading(false);
    }, 500);
  };

  const handleSave = () => {
    if (!isAuthenticated) {
      alert('请先登录后再保存排盘记录');
      return;
    }
    setShowSaveDialog(true);
  };

  const confirmSave = () => {
    if (user && paiPanResult) {
      saveHistory(user.id, paiPanResult as any, saveNote);
      setShowSaveDialog(false);
      setSaveNote('');
      alert('保存成功！');
    }
  };

  const isShijia = 'paipaiMethod' in (paiPanResult || {});

  return (
    <main className="min-h-screen pt-20 pb-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* 排盘方法标识 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 glass-gold rounded-2xl">
            <motion.span 
              className="text-3xl sm:text-4xl"
              animate={{ rotate: method === 'shijia' ? [0, 360] : 0 }}
              transition={{ duration: 2, repeat: method === 'shijia' ? Infinity : 0, ease: 'linear' }}
            >
              {method === 'shijia' ? '⏰' : '🌟'}
            </motion.span>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold gradient-text-gold">
                {method === 'shijia' ? '时家派排盘' : '玄天派排盘'}
              </h1>
              <p className="text-xs sm:text-sm text-gray-400">
                {method === 'shijia' ? '以时辰为主，注重时间变化' : '九天玄女传承，以日为主'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 时间选择器 */}
        <DateTimePicker onDateTimeChange={handlePaiPan} />

        {/* 加载动画 */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ 
                  rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 1, repeat: Infinity }
                }}
                className="text-7xl mb-4 relative"
              >
                {method === 'shijia' ? '⏰' : '☯️'}
                <div className="absolute inset-0 bg-gold-400/30 blur-2xl rounded-full"></div>
              </motion.div>
              <p className="text-gold-400 text-lg">正在推演天机...</p>
              <div className="mt-4 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-gold-400 rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 排盘结果 */}
        <AnimatePresence>
          {!isLoading && paiPanResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* 基本信息 */}
              <div className="mb-6">
                <PaiPanInfo result={paiPanResult as PaiPanResult} />
              </div>

              {/* 时家派特有信息 */}
              {isShijia && 'xunShou' in paiPanResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 glass rounded-2xl p-5 border border-cyan-400/30"
                >
                  <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
                    <span>⚡</span> 时家派专属信息
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="glass rounded-xl p-3 text-center">
                      <div className="text-xs text-gray-400 mb-1">旬首</div>
                      <div className="text-lg font-bold text-cyan-400">{paiPanResult.xunShou}</div>
                    </div>
                    <div className="glass rounded-xl p-3 text-center">
                      <div className="text-xs text-gray-400 mb-1">空亡</div>
                      <div className="text-lg font-bold text-cyan-400">
                        {paiPanResult.kongWang.join('、')}
                      </div>
                    </div>
                    <div className="glass rounded-xl p-3 text-center">
                      <div className="text-xs text-gray-400 mb-1">排盘法</div>
                      <div className="text-lg font-bold text-cyan-400">{paiPanResult.paipaiMethod}</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 九宫格 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-6"
              >
                <div className="glass rounded-2xl p-4 sm:p-6 border border-gold-400/20">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold gradient-text-gold flex items-center gap-2">
                      <span>🏛️</span> 九宫格局
                    </h2>
                    <div className="flex gap-2">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowLegend(true)}
                        className="px-3 py-1.5 text-sm glass rounded-lg text-gray-300 hover:text-white transition-colors"
                      >
                        📖 图例
                      </motion.button>
                      {isAuthenticated && (
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={handleSave}
                          className="px-4 py-1.5 text-sm bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium"
                        >
                          💾 保存
                        </motion.button>
                      )}
                    </div>
                  </div>
                  <JiuGongGrid gongWei={paiPanResult.gongWei as any} />
                </div>
              </motion.div>

              {/* 切换排盘方法 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <p className="text-gray-500 text-sm mb-3">切换排盘方法</p>
                <div className="flex gap-3 justify-center">
                  <a href="/paipan?method=xuantian">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                        method === 'xuantian'
                          ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-cosmic-800 shadow-glow-gold'
                          : 'glass text-gray-300 hover:text-white'
                      }`}
                    >
                      🌟 玄天派
                    </motion.button>
                  </a>
                  <a href="/paipan?method=shijia">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                        method === 'shijia'
                          ? 'bg-gradient-to-r from-cyan-400 to-cyan-500 text-white shadow-glow-cyan'
                          : 'glass text-gray-300 hover:text-white'
                      }`}
                    >
                      ⏰ 时家派
                    </motion.button>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 保存对话框 */}
        <AnimatePresence>
          {showSaveDialog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
              onClick={() => setShowSaveDialog(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass rounded-2xl p-6 max-w-md w-full border border-gold-400/30"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold gradient-text-gold mb-4">📜 保存排盘记录</h3>
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">添加备注（可选）</label>
                  <textarea
                    value={saveNote}
                    onChange={(e) => setSaveNote(e.target.value)}
                    placeholder="记录这次排盘的用途或心得..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold-400/50 focus:outline-none transition-all resize-none"
                    rows={4}
                  />
                </div>
                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={confirmSave}
                    className="flex-1 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-xl transition-all"
                  >
                    确认保存
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowSaveDialog(false);
                      setSaveNote('');
                    }}
                    className="flex-1 py-3 glass text-gray-300 font-medium rounded-xl transition-all hover:bg-white/10"
                  >
                    取消
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 图例面板 */}
        <AnimatePresence>
          {showLegend && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
              onClick={() => setShowLegend(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto border border-gold-400/30"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold gradient-text-gold">📖 奇门遁甲图例</h3>
                  <button
                    onClick={() => setShowLegend(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <LegendPanel />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default function PaiPanPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gold-400 text-lg">加载中...</div>
      </div>
    }>
      <PaiPanContent />
    </Suspense>
  );
}
