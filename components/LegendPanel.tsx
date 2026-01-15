'use client';

import { motion } from 'framer-motion';
import { BAMEN, JIUXING, BASHEN } from '@/lib/qimen/constants';

export default function LegendPanel() {
  return (
    <div className="space-y-6">
      {/* 八门 */}
      <div>
        <h4 className="text-sm font-bold text-star-400 mb-3 flex items-center gap-2">
          <span>🚪</span> 八门
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(BAMEN).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="flex items-center gap-2 glass rounded-lg p-2"
            >
              <span 
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: value.color }}
              />
              <span className="text-sm text-white font-medium">{key}门</span>
              <span className="text-xs text-gray-400 flex-1 truncate">{value.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 九星 */}
      <div>
        <h4 className="text-sm font-bold text-mystic-400 mb-3 flex items-center gap-2">
          <span>⭐</span> 九星
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(JIUXING).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.03 }}
              className="flex items-center gap-2 glass rounded-lg p-2"
            >
              <span 
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: value.color }}
              />
              <span className="text-sm text-white font-medium">{key}</span>
              <span className="text-xs text-gray-400">{value.element}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 八神 */}
      <div>
        <h4 className="text-sm font-bold text-ancient-400 mb-3 flex items-center gap-2">
          <span>👼</span> 八神
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(BASHEN).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.03 }}
              className="flex items-center gap-2 glass rounded-lg p-2"
            >
              <span 
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: value.color }}
              />
              <span className="text-sm text-white font-medium">{key}</span>
              <span className="text-xs text-gray-400 flex-1 truncate">{value.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 五行相生相克 */}
      <div>
        <h4 className="text-sm font-bold text-jade-400 mb-3 flex items-center gap-2">
          <span>🔄</span> 五行生克
        </h4>
        <div className="glass rounded-xl p-4">
          <div className="text-center mb-3">
            <div className="flex items-center justify-center gap-2 text-sm flex-wrap">
              <span className="text-jade-400">木</span>
              <span className="text-gray-500">→</span>
              <span className="text-cinnabar-400">火</span>
              <span className="text-gray-500">→</span>
              <span className="text-star-400">土</span>
              <span className="text-gray-500">→</span>
              <span className="text-gray-300">金</span>
              <span className="text-gray-500">→</span>
              <span className="text-mystic-400">水</span>
              <span className="text-gray-500">→</span>
              <span className="text-jade-400">木</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">相生：木生火，火生土，土生金，金生水，水生木</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-sm flex-wrap">
              <span className="text-jade-400">木</span>
              <span className="text-cinnabar-400">⚔</span>
              <span className="text-star-400">土</span>
              <span className="text-cinnabar-400">⚔</span>
              <span className="text-mystic-400">水</span>
              <span className="text-cinnabar-400">⚔</span>
              <span className="text-cinnabar-400">火</span>
              <span className="text-cinnabar-400">⚔</span>
              <span className="text-gray-300">金</span>
              <span className="text-cinnabar-400">⚔</span>
              <span className="text-jade-400">木</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">相克：木克土，土克水，水克火，火克金，金克木</p>
          </div>
        </div>
      </div>
    </div>
  );
}
