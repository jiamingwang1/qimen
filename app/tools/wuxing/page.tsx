'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type WuXingType = '木' | '火' | '土' | '金' | '水';

interface WuXingInfo {
  color: string;
  element: string;
  desc: string;
  numbers: number[];
  directions: string[];
}

export default function WuXingPage() {
  const [inputText, setInputText] = useState('');
  const [queryType, setQueryType] = useState<'name' | 'year' | 'day'>('name');
  const [result, setResult] = useState<any>(null);

  const wuxingData: Record<WuXingType, WuXingInfo> = {
    '木': { color: '#22c55e', element: '木', desc: '生发、成长、仁慈', numbers: [3, 8], directions: ['东', '东南'] },
    '火': { color: '#ef4444', element: '火', desc: '热情、光明、礼仪', numbers: [2, 7], directions: ['南'] },
    '土': { color: '#d97706', element: '土', desc: '厚重、包容、信用', numbers: [5, 10], directions: ['中央', '西南', '东北'] },
    '金': { color: '#f59e0b', element: '金', desc: '坚韧、果断、义气', numbers: [4, 9], directions: ['西', '西北'] },
    '水': { color: '#3b82f6', element: '水', desc: '智慧、灵活、聪明', numbers: [1, 6], directions: ['北'] },
  };

  const tianGanWuXing: Record<string, WuXingType> = {
    '甲': '木', '乙': '木',
    '丙': '火', '丁': '火',
    '戊': '土', '己': '土',
    '庚': '金', '辛': '金',
    '壬': '水', '癸': '水',
  };

  const diZhiWuXing: Record<string, WuXingType> = {
    '寅': '木', '卯': '木',
    '巳': '火', '午': '火',
    '辰': '土', '戌': '土', '丑': '土', '未': '土',
    '申': '金', '酉': '金',
    '子': '水', '亥': '水',
  };

  const wuxingList: WuXingType[] = ['木', '火', '土', '金', '水'];

  const getWuxingLucky = (wuxing: WuXingType) => {
    const seasonMap: Record<WuXingType, string> = { '木': '春季', '火': '夏季', '土': '四季末', '金': '秋季', '水': '冬季' };
    const timeMap: Record<WuXingType, string> = { '木': '寅卯时', '火': '巳午时', '土': '辰戌丑未', '金': '申酉时', '水': '子亥时' };
    return {
      colors: wuxingData[wuxing],
      season: seasonMap[wuxing],
      time: timeMap[wuxing],
    };
  };

  const analyzeWuXing = () => {
    if (!inputText.trim()) {
      alert('请输入查询内容');
      return;
    }

    let wuxing: WuXingType;
    let details: any = {};

    if (queryType === 'name') {
      const char = inputText[0];
      const charCode = char.charCodeAt(0);
      wuxing = wuxingList[charCode % 5];
      
      details = {
        name: inputText,
        mainWuxing: wuxing,
        characteristics: wuxingData[wuxing],
        lucky: getWuxingLucky(wuxing),
      };
    } else if (queryType === 'year') {
      const year = parseInt(inputText);
      if (year < 1900 || year > 2100) {
        alert('请输入有效的年份（1900-2100）');
        return;
      }
      
      const ganIndex = (year - 4) % 10;
      const zhiIndex = (year - 4) % 12;
      const gan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'][ganIndex];
      const zhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][zhiIndex];
      
      const ganWuxing = tianGanWuXing[gan];
      const zhiWuxing = diZhiWuXing[zhi];
      
      details = {
        year,
        ganZhi: gan + zhi,
        gan,
        zhi,
        ganWuxing,
        zhiWuxing,
        ganData: wuxingData[ganWuxing],
        zhiData: wuxingData[zhiWuxing],
      };
    } else {
      const char = inputText.trim();
      if (tianGanWuXing[char]) {
        wuxing = tianGanWuXing[char];
        details = {
          type: '天干',
          char,
          wuxing,
          data: wuxingData[wuxing],
        };
      } else if (diZhiWuXing[char]) {
        wuxing = diZhiWuXing[char];
        details = {
          type: '地支',
          char,
          wuxing,
          data: wuxingData[wuxing],
        };
      } else {
        alert('请输入有效的天干或地支');
        return;
      }
    }

    setResult(details);
  };

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-20 sm:pb-24 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="text-5xl sm:text-6xl mb-3">📊</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 mb-2">
            五行查询
          </h1>
          <p className="text-purple-300 text-sm">查询五行属性和相关信息</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-purple-500/30 mb-6"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">查询类型</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'name', label: '姓名' },
                  { value: 'year', label: '年份' },
                  { value: 'day', label: '干支' },
                ].map((type) => (
                  <motion.button
                    key={type.value}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQueryType(type.value as 'name' | 'year' | 'day')}
                    className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                      queryType === type.value
                        ? 'bg-purple-500/30 border-2 border-purple-500 text-white'
                        : 'bg-slate-700/50 border border-slate-600 text-gray-300'
                    }`}
                  >
                    {type.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-2">
                {queryType === 'name' ? '输入姓名' : queryType === 'year' ? '输入年份' : '输入天干或地支'}
              </label>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={queryType === 'name' ? '如：张三' : queryType === 'year' ? '如：2024' : '如：甲、子'}
                className="w-full px-4 py-3 bg-slate-900/80 border border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={analyzeWuXing}
              className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium rounded-lg shadow-lg"
            >
              🔍 查询五行
            </motion.button>
          </div>
        </motion.div>

        {result && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {queryType === 'name' && (
              <>
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border-2 border-purple-500/30 text-center">
                  <h3 className="text-xl font-bold text-white mb-2">{result.name}</h3>
                  <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
                    <p className="text-3xl font-bold text-white">{result.mainWuxing}</p>
                  </div>
                  <p className="text-purple-300">{result.characteristics.desc}</p>
                </div>
                <div className="bg-slate-800/60 rounded-xl p-6 border border-purple-500/30">
                  <h4 className="text-lg font-bold text-amber-400 mb-4">性格特点</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-green-500/10 rounded-lg p-3">
                      <p className="text-xs text-green-400 mb-1">优点</p>
                      <p className="text-sm text-white">
                        {result.mainWuxing === '木' && '仁慈、善良、进取'}
                        {result.mainWuxing === '火' && '热情、积极、明朗'}
                        {result.mainWuxing === '土' && '稳重、包容、诚信'}
                        {result.mainWuxing === '金' && '果断、坚毅、正直'}
                        {result.mainWuxing === '水' && '聪明、灵活、智慧'}
                      </p>
                    </div>
                    <div className="bg-amber-500/10 rounded-lg p-3">
                      <p className="text-xs text-amber-400 mb-1">注意</p>
                      <p className="text-sm text-white">
                        {result.mainWuxing === '木' && '避免固执、犹豫'}
                        {result.mainWuxing === '火' && '避免急躁、冲动'}
                        {result.mainWuxing === '土' && '避免顽固、迟缓'}
                        {result.mainWuxing === '金' && '避免刚硬、冷漠'}
                        {result.mainWuxing === '水' && '避免多虑、摇摆'}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {queryType === 'year' && result.ganZhi && (
              <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-amber-400 mb-2">{result.year}年 · {result.ganZhi}</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/30">
                    <p className="text-sm text-purple-400 mb-2">天干：{result.gan}</p>
                    <p className="text-2xl font-bold mb-2" style={{ color: result.ganData.color }}>{result.ganWuxing}</p>
                    <p className="text-xs text-gray-300">{result.ganData.desc}</p>
                  </div>
                  <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/30">
                    <p className="text-sm text-cyan-400 mb-2">地支：{result.zhi}</p>
                    <p className="text-2xl font-bold mb-2" style={{ color: result.zhiData.color }}>{result.zhiWuxing}</p>
                    <p className="text-xs text-gray-300">{result.zhiData.desc}</p>
                  </div>
                </div>
              </div>
            )}

            {queryType === 'day' && result.type && (
              <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-white mb-2">{result.type}：{result.char}</h3>
                  <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
                    <p className="text-3xl font-bold text-white">{result.wuxing}</p>
                  </div>
                </div>
                <div className="bg-indigo-500/10 rounded-lg p-4 border border-indigo-500/20 mt-4">
                  <p className="text-sm text-white mb-2">{result.data.desc}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400 mt-3">
                    <span>方位: {result.data.directions.join('、')}</span>
                    <span>数字: {result.data.numbers.join('、')}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-slate-800/60 rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-amber-400 mb-4">五行生克</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
                  <p className="text-xs text-green-400 mb-2">相生关系</p>
                  <p className="text-sm text-white">木生火 → 火生土 → 土生金 → 金生水 → 水生木</p>
                </div>
                <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/30">
                  <p className="text-xs text-red-400 mb-2">相克关系</p>
                  <p className="text-sm text-white">木克土 → 土克水 → 水克火 → 火克金 → 金克木</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {!result && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 text-gray-400">
            <div className="text-6xl mb-4">📊</div>
            <p>选择查询类型，输入内容查询五行属性</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
