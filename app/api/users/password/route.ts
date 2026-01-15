import { NextRequest, NextResponse } from 'next/server';
import { getUsers, saveUsers } from '@/lib/server/db';

// PUT - 修改用户密码
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, oldPassword, newPassword } = body;

    if (!userId || !oldPassword || !newPassword) {
      return NextResponse.json({ success: false, error: '请填写完整信息' }, { status: 400 });
    }

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json({ success: false, error: '用户不存在' }, { status: 404 });
    }

    if (users[userIndex].password !== oldPassword) {
      return NextResponse.json({ success: false, error: '原密码错误' }, { status: 401 });
    }

    users[userIndex].password = newPassword;
    saveUsers(users);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '修改密码失败' }, { status: 500 });
  }
}
