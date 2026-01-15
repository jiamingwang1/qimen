'use client';

import { motion } from 'framer-motion';
import { PaiPanResult } from '@/lib/qimen/paipan';

interface PaiPanInfoProps {
  result: PaiPanResult;
}

export default function PaiPanInfo({ result }: PaiPanInfoProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-5 border border-star-400/20"
    >
      {/* 标题 */}
      <div className="text-center mb-5">
        <h2 className="text-xl sm:text-2xl font-bold gradient-text-gold mb-1">
          🏛️ 奇门遁甲排盘
        </h2>
        <p className="text-xs text-gray-400">玄天派 · 九天玄女传承</p>
      </div>

      {/* 基本信息 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-xl p-3 border border-mystic-400/20"
        >
          <div className="text-[10px] text-gray-400 mb-1 flex items-center gap-1">
            <span>📅</span> 公历时间
          </div>
          <div className="text-xs sm:text-sm font-medium text-white">{formatDate(result.dateTime)}</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-xl p-3 border border-jade-400/20"
        >
          <div className="text-[10px] text-gray-400 mb-1 flex items-center gap-1">
            <span>🌿</span> 节气
          </div>
          <div className="text-base sm:text-lg font-bold text-jade-400">{result.jieQi}</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-3 border border-star-400/20"
        >
          <div className="text-[10px] text-gray-400 mb-1 flex items-center gap-1">
            <span>🎯</span> 遁局
          </div>
          <div className="text-base sm:text-lg font-bold text-star-400">
            {result.yinYangDun}{result.juShu}局
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-xl p-3 border border-ancient-400/20"
        >
          <div className="text-[10px] text-gray-400 mb-1 flex items-center gap-1">
            <span>⏰</span> 时辰
          </div>
          <div className="text-base sm:text-lg font-bold text-ancient-400">{result.shiChen}</div>
        </motion.div>
      </div>

      {/* 四柱八字 */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-gold rounded-xl p-4"
      >
        <div className="text-center text-xs text-star-400 mb-3 font-medium flex items-center justify-center gap-2">
          <span>📜</span> 四柱八字 <span>📜</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: '年柱', gan: result.siZhu.yearGan, zhi: result.siZhu.yearZhi },
            { label: '月柱', gan: result.siZhu.monthGan, zhi: result.siZhu.monthZhi },
            { label: '日柱', gan: result.siZhu.dayGan, zhi: result.siZhu.dayZhi },
            { label: '时柱', gan: result.siZhu.hourGan, zhi: result.siZhu.hourZhi },
          ].map((zhu, index) => (
            <motion.div
              key={zhu.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + index * 0.05 }}
              className="text-center glass rounded-lg p-2"
            >
              <div className="text-[10px] text-gray-400 mb-1">{zhu.label}</div>
              <div className="flex flex-col items-center">
                <span className="text-lg sm:text-xl font-bold text-cinnabar-400">{zhu.gan}</span>
                <span className="text-lg sm:text-xl font-bold text-star-400">{zhu.zhi}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
