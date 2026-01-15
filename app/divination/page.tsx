'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  coinDivination, 
  numberDivination, 
  timeDivination,
  getFortuneColor,
  getFortuneText,
  getFortuneStyle,
  BAGUA,
  HexagramData
} from '@/lib/divination/yijing';

type DivinationMethod = 'coin' | 'number' | 'time';

interface DivinationResult {
  lines: number[];
  changingLines?: number[];
  hexagram: HexagramData;
}

export default function DivinationPage() {
  const [method, setMethod] = useState<DivinationMethod>('coin');
  const [isShaking, setIsShaking] = useState(false);
  const [result, setResult] = useState<DivinationResult | null>(null);
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [question, setQuestion] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState<'basic' | 'detail' | 'fortune'>('basic');
  
  // AI 解读状态
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiInterpretation, setAiInterpretation] = useState('');
  const [aiError, setAiError] = useState('');

  // 更新时间
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCoinDivination = async () => {
    setIsShaking(true);
    setResult(null);
    setAiInterpretation('');
    setAiError('');
    
    // 模拟摇卦动画
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const divResult = coinDivination();
    setResult(divResult);
    setIsShaking(false);
  };

  const handleNumberDivination = () => {
    if (!num1 || !num2) {
      alert('请输入两个数字');
      return;
    }
    setAiInterpretation('');
    setAiError('');
    const divResult = numberDivination(parseInt(num1), parseInt(num2));
    setResult(divResult);
  };

  const handleTimeDivination = () => {
    setAiInterpretation('');
    setAiError('');
    const divResult = timeDivination(new Date());
    setResult(divResult);
  };

  // AI 解读功能
  const handleAiInterpret = async () => {
    if (!result) return;
    
    setIsAiLoading(true);
    setAiError('');
    setAiInterpretation('');
    
    try {
      const response = await fetch('/api/divination/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          hexagram: result.hexagram,
          question: question || null,
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setAiInterpretation(data.interpretation);
      } else {
        setAiError(data.error || 'AI 解读失败');
      }
    } catch (error: any) {
      setAiError(error.message || '网络错误，请稍后重试');
    } finally {
      setIsAiLoading(false);
    }
  };

  const renderLine = (value: number, index: number, isChanging: boolean = false) => {
    const isYang = value === 1;
    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        className="flex items-center justify-center gap-2 my-1"
      >
        {isYang ? (
          <div className={`h-3 w-24 sm:w-32 rounded-full ${isChanging ? 'bg-gold-400 animate-pulse' : 'bg-white'}`} />
        ) : (
          <div className="flex gap-3">
            <div className={`h-3 w-10 sm:w-14 rounded-full ${isChanging ? 'bg-gold-400 animate-pulse' : 'bg-white'}`} />
            <div className={`h-3 w-10 sm:w-14 rounded-full ${isChanging ? 'bg-gold-400 animate-pulse' : 'bg-white'}`} />
          </div>
        )}
        <span className="text-xs text-gray-400 w-8">{index + 1}爻</span>
      </motion.div>
    );
  };

  const fortuneStyle = result ? getFortuneStyle(result.hexagram.fortune) : null;

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 relative z-10">
      <div className="max-w-2xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            🎲
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text-gold mb-2">
            周易卜卦
          </h1>
          <p className="text-gray-400 text-sm">六十四卦，洞察天机</p>
        </motion.div>

        {/* 起卦方式选择 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center gap-2 mb-6"
        >
          {[
            { key: 'coin', label: '摇卦', icon: '🪙' },
            { key: 'number', label: '数字起卦', icon: '🔢' },
            { key: 'time', label: '时间起卦', icon: '⏰' },
          ].map((m) => (
            <motion.button
              key={m.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setMethod(m.key as DivinationMethod);
                setResult(null);
                setAiInterpretation('');
                setAiError('');
              }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                method === m.key
                  ? 'bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              <span className="mr-1">{m.icon}</span>
              {m.label}
            </motion.button>
          ))}
        </motion.div>

        {/* 问题输入 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <div className="glass rounded-xl p-4">
            <label className="block text-xs text-gray-400 mb-2">心中所问（可选）</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="在心中默念您想问的问题..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-gold-400/50 focus:outline-none transition-all"
            />
          </div>
        </motion.div>

        {/* 起卦区域 */}
        <AnimatePresence mode="wait">
          {method === 'coin' && (
            <motion.div
              key="coin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-6 mb-6 text-center"
            >
              <p className="text-gray-400 text-sm mb-4">
                模拟三枚铜钱起卦，点击下方按钮开始摇卦
              </p>
              
              {/* 铜钱动画 */}
              <div className="flex justify-center gap-4 mb-6">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={isShaking ? {
                      rotateY: [0, 180, 360],
                      y: [0, -20, 0],
                    } : {}}
                    transition={{
                      duration: 0.5,
                      repeat: isShaking ? Infinity : 0,
                      delay: i * 0.1,
                    }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-amber-600 flex items-center justify-center text-2xl shadow-lg"
                  >
                    🪙
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleCoinDivination}
                disabled={isShaking}
                className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                  isShaking
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 hover:shadow-lg'
                }`}
              >
                {isShaking ? '摇卦中...' : '🎲 开始摇卦'}
              </motion.button>
            </motion.div>
          )}

          {method === 'number' && (
            <motion.div
              key="number"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-6 mb-6"
            >
              <p className="text-gray-400 text-sm mb-4 text-center">
                随意想两个数字，用于生成卦象
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">第一个数字</label>
                  <input
                    type="number"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    placeholder="1-999"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-center text-xl font-bold placeholder-gray-500 focus:border-gold-400/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">第二个数字</label>
                  <input
                    type="number"
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                    placeholder="1-999"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-center text-xl font-bold placeholder-gray-500 focus:border-gold-400/50 focus:outline-none"
                  />
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleNumberDivination}
                className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 hover:shadow-lg transition-all"
              >
                🔢 起卦
              </motion.button>
            </motion.div>
          )}

          {method === 'time' && (
            <motion.div
              key="time"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-6 mb-6 text-center"
            >
              <p className="text-gray-400 text-sm mb-4">
                根据当前时间自动起卦，体现天时之机
              </p>
              
              <div className="text-4xl font-bold text-gold-400 mb-4">
                {currentTime.toLocaleTimeString('zh-CN')}
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleTimeDivination}
                className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-gold-400 to-gold-500 text-ink-900 hover:shadow-lg transition-all"
              >
                ⏰ 时间起卦
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 卦象结果 */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              className="space-y-4"
            >
              {/* 卦名和符号 */}
              <div className={`glass rounded-2xl p-6 border ${fortuneStyle?.border}`}>
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="text-6xl mb-3"
                  >
                    {result.hexagram.symbol}
                  </motion.div>
                  <h2 className="text-2xl font-bold gradient-text-gold mb-2">
                    {result.hexagram.name}
                  </h2>
                  <div 
                    className={`inline-block px-4 py-1 rounded-full text-sm font-bold ${fortuneStyle?.bg} ${fortuneStyle?.text} border ${fortuneStyle?.border}`}
                  >
                    {getFortuneText(result.hexagram.fortune)}
                  </div>
                </div>

                {/* 六爻图 */}
                <div className="glass rounded-xl p-4 mb-4">
                  <div className="flex flex-col-reverse items-center">
                    {result.lines.map((line: number, index: number) => 
                      renderLine(line, index, result.changingLines?.includes(index))
                    )}
                  </div>
                  <div className="flex justify-center gap-8 mt-4 text-xs text-gray-400">
                    <div>上卦：{result.hexagram.upper}（{BAGUA[result.hexagram.upper as keyof typeof BAGUA]?.nature}）</div>
                    <div>下卦：{result.hexagram.lower}（{BAGUA[result.hexagram.lower as keyof typeof BAGUA]?.nature}）</div>
                  </div>
                </div>

                {/* 问题回显 */}
                {question && (
                  <div className="glass rounded-xl p-4 border border-purple-500/30 mb-4">
                    <h3 className="text-purple-400 font-bold mb-2 flex items-center gap-2">
                      <span>❓</span> 您所问
                    </h3>
                    <p className="text-white">{question}</p>
                  </div>
                )}
              </div>

              {/* 详细信息标签页 */}
              <div className="glass rounded-2xl overflow-hidden">
                {/* 标签导航 */}
                <div className="flex border-b border-white/10">
                  {[
                    { key: 'basic', label: '基本解读', icon: '📜' },
                    { key: 'detail', label: '详细分析', icon: '📖' },
                    { key: 'fortune', label: '运势指南', icon: '🔮' },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key as typeof activeTab)}
                      className={`flex-1 py-3 text-sm font-medium transition-all ${
                        activeTab === tab.key
                          ? 'bg-gold-400/20 text-gold-400 border-b-2 border-gold-400'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span className="mr-1">{tab.icon}</span>
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* 标签内容 */}
                <div className="p-4">
                  <AnimatePresence mode="wait">
                    {activeTab === 'basic' && (
                      <motion.div
                        key="basic"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                      >
                        <div className="glass rounded-xl p-4">
                          <h3 className="text-gold-400 font-bold mb-2 flex items-center gap-2">
                            <span>📜</span> 卦辞
                          </h3>
                          <p className="text-white font-medium mb-2">{result.hexagram.judgment}</p>
                          {result.hexagram.judgmentDetail && (
                            <p className="text-gray-400 text-sm leading-relaxed">{result.hexagram.judgmentDetail}</p>
                          )}
                        </div>

                        <div className="glass rounded-xl p-4">
                          <h3 className="text-cyan-400 font-bold mb-2 flex items-center gap-2">
                            <span>🖼️</span> 象辞
                          </h3>
                          <p className="text-white font-medium mb-2">{result.hexagram.image}</p>
                          {result.hexagram.imageDetail && (
                            <p className="text-gray-400 text-sm leading-relaxed">{result.hexagram.imageDetail}</p>
                          )}
                        </div>

                        {result.hexagram.tuan && (
                          <div className="glass rounded-xl p-4">
                            <h3 className="text-purple-400 font-bold mb-2 flex items-center gap-2">
                              <span>📚</span> 彖辞
                            </h3>
                            <p className="text-gray-300 leading-relaxed">{result.hexagram.tuan}</p>
                          </div>
                        )}

                        <div className="glass rounded-xl p-4">
                          <h3 className="text-green-400 font-bold mb-2 flex items-center gap-2">
                            <span>💡</span> 综合解读
                          </h3>
                          <p className="text-gray-300 leading-relaxed">{result.hexagram.meaning}</p>
                        </div>

                        {result.hexagram.advice && (
                          <div className="glass rounded-xl p-4 border border-gold-400/30">
                            <h3 className="text-gold-400 font-bold mb-2 flex items-center gap-2">
                              <span>🎯</span> 行动建议
                            </h3>
                            <p className="text-gray-300 leading-relaxed">{result.hexagram.advice}</p>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {activeTab === 'detail' && (
                      <motion.div
                        key="detail"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                      >
                        {/* 上下卦详解 */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="glass rounded-xl p-4">
                            <h4 className="text-gold-400 font-bold mb-2 text-center">上卦 · {result.hexagram.upper}</h4>
                            <div className="text-center text-3xl mb-2">
                              {BAGUA[result.hexagram.upper as keyof typeof BAGUA]?.symbol}
                            </div>
                            <p className="text-gray-400 text-xs text-center">
                              {BAGUA[result.hexagram.upper as keyof typeof BAGUA]?.description}
                            </p>
                          </div>
                          <div className="glass rounded-xl p-4">
                            <h4 className="text-gold-400 font-bold mb-2 text-center">下卦 · {result.hexagram.lower}</h4>
                            <div className="text-center text-3xl mb-2">
                              {BAGUA[result.hexagram.lower as keyof typeof BAGUA]?.symbol}
                            </div>
                            <p className="text-gray-400 text-xs text-center">
                              {BAGUA[result.hexagram.lower as keyof typeof BAGUA]?.description}
                            </p>
                          </div>
                        </div>

                        {/* 六爻爻辞 */}
                        {result.hexagram.yaoTexts && result.hexagram.yaoTexts.length > 0 && (
                          <div className="glass rounded-xl p-4">
                            <h3 className="text-cyan-400 font-bold mb-3 flex items-center gap-2">
                              <span>📝</span> 六爻爻辞
                            </h3>
                            <div className="space-y-3">
                              {result.hexagram.yaoTexts.map((text, index) => (
                                <div 
                                  key={index} 
                                  className={`p-3 rounded-lg ${
                                    result.changingLines?.includes(index) 
                                      ? 'bg-gold-400/20 border border-gold-400/30' 
                                      : 'bg-white/5'
                                  }`}
                                >
                                  <p className="text-gray-300 text-sm leading-relaxed">{text}</p>
                                  {result.changingLines?.includes(index) && (
                                    <span className="text-xs text-gold-400 mt-1 inline-block">⚡ 变爻</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {activeTab === 'fortune' && (
                      <motion.div
                        key="fortune"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                      >
                        {result.hexagram.fortuneAreas && (
                          <>
                            <div className="glass rounded-xl p-4">
                              <h3 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                                <span>💼</span> 事业运势
                              </h3>
                              <p className="text-gray-300 leading-relaxed">{result.hexagram.fortuneAreas.career}</p>
                            </div>

                            <div className="glass rounded-xl p-4">
                              <h3 className="text-yellow-400 font-bold mb-2 flex items-center gap-2">
                                <span>💰</span> 财运
                              </h3>
                              <p className="text-gray-300 leading-relaxed">{result.hexagram.fortuneAreas.wealth}</p>
                            </div>

                            <div className="glass rounded-xl p-4">
                              <h3 className="text-pink-400 font-bold mb-2 flex items-center gap-2">
                                <span>💕</span> 感情运势
                              </h3>
                              <p className="text-gray-300 leading-relaxed">{result.hexagram.fortuneAreas.love}</p>
                            </div>

                            <div className="glass rounded-xl p-4">
                              <h3 className="text-green-400 font-bold mb-2 flex items-center gap-2">
                                <span>🏥</span> 健康运势
                              </h3>
                              <p className="text-gray-300 leading-relaxed">{result.hexagram.fortuneAreas.health}</p>
                            </div>
                          </>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* AI 解读区域 */}
              <div className="glass rounded-2xl p-4 border border-purple-500/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-purple-400 font-bold flex items-center gap-2">
                    <span>🤖</span> AI 智能解读
                  </h3>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAiInterpret}
                    disabled={isAiLoading}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isAiLoading
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                    }`}
                  >
                    {isAiLoading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        解读中...
                      </span>
                    ) : (
                      <span>✨ 获取 AI 解读</span>
                    )}
                  </motion.button>
                </div>

                {aiError && (
                  <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm">
                    {aiError}
                  </div>
                )}

                {aiInterpretation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-xl p-4"
                  >
                    <div className="prose prose-invert prose-sm max-w-none">
                      {aiInterpretation.split('\n').map((paragraph, index) => (
                        <p key={index} className="text-gray-300 leading-relaxed mb-3 last:mb-0">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                )}

                {!aiInterpretation && !aiError && !isAiLoading && (
                  <p className="text-gray-500 text-sm text-center py-4">
                    点击上方按钮，获取 AI 大师为您深度解读卦象
                  </p>
                )}
              </div>

              {/* 重新起卦 */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setResult(null);
                  setAiInterpretation('');
                  setAiError('');
                }}
                className="w-full py-3 glass rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all font-medium"
              >
                🔄 重新起卦
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 底部说明 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-xs text-gray-500"
        >
          <p>「善易者不卜」—— 周易之道，在于明理修身</p>
        </motion.div>
      </div>
    </div>
  );
}
