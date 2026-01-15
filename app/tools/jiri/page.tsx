'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { qimenPaiPan } from '@/lib/qimen/paipan';
import { HUANGDAO_DATA, ERSHIBA_XIU, calculateJiXiong, getComprehensiveAdvice } from '@/lib/qimen/traditional-data';
import { callDeepSeek, buildQimenQuery } from '@/lib/ai/deepseek';

export default function JiRiPage() {
  const [selectedDate, setSelectedDate] = useState('');
  const [eventType, setEventType] = useState('wedding');
  const [jiRiList, setJiRiList] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedDay, setSelectedDay] = useState<any>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const eventTypes = [
    { value: 'wedding', label: '💒 婚嫁', color: 'rose' },
    { value: 'move', label: '🏠 搬家', color: 'blue' },
    { value: 'business', label: '💼 开业', color: 'emerald' },
    { value: 'travel', label: '✈️ 出行', color: 'cyan' },
    { value: 'meeting', label: '🤝 会面', color: 'purple' },
    { value: 'sign', label: '📝 签约', color: 'amber' },
  ];

  const analyzeJiRi = () => {
    if (!selectedDate) {
      alert('请选择起始日期');
      return;
    }

    setIsAnalyzing(true);
    setTimeout(() => {
      const results = [];
      const startDate = new Date(selectedDate);

      // 分析未来30天
      for (let i = 0; i < 30; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        // 进行排盘分析
        const paipan = qimenPaiPan(date);
        
        // 简化的吉凶判断逻辑
        const score = calculateJiScore(paipan, eventType);
        
        if (score >= 70) {
          results.push({
            date: date.toLocaleDateString('zh-CN'),
            weekday: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()],
            score,
            level: score >= 85 ? '大吉' : '吉',
            yinYangDun: paipan.yinYangDun,
            juShu: paipan.juShu,
            jieQi: paipan.jieQi,
            shiChen: paipan.shiChen,
            suitable: getSuitableThings(paipan, eventType),
            avoid: getAvoidThings(paipan, eventType),
          });
        }
      }

      setJiRiList(results.sort((a, b) => b.score - a.score).slice(0, 10));
      setIsAnalyzing(false);
    }, 500);
  };

  const calculateJiScore = (paipan: any, type: string): number => {
    // 使用传统数据计算更准确的吉凶
    const gongWei = paipan.gongWei[0]; // 取第一宫作为参考
    const menXingShenScore = calculateJiXiong(gongWei.men, gongWei.xing, gongWei.shen);
    
    let score = menXingShenScore;
    
    // 根据阴阳遁加分
    if (type === 'wedding' || type === 'business') {
      score += paipan.yinYangDun === '阳遁' ? 10 : 5;
    }
    
    // 根据局数加分
    if ([1, 6, 8].includes(paipan.juShu)) {
      score += 8;
    }
    
    // 使用传统节气数据
    const jieqiData = require('@/lib/qimen/traditional-data').JIEQI_JIXIONG[paipan.jieQi];
    if (jieqiData) {
      score = score * 0.7 + jieqiData.ji * 0.3;
    }
    
    return Math.min(100, Math.round(score));
  };

  const getSuitableThings = (paipan: any, type: string): string[] => {
    // 使用传统门星神数据
    const gongWei = paipan.gongWei[0];
    const menDetail = require('@/lib/qimen/traditional-data').BAMEN_DETAIL[gongWei.men];
    const xingDetail = require('@/lib/qimen/traditional-data').JIUXING_DETAIL[gongWei.xing];
    const shenDetail = require('@/lib/qimen/traditional-data').BASHEN_DETAIL[gongWei.shen];
    
    const suitable = new Set<string>();
    
    if (menDetail) menDetail.suitable.forEach((s: string) => suitable.add(s));
    if (xingDetail) xingDetail.suitable.forEach((s: string) => suitable.add(s));
    if (shenDetail) shenDetail.suitable.forEach((s: string) => suitable.add(s));
    
    return Array.from(suitable).slice(0, 6);
  };

  const getAvoidThings = (paipan: any, type: string): string[] => {
    // 使用传统门星神数据
    const gongWei = paipan.gongWei[0];
    const menDetail = require('@/lib/qimen/traditional-data').BAMEN_DETAIL[gongWei.men];
    const xingDetail = require('@/lib/qimen/traditional-data').JIUXING_DETAIL[gongWei.xing];
    const shenDetail = require('@/lib/qimen/traditional-data').BASHEN_DETAIL[gongWei.shen];
    
    const avoid = new Set<string>();
    
    if (menDetail) menDetail.avoid.forEach((a: string) => avoid.add(a));
    if (xingDetail) xingDetail.avoid.forEach((a: string) => avoid.add(a));
    if (shenDetail) shenDetail.avoid.forEach((a: string) => avoid.add(a));
    
    return Array.from(avoid).slice(0, 4);
  };

  const handleAiAnalysis = async (item: any) => {
    setSelectedDay(item);
    setIsLoadingAi(true);
    setAiAnalysis('');

    const question = `请详细分析这个吉日：${item.date}（星期${item.weekday}），${item.yinYangDun}${item.juShu}局，${item.jieQi}节气。这一天适合做什么？需要注意什么？`;
    
    const messages = buildQimenQuery(question, item);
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
          className="text-center mb-6 sm:mb-8"
        >
          <div className="text-5xl sm:text-6xl mb-3">📅</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            择吉日
          </h1>
          <p className="text-purple-300 text-sm sm:text-base">选择吉日良辰，趋吉避凶</p>
        </motion.div>

        {/* 查询表单 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/30 mb-6"
        >
          <div className="space-y-4">
            {/* 起始日期 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                起始日期
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              />
            </div>

            {/* 事项类型 */}
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                选择事项
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {eventTypes.map((type) => (
                  <motion.button
                    key={type.value}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEventType(type.value)}
                    className={`
                      px-3 py-2 rounded-lg font-medium transition-all text-sm
                      ${eventType === type.value
                        ? `bg-${type.color}-500/30 border-2 border-${type.color}-500 text-white`
                        : 'bg-slate-700/50 border border-slate-600 text-gray-300'
                      }
                    `}
                  >
                    {type.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* 查询按钮 */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={analyzeJiRi}
              disabled={isAnalyzing}
              className="w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-medium rounded-lg shadow-lg transition-all disabled:opacity-50"
            >
              {isAnalyzing ? '分析中...' : '🔍 查找吉日'}
            </motion.button>
          </div>
        </motion.div>

        {/* 结果列表 */}
        {jiRiList.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <h2 className="text-lg font-bold text-amber-400 mb-4">
              为您推荐 {jiRiList.length} 个吉日
            </h2>
            
            {jiRiList.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-4 border border-purple-500/30"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-white">{item.date}</h3>
                      <span className="text-sm text-gray-400">星期{item.weekday}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        item.level === '大吉' ? 'bg-red-500/30 text-red-300' : 'bg-green-500/30 text-green-300'
                      }`}>
                        {item.level}
                      </span>
                    </div>
                    <p className="text-sm text-purple-300">
                      {item.yinYangDun}{item.juShu}局 · {item.jieQi}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-400">{item.score}</div>
                    <div className="text-xs text-gray-400">吉度</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
                    <h4 className="text-xs font-bold text-green-400 mb-2">✅ 宜</h4>
                    <div className="flex flex-wrap gap-1">
                      {item.suitable.map((thing: string, i: number) => (
                        <span key={i} className="text-xs bg-green-500/20 px-2 py-0.5 rounded text-green-300">
                          {thing}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/30">
                    <h4 className="text-xs font-bold text-red-400 mb-2">❌ 忌</h4>
                    <div className="flex flex-wrap gap-1">
                      {item.avoid.map((thing: string, i: number) => (
                        <span key={i} className="text-xs bg-red-500/20 px-2 py-0.5 rounded text-red-300">
                          {thing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* AI解读按钮 */}
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAiAnalysis(item)}
                    className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600/50 to-pink-600/50 hover:from-purple-600 hover:to-pink-600 text-white text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <span>🤖</span>
                    <span>AI详细解读</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* AI解读对话框 */}
        {selectedDay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            onClick={() => setSelectedDay(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-slate-800 to-purple-900 rounded-2xl p-6 border-2 border-purple-500/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-amber-400">🤖 AI详细解读</h3>
                <button
                  onClick={() => setSelectedDay(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="mb-4 p-3 bg-indigo-500/20 rounded-lg">
                <p className="text-white font-medium">
                  {selectedDay.date}（星期{selectedDay.weekday}）
                </p>
                <p className="text-sm text-purple-300">
                  {selectedDay.yinYangDun}{selectedDay.juShu}局 · {selectedDay.jieQi}
                </p>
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

        {/* 空状态 */}
        {!isAnalyzing && jiRiList.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-gray-400"
          >
            <div className="text-6xl mb-4">📅</div>
            <p>选择日期和事项，开始查找吉日</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
