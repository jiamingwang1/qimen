import { NextRequest, NextResponse } from 'next/server';
import { getChatMessages, saveChatMessages, type ChatMessage } from '@/lib/server/db';

// GET - 获取某工单的聊天消息
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const feedbackId = searchParams.get('feedbackId');

    if (!feedbackId) {
      return NextResponse.json({ success: false, error: '缺少工单ID' }, { status: 400 });
    }

    const messages = getChatMessages();
    const feedbackMessages = messages.filter(m => m.feedbackId === feedbackId);

    return NextResponse.json({ success: true, messages: feedbackMessages });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取消息失败' }, { status: 500 });
  }
}

// POST - 发送聊天消息
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { feedbackId, sender, content } = body;

    if (!feedbackId || !sender || !content) {
      return NextResponse.json({ success: false, error: '请填写完整信息' }, { status: 400 });
    }

    const messages = getChatMessages();

    const newMessage: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      feedbackId,
      sender,
      content,
      createdAt: new Date().toISOString(),
    };

    messages.push(newMessage);
    saveChatMessages(messages);

    return NextResponse.json({ success: true, message: newMessage });
  } catch (error) {
    return NextResponse.json({ success: false, error: '发送失败' }, { status: 500 });
  }
}
