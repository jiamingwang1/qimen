'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { getSiZhu } from '@/lib/qimen/calendar';
import { analyzeYongShen } from '@/lib/qimen/shijia-paipan';

export default function YongShenPage() {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('12:00');
  const [analysis, setAnalysis] = useState<any>(null);

  const analyzeUserBaZi = () => {
    if (!birthDate) {
      alert('请选择出生日期');
      return;
    }

    const [hours, minutes] = birthTime.split(':').map(Number);
    const date = new Date(birthDate);
    date.setHours(hours, minutes);

    const siZhu = getSiZhu(date);
    const yongShen = analyzeYongShen(siZhu);

    // 五行分析
    const wuxingAnalysis = analyzeWuXing(siZhu);

    setAnalysis({
      siZhu,
      yongShen,
      wuxingAnalysis,
      date: date.toLocaleDateString('zh-CN'),
      recommendations: generateRecommendations(yongShen, wuxingAnalysis),
    });
  };

  const analyzeWuXing = (siZhu: any) => {
    const wuxingMap: Record<string, string> = {
      '甲': '木', '乙': '木',
      '丙': '火', '丁': '火',
      '戊': '土', '己': '土',
      '庚': '金', '辛': '金',
      '壬': '水', '癸': '水',
    };

    const wuxingCount: Record<string, number> = {
      '木': 0, '火': 0, '土': 0, '金': 0, '水': 0
    };

    // 统计四柱天干的五行
    [siZhu.yearGan, siZhu.monthGan, siZhu.dayGan, siZhu.hourGan].forEach(gan => {
      const wuxing = wuxingMap[gan];
      if (wuxing) wuxingCount[wuxing]++;
    });

    // 找出最强和最弱的五行
    const sorted = Object.entries(wuxingCount).sort((a, b) => b[1] - a[1]);
    
    return {
      distribution: wuxingCount,
      strongest: sorted[0][0],
      weakest: sorted[sorted.length - 1][0],
      balanced: sorted[0][1] - sorted[sorted.length - 1][1] <= 2,
    };
  };

  const generateRecommendations = (yongShen: any, wuxing: any) => {
    return {
      lucky: {
        colors: getWuxingColors(yongShen.yongShen),
        directions: getWuxingDirections(yongShen.yongShen),
        numbers: getWuxingNumbers(yongShen.yongShen),
      },
      career: getCareerAdvice(yongShen, wuxing),
      health: getHealthAdvice(yongShen, wuxing),
      wealth: getWealthAdvice(yongShen, wuxing),
    };
  };

  const getWuxingColors = (wuxing: string): string[] => {
    const colorMap: Record<string, string[]> = {
      '木': ['绿色', '青色', '碧绿'],
      '火': ['红色', '紫色', '粉色'],
      '土': ['黄色', '棕色', '咖啡色'],
      '金': ['白色', '金色', '银色'],
      '水': ['黑色', '蓝色', '深蓝'],
    };
    return colorMap[wuxing] || ['紫色'];
  };

  const getWuxingDirections = (wuxing: string): string[] => {
    const dirMap: Record<string, string[]> = {
      '木': ['正东', '东南'],
      '火': ['正南'],
      '土': ['中央', '西南', '东北'],
      '金': ['正西', '西北'],
      '水': ['正北'],
    };
    return dirMap[wuxing] || ['正东'];
  };

  const getWuxingNumbers = (wuxing: string): number[] => {
    const numMap: Record<string, number[]> = {
      '木': [3, 8],
      '火': [2, 7],
      '土': [5, 10],
      '金': [4, 9],
      '水': [1, 6],
    };
    return numMap[wuxing] || [1, 6];
  };

  const getCareerAdvice = (yongShen: any, wuxing: any): string => {
    const adviceMap: Record<string, string> = {
      '木': '适合从事教育、文化、设计、环保等行业',
      '火': '适合从事传媒、演艺、销售、能源等行业',
      '土': '适合从事房地产、建筑、农业、管理等行业',
      '金': '适合从事金融、科技、制造、法律等行业',
      '水': '适合从事物流、旅游、服务、咨询等行业',
    };
    return adviceMap[yongShen.yongShen] || '根据自身喜好选择';
  };

  const getHealthAdvice = (yongShen: any, wuxing: any): string => {
    return `注意${yongShen.chouShen}属性对健康的影响，多补充${yongShen.yongShen}属性的食物`;
  };

  const getWealthAdvice = (yongShen: any, wuxing: any): string => {
    return `财运方位在${getWuxingDirections(yongShen.yongShen)[0]}，适合往此方发展`;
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
          <div className="text-5xl sm:text-6xl mb-3">🎯</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            用神分析
          </h1>
          <p className="text-purple-300 text-sm">分析八字用神，了解命理喜忌</p>
        </motion.div>

        {/* 输入表单 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/30 mb-6"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                出生日期
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                出生时间
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white focus:border-purple-400 focus:outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={analyzeUserBaZi}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg shadow-lg"
            >
              🔍 开始分析
            </motion.button>
          </div>
        </motion.div>

        {/* 分析结果 */}
        {analysis && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* 四柱八字 */}
            <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">四柱八字</h3>
              <div className="grid grid-cols-4 gap-2">
                {['year', 'month', 'day', 'hour'].map((key, idx) => {
                  const label = ['年柱', '月柱', '日柱', '时柱'][idx];
                  const value = analysis.siZhu[key];
                  return (
                    <div key={key} className="bg-indigo-500/10 rounded-lg p-3 text-center">
                      <div className="text-xs text-cyan-300 mb-1">{label}</div>
                      <div className="text-xl font-bold text-amber-400">{value[0]}</div>
                      <div className="text-xl font-bold text-orange-400">{value[1]}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 用神分析 */}
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border-2 border-purple-500/30">
              <h3 className="text-lg font-bold text-purple-400 mb-4">用神喜忌</h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
                  <p className="text-xs text-green-400 mb-2">喜用神</p>
                  <p className="text-2xl font-bold text-green-400">{analysis.yongShen.yongShen}</p>
                  <p className="text-xs text-gray-300 mt-2">{analysis.yongShen.description}</p>
                </div>
                <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                  <p className="text-xs text-blue-400 mb-2">喜神</p>
                  <p className="text-2xl font-bold text-blue-400">{analysis.yongShen.xiShen}</p>
                </div>
                <div className="bg-amber-500/10 rounded-lg p-4 border border-amber-500/30">
                  <p className="text-xs text-amber-400 mb-2">忌神</p>
                  <p className="text-2xl font-bold text-amber-400">{analysis.yongShen.jiShen}</p>
                </div>
                <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                  <p className="text-xs text-red-400 mb-2">仇神</p>
                  <p className="text-2xl font-bold text-red-400">{analysis.yongShen.chouShen}</p>
                </div>
              </div>
            </div>

            {/* 五行分析 */}
            <div className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">五行分布</h3>
              <div className="space-y-3">
                {Object.entries(analysis.wuxingAnalysis.distribution).map(([wuxing, count]) => (
                  <div key={wuxing}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-medium">{wuxing}</span>
                      <span className="text-purple-400">{count as number}个</span>
                    </div>
                    <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${(count as number) * 25}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-indigo-500/10 rounded-lg">
                <p className="text-sm text-white">
                  <span className="text-amber-400">最强:</span> {analysis.wuxingAnalysis.strongest}
                  <span className="mx-2">·</span>
                  <span className="text-cyan-400">最弱:</span> {analysis.wuxingAnalysis.weakest}
                  <span className="mx-2">·</span>
                  <span className={analysis.wuxingAnalysis.balanced ? 'text-green-400' : 'text-red-400'}>
                    {analysis.wuxingAnalysis.balanced ? '五行平衡' : '五行偏颇'}
                  </span>
                </p>
              </div>
            </div>

            {/* 建议指导 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-xl p-4 border border-emerald-500/30">
                <h4 className="text-sm font-bold text-emerald-400 mb-3">💼 事业</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {analysis.recommendations.career}
                </p>
              </div>

              <div className="bg-gradient-to-br from-rose-500/20 to-pink-500/20 rounded-xl p-4 border border-rose-500/30">
                <h4 className="text-sm font-bold text-rose-400 mb-3">💊 健康</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {analysis.recommendations.health}
                </p>
              </div>

              <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl p-4 border border-amber-500/30">
                <h4 className="text-sm font-bold text-amber-400 mb-3">💰 财运</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {analysis.recommendations.wealth}
                </p>
              </div>
            </div>

            {/* 幸运元素 */}
            <div className="bg-gradient-to-br from-slate-800/60 to-purple-900/60 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">幸运元素</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-2">🎨 幸运颜色</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.recommendations.lucky.colors.map((color: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-purple-500/20 rounded-full text-purple-300 text-sm">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-2">🧭 吉利方位</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.recommendations.lucky.directions.map((dir: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-cyan-500/20 rounded-full text-cyan-300 text-sm">
                        {dir}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-2">🔢 幸运数字</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.recommendations.lucky.numbers.map((num: number, i: number) => (
                      <span key={i} className="px-3 py-1 bg-amber-500/20 rounded-full text-amber-300 text-sm">
                        {num}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 空状态 */}
        {!analysis && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-gray-400"
          >
            <div className="text-6xl mb-4">🎯</div>
            <p>输入出生日期和时间，开始分析用神</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
