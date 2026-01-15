'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();

  const features = [
    { icon: '🔮', title: '玄天派排盘', desc: '传承九天玄女正统玄学' },
    { icon: '📅', title: '时家排盘', desc: '精准时辰吉凶推演' },
    { icon: '🤖', title: 'AI智能解盘', desc: '结合传统与现代科技' },
    { icon: '📚', title: '学习资源', desc: '丰富的教学视频内容' },
  ];

  const timeline = [
    { year: '传承', title: '九天玄女秘法', desc: '源自上古九天玄女传授黄帝的天机之术' },
    { year: '发展', title: '玄天派传承', desc: '历经数千年，薪火相传，秘法不断完善' },
    { year: '创新', title: '数字化传承', desc: '将古老智慧与现代科技相结合' },
    { year: '未来', title: '弘扬传统文化', desc: '让更多人了解和学习奇门遁甲' },
  ];

  const team = [
    { role: '创始人', desc: '玄天派第三十六代传人' },
    { role: '技术团队', desc: '专注于传统文化数字化' },
    { role: '内容团队', desc: '资深易学研究者' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 pb-20">
      {/* 头部背景 */}
      <div className="relative bg-gradient-to-br from-amber-600 via-orange-500 to-red-500 text-white overflow-hidden">
        {/* 装饰图案 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">☰</div>
          <div className="absolute top-20 right-20 text-6xl">☷</div>
          <div className="absolute bottom-10 left-1/3 text-7xl">☵</div>
          <div className="absolute bottom-20 right-10 text-5xl">☲</div>
        </div>

        <div className="relative max-w-lg mx-auto px-4 py-8">
          <button 
            onClick={() => router.back()}
            className="mb-6 flex items-center gap-2 text-white/80 hover:text-white"
          >
            ← 返回
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8"
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="w-24 h-24 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30"
            >
              <span className="text-5xl">☯</span>
            </motion.div>

            <h1 className="text-3xl font-bold mb-2">奇门遁甲</h1>
            <p className="text-xl text-white/90 mb-1">玄天派 · 九天玄女传承</p>
            <p className="text-white/70 text-sm">探索天地奥秘 · 洞察命运玄机</p>
          </motion.div>
        </div>

        {/* 波浪分隔 */}
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 60" fill="none">
          <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,60 L0,60 Z" fill="#fffbeb" />
        </svg>
      </div>

      <div className="max-w-lg mx-auto px-4">
        {/* 简介卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 -mt-4 mb-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">📜</span> 关于奇门遁甲
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              <span className="text-amber-600 font-bold">奇门遁甲</span>，被誉为"帝王之学"，
              是中国古代最高层次的预测学。相传由九天玄女传授于黄帝，用以战胜蚩尤，
              后经姜子牙、张良、诸葛亮等历代贤者传承发扬。
            </p>
            <p>
              <span className="text-amber-600 font-bold">玄天派</span>源自九天玄女正统传承，
              以"天人合一"为核心理念，融合天文、地理、历法、兵法于一体，
              是探索宇宙规律、预测吉凶祸福的至高玄学。
            </p>
            <p>
              我们致力于将这门古老的智慧与现代科技相结合，让更多人能够学习和应用奇门遁甲，
              感受中华传统文化的博大精深。
            </p>
          </div>
        </motion.div>

        {/* 核心功能 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">✨</span> 核心功能
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 text-center border border-amber-100"
              >
                <div className="text-3xl mb-2">{feature.icon}</div>
                <h3 className="font-bold text-gray-800 text-sm">{feature.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 发展历程 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🏛️</span> 传承历程
          </h2>
          <div className="relative">
            {/* 时间线 */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-400 to-orange-400" />
            
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="relative pl-10"
                >
                  {/* 节点 */}
                  <div className="absolute left-2 top-1 w-5 h-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full border-4 border-white shadow" />
                  
                  <div className="bg-gradient-to-r from-amber-50 to-transparent rounded-lg p-3">
                    <div className="text-amber-600 font-bold text-sm">{item.year}</div>
                    <h3 className="font-bold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 团队介绍 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">👥</span> 我们的团队
          </h2>
          <div className="space-y-3">
            {team.map((member, index) => (
              <motion.div
                key={member.role}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  {member.role[0]}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{member.role}</h3>
                  <p className="text-sm text-gray-500">{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 联系我们 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-lg p-6 mb-6 text-white"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">📞</span> 联系我们
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xl">🌐</span>
              <span>官网：jiutianxuannv.中国</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">📧</span>
              <span>邮箱：contact@jiutianxuannv.cn</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">💬</span>
              <span>客服：通过"反馈建议"联系我们</span>
            </div>
          </div>
        </motion.div>

        {/* 版权信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-gray-400 text-sm py-6"
        >
          <p>© 2024 奇门遁甲 · 玄天派</p>
          <p className="mt-1">传承古老智慧 · 服务现代生活</p>
          <p className="mt-2 text-xs">版本 v1.0.0</p>
        </motion.div>
      </div>
    </div>
  );
}
