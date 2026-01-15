import { NextRequest, NextResponse } from 'next/server';
import { getApiConfig } from '@/lib/server/db';

// 卜卦 AI 解读接口
export async function POST(request: NextRequest) {
  try {
    const { hexagram, question } = await request.json();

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

    // 构建卦象信息
    const hexagramInfo = `
卦名：${hexagram.name}
卦象：${hexagram.symbol}
上卦：${hexagram.upper}
下卦：${hexagram.lower}
卦辞：${hexagram.judgment}
卦辞详解：${hexagram.judgmentDetail || ''}
象辞：${hexagram.image}
象辞详解：${hexagram.imageDetail || ''}
彖辞：${hexagram.tuan || ''}
综合含义：${hexagram.meaning}
运势：${hexagram.fortune === 'great' ? '大吉' : hexagram.fortune === 'good' ? '吉' : hexagram.fortune === 'neutral' ? '平' : hexagram.fortune === 'caution' ? '小凶' : '凶'}
${hexagram.fortuneAreas ? `
事业运势：${hexagram.fortuneAreas.career}
财运：${hexagram.fortuneAreas.wealth}
感情运势：${hexagram.fortuneAreas.love}
健康运势：${hexagram.fortuneAreas.health}
` : ''}
${hexagram.yaoTexts ? `六爻爻辞：\n${hexagram.yaoTexts.join('\n')}` : ''}
`;

    // 构建系统提示词
    const systemPrompt = {
      role: 'system',
      content: `你是一位精通周易的国学大师，拥有深厚的易经知识和丰富的卜卦解读经验。

你的任务是根据用户所得的卦象，结合他们的问题，给出专业、详细、有深度的解读。

解读要求：
1. 首先简要介绍这个卦象的基本含义和象征
2. 结合用户的具体问题，给出针对性的分析
3. 从卦辞、象辞、彖辞等多个角度进行解读
4. 分析卦象中蕴含的智慧和启示
5. 给出具体可行的建议和行动指南
6. 提醒需要注意的事项和可能的风险
7. 用通俗易懂的语言解释深奥的易理
8. 保持尊重和谨慎，提醒用户理性对待卜卦结果

解读风格：
- 语言要优雅、有文化底蕴
- 既要有传统智慧，也要结合现代生活
- 给人以启发和指引，而非简单的吉凶判断
- 字数控制在500-800字左右

请用简体中文回答，语气温和而有智慧。`
    };

    // 用户消息
    const userMessage = {
      role: 'user',
      content: `我刚才卜得一卦，请帮我解读：

${hexagramInfo}

${question ? `我想问的问题是：${question}` : '请帮我综合解读这个卦象的含义和启示。'}

请给我一个详细、专业的解读。`
    };

    // 调用DeepSeek API
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.deepseekApiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [systemPrompt, userMessage],
        temperature: 0.8,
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
    const interpretation = data.choices?.[0]?.message?.content;

    if (!interpretation) {
      return NextResponse.json({ 
        success: false, 
        error: '未获取到有效响应' 
      });
    }

    return NextResponse.json({
      success: true,
      interpretation,
    });

  } catch (error: any) {
    console.error('Divination Interpret Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'AI解读服务异常' 
    }, { status: 500 });
  }
}
