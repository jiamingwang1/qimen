'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { getVideos, updateVideo, type Video } from '@/lib/api';

export default function VideoPlayerPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [video, setVideo] = useState<Video | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const videoId = params?.id as string;
    if (videoId) {
      loadVideo(videoId);
    }
  }, [params]);

  const loadVideo = async (videoId: string) => {
    setIsLoading(true);
    try {
      const result = await getVideos();
      if (result.success && result.videos) {
        const foundVideo = result.videos.find(v => v.id === videoId);
        
        if (!foundVideo) {
          router.push('/videos');
          return;
        }

        setVideo(foundVideo);
        
        // 增加观看次数
        await updateVideo({ id: videoId, action: 'view' });
        
        // 检查是否已点赞（使用 localStorage 记录）
        if (user) {
          const likedVideos = JSON.parse(localStorage.getItem('liked_videos') || '{}');
          setIsLiked(!!likedVideos[`${user.id}_${videoId}`]);
        }

        // 加载相关视频
        const related = result.videos
          .filter(v => v.id !== videoId && v.category === foundVideo.category)
          .slice(0, 4);
        setRelatedVideos(related);
      }
    } catch (error) {
      console.error('加载视频失败:', error);
      router.push('/videos');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      alert('请先登录后再点赞');
      return;
    }
    
    if (video) {
      const likedVideos = JSON.parse(localStorage.getItem('liked_videos') || '{}');
      const key = `${user.id}_${video.id}`;
      
      if (isLiked) {
        // 取消点赞
        await updateVideo({ id: video.id, action: 'unlike' });
        delete likedVideos[key];
        setIsLiked(false);
        setVideo(prev => prev ? { ...prev, likes: Math.max(0, prev.likes - 1) } : null);
      } else {
        // 点赞
        await updateVideo({ id: video.id, action: 'like' });
        likedVideos[key] = true;
        setIsLiked(true);
        setVideo(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
      }
      
      localStorage.setItem('liked_videos', JSON.stringify(likedVideos));
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-spin">📺</div>
          <p className="text-amber-700">加载中...</p>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-amber-700">视频不存在</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 sm:pt-20 pb-20 sm:pb-24 px-3 sm:px-4">
      <div className="max-w-6xl mx-auto">
        {/* 返回按钮 */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.back()}
          className="mb-4 px-4 py-2 bg-gradient-to-r from-cinnabar-500 to-gold-500 hover:from-cinnabar-400 hover:to-gold-400 text-white rounded-lg transition-all flex items-center gap-2"
        >
          ← 返回
        </motion.button>

        {/* 视频播放器 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-ivory-50 to-gold-100 backdrop-blur-sm rounded-xl overflow-hidden border-2 border-gold-400 shadow-golden mb-6"
        >
          {/* 播放器区域 */}
          <div className="aspect-video bg-black flex items-center justify-center relative">
            {video.url ? (
              <iframe
                src={video.url}
                className="w-full h-full"
                allowFullScreen
                title={video.title}
              />
            ) : (
              <div className="text-6xl">▶️</div>
            )}
          </div>

          {/* 视频信息 */}
          <div className="p-4 sm:p-6">
            <div className="mb-4">
              <h1 className="text-xl sm:text-2xl font-bold text-cinnabar-700 mb-2">
                {video.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <span>{video.uploadedBy}</span>
                <span>•</span>
                <span>👁️ {video.views.toLocaleString()} 观看</span>
                <span>•</span>
                <span>{new Date(video.createdAt).toLocaleDateString('zh-CN')}</span>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex gap-3 mb-4">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleLike}
                className={`flex-1 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  isLiked
                    ? 'bg-gradient-to-r from-cinnabar-500 to-rose-500 text-white'
                    : 'bg-gold-100 text-gold-700 hover:bg-gold-200 border-2 border-gold-300'
                }`}
              >
                <span>{isLiked ? '❤️' : '🤍'}</span>
                <span>{video.likes.toLocaleString()}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gold-100 hover:bg-gold-200 text-gold-700 rounded-lg font-medium transition-all border-2 border-gold-300"
              >
                💬 评论
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gold-100 hover:bg-gold-200 text-gold-700 rounded-lg font-medium transition-all border-2 border-gold-300"
              >
                ⭐ 收藏
              </motion.button>
            </div>

            {/* 标签 */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-cinnabar-100 rounded-full text-cinnabar-700 text-xs border border-cinnabar-300">
                {video.category}
              </span>
            </div>

            {/* 视频描述 */}
            <div className="bg-ivory-50 rounded-lg p-4 border-2 border-gold-200">
              <h3 className="text-cinnabar-700 font-bold mb-2">视频简介</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {video.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 相关视频 */}
        {relatedVideos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-bold text-cinnabar-700 mb-4">相关推荐</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedVideos.map((relVideo, index) => (
                <Link key={relVideo.id} href={`/videos/${relVideo.id}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-br from-ivory-50 to-gold-100 rounded-xl overflow-hidden border-2 border-gold-300 hover:border-cinnabar-400 transition-all cursor-pointer"
                  >
                    <div className="aspect-video bg-gradient-to-br from-cinnabar-100 to-gold-100 flex items-center justify-center relative">
                      <div className="text-3xl">▶️</div>
                      {relVideo.duration && (
                        <div className="absolute bottom-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-[10px] text-white">
                          {relVideo.duration}
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <h4 className="text-cinnabar-700 font-medium text-sm mb-1 line-clamp-2">
                        {relVideo.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>👁️ {relVideo.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
