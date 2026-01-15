import { NextRequest, NextResponse } from 'next/server';

// 收款钱包地址
const WALLET_ADDRESSES = {
  'bep20/usdt': '0xBF8Bac279669866e2F92721059c9c593b5a2DbD6',
  'trc20/usdt': 'TQp8SwgSneBZMP42ECdCuXXwSi2DC5gX5A',
};

// 生产环境域名 - 部署后修改为你的实际域名
const PRODUCTION_DOMAIN = 'jiutianxuannv.xn--fiqs8s';

// 创建支付订单
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, network, orderId } = body;

    if (!amount || !network) {
      return NextResponse.json({ success: false, error: '缺少必要参数' }, { status: 400 });
    }

    const ticker = network as keyof typeof WALLET_ADDRESSES;
    const walletAddress = WALLET_ADDRESSES[ticker];

    if (!walletAddress) {
      return NextResponse.json({ success: false, error: '不支持的网络' }, { status: 400 });
    }

    // 生成唯一订单ID
    const uniqueOrderId = orderId || `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // 获取当前域名作为回调地址
    const host = request.headers.get('host') || '';
    const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1');
    
    // 构建回调 URL - CryptAPI 用这个 URL 作为支付标识符
    // 本地开发时使用一个有效的公网 URL 格式
    let callbackUrl: string;
    if (isLocalhost) {
      // 本地开发：使用简单有效的 URL 格式
      callbackUrl = `https://example.com/webhook/${uniqueOrderId}`;
    } else {
      // 生产环境：使用实际域名
      callbackUrl = `https://${host}/api/payment/webhook?order_id=${uniqueOrderId}`;
    }

    // 调用 CryptAPI 创建支付地址
    const params = new URLSearchParams({
      callback: callbackUrl,
      address: walletAddress,
      pending: '1',      // 接收待确认交易通知
      confirmations: '1', // 1个确认即可
      post: '0',
      json: '0',
      multi_token: '0',
      convert: '1',
    });

    const apiUrl = `https://api.cryptapi.io/${ticker}/create/?${params}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.status === 'success') {
      // 获取 USDT 汇率进行金额转换
      const convertParams = new URLSearchParams({
        value: amount.toString(),
        from: 'USD',
      });
      const convertResponse = await fetch(`https://api.cryptapi.io/${ticker}/convert/?${convertParams}`);
      const convertData = await convertResponse.json();

      // 获取二维码 - 只包含地址，不包含金额
      const qrParams = new URLSearchParams({
        address: data.address_in,
        size: '300',
      });
      const qrResponse = await fetch(`https://api.cryptapi.io/${ticker}/qrcode/?${qrParams}`);
      const qrData = await qrResponse.json();

      return NextResponse.json({
        success: true,
        payment: {
          address_in: data.address_in,
          address_out: data.address_out,
          amount_usd: amount,
          amount_crypto: convertData.value_coin || null,
          minimum: data.minimum_transaction_coin,
          qr_code: qrData.qr_code || null,
          network: network,
          callback_url: data.callback_url,
        },
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        error: data.error || '创建支付失败' 
      }, { status: 500 });
    }
  } catch (error) {
    console.error('CryptAPI Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: '支付服务暂时不可用' 
    }, { status: 500 });
  }
}
