import { NextRequest, NextResponse } from 'next/server';
import { getAdmins, saveAdmins } from '@/lib/server/db';

// PUT - 修改管理员密码
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { adminId, oldPassword, newPassword } = body;

    if (!adminId || !oldPassword || !newPassword) {
      return NextResponse.json({ success: false, error: '请填写完整信息' }, { status: 400 });
    }

    const admins = getAdmins();
    const adminIndex = admins.findIndex(a => a.id === adminId);

    if (adminIndex === -1) {
      return NextResponse.json({ success: false, error: '管理员不存在' }, { status: 404 });
    }

    if (admins[adminIndex].password !== oldPassword) {
      return NextResponse.json({ success: false, error: '原密码错误' }, { status: 401 });
    }

    admins[adminIndex].password = newPassword;
    saveAdmins(admins);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '修改密码失败' }, { status: 500 });
  }
}
