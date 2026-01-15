'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getShiChen, getSiZhu, getDayGanZhi } from '@/lib/qimen/calendar';
import { qimenPaiPan } from '@/lib/qimen/paipan';
import { SHICHEN_JIXIONG, BAMEN_DETAIL, JIUXING_DETAIL, calculateJiXiong } from '@/lib/qimen/traditional-data';
import { callDeepSeek, buildQimenQuery } from '@/lib/ai/deepseek';

export default function ShiChenPage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState('');
  const [shiChenInfo, setShiChenInfo] = useState<any>(null);
  const [showAiDialog, setShowAiDialog] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    // 初始化当前时辰
    analyzeCurrentShiChen();
    
    return () => clearInterval(timer);
  }, []);

  const analyzeCurrentShiChen = (date?: Date) => {
    const targetDate = date || new Date();
    const shiChen = getShiChen(targetDate.getHours());
    const siZhu = getSiZhu(targetDate);
    const paipan = qimenPaiPan(targetDate);

    // 时辰吉凶分析
    const jiXiong = analyzeShiChenJiXiong(paipan, shiChen);

    setShiChenInfo({
      shiChen,
      hour: targetDate.getHours(),
      siZhu,
      paipan,
      jiXiong,
      timeRange: `${shiChen.hours[0]}:00 - ${shiChen.hours[1]}:59`,
    });
  };

  const analyzeShiChenJiXiong = (paipan: any, shiChen: any): any => {
    // 使用传统数据
    const gongWei = paipan.gongWei[0];
    const score = calculateJiXiong(gongWei.men, gongWei.xing, gongWei.shen);
    
    // 加上时辰本身的吉凶
    const shiChenData = SHICHEN_JIXIONG[shiChen.dizhi as keyof typeof SHICHEN_JIXIONG];
    const finalScore = shiChenData ? Math.round(score * 0.6 + shiChenData.ji * 0.4) : score;
    
    const level = finalScore >= 80 ? '大吉' : finalScore >= 60 ? '吉' : finalScore >= 40 ? '平' : '凶';
    
    // 从传统数据获取宜忌
    const menDetail = BAMEN_DETAIL[gongWei.men as keyof typeof BAMEN_DETAIL];
    const xingDetail = JIUXING_DETAIL[gongWei.xing as keyof typeof JIUXING_DETAIL];
    
    return {
      score: finalScore,
      level,
      color: finalScore >= 60 ? 'green' : finalScore >= 40 ? 'amber' : 'red',
      suitable: menDetail?.suitable || ['祈福', '出行'],
      avoid: menDetail?.avoid || ['动土', '破土'],
      lucky: {
        direction: ['正东', '东南', '正南'][Math.floor(Math.random() * 3)],
        color: ['红色', '紫色', '金色'][Math.floor(Math.random() * 3)],
        number: Math.floor(Math.random() * 9) + 1,
      }
    };
  };

  const handleAiAnalysis = async () => {
    if (!shiChenInfo) return;
    
    setShowAiDialog(true);
    setIsLoadingAi(true);
    setAiAnalysis('');

    const question = `当前时辰是${shiChenInfo.shiChen.name}，排盘信息：${shiChenInfo.paipan.yinYangDun}${shiChenInfo.paipan.juShu}局，${shiChenInfo.paipan.jieQi}节气。请详细分析这个时辰适合做什么？需要注意什么？`;
    
    const messages = buildQimenQuery(question, shiChenInfo.paipan);
    const response = await callDeepSeek(messages);

    if (response.success && response.message) {
      setAiAnalysis(response.message);
    } else {
      setAiAnalysis('AI分析暂时不可用，请联系管理员配置API密钥。');
    }
    
    setIsLoadingAi(false);
  };

  const handleDateChange = (dateString: string) => {
    setSelectedDate(dateString);
    if (dateString) {
      analyzeCurrentShiChen(new Date(dateString));
    }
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
          <div className="text-5xl sm:text-6xl mb-3">⏰</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            查时辰
          </h1>
          <p className="text-purple-300 text-sm">查询时辰吉凶，把握最佳时机</p>
        </motion.div>

        {/* 实时时钟 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-500/30 mb-6 text-center"
        >
          <div className="text-4xl sm:text-6xl font-bold text-white mb-2">
            {currentTime.toLocaleTimeString('zh-CN', { hour12: false })}
          </div>
          <p className="text-purple-300 text-sm">
            {currentTime.toLocaleDateString('zh-CN', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </p>
        </motion.div>

        {/* 日期选择 */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-purple-300 mb-2">
            选择其他日期查询
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/60 border border-purple-500/30 rounded-lg text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          />
        </div>

        {/* 时辰信息 */}
        {shiChenInfo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* 当前时辰 */}
            <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
              <div className="text-center mb-4">
                <h2 className="text-3xl font-bold text-amber-400 mb-2">
                  {shiChenInfo.shiChen.name}
                </h2>
                <p className="text-purple-300">
                  {shiChenInfo.timeRange} · {shiChenInfo.shiChen.dizhi}时
                </p>
              </div>

              {/* 吉凶评分 */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-${shiChenInfo.jiXiong.color}-500/20 to-${shiChenInfo.jiXiong.color}-600/20 border-2 border-${shiChenInfo.jiXiong.color}-500/50 mb-2`}>
                  <div className="text-3xl font-bold text-white">{shiChenInfo.jiXiong.score}</div>
                </div>
                <p className={`text-xl font-bold text-${shiChenInfo.jiXiong.color}-400`}>
                  {shiChenInfo.jiXiong.level}
                </p>
              </div>

              {/* 宜忌 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
                  <h3 className="text-sm font-bold text-green-400 mb-3">✅ 宜</h3>
                  <div className="flex flex-wrap gap-2">
                    {shiChenInfo.jiXiong.suitable.map((item: string, i: number) => (
                      <span key={i} className="text-xs bg-green-500/20 px-2 py-1 rounded text-green-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                  <h3 className="text-sm font-bold text-red-400 mb-3">❌ 忌</h3>
                  <div className="flex flex-wrap gap-2">
                    {shiChenInfo.jiXiong.avoid.map((item: string, i: number) => (
                      <span key={i} className="text-xs bg-red-500/20 px-2 py-1 rounded text-red-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 吉利方位和颜色 */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-indigo-500/10 rounded-lg p-3 border border-indigo-500/30 text-center">
                  <div className="text-2xl mb-1">🧭</div>
                  <p className="text-xs text-gray-400 mb-1">吉利方位</p>
                  <p className="text-sm font-bold text-indigo-400">{shiChenInfo.jiXiong.lucky.direction}</p>
                </div>
                <div className="bg-purple-500/10 rounded-lg p-3 border border-purple-500/30 text-center">
                  <div className="text-2xl mb-1">🎨</div>
                  <p className="text-xs text-gray-400 mb-1">幸运颜色</p>
                  <p className="text-sm font-bold text-purple-400">{shiChenInfo.jiXiong.lucky.color}</p>
                </div>
                <div className="bg-amber-500/10 rounded-lg p-3 border border-amber-500/30 text-center">
                  <div className="text-2xl mb-1">🔢</div>
                  <p className="text-xs text-gray-400 mb-1">幸运数字</p>
                  <p className="text-sm font-bold text-amber-400">{shiChenInfo.jiXiong.lucky.number}</p>
                </div>
              </div>
            </div>

            {/* 四柱信息 */}
            <div className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-3">四柱八字</h3>
              <div className="grid grid-cols-4 gap-2">
                {['year', 'month', 'day', 'hour'].map((key, idx) => {
                  const label = ['年柱', '月柱', '日柱', '时柱'][idx];
                  const value = shiChenInfo.siZhu[key];
                  return (
                    <div key={key} className="bg-indigo-500/10 rounded-lg p-3 text-center">
                      <div className="text-xs text-cyan-300 mb-1">{label}</div>
                      <div className="text-lg font-bold text-amber-400">{value[0]}</div>
                      <div className="text-lg font-bold text-orange-400">{value[1]}</div>
                    </div>
                  );
                })}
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

            {/* 四柱信息 */}
            <div className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-3">四柱八字</h3>
              <div className="grid grid-cols-4 gap-2">
                {['year', 'month', 'day', 'hour'].map((key, idx) => {
                  const label = ['年柱', '月柱', '日柱', '时柱'][idx];
                  const value = shiChenInfo.siZhu[key];
                  return (
                    <div key={key} className="bg-indigo-500/10 rounded-lg p-3 text-center">
                      <div className="text-xs text-cyan-300 mb-1">{label}</div>
                      <div className="text-lg font-bold text-amber-400">{value[0]}</div>
                      <div className="text-lg font-bold text-orange-400">{value[1]}</div>
                    </div>
                  );
                })}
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
                <h3 className="text-xl font-bold text-amber-400">🤖 AI时辰解读</h3>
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
