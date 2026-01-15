'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { getSystemStats, getUserManagementList } from '@/lib/admin/storage';
import { getUserHistory } from '@/lib/history/storage';

export default function AdminStatsPage() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    } else {
      loadStats();
    }
  }, [isAdminAuthenticated, router]);

  const loadStats = () => {
    const systemStats = getSystemStats();
    const users = getUserManagementList();

    // 统计节气分布
    const jieqiMap: Record<string, number> = {};
    // 统计遁局分布
    const dunMap: Record<string, number> = {
      '阳遁': 0,
      '阴遁': 0,
    };
    // 统计局数分布
    const juShuMap: Record<number, number> = {};

    users.forEach((user) => {
      const history = getUserHistory(user.id);
      history.forEach((record) => {
        // 节气
        const jieqi = record.paiPanResult.jieQi;
        jieqiMap[jieqi] = (jieqiMap[jieqi] || 0) + 1;

        // 阴阳遁
        dunMap[record.paiPanResult.yinYangDun]++;

        // 局数
        const juShu = record.paiPanResult.juShu;
        juShuMap[juShu] = (juShuMap[juShu] || 0) + 1;
      });
    });

    setStats({
      systemStats,
      jieqiMap,
      dunMap,
      juShuMap,
      topUsers: users.sort((a, b) => b.paipanCount - a.paipanCount).slice(0, 5),
    });
  };

  if (!admin || !stats) return null;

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
          <h1 className="text-3xl font-bold text-white mb-2">数据统计</h1>
          <p className="text-indigo-300">系统使用情况分析</p>
        </motion.div>

        {/* 核心指标 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur-sm rounded-xl p-6 border border-blue-500/30"
          >
            <div className="text-center">
              <p className="text-4xl mb-2">👥</p>
              <p className="text-3xl font-bold text-white">{stats.systemStats.totalUsers}</p>
              <p className="text-sm text-blue-300 mt-1">总用户数</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30"
          >
            <div className="text-center">
              <p className="text-4xl mb-2">📜</p>
              <p className="text-3xl font-bold text-white">{stats.systemStats.totalPaipan}</p>
              <p className="text-sm text-purple-300 mt-1">总排盘数</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/30"
          >
            <div className="text-center">
              <p className="text-4xl mb-2">📊</p>
              <p className="text-3xl font-bold text-white">
                {stats.systemStats.totalUsers > 0
                  ? (stats.systemStats.totalPaipan / stats.systemStats.totalUsers).toFixed(1)
                  : 0}
              </p>
              <p className="text-sm text-green-300 mt-1">人均排盘</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-amber-500/20 to-amber-600/20 backdrop-blur-sm rounded-xl p-6 border border-amber-500/30"
          >
            <div className="text-center">
              <p className="text-4xl mb-2">✅</p>
              <p className="text-3xl font-bold text-white">{stats.systemStats.activeUsers}</p>
              <p className="text-sm text-amber-300 mt-1">活跃用户</p>
            </div>
          </motion.div>
        </div>

        {/* 详细统计 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* 阴阳遁分布 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
          >
            <h2 className="text-xl font-bold text-white mb-4">阴阳遁分布</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white flex items-center gap-2">
                    <span className="text-2xl">☀️</span>
                    阳遁
                  </span>
                  <span className="text-amber-400 font-bold">{stats.dunMap['阳遁']}</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500"
                    style={{
                      width: `${
                        stats.systemStats.totalPaipan > 0
                          ? (stats.dunMap['阳遁'] / stats.systemStats.totalPaipan) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white flex items-center gap-2">
                    <span className="text-2xl">🌙</span>
                    阴遁
                  </span>
                  <span className="text-indigo-400 font-bold">{stats.dunMap['阴遁']}</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-400 to-purple-500"
                    style={{
                      width: `${
                        stats.systemStats.totalPaipan > 0
                          ? (stats.dunMap['阴遁'] / stats.systemStats.totalPaipan) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 热门节气 TOP5 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
          >
            <h2 className="text-xl font-bold text-white mb-4">热门节气 TOP5</h2>
            <div className="space-y-3">
              {Object.entries(stats.jieqiMap)
                .sort(([, a], [, b]) => (b as number) - (a as number))
                .slice(0, 5)
                .map(([jieqi, count], index) => (
                  <motion.div
                    key={jieqi}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="flex items-center justify-between p-3 bg-indigo-500/10 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-indigo-400">#{index + 1}</span>
                      <span className="text-white font-medium">{jieqi}</span>
                    </div>
                    <span className="text-purple-400 font-bold">{count as number} 次</span>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </div>

        {/* 活跃用户 TOP5 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30"
        >
          <h2 className="text-xl font-bold text-white mb-4">活跃用户 TOP5</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {stats.topUsers.map((user: any, index: number) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                className="text-center p-4 bg-indigo-500/10 rounded-lg border border-indigo-500/20"
              >
                <div className="relative inline-block mb-3">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                    {user.username[0].toUpperCase()}
                  </div>
                  {index < 3 && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                      {index + 1}
                    </div>
                  )}
                </div>
                <p className="text-white font-bold mb-1 truncate">{user.username}</p>
                <p className="text-purple-400 font-bold text-lg">{user.paipanCount} 次</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
