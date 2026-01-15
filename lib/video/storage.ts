/**
 * 视频存储和管理
 */

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;               // 视频URL（可以是B站、YouTube等外链）
  thumbnail: string;         // 封面图URL
  category: string;          // 分类
  duration: string;          // 时长
  views: number;             // 观看次数
  likes: number;             // 点赞数
  uploaderId: string;        // 上传者ID
  uploaderName: string;      // 上传者名称
  createdAt: string;         // 创建时间
  status: 'published' | 'draft' | 'hidden';  // 状态
  tags: string[];            // 标签
}

const VIDEOS_KEY = 'qimen_videos';
const VIDEO_VIEWS_KEY = 'qimen_video_views';

// 获取所有视频
export function getAllVideos(): Video[] {
  if (typeof window === 'undefined') return [];
  const videosJson = localStorage.getItem(VIDEOS_KEY);
  return videosJson ? JSON.parse(videosJson) : [];
}

// 获取已发布的视频
export function getPublishedVideos(): Video[] {
  return getAllVideos().filter(v => v.status === 'published');
}

// 按分类获取视频
export function getVideosByCategory(category: string): Video[] {
  return getPublishedVideos().filter(v => v.category === category);
}

// 保存所有视频
function saveAllVideos(videos: Video[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(VIDEOS_KEY, JSON.stringify(videos));
}

// 创建视频
export function createVideo(
  title: string,
  description: string,
  url: string,
  thumbnail: string,
  category: string,
  duration: string,
  uploaderName: string,
  tags: string[]
): Video {
  const videos = getAllVideos();
  
  const newVideo: Video = {
    id: Date.now().toString(),
    title,
    description,
    url,
    thumbnail,
    category,
    duration,
    views: 0,
    likes: 0,
    uploaderId: 'admin',
    uploaderName,
    createdAt: new Date().toISOString(),
    status: 'published',
    tags,
  };
  
  videos.push(newVideo);
  saveAllVideos(videos);
  
  return newVideo;
}

// 更新视频
export function updateVideo(videoId: string, updates: Partial<Video>): boolean {
  const videos = getAllVideos();
  const index = videos.findIndex(v => v.id === videoId);
  
  if (index === -1) return false;
  
  videos[index] = { ...videos[index], ...updates };
  saveAllVideos(videos);
  
  return true;
}

// 删除视频
export function deleteVideo(videoId: string): boolean {
  const videos = getAllVideos();
  const filtered = videos.filter(v => v.id !== videoId);
  
  if (filtered.length === videos.length) return false;
  
  saveAllVideos(filtered);
  return true;
}

// 增加观看次数
export function incrementViews(videoId: string): boolean {
  const videos = getAllVideos();
  const video = videos.find(v => v.id === videoId);
  
  if (!video) return false;
  
  video.views++;
  saveAllVideos(videos);
  
  return true;
}

// 切换点赞
export function toggleLike(videoId: string, userId: string): boolean {
  const videos = getAllVideos();
  const video = videos.find(v => v.id === videoId);
  
  if (!video) return false;
  
  // 简化处理：每次切换增加或减少1
  const likesKey = `video_likes_${userId}`;
  const likedVideos = JSON.parse(localStorage.getItem(likesKey) || '[]');
  
  if (likedVideos.includes(videoId)) {
    // 取消点赞
    const index = likedVideos.indexOf(videoId);
    likedVideos.splice(index, 1);
    video.likes = Math.max(0, video.likes - 1);
  } else {
    // 点赞
    likedVideos.push(videoId);
    video.likes++;
  }
  
  localStorage.setItem(likesKey, JSON.stringify(likedVideos));
  saveAllVideos(videos);
  
  return true;
}

// 检查用户是否点赞
export function isVideoLiked(videoId: string, userId: string): boolean {
  const likesKey = `video_likes_${userId}`;
  const likedVideos = JSON.parse(localStorage.getItem(likesKey) || '[]');
  return likedVideos.includes(videoId);
}

// 获取视频分类
export function getVideoCategories(): string[] {
  return [
    '奇门入门',
    '排盘教学',
    '实战案例',
    '择吉择时',
    '风水布局',
    '八字命理',
  ];
}

// 初始化示例视频（已禁用，管理员可手动添加）
export function initSampleVideos(): void {
  // 不再自动创建示例视频
  // 管理员可通过后台视频管理页面手动添加视频
  return;
}
