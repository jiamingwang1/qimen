'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface DateTimePickerProps {
  onDateTimeChange: (date: Date) => void;
}

export default function DateTimePicker({ onDateTimeChange }: DateTimePickerProps) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().slice(0, 5);
    setDate(dateStr);
    setTime(timeStr);
  }, []);

  const handleSubmit = () => {
    if (date && time) {
      const dateTime = new Date(`${date}T${time}`);
      onDateTimeChange(dateTime);
      setIsExpanded(false);
    }
  };

  const handleNow = () => {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().slice(0, 5);
    setDate(dateStr);
    setTime(timeStr);
    onDateTimeChange(now);
    setIsExpanded(false);
  };

  const formatDisplayDate = () => {
    if (!date || !time) return '选择时间';
    const d = new Date(`${date}T${time}`);
    return d.toLocaleString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      {/* 折叠状态 */}
      <motion.div
        onClick={() => setIsExpanded(!isExpanded)}
        className="glass rounded-xl p-4 cursor-pointer hover:bg-white/10 transition-all"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📅</span>
            <div>
              <p className="text-xs text-gray-400">排盘时间</p>
              <p className="text-white font-medium">{formatDisplayDate()}</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="text-star-400"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </motion.div>

      {/* 展开状态 */}
      <motion.div
        initial={false}
        animate={{ 
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        className="overflow-hidden"
      >
        <div className="glass rounded-xl p-4 mt-2 border border-star-400/20">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">日期</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:border-star-400/50 focus:outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5">时间</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:border-star-400/50 focus:outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleNow}
              className="flex-1 py-2.5 glass rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
            >
              ⏱️ 当前时间
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              className="flex-1 py-2.5 bg-gradient-to-r from-star-400 to-star-500 text-cosmic-800 rounded-lg font-semibold text-sm"
            >
              🔮 开始排盘
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
