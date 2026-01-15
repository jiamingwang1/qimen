import { NextRequest, NextResponse } from 'next/server';
import { getUsers, saveUsers, type User } from '@/lib/server/db';

// GET - 获取所有用户
export async function GET() {
  try {
    const users = getUsers();
    // 不返回密码
    const safeUsers = users.map(({ password, ...user }) => user);
    return NextResponse.json({ success: true, users: safeUsers });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取用户失败' }, { status: 500 });
  }
}

// POST - 注册新用户
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password, birthDate } = body;

    if (!username || !email || !password) {
      return NextResponse.json({ success: false, error: '请填写完整信息' }, { status: 400 });
    }

    const users = getUsers();

    // 检查用户名是否已存在
    if (users.some(u => u.username === username)) {
      return NextResponse.json({ success: false, error: '用户名已存在' }, { status: 400 });
    }

    // 检查邮箱是否已存在
    if (users.some(u => u.email === email)) {
      return NextResponse.json({ success: false, error: '邮箱已被注册' }, { status: 400 });
    }

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      username,
      email,
      password, // 实际项目应该加密
      birthDate,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const { password: _, ...safeUser } = newUser;
    return NextResponse.json({ success: true, user: safeUser });
  } catch (error) {
    return NextResponse.json({ success: false, error: '注册失败' }, { status: 500 });
  }
}

// DELETE - 删除用户
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('id');

    if (!userId) {
      return NextResponse.json({ success: false, error: '缺少用户ID' }, { status: 400 });
    }

    const users = getUsers();
    const filteredUsers = users.filter(u => u.id !== userId);

    if (filteredUsers.length === users.length) {
      return NextResponse.json({ success: false, error: '用户不存在' }, { status: 404 });
    }

    saveUsers(filteredUsers);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '删除失败' }, { status: 500 });
  }
}
