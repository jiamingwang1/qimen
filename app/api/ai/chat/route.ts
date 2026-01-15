import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig } from '@/lib/server/db';

// DeepSeek API 调用
export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    // 从服务器配置获取API密钥
    const config = getApiConfig();
    
    if (!config.deepseekEnabled) {
      return NextResponse.json({ 
        success: false, 
        error: 'AI功能未启用，请联系管理员在后台开启' 
      });
    }

    if (!config.deepseekApiKey) {
      return NextResponse.json({ 
        success: false, 
        error: '请管理员先在后台配置DeepSeek API密钥' 
      });
    }

    // 添加系统提示词
    const systemPrompt = {
      role: 'system',
      content: `你是一位精通奇门遁甲的大师，拥有深厚的中国传统文化知识。
你需要：
1. 基于用户提供的排盘信息给出专业的解读
2. 结合八门、九星、八神进行综合分析
3. 提供实用的建议和指导
4. 用通俗易懂的语言解释复杂的奇门概念
5. 保持尊重和谨慎，提醒用户理性对待预测结果

请用简体中文回答，语气友好专业。`
    };

    const allMessages = [systemPrompt, ...messages];

    // 调用DeepSeek API
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.deepseekApiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: allMessages,
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('DeepSeek API Error:', errorData);
      return NextResponse.json({ 
        success: false, 
        error: errorData.error?.message || `API调用失败 (${response.status})` 
      });
    }

    const data = await response.json();
    const assistantMessage = data.choices?.[0]?.message?.content;

    if (!assistantMessage) {
      return NextResponse.json({ 
        success: false, 
        error: '未获取到有效响应' 
      });
    }

    return NextResponse.json({
      success: true,
      message: assistantMessage,
    });

  } catch (error: any) {
    console.error('AI Chat Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'AI服务异常' 
    }, { status: 500 });
  }
}
