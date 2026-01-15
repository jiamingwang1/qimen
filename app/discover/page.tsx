'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { analyzeYongShen } from '@/lib/qimen/shijia-paipan';
import { getSiZhu } from '@/lib/qimen/calendar';

export default function DiscoverPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'recommend' | 'tools'>('recommend');

  // 基于用户生辰八字的推荐（演示数据）
  const getPersonalizedRecommendations = () => {
    if (!user) return null;
    
    // 这里应该从用户资料获取生辰，演示用当前时间
    const siZhu = getSiZhu(new Date());
    const yongShen = analyzeYongShen(siZhu);
    
    return {
      yongShen,
      recommendations: [
        {
          title: `适合${yongShen.yongShen}属性的学习内容`,
          items: ['五行生克理论', '天干地支详解', '奇门遁甲入门']
        },
        {
          title: '本月运势提示',
          items: ['吉时查询', '方位指南', '择吉建议']
        }
      ]
    };
  };

  const personalRec = user ? getPersonalizedRecommendations() : null;

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-20 sm:pb-24 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cinnabar-600 to-gold-600 mb-2">
            🌟 发现
          </h1>
          <p className="text-cinnabar-500 text-sm sm:text-base">探索更多奇门遁甲知识</p>
        </motion.div>

        {/* 标签页切换 */}
        <div className="flex justify-center gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2">
          {[
            { key: 'recommend', label: '推荐', icon: '🌟' },
            { key: 'tools', label: '工具', icon: '⚙️' }
          ].map((tab) => (
            <motion.button
              key={tab.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.key as any)}
              className={`
                px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all whitespace-nowrap text-sm sm:text-base
                ${activeTab === tab.key
                  ? 'bg-gradient-to-r from-cinnabar-500 to-gold-500 text-white shadow-lg'
                  : 'bg-white border-2 border-gold-300 text-cinnabar-600 active:bg-gold-50'
                }
              `}
            >
              <span className="mr-1 sm:mr-2">{tab.icon}</span>
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* 内容区域 */}
        <AnimatePresence mode="wait">
          {activeTab === 'recommend' && (
            <motion.div
              key="recommend"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {/* 个性化推荐 */}
              {user && personalRec ? (
                <div className="bg-gradient-to-br from-ivory-50 to-gold-100 backdrop-blur-sm rounded-xl p-6 border-2 border-gold-400 shadow-golden">
                  <h2 className="text-xl font-bold text-cinnabar-600 mb-4">
                    🎯 专属推荐（基于您的八字）
                  </h2>
                  <div className="bg-white/80 rounded-lg p-4 mb-4 border border-gold-300">
                    <p className="text-gray-700 mb-2">
                      <span className="font-bold text-cinnabar-600">用神：</span>{personalRec.yongShen.yongShen}
                    </p>
                    <p className="text-sm text-gray-600">{personalRec.yongShen.description}</p>
                  </div>
                  
                  {personalRec.recommendations.map((rec, index) => (
                    <div key={index} className="mb-4">
                      <h3 className="text-cinnabar-500 font-medium mb-2">{rec.title}</h3>
                      <div className="space-y-2">
                        {rec.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                            <span className="text-gold-500">🔱</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gradient-to-br from-ivory-50 to-parchment-100 rounded-xl p-8 border-2 border-gold-300 text-center shadow-lg">
                  <p className="text-gray-500 mb-4">登录后可查看个性化推荐</p>
                  <a href="/login" className="text-cinnabar-500 hover:text-cinnabar-400 font-medium">
                    立即登录 →
                  </a>
                </div>
              )}

              {/* 热门内容 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: '奇门遁甲基础入门', desc: '从零开始学习奇门遁甲', icon: '📖', views: '12.5k' },
                  { title: '九宫八卦详解', desc: '深入理解九宫格局', icon: '☯️', views: '8.3k' },
                  { title: '实战案例分析', desc: '真实案例讲解应用', icon: '🎯', views: '15.2k' },
                  { title: '择吉日速查', desc: '快速查询吉日吉时', icon: '📅', views: '9.7k' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-ivory-50 to-parchment-100 backdrop-blur-sm rounded-xl p-5 border-2 border-gold-300 cursor-pointer hover:border-cinnabar-400 hover:shadow-golden transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{item.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-cinnabar-700 font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">{item.desc}</p>
                        <div className="flex items-center gap-2 text-xs text-gold-600">
                          <span>👁️ {item.views}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'tools' && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
            >
              {[
                { icon: '📅', title: '择吉日', desc: '查询适合办事的吉日', path: '/tools/jiri', color: 'cinnabar' },
                { icon: '⏰', title: '查时辰', desc: '查看当前时辰吉凶', path: '/tools/shichen', color: 'azure' },
                { icon: '🧭', title: '方位指南', desc: '根据排盘查看吉方', path: '/tools/fangwei', color: 'jade' },
                { icon: '🎯', title: '用神分析', desc: '分析八字用神喜忌', path: '/tools/yongshen', color: 'gold' },
                { icon: '📊', title: '五行查询', desc: '查询五行属性', path: '/tools/wuxing', color: 'palace' },
                { icon: '🌙', title: '农历转换', desc: '公历农历互转', path: '/tools/nongli', color: 'cinnabar' }
              ].map((tool, index) => (
                <Link key={index} href={tool.path}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`bg-gradient-to-br from-ivory-50 to-${tool.color}-50 backdrop-blur-sm rounded-xl p-4 sm:p-6 border-2 border-${tool.color}-300 cursor-pointer active:shadow-lg hover:shadow-golden hover:border-${tool.color}-400 transition-all text-center`}
                  >
                    <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">{tool.icon}</div>
                    <h3 className="text-cinnabar-700 font-bold mb-1 sm:mb-2 text-sm sm:text-base">{tool.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-500">{tool.desc}</p>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
