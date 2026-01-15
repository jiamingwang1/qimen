'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { getVideos, type Video } from '@/lib/api';

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const categories = ['全部', '入门基础', '排盘技法', '实战案例', '高级进阶'];

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    setIsLoading(true);
    try {
      const result = await getVideos();
      if (result.success && result.videos) {
        const sortedVideos = result.videos.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setVideos(sortedVideos);
      }
    } catch (error) {
      console.error('加载视频失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredVideos = selectedCategory === '全部' 
    ? videos 
    : videos.filter(v => v.category === selectedCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 pb-24 px-4 flex items-center justify-center relative z-10">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-5xl mb-4"
          >
            📺
          </motion.div>
          <p className="text-star-400">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text-gold mb-2">
            📺 视频教程
          </h1>
          <p className="text-gray-400 text-sm">系统学习奇门遁甲，从入门到精通</p>
        </motion.div>

        {/* 视频统计 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="glass rounded-xl p-3 text-center border border-star-400/20">
            <p className="text-2xl font-bold text-star-400">{videos.length}</p>
            <p className="text-xs text-gray-400">视频数</p>
          </div>
          <div className="glass rounded-xl p-3 text-center border border-mystic-400/20">
            <p className="text-2xl font-bold text-mystic-400">
              {videos.reduce((sum, v) => sum + v.views, 0).toLocaleString()}
            </p>
            <p className="text-xs text-gray-400">总观看</p>
          </div>
          <div className="glass rounded-xl p-3 text-center border border-cinnabar-400/20">
            <p className="text-2xl font-bold text-cinnabar-400">
              {videos.reduce((sum, v) => sum + v.likes, 0).toLocaleString()}
            </p>
            <p className="text-xs text-gray-400">总点赞</p>
          </div>
        </motion.div>

        {/* 分类筛选 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-star-400 to-star-500 text-cosmic-800'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* 视频列表 */}
        {filteredVideos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 glass rounded-2xl"
          >
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400">暂无视频</p>
            <p className="text-sm text-star-400/70 mt-2">敬请期待更多精彩内容</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <Link href={`/videos/${video.id}`}>
                    <div className="glass rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-star-400/30 transition-all">
                      {/* 视频封面 */}
                      <div className="aspect-video bg-gradient-to-br from-cosmic-600 to-cosmic-800 flex items-center justify-center relative overflow-hidden">
                        {video.thumbnail ? (
                          <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="text-6xl group-hover:scale-110 transition-transform">▶️</div>
                        )}
                        
                        {/* 时长标签 */}
                        {video.duration && (
                          <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                            {video.duration}
                          </div>
                        )}
                        
                        {/* 分类标签 */}
                        <div className="absolute top-2 left-2 bg-star-400/90 px-2 py-1 rounded text-xs text-cosmic-800 font-bold">
                          {video.category}
                        </div>

                        {/* 播放按钮 */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                          <div className="w-14 h-14 rounded-full bg-star-400 flex items-center justify-center shadow-glow-gold">
                            <svg className="w-6 h-6 text-cosmic-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* 视频信息 */}
                      <div className="p-4">
                        <h3 className="text-white font-bold mb-2 line-clamp-2 group-hover:text-star-400 transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-xs text-gray-400 mb-3 line-clamp-2">
                          {video.description}
                        </p>

                        {/* 统计信息 */}
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              👁️ {video.views.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              ❤️ {video.likes.toLocaleString()}
                            </span>
                          </div>
                          <span className="text-star-400/70">{video.uploadedBy}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* 底部提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-xs">
            更多精彩内容持续更新中...
          </p>
        </motion.div>
      </div>
    </div>
  );
}
