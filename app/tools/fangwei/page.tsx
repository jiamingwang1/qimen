'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { qimenPaiPan } from '@/lib/qimen/paipan';
import { FANGWEI_WUXING, calculateJiXiong, getComprehensiveAdvice } from '@/lib/qimen/traditional-data';
import { callDeepSeek, buildQimenQuery } from '@/lib/ai/deepseek';

export default function FangWeiPage() {
  const [selectedDate, setSelectedDate] = useState('');
  const [purpose, setPurpose] = useState('wealth');
  const [fangWeiInfo, setFangWeiInfo] = useState<any>(null);
  const [showAiDialog, setShowAiDialog] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const purposes = [
    { value: 'wealth', label: '💰 求财', direction: '生门' },
    { value: 'career', label: '💼 事业', direction: '开门' },
    { value: 'health', label: '💊 健康', direction: '休门' },
    { value: 'study', label: '📚 学业', direction: '景门' },
    { value: 'love', label: '💕 感情', direction: '六合' },
    { value: 'travel', label: '✈️ 出行', direction: '开门' },
  ];

  const analyzeFangWei = () => {
    const date = selectedDate ? new Date(selectedDate) : new Date();
    const paipan = qimenPaiPan(date);

    // 找到对应的门或神的方位
    const targetPurpose = purposes.find(p => p.value === purpose);
    const targetElement = targetPurpose?.direction || '开门';

    // 查找对应宫位
    const targetGong = paipan.gongWei.find(g => 
      g.men === targetElement || g.shen === targetElement
    ) || paipan.gongWei[0];

    // 分析方位信息
    const analysis = {
      date: date.toLocaleDateString('zh-CN'),
      purpose: targetPurpose?.label,
      mainDirection: targetGong.direction,
      gongWei: targetGong,
      yinYangDun: paipan.yinYangDun,
      juShu: paipan.juShu,
      jieQi: paipan.jieQi,
      recommendations: generateRecommendations(targetGong, purpose),
      allDirections: paipan.gongWei.map(g => ({
        direction: g.direction,
        bagua: g.bagua,
        score: calculateDirectionScore(g, purpose),
        men: g.men,
        xing: g.xing,
      })).sort((a, b) => b.score - a.score),
    };

    setFangWeiInfo(analysis);
  };

  const calculateDirectionScore = (gong: any, purposeType: string): number => {
    // 使用传统数据计算
    return calculateJiXiong(gong.men, gong.xing, gong.shen);
  };

  const generateRecommendations = (gong: any, purposeType: string): string[] => {
    // 使用传统数据生成建议
    return getComprehensiveAdvice(gong.men, gong.xing, gong.shen, purposeType);
  };

  const handleAiAnalysis = async () => {
    if (!fangWeiInfo) return;
    
    setShowAiDialog(true);
    setIsLoadingAi(true);
    setAiAnalysis('');

    const question = `我想要${fangWeiInfo.purpose}，根据奇门排盘，推荐的方位是${fangWeiInfo.mainDirection}（${fangWeiInfo.gongWei.bagua}宫），此宫有${fangWeiInfo.gongWei.men}门、${fangWeiInfo.gongWei.xing}、${fangWeiInfo.gongWei.shen}。请详细分析这个方位是否合适，以及如何利用？`;
    
    const messages = buildQimenQuery(question, fangWeiInfo.paipan);
    const response = await callDeepSeek(messages);

    if (response.success && response.message) {
      setAiAnalysis(response.message);
    } else {
      setAiAnalysis('AI分析暂时不可用，请联系管理员配置API密钥。');
    }
    
    setIsLoadingAi(false);
  };

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-20 sm:pb-24 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="text-5xl sm:text-6xl mb-3">🧭</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            方位指南
          </h1>
          <p className="text-purple-300 text-sm">根据奇门盘查找吉利方位</p>
        </motion.div>

        {/* 查询表单 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/30 mb-6"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                选择日期
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                用途目的
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {purposes.map((p) => (
                  <motion.button
                    key={p.value}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPurpose(p.value)}
                    className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                      purpose === p.value
                        ? 'bg-purple-500/30 border-2 border-purple-500 text-white'
                        : 'bg-slate-700/50 border border-slate-600 text-gray-300'
                    }`}
                  >
                    {p.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={analyzeFangWei}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg shadow-lg"
            >
              🔍 查询方位
            </motion.button>
          </div>
        </motion.div>

        {/* 方位分析结果 */}
        {fangWeiInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* 主要方位 */}
            <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm rounded-xl p-6 border-2 border-amber-500/30">
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-amber-400 mb-2">
                  推荐方位：{fangWeiInfo.mainDirection}
                </h2>
                <p className="text-purple-300 text-sm">
                  {fangWeiInfo.purpose} · {fangWeiInfo.gongWei.bagua}宫
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-400 mb-1">八门</p>
                  <p className="text-sm font-bold" style={{ color: fangWeiInfo.gongWei.menColor }}>
                    {fangWeiInfo.gongWei.men}门
                  </p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-400 mb-1">九星</p>
                  <p className="text-sm font-bold" style={{ color: fangWeiInfo.gongWei.xingColor }}>
                    {fangWeiInfo.gongWei.xing}
                  </p>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-400 mb-1">八神</p>
                  <p className="text-sm font-bold" style={{ color: fangWeiInfo.gongWei.shenColor }}>
                    {fangWeiInfo.gongWei.shen}
                  </p>
                </div>
              </div>

              <div className="bg-indigo-500/10 rounded-lg p-4 border border-indigo-500/20">
                <h4 className="text-sm font-bold text-indigo-400 mb-2">💡 建议</h4>
                <ul className="space-y-1">
                  {fangWeiInfo.recommendations.map((rec: string, i: number) => (
                    <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 所有方位评分 */}
            <div className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">八方位评分</h3>
              <div className="space-y-2">
                {fangWeiInfo.allDirections.map((dir: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 bg-indigo-500/10 rounded-lg p-3"
                  >
                    <div className="w-16 text-center">
                      <p className="text-sm font-bold text-white">{dir.direction}</p>
                      <p className="text-xs text-gray-400">{dir.bagua}</p>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-400">{dir.men}门 · {dir.xing}</span>
                        <span className={`text-sm font-bold ${
                          dir.score >= 70 ? 'text-green-400' : dir.score >= 50 ? 'text-amber-400' : 'text-red-400'
                        }`}>
                          {dir.score}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            dir.score >= 70 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            dir.score >= 50 ? 'bg-gradient-to-r from-amber-500 to-orange-500' :
                            'bg-gradient-to-r from-red-500 to-rose-500'
                          }`}
                          style={{ width: `${dir.score}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* AI解读按钮 */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleAiAnalysis}
                className="w-full mt-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <span>🤖</span>
                <span>AI详细解读</span>
              </motion.button>
            </div>

            {/* 所有方位评分 */}
            <div className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">八方位评分</h3>
              <div className="space-y-2">
                {fangWeiInfo.allDirections.map((dir: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3 bg-indigo-500/10 rounded-lg p-3"
                  >
                    <div className="w-16 text-center">
                      <p className="text-sm font-bold text-white">{dir.direction}</p>
                      <p className="text-xs text-gray-400">{dir.bagua}</p>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-400">{dir.men}门 · {dir.xing}</span>
                        <span className={`text-sm font-bold ${
                          dir.score >= 70 ? 'text-green-400' : dir.score >= 50 ? 'text-amber-400' : 'text-red-400'
                        }`}>
                          {dir.score}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            dir.score >= 70 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            dir.score >= 50 ? 'bg-gradient-to-r from-amber-500 to-orange-500' :
                            'bg-gradient-to-r from-red-500 to-rose-500'
                          }`}
                          style={{ width: `${dir.score}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* AI解读对话框 */}
        {showAiDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            onClick={() => setShowAiDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-slate-800 to-purple-900 rounded-2xl p-6 border-2 border-purple-500/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-amber-400">🤖 AI方位解读</h3>
                <button
                  onClick={() => setShowAiDialog(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {isLoadingAi ? (
                <div className="text-center py-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="text-4xl mb-3"
                  >
                    🤖
                  </motion.div>
                  <p className="text-purple-300">AI正在分析中...</p>
                </div>
              ) : aiAnalysis ? (
                <div className="bg-slate-900/50 rounded-lg p-4 text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {aiAnalysis}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
