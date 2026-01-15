'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function NongLiPage() {
  const [inputDate, setInputDate] = useState('');
  const [conversionType, setConversionType] = useState<'solar-to-lunar' | 'lunar-to-solar'>('solar-to-lunar');
  const [result, setResult] = useState<any>(null);

  const convertDate = () => {
    if (!inputDate) {
      alert('请选择日期');
      return;
    }

    const date = new Date(inputDate);
    
    // 简化的农历转换（实际应使用专业库）
    const lunarMonth = ((date.getMonth() + 11) % 12) + 1;
    const lunarDay = date.getDate();
    const lunarYear = date.getFullYear() - (date.getMonth() < 2 ? 1 : 0);

    const result = {
      solar: {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
        weekday: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()],
      },
      lunar: {
        year: lunarYear,
        month: lunarMonth,
        day: lunarDay,
        monthName: ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'][lunarMonth - 1] + '月',
        dayName: getLunarDayName(lunarDay),
      },
      ganZhi: {
        year: getYearGanZhi(lunarYear),
        month: getMonthGanZhi(lunarYear, lunarMonth),
      },
      jieQi: getJieQiInfo(date),
      zodiac: getZodiac(lunarYear),
    };

    setResult(result);
  };

  const getYearGanZhi = (year: number): string => {
    const gan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const zhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    return gan[(year - 4) % 10] + zhi[(year - 4) % 12];
  };

  const getMonthGanZhi = (year: number, month: number): string => {
    const gan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    const zhi = ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
    const yearGanIndex = (year - 4) % 10;
    const monthGanIndex = (yearGanIndex * 2 + month) % 10;
    return gan[monthGanIndex] + zhi[month % 12];
  };

  const getLunarDayName = (day: number): string => {
    const dayNames = ['初', '十', '廿', '三'];
    if (day === 10) return '初十';
    if (day === 20) return '二十';
    if (day === 30) return '三十';
    
    const tens = Math.floor((day - 1) / 10);
    const ones = day % 10 || 10;
    const onesNames = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    
    return dayNames[tens] + onesNames[ones];
  };

  const getZodiac = (year: number): string => {
    const zodiacs = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
    return zodiacs[(year - 4) % 12];
  };

  const getJieQiInfo = (date: Date) => {
    const month = date.getMonth();
    const jieqiList = [
      '立春', '雨水', '惊蛰', '春分', '清明', '谷雨',
      '立夏', '小满', '芒种', '夏至', '小暑', '大暑',
      '立秋', '处暑', '白露', '秋分', '寒露', '霜降',
      '立冬', '小雪', '大雪', '冬至', '小寒', '大寒'
    ];
    return jieqiList[month * 2];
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
          <div className="text-5xl sm:text-6xl mb-3">🌙</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            农历转换
          </h1>
          <p className="text-purple-300 text-sm">公历农历互转，查询干支纪年</p>
        </motion.div>

        {/* 转换表单 */}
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
                value={inputDate}
                onChange={(e) => setInputDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white focus:border-purple-400 focus:outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={convertDate}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-medium rounded-lg shadow-lg"
            >
              🔄 转换
            </motion.button>
          </div>
        </motion.div>

        {/* 转换结果 */}
        {result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* 公历信息 */}
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-xl p-6 border-2 border-blue-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-blue-400">☀️ 公历</h3>
                <span className="text-xs bg-blue-500/20 px-3 py-1 rounded-full text-blue-300">
                  星期{result.solar.weekday}
                </span>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-white mb-2">
                  {result.solar.year}年{result.solar.month}月{result.solar.day}日
                </p>
              </div>
            </div>

            {/* 农历信息 */}
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border-2 border-purple-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-purple-400">🌙 农历</h3>
                <span className="text-xs bg-purple-500/20 px-3 py-1 rounded-full text-purple-300">
                  {result.zodiac}年
                </span>
              </div>
              <div className="text-center mb-4">
                <p className="text-4xl font-bold text-white mb-2">
                  {result.lunar.year}年{result.lunar.monthName}{result.lunar.dayName}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-amber-500/10 rounded-lg p-3 text-center">
                  <p className="text-xs text-amber-400 mb-1">年柱</p>
                  <p className="text-lg font-bold text-amber-400">{result.ganZhi.year}</p>
                </div>
                <div className="bg-orange-500/10 rounded-lg p-3 text-center">
                  <p className="text-xs text-orange-400 mb-1">月柱</p>
                  <p className="text-lg font-bold text-orange-400">{result.ganZhi.month}</p>
                </div>
              </div>
            </div>

            {/* 节气信息 */}
            <div className="bg-slate-800/60 rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">节气信息</h3>
              <div className="bg-indigo-500/10 rounded-lg p-4 border border-indigo-500/20 text-center">
                <p className="text-xs text-indigo-400 mb-2">当前节气</p>
                <p className="text-2xl font-bold text-indigo-400">{result.jieQi}</p>
              </div>
            </div>

            {/* 生肖信息 */}
            <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm rounded-xl p-6 border border-amber-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">生肖属相</h3>
              <div className="text-center">
                <div className="text-6xl mb-3">{getZodiacEmoji(result.zodiac)}</div>
                <p className="text-3xl font-bold text-white">生肖：{result.zodiac}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function getZodiacEmoji(zodiac: string): string {
  const emojiMap: Record<string, string> = {
    '鼠': '🐭', '牛': '🐮', '虎': '🐯', '兔': '🐰',
    '龙': '🐲', '蛇': '🐍', '马': '🐴', '羊': '🐑',
    '猴': '🐵', '鸡': '🐔', '狗': '🐶', '猪': '🐷',
  };
  return emojiMap[zodiac] || '🎋';
}
