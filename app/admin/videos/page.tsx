'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/admin/Sidebar';
import { 
  getVideos as fetchVideos, 
  addVideo as createVideoApi, 
  updateVideo as updateVideoApi, 
  deleteVideo as deleteVideoApi,
  type Video 
} from '@/lib/api';

const VIDEO_CATEGORIES = ['奇门入门', '排盘教学', '实战案例', '玄天派', '时家奇门', '其他'];

export default function AdminVideosPage() {
  const { admin, isAdminAuthenticated } = useAdmin();
  const router = useRouter();
  const [videos, setVideos] = useState<Video[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // 表单数据
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [category, setCategory] = useState('奇门入门');
  const [duration, setDuration] = useState('');

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    } else {
      loadVideos();
    }
  }, [isAdminAuthenticated, router]);

  const loadVideos = async () => {
    setIsLoading(true);
    try {
      const result = await fetchVideos();
      if (result.success && result.videos) {
        setVideos(result.videos.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ));
      }
    } catch (error) {
      console.error('加载视频失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!title.trim() || !url.trim()) {
      alert('请填写标题和视频链接');
      return;
    }

    try {
      const result = await createVideoApi({
        title,
        description,
        url,
        thumbnail,
        category,
        duration: duration || '未知',
        uploadedBy: admin?.username || '管理员',
      });

      if (result.success) {
        resetForm();
        setShowAddDialog(false);
        loadVideos();
      } else {
        alert(result.error || '添加失败');
      }
    } catch (error) {
      alert('添加失败');
    }
  };

  const handleEdit = (video: Video) => {
    setEditingVideo(video);
    setTitle(video.title);
    setDescription(video.description);
    setUrl(video.url);
    setThumbnail(video.thumbnail || '');
    setCategory(video.category);
    setDuration(video.duration || '');
    setShowAddDialog(true);
  };

  const handleUpdate = async () => {
    if (!editingVideo) return;

    try {
      const result = await updateVideoApi({
        id: editingVideo.id,
        title,
        description,
        url,
        thumbnail,
        category,
        duration,
      });

      if (result.success) {
        resetForm();
        setShowAddDialog(false);
        setEditingVideo(null);
        loadVideos();
      } else {
        alert(result.error || '更新失败');
      }
    } catch (error) {
      alert('更新失败');
    }
  };

  const handleDelete = async (videoId: string, videoTitle: string) => {
    if (confirm(`确定要删除视频"${videoTitle}"吗？`)) {
      try {
        const result = await deleteVideoApi(videoId);
        if (result.success) {
          loadVideos();
        } else {
          alert(result.error || '删除失败');
        }
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setUrl('');
    setThumbnail('');
    setCategory('奇门入门');
    setDuration('');
  };

  if (!admin) return null;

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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">视频管理</h1>
              <p className="text-indigo-300">上传和管理教学视频</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                resetForm();
                setEditingVideo(null);
                setShowAddDialog(true);
              }}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium rounded-lg shadow-lg"
            >
              ➕ 添加视频
            </motion.button>
          </div>
        </motion.div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-purple-500/20 rounded-xl p-6 border border-purple-500/30">
            <div className="flex items-center justify-between">
              <span className="text-3xl">📺</span>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">{videos.length}</p>
                <p className="text-sm text-purple-300">视频总数</p>
              </div>
            </div>
          </div>

          <div className="bg-cyan-500/20 rounded-xl p-6 border border-cyan-500/30">
            <div className="flex items-center justify-between">
              <span className="text-3xl">👁️</span>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">
                  {videos.reduce((sum, v) => sum + v.views, 0).toLocaleString()}
                </p>
                <p className="text-sm text-cyan-300">总观看量</p>
              </div>
            </div>
          </div>

          <div className="bg-rose-500/20 rounded-xl p-6 border border-rose-500/30">
            <div className="flex items-center justify-between">
              <span className="text-3xl">❤️</span>
              <div className="text-right">
                <p className="text-3xl font-bold text-white">
                  {videos.reduce((sum, v) => sum + v.likes, 0).toLocaleString()}
                </p>
                <p className="text-sm text-rose-300">总点赞数</p>
              </div>
            </div>
          </div>
        </div>

        {/* 视频列表 */}
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30">
          <h2 className="text-xl font-bold text-white mb-4">视频列表</h2>
          
          {isLoading ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-6xl mb-4 animate-spin">📺</div>
              <p>加载中...</p>
            </div>
          ) : videos.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-6xl mb-4">📺</div>
              <p>还没有视频，点击上方按钮添加</p>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {videos.map((video, index) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-indigo-500/10 rounded-lg p-4 border border-indigo-500/20 hover:border-indigo-400/40 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      {/* 缩略图 */}
                      <div className="w-32 h-20 bg-gradient-to-br from-purple-600/30 to-pink-600/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">▶️</span>
                      </div>

                      {/* 信息 */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-bold mb-1">{video.title}</h3>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-2">
                          {video.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                          <span className="px-2 py-0.5 bg-purple-500/20 rounded text-purple-300">
                            {video.category}
                          </span>
                          <span>👁️ {video.views.toLocaleString()}</span>
                          <span>❤️ {video.likes.toLocaleString()}</span>
                          <span>⏱️ {video.duration}</span>
                        </div>
                      </div>

                      {/* 操作按钮 */}
                      <div className="flex flex-col gap-2">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEdit(video)}
                          className="px-3 py-1.5 bg-blue-600/50 hover:bg-blue-600 text-white rounded text-sm transition-all"
                        >
                          ✏️ 编辑
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDelete(video.id, video.title)}
                          className="px-3 py-1.5 bg-red-600/50 hover:bg-red-600 text-white rounded text-sm transition-all"
                        >
                          🗑️ 删除
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* 添加/编辑对话框 */}
        {showAddDialog && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-slate-800 to-indigo-900 rounded-2xl p-6 border-2 border-indigo-500/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-2xl font-bold text-white mb-6">
                {editingVideo ? '✏️ 编辑视频' : '➕ 添加视频'}
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-indigo-300 mb-2">视频标题 *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="如：奇门遁甲入门第一课"
                    className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-indigo-300 mb-2">视频描述</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="简要描述视频内容..."
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-indigo-300 mb-2">视频链接 *</label>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="B站、YouTube等视频链接"
                    className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-indigo-300 mb-2">分类</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white focus:border-indigo-400 focus:outline-none"
                    >
                      {VIDEO_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-indigo-300 mb-2">时长</label>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="如：15:30"
                      className="w-full px-4 py-3 bg-slate-900/80 border border-indigo-500/50 rounded-lg text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={editingVideo ? handleUpdate : handleAdd}
                    className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium rounded-lg"
                  >
                    {editingVideo ? '💾 保存' : '➕ 添加'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowAddDialog(false);
                      setEditingVideo(null);
                      resetForm();
                    }}
                    className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg"
                  >
                    取消
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
