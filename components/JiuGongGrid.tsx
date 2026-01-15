'use client';

import { motion } from 'framer-motion';
import { GongWei } from '@/lib/qimen/paipan';

interface JiuGongGridProps {
  gongWei: GongWei[];
}

// 九宫格位置映射（洛书顺序）
const gridPositions = [
  { row: 2, col: 1 }, // 0: 坎 - 北
  { row: 2, col: 0 }, // 1: 坤 - 西南
  { row: 1, col: 0 }, // 2: 震 - 东
  { row: 0, col: 0 }, // 3: 巽 - 东南
  { row: 1, col: 1 }, // 4: 中 - 中央
  { row: 0, col: 2 }, // 5: 乾 - 西北
  { row: 1, col: 2 }, // 6: 兑 - 西
  { row: 2, col: 2 }, // 7: 艮 - 东北
  { row: 0, col: 1 }, // 8: 离 - 南
];

// 八卦对应的颜色（墨玉金砂风格）
const baguaColors: Record<string, string> = {
  '坎': '#4ecdc4',  // 玄青
  '坤': '#b8960c',  // 土黄
  '震': '#22c55e',  // 翠绿
  '巽': '#2db3aa',  // 青绿
  '中': '#d4af37',  // 金色
  '乾': '#d4af37',  // 金色
  '兑': '#e6c656',  // 浅金
  '艮': '#9e9e9e',  // 灰色
  '离': '#e74c3c',  // 朱砂
};

export default function JiuGongGrid({ gongWei }: JiuGongGridProps) {
  return (
    <div className="relative">
      <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto p-2 relative">
        {gridPositions.map((pos, idx) => {
          const gong = gongWei[idx];
          const isCenter = gong.gongIndex === 4;
          const baguaColor = baguaColors[gong.bagua] || '#d4af37';
          
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className={`
                relative overflow-hidden rounded-xl p-3
                ${isCenter 
                  ? 'bg-gold-500/8 border border-gold-500/25' 
                  : 'bg-white/2 border border-white/8'
                }
                cursor-pointer group transition-all duration-300
                hover:border-opacity-40
              `}
              style={{
                gridRow: pos.row + 1,
                gridColumn: pos.col + 1,
                minHeight: '120px',
                borderColor: isCenter ? undefined : `${baguaColor}20`,
              }}
            >
              {/* 八卦符号背景 */}
              <div 
                className="absolute inset-0 flex items-center justify-center opacity-5 group-hover:opacity-10 transition-opacity"
                style={{ color: baguaColor }}
              >
                <span className="text-5xl font-bold">{gong.bagua}</span>
              </div>

              {/* 内容区域 */}
              <div className="relative z-10">
                {/* 宫位名称 */}
                <div className="text-center mb-2">
                  <div 
                    className="text-sm font-bold"
                    style={{ color: baguaColor }}
                  >
                    {gong.gongName}
                  </div>
                  <div className="text-[10px] text-gray-500">{gong.direction}</div>
                </div>

                {/* 天盘地盘 */}
                <div className="flex justify-between mb-1.5 text-[10px]">
                  <span className="text-cyan-400">天:{gong.tianpan}</span>
                  <span className="text-red-400">地:{gong.dipan}</span>
                </div>

                {/* 八门 */}
                <div className="mb-1">
                  <span 
                    className="inline-block px-1.5 py-0.5 rounded text-[10px] font-medium"
                    style={{ 
                      backgroundColor: gong.menColor + '15',
                      borderColor: gong.menColor + '40',
                      borderWidth: '1px',
                      color: gong.menColor,
                    }}
                  >
                    {gong.men}门
                  </span>
                </div>

                {/* 九星 */}
                <div className="mb-1">
                  <span 
                    className="inline-block px-1.5 py-0.5 rounded text-[10px] font-medium"
                    style={{ 
                      backgroundColor: gong.xingColor + '15',
                      borderColor: gong.xingColor + '40',
                      borderWidth: '1px',
                      color: gong.xingColor,
                    }}
                  >
                    {gong.xing}
                  </span>
                </div>

                {/* 八神 */}
                <div>
                  <span 
                    className="inline-block px-1.5 py-0.5 rounded text-[10px] font-medium"
                    style={{ 
                      backgroundColor: gong.shenColor + '15',
                      borderColor: gong.shenColor + '40',
                      borderWidth: '1px',
                      color: gong.shenColor,
                    }}
                  >
                    {gong.shen}
                  </span>
                </div>
              </div>

              {/* 悬浮光效 */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ 
                  background: `radial-gradient(circle at center, ${baguaColor}08 0%, transparent 70%)` 
                }}
              ></div>
            </motion.div>
          );
        })}
      </div>

      {/* 方位指示 */}
      <div className="mt-4 flex justify-center items-center gap-8 text-xs text-gray-500">
        <div className="flex flex-col items-center">
          <span className="text-lg mb-0.5">🔥</span>
          <span className="text-red-400">南</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <span className="text-lg mb-0.5">🌲</span>
            <span className="text-green-400">东</span>
          </div>
          <div className="text-xl text-gold-400">🧭</div>
          <div className="flex flex-col items-center">
            <span className="text-lg mb-0.5">⚔️</span>
            <span className="text-gold-400">西</span>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-lg mb-0.5">💧</span>
          <span className="text-cyan-400">北</span>
        </div>
      </div>
    </div>
  );
}
