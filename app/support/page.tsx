'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

const NETWORKS = [
  {
    id: 'bep20/usdt',
    name: 'BEP20 (BSC)',
    coin: 'USDT',
    icon: '🟡',
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-400',
  },
  {
    id: 'trc20/usdt',
    name: 'TRC20 (TRON)',
    coin: 'USDT',
    icon: '🔴',
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-400',
  },
];

const SUPPORT_AMOUNTS = [5, 10, 20, 50, 100];

interface PaymentData {
  address_in: string;
  address_out: string;
  amount_usd: number;
  amount_crypto: number | null;
  minimum: number;
  qr_code: string | null;
  network: string;
  callback_url: string;
}

interface PaymentStatus {
  hasPayment: boolean;
  isFullyConfirmed: boolean;
  totalReceived: number;
  confirmedAmount: number;
  transactions: any[];
}

export default function SupportPage() {
  const router = useRouter();
  const [selectedNetwork, setSelectedNetwork] = useState(0);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(10);
  const [customAmount, setCustomAmount] = useState('');
  const [copied, setCopied] = useState(false);
  
  // 支付流程状态
  const [step, setStep] = useState<'select' | 'paying' | 'success'>('select');
  const [isCreating, setIsCreating] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus | null>(null);
  const [error, setError] = useState('');
  const [checkCount, setCheckCount] = useState(0);

  const currentNetwork = NETWORKS[selectedNetwork];
  const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount;

  // 创建支付订单
  const createPayment = async () => {
    if (!finalAmount || finalAmount < 1) {
      setError('请选择或输入支持金额（最少 $1）');
      return;
    }

    setIsCreating(true);
    setError('');

    try {
      const response = await fetch('/api/payment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          network: currentNetwork.id,
          orderId: `support_${Date.now()}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setPaymentData(data.payment);
        setStep('paying');
        setCheckCount(0);
      } else {
        setError(data.error || '创建支付订单失败');
      }
    } catch (err) {
      setError('网络错误，请重试');
    } finally {
      setIsCreating(false);
    }
  };

  // 检查支付状态
  const checkPaymentStatus = useCallback(async () => {
    if (!paymentData?.callback_url) return;

    try {
      const params = new URLSearchParams({
        callback: paymentData.callback_url,
        network: paymentData.network,
      });

      const response = await fetch(`/api/payment/status?${params}`);
      const data = await response.json();

      if (data.success) {
        setPaymentStatus(data);
        
        if (data.hasPayment && data.isFullyConfirmed) {
          setStep('success');
        }
      }
    } catch (err) {
      console.error('Check payment status error:', err);
    }
  }, [paymentData]);

  // 轮询检查支付状态
  useEffect(() => {
    if (step !== 'paying' || !paymentData) return;

    const interval = setInterval(() => {
      checkPaymentStatus();
      setCheckCount(prev => prev + 1);
    }, 5000); // 每5秒检查一次

    return () => clearInterval(interval);
  }, [step, paymentData, checkPaymentStatus]);

  // 复制地址
  const copyAddress = () => {
    if (paymentData?.address_in) {
      navigator.clipboard.writeText(paymentData.address_in);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // 重新开始
  const resetPayment = () => {
    setStep('select');
    setPaymentData(null);
    setPaymentStatus(null);
    setError('');
    setCheckCount(0);
  };

  return (
    <div className="min-h-screen pb-20 pt-16 sm:pt-20 px-3 sm:px-4">
      <div className="max-w-lg mx-auto">
        {/* 返回按钮 */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => step === 'select' ? router.back() : resetPayment()}
          className="mb-6 flex items-center gap-2 text-cinnabar-600 hover:text-cinnabar-500"
        >
          ← {step === 'select' ? '返回' : '重新选择'}
        </motion.button>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">
            {step === 'success' ? '🎉' : '💝'}
          </div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cinnabar-600 to-gold-600 mb-2">
            {step === 'success' ? '感谢支持！' : '支持本站'}
          </h1>
          <p className="text-gray-600">
            {step === 'success' 
              ? '您的支持已收到，感谢您的慷慨！' 
              : '您的支持是我们持续更新的动力'}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* 步骤1: 选择金额和网络 */}
          {step === 'select' && (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* 感谢卡片 */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl p-6 border-2 border-gold-300 shadow-golden mb-6">
                <div className="text-center">
                  <p className="text-gray-700 leading-relaxed">
                    奇门遁甲排盘系统完全免费使用。如果您觉得本站对您有帮助，
                    可以通过 USDT 打赏支持我们的服务器和开发成本。
                  </p>
                  <p className="text-sm text-gold-600 mt-3">
                    ✨ 每一份支持都将用于网站维护和功能优化 ✨
                  </p>
                </div>
              </div>

              {/* 选择金额 */}
              <div className="bg-white rounded-2xl p-6 border-2 border-gold-300 shadow-lg mb-6">
                <h3 className="text-lg font-bold text-cinnabar-700 mb-4">选择金额 (USD)</h3>
                
                <div className="grid grid-cols-5 gap-2 mb-4">
                  {SUPPORT_AMOUNTS.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount('');
                      }}
                      className={`py-3 rounded-lg font-bold transition-all ${
                        selectedAmount === amount && !customAmount
                          ? 'bg-gradient-to-r from-cinnabar-500 to-gold-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    placeholder="自定义金额"
                    min="1"
                    className="w-full pl-8 pr-16 py-3 border-2 border-gray-200 rounded-lg focus:border-gold-400 focus:outline-none text-center font-bold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">USD</span>
                </div>
              </div>

              {/* 选择网络 */}
              <div className="bg-white rounded-2xl p-6 border-2 border-gold-300 shadow-lg mb-6">
                <h3 className="text-lg font-bold text-cinnabar-700 mb-4">选择支付网络</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  {NETWORKS.map((network, index) => (
                    <button
                      key={network.id}
                      onClick={() => setSelectedNetwork(index)}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        selectedNetwork === index
                          ? `${network.bgColor} ${network.borderColor} shadow-lg`
                          : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">{network.icon}</span>
                        <span className="font-bold text-gray-800">{network.coin}</span>
                      </div>
                      <div className="text-sm text-gray-600">{network.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 错误提示 */}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
                  {error}
                </div>
              )}

              {/* 创建订单按钮 */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={createPayment}
                disabled={isCreating || !finalAmount}
                className="w-full py-4 bg-gradient-to-r from-cinnabar-500 to-gold-500 hover:from-cinnabar-400 hover:to-gold-400 text-white font-bold text-lg rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCreating ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⏳</span> 生成支付地址...
                  </span>
                ) : (
                  `支持 $${finalAmount || 0}`
                )}
              </motion.button>

              <p className="text-center text-xs text-gray-500 mt-4">
                由加密货币网关提供安全支付
              </p>
            </motion.div>
          )}

          {/* 步骤2: 支付中 */}
          {step === 'paying' && paymentData && (
            <motion.div
              key="paying"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="bg-white rounded-2xl p-6 border-2 border-gold-300 shadow-lg">
                {/* 支付信息 */}
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${currentNetwork.color} text-white font-medium mb-4`}>
                    {currentNetwork.icon} {currentNetwork.name}
                  </div>
                  
                  <div className="text-3xl font-bold text-cinnabar-700 mb-1">
                    ${paymentData.amount_usd} USD
                  </div>
                  {paymentData.amount_crypto && typeof paymentData.amount_crypto === 'number' && (
                    <div className="text-lg text-gray-600">
                      ≈ {paymentData.amount_crypto.toFixed(6)} USDT
                    </div>
                  )}
                </div>

                {/* 二维码 */}
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-white rounded-xl border-2 border-gray-200 shadow-inner">
                    {paymentData.qr_code ? (
                      <img
                        src={`data:image/png;base64,${paymentData.qr_code}`}
                        alt="Payment QR Code"
                        className="w-48 h-48"
                      />
                    ) : (
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(paymentData.address_in)}`}
                        alt="Payment QR Code"
                        className="w-48 h-48"
                      />
                    )}
                  </div>
                </div>

                {/* 地址 */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="text-xs text-gray-500 mb-2 text-center">支付地址</p>
                  <p className="text-sm font-mono text-gray-800 break-all text-center">
                    {paymentData.address_in}
                  </p>
                </div>

                {/* 复制按钮 */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={copyAddress}
                  className={`w-full py-3 rounded-xl font-bold text-white transition-all mb-4 ${
                    copied
                      ? 'bg-green-500'
                      : 'bg-gradient-to-r from-cinnabar-500 to-gold-500 hover:from-cinnabar-400 hover:to-gold-400'
                  }`}
                >
                  {copied ? '✅ 已复制地址' : '📋 复制地址'}
                </motion.button>

                {/* 支付状态 */}
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center justify-center gap-2 text-blue-700">
                    <span className="animate-pulse">●</span>
                    <span>等待支付中...</span>
                  </div>
                  {paymentStatus?.hasPayment && !paymentStatus.isFullyConfirmed && (
                    <div className="mt-2 text-center text-sm text-blue-600">
                      已检测到支付，等待区块确认...
                      <br />
                      已收到: {paymentStatus.totalReceived} USDT
                    </div>
                  )}
                  <p className="text-xs text-blue-500 text-center mt-2">
                    已检查 {checkCount} 次 · 每5秒自动刷新
                  </p>
                </div>

                {/* 提示 */}
                <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-xs text-amber-700 text-center">
                    ⚠️ 请确认网络类型正确（{currentNetwork.name}），转错网络将导致资产丢失
                  </p>
                  {paymentData.minimum > 0 && (
                    <p className="text-xs text-amber-600 text-center mt-1">
                      最低转账金额: {paymentData.minimum} USDT
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* 步骤3: 支付成功 */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-8 border-2 border-green-300 shadow-lg text-center">
                <div className="text-6xl mb-4">✅</div>
                <h2 className="text-2xl font-bold text-green-700 mb-2">支付成功！</h2>
                <p className="text-green-600 mb-6">
                  感谢您对本站的支持！
                </p>
                
                {paymentStatus && (
                  <div className="bg-white/60 rounded-xl p-4 mb-6">
                    <p className="text-lg font-bold text-green-700">
                      已收到 {paymentStatus.confirmedAmount || paymentStatus.totalReceived} USDT
                    </p>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/')}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl shadow-lg"
                >
                  返回首页
                </motion.button>
              </div>

              {/* 感谢语 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center"
              >
                <p className="text-gray-600">
                  您的支持将用于服务器维护和功能开发 🙏
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
