import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig, saveApiConfig, type ApiConfig } from '@/lib/server/db';

// GET - 获取API配置
export async function GET() {
  try {
    const config = getApiConfig();
    // 隐藏API密钥的部分内容
    const safeConfig = {
      ...config,
      deepseekApiKey: config.deepseekApiKey ? '***' + config.deepseekApiKey.slice(-4) : '',
    };
    return NextResponse.json({ success: true, config: safeConfig });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取配置失败' }, { status: 500 });
  }
}

// PUT - 更新API配置
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { deepseekApiKey, deepseekEnabled } = body;

    const config = getApiConfig();

    if (deepseekApiKey !== undefined) {
      config.deepseekApiKey = deepseekApiKey;
    }
    if (deepseekEnabled !== undefined) {
      config.deepseekEnabled = deepseekEnabled;
    }

    saveApiConfig(config);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: '更新配置失败' }, { status: 500 });
  }
}

// POST - 获取完整API密钥（仅管理员）
export async function POST() {
  try {
    const config = getApiConfig();
    return NextResponse.json({ success: true, apiKey: config.deepseekApiKey, enabled: config.deepseekEnabled });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取失败' }, { status: 500 });
  }
}
