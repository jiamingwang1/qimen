import { NextRequest, NextResponse } from 'next/server';
import { getAdmins } from '@/lib/server/db';

// POST - 管理员登录
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json({ success: false, error: '请填写用户名和密码' }, { status: 400 });
    }

    const admins = getAdmins();
    const admin = admins.find(a => a.username === username && a.password === password);

    if (!admin) {
      return NextResponse.json({ success: false, error: '用户名或密码错误' }, { status: 401 });
    }

    const { password: _, ...safeAdmin } = admin;
    return NextResponse.json({ success: true, admin: safeAdmin });
  } catch (error) {
    return NextResponse.json({ success: false, error: '登录失败' }, { status: 500 });
  }
}
