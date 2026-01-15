import { NextRequest, NextResponse } from 'next/server';
import { getPaipanRecords, savePaipanRecords, type PaipanRecord } from '@/lib/server/db';

// GET - 获取排盘记录
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const records = getPaipanRecords();

    if (userId) {
      // 获取某用户的记录
      const userRecords = records.filter(r => r.userId === userId);
      return NextResponse.json({ success: true, records: userRecords });
    }

    // 获取所有记录（管理员用）
    return NextResponse.json({ success: true, records });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取记录失败' }, { status: 500 });
  }
}

// POST - 保存排盘记录
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, type, dateTime, result } = body;

    if (!userId || !type || !dateTime || !result) {
      return NextResponse.json({ success: false, error: '请填写完整信息' }, { status: 400 });
    }

    const records = getPaipanRecords();

    const newRecord: PaipanRecord = {
      id: `record_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      type,
      dateTime,
      result,
      createdAt: new Date().toISOString(),
    };

    records.push(newRecord);
    savePaipanRecords(records);

    return NextResponse.json({ success: true, record: newRecord });
  } catch (error) {
    return NextResponse.json({ success: false, error: '保存失败' }, { status: 500 });
  }
}

// DELETE - 删除排盘记录
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const recordId = searchParams.get('id');

    if (!recordId) {
      return NextResponse.json({ success: false, error: '缺少记录ID' }, { status: 400 });
    }

    const records = getPaipanRecords();
    const filteredRecords = records.filter(r => r.id !== recordId);

    if (filteredRecords.length === records.length) {
      return NextResponse.json({ success: false, error: '记录不存在' }, { status: 404 });
    }

    savePaipanRecords(filteredRecords);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '删除失败' }, { status: 500 });
  }
}
