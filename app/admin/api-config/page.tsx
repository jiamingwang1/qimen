'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';

interface ApiConfigState {
  apiKey: string;
  enabled: boolean;
}

export default function ApiConfigPage() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [config, setConfig] = useState<ApiConfigState>({
    apiKey: '',
    enabled: false,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [testResult, setTestResult] = useState<string>('');

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    } else {
      loadConfig();
    }
  }, [isAdminAuthenticated, router]);

  const loadConfig = async () => {
    try {
      // 使用POST获取完整密钥（管理员专用）
      const response = await fetch('/api/config', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        setConfig({
          apiKey: data.apiKey || '',
          enabled: data.enabled || false,
        });
      }
    } catch (error) {
      console.error('加载配置失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const response = await fetch('/api/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deepseekApiKey: config.apiKey,
          deepseekEnabled: config.enabled,
        }),
      });
      
      const data = await response.json();
      if (data.success) {
        setIsEditing(false);
        alert('配置保存成功！');
      } else {
        alert('保存失败：' + data.error);
      }
    } catch (error) {
      alert('保存失败，请重试');
    }
  };

  const handleTest = async () => {
    if (!config.apiKey.trim()) {
      alert('请先配置API密钥');
      return;
    }

    setIsTesting(true);
    setTestResult('');

    try {
      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { role: 'user', content: '你好' }
          ],
          max_tokens: 50,
        }),
      });

      if (response.ok) {
        setTestResult('✅ API测试成功！连接正常');
      } else {
        const errorData = await response.json();
        setTestResult(`❌ API测试失败：${errorData.error?.message || '未知错误'}`);
      }
    } catch (error: any) {
      setTestResult(`❌ 连接失败：${error.message}`);
    } finally {
      setIsTesting(false);
    }
  };

  if (!admin) return null;

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <Sidebar />
        <div className="flex-1 ml-64 p-8 flex items-center justify-center">
          <div className="text-white">加载中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <Sidebar />

      <div className="flex-1 ml-64 p-8">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">API配置</h1>
          <p className="text-indigo-300">管理DeepSeek AI接口配置</p>
        </motion.div>

        {/* 配置说明 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6 mb-6"
        >
          <h3 className="text-lg font-bold text-blue-400 mb-3">💡 配置说明</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>• DeepSeek是国产大语言模型，可用于智能解答奇门遁甲问题</li>
            <li>• 需要在 <a href="https://platform.deepseek.com" target="_blank" className="text-blue-400 hover:underline">DeepSeek官网</a> 注册并获取API密钥</li>
            <li>• 配置后，用户可在"AI问答"页面使用AI助手功能</li>
            <li>• API调用会产生费用，请妥善保管密钥</li>
          </ul>
        </motion.div>

        {/* API配置表单 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">DeepSeek API配置</h2>
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-all"
              >
                ✏️ 编辑
              </motion.button>
            ) : null}
          </div>

          <div className="space-y-4">
            {/* 启用开关 */}
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-indigo-500/30">
              <div>
                <label className="text-sm font-medium text-white">启用AI功能</label>
                <p className="text-xs text-gray-400 mt-1">开启后用户可使用AI问答功能</p>
              </div>
              <button
                onClick={() => isEditing && setConfig({ ...config, enabled: !config.enabled })}
                disabled={!isEditing}
                className={`relative w-14 h-7 rounded-full transition-colors ${
                  config.enabled ? 'bg-green-500' : 'bg-gray-600'
                } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                  config.enabled ? 'left-8' : 'left-1'
                }`}></div>
              </button>
            </div>

            {/* API密钥 */}
            <div>
              <label className="block text-sm font-medium text-indigo-300 mb-2">
                API密钥 <span className="text-red-400">*</span>
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={config.apiKey}
                  onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                  placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none font-mono"
                />
              ) : (
                <div className="px-4 py-3 bg-slate-900/50 border border-indigo-500/30 rounded-lg text-gray-400 font-mono">
                  {config.apiKey ? '••••••••••••••••' + config.apiKey.slice(-4) : '未配置'}
                </div>
              )}
            </div>

            {/* 操作按钮 */}
            {isEditing && (
              <div className="flex gap-3 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium rounded-lg"
                >
                  💾 保存配置
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsEditing(false);
                    loadConfig();
                  }}
                  className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg"
                >
                  取消
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>

        {/* API测试 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">API测试</h2>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleTest}
            disabled={isTesting || !config.apiKey}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isTesting ? '测试中...' : '🧪 测试连接'}
          </motion.button>

          {testResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-4 p-4 rounded-lg ${
                testResult.includes('成功')
                  ? 'bg-green-500/10 border border-green-500/30 text-green-300'
                  : 'bg-red-500/10 border border-red-500/30 text-red-300'
              }`}
            >
              {testResult}
            </motion.div>
          )}
        </motion.div>

        {/* 当前状态 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`p-6 rounded-xl border ${
            config.enabled && config.apiKey
              ? 'bg-green-500/10 border-green-500/30'
              : 'bg-amber-500/10 border-amber-500/30'
          }`}
        >
          <h3 className={`text-lg font-bold mb-2 ${
            config.enabled && config.apiKey ? 'text-green-400' : 'text-amber-400'
          }`}>
            {config.enabled && config.apiKey ? '✅ AI功能已启用' : '⚠️ AI功能未启用'}
          </h3>
          <p className="text-sm text-gray-300">
            {config.enabled && config.apiKey
              ? '用户现在可以使用AI问答功能'
              : config.apiKey
                ? '请开启"启用AI功能"开关'
                : '请配置API密钥并开启功能'
            }
          </p>
        </motion.div>
      </div>
    </div>
  );
}
