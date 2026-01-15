/**
 * DeepSeek API 集成
 */

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatResponse {
  success: boolean;
  message?: string;
  error?: string;
}

// 调用DeepSeek API（通过服务器端代理）
export async function callDeepSeek(
  messages: ChatMessage[]
): Promise<ChatResponse> {
  try {
    // 过滤掉系统消息，服务器端会添加
    const userMessages = messages.filter(m => m.role !== 'system');
    
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages: userMessages }),
    });

    const data = await response.json();
    
    return {
      success: data.success,
      message: data.message,
      error: data.error,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'AI服务连接失败',
    };
  }
}

// 奇门遁甲专用提示词（备用）
export function getQimenSystemPrompt(): string {
  return `你是一位精通奇门遁甲的大师，拥有深厚的中国传统文化知识。
你需要：
1. 基于用户提供的排盘信息给出专业的解读
2. 结合八门、九星、八神进行综合分析
3. 提供实用的建议和指导
4. 用通俗易懂的语言解释复杂的奇门概念
5. 保持尊重和谨慎，提醒用户理性对待预测结果

请用简体中文回答，语气友好专业。`;
}

// 构建奇门遁甲咨询消息
export function buildQimenQuery(
  question: string,
  paipanInfo?: any
): ChatMessage[] {
  const messages: ChatMessage[] = [];

  if (paipanInfo) {
    messages.push({
      role: 'user',
      content: `当前排盘信息：
- 阴阳遁：${paipanInfo.yinYangDun}
- 局数：${paipanInfo.juShu}局
- 节气：${paipanInfo.jieQi}
- 时辰：${paipanInfo.shiChen}
- 四柱：${paipanInfo.siZhu?.year} ${paipanInfo.siZhu?.month} ${paipanInfo.siZhu?.day} ${paipanInfo.siZhu?.hour}

我的问题是：${question}`,
    });
  } else {
    messages.push({
      role: 'user',
      content: question,
    });
  }

  return messages;
}

// 保存对话历史
export function saveChatHistory(userId: string, messages: ChatMessage[]): void {
  if (typeof window === 'undefined') return;
  
  const historyKey = `chat_history_${userId}`;
  const history = {
    messages,
    timestamp: new Date().toISOString(),
  };
  
  localStorage.setItem(historyKey, JSON.stringify(history));
}

// 获取对话历史
export function getChatHistory(userId: string): ChatMessage[] | null {
  if (typeof window === 'undefined') return null;
  
  const historyKey = `chat_history_${userId}`;
  const historyJson = localStorage.getItem(historyKey);
  
  if (!historyJson) return null;
  
  const history = JSON.parse(historyJson);
  return history.messages || null;
}
