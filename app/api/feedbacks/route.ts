import { NextRequest, NextResponse } from 'next/server';
import { getFeedbacks, saveFeedbacks, getChatMessages, saveChatMessages, type Feedback, type ChatMessage } from '@/lib/server/db';

// GET - 获取工单
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const feedbacks = getFeedbacks();

    if (userId) {
      // 获取某用户的工单
      const userFeedbacks = feedbacks.filter(f => f.userId === userId);
      return NextResponse.json({ success: true, feedbacks: userFeedbacks });
    }

    // 获取所有工单（管理员用）
    return NextResponse.json({ success: true, feedbacks });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取工单失败' }, { status: 500 });
  }
}

// POST - 创建工单
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, username, type, title, content, contact } = body;

    if (!userId || !title || !content) {
      return NextResponse.json({ success: false, error: '请填写完整信息' }, { status: 400 });
    }

    const feedbacks = getFeedbacks();

    const newFeedback: Feedback = {
      id: `feedback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      username: username || '匿名用户',
      type: type || 'other',
      title,
      content,
      contact,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    feedbacks.push(newFeedback);
    saveFeedbacks(feedbacks);

    return NextResponse.json({ success: true, feedback: newFeedback });
  } catch (error) {
    return NextResponse.json({ success: false, error: '创建工单失败' }, { status: 500 });
  }
}

// PUT - 更新工单状态或回复
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, reply } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: '缺少工单ID' }, { status: 400 });
    }

    const feedbacks = getFeedbacks();
    const feedbackIndex = feedbacks.findIndex(f => f.id === id);

    if (feedbackIndex === -1) {
      return NextResponse.json({ success: false, error: '工单不存在' }, { status: 404 });
    }

    if (status) {
      feedbacks[feedbackIndex].status = status;
    }
    if (reply !== undefined) {
      feedbacks[feedbackIndex].reply = reply;
    }
    feedbacks[feedbackIndex].updatedAt = new Date().toISOString();

    saveFeedbacks(feedbacks);
    return NextResponse.json({ success: true, feedback: feedbacks[feedbackIndex] });
  } catch (error) {
    return NextResponse.json({ success: false, error: '更新失败' }, { status: 500 });
  }
}

// DELETE - 删除工单
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const feedbackId = searchParams.get('id');

    if (!feedbackId) {
      return NextResponse.json({ success: false, error: '缺少工单ID' }, { status: 400 });
    }

    const feedbacks = getFeedbacks();
    const filteredFeedbacks = feedbacks.filter(f => f.id !== feedbackId);

    if (filteredFeedbacks.length === feedbacks.length) {
      return NextResponse.json({ success: false, error: '工单不存在' }, { status: 404 });
    }

    saveFeedbacks(filteredFeedbacks);

    // 同时删除相关聊天消息
    const messages = getChatMessages();
    const filteredMessages = messages.filter(m => m.feedbackId !== feedbackId);
    saveChatMessages(filteredMessages);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '删除失败' }, { status: 500 });
  }
}
