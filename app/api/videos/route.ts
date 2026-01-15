import { NextRequest, NextResponse } from 'next/server';
import { getVideos, saveVideos, type Video } from '@/lib/server/db';

// GET - 获取所有视频
export async function GET() {
  try {
    const videos = getVideos();
    return NextResponse.json({ success: true, videos });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取视频失败' }, { status: 500 });
  }
}

// POST - 添加视频
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, url, thumbnail, duration, category, uploadedBy } = body;

    if (!title || !url) {
      return NextResponse.json({ success: false, error: '标题和链接为必填项' }, { status: 400 });
    }

    const videos = getVideos();

    const newVideo: Video = {
      id: `video_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title,
      description: description || '',
      url,
      thumbnail: thumbnail || '',
      duration: duration || '',
      category: category || '其他',
      views: 0,
      likes: 0,
      uploadedBy: uploadedBy || 'admin',
      createdAt: new Date().toISOString(),
    };

    videos.push(newVideo);
    saveVideos(videos);

    return NextResponse.json({ success: true, video: newVideo });
  } catch (error) {
    return NextResponse.json({ success: false, error: '添加视频失败' }, { status: 500 });
  }
}

// DELETE - 删除视频
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const videoId = searchParams.get('id');

    if (!videoId) {
      return NextResponse.json({ success: false, error: '缺少视频ID' }, { status: 400 });
    }

    const videos = getVideos();
    const filteredVideos = videos.filter(v => v.id !== videoId);

    if (filteredVideos.length === videos.length) {
      return NextResponse.json({ success: false, error: '视频不存在' }, { status: 404 });
    }

    saveVideos(filteredVideos);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '删除失败' }, { status: 500 });
  }
}

// PUT - 更新视频（点赞、播放量等）
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, action, ...updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: '缺少视频ID' }, { status: 400 });
    }

    const videos = getVideos();
    const videoIndex = videos.findIndex(v => v.id === id);

    if (videoIndex === -1) {
      return NextResponse.json({ success: false, error: '视频不存在' }, { status: 404 });
    }

    if (action === 'view') {
      videos[videoIndex].views += 1;
    } else if (action === 'like') {
      videos[videoIndex].likes += 1;
    } else if (action === 'unlike') {
      videos[videoIndex].likes = Math.max(0, videos[videoIndex].likes - 1);
    } else {
      // 普通更新
      Object.assign(videos[videoIndex], updates);
    }

    saveVideos(videos);
    return NextResponse.json({ success: true, video: videos[videoIndex] });
  } catch (error) {
    return NextResponse.json({ success: false, error: '更新失败' }, { status: 500 });
  }
}
