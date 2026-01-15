import { NextRequest, NextResponse } from 'next/server';

// 查询支付状态 - 通过 CryptAPI logs 端点
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const callbackUrl = searchParams.get('callback');
    const network = searchParams.get('network') || 'bep20/usdt';

    if (!callbackUrl) {
      return NextResponse.json({ success: false, error: '缺少回调URL' }, { status: 400 });
    }

    // 调用 CryptAPI logs 端点查询支付状态
    const params = new URLSearchParams({
      callback: callbackUrl,
    });

    const response = await fetch(`https://api.cryptapi.io/${network}/logs/?${params}`);
    const data = await response.json();

    if (data.status === 'success') {
      const callbacks = data.callbacks || [];
      
      // 处理交易记录
      const transactions = callbacks.map((cb: any) => {
        // 检查是否已确认 (logs 中 pending = 0)
        const confirmedLog = cb.logs?.find((log: any) => log.pending === 0);
        const isConfirmed = confirmedLog !== undefined;

        return {
          uuid: cb.uuid,
          txid: cb.txid_in,
          amount: cb.value_coin,
          confirmations: cb.confirmations,
          result: cb.result,
          isConfirmed,
          isPending: !isConfirmed,
          lastUpdate: cb.last_update,
        };
      });

      // 计算总金额
      const totalReceived = transactions.reduce((sum: number, tx: any) => sum + (tx.amount || 0), 0);
      const confirmedAmount = transactions
        .filter((tx: any) => tx.isConfirmed)
        .reduce((sum: number, tx: any) => sum + (tx.amount || 0), 0);

      return NextResponse.json({
        success: true,
        addressIn: data.address_in,
        addressOut: data.address_out,
        totalReceived,
        confirmedAmount,
        transactions,
        hasPayment: transactions.length > 0,
        isFullyConfirmed: transactions.length > 0 && transactions.every((tx: any) => tx.isConfirmed),
      });
    } else {
      return NextResponse.json({
        success: true,
        addressIn: null,
        addressOut: null,
        totalReceived: 0,
        confirmedAmount: 0,
        transactions: [],
        hasPayment: false,
        isFullyConfirmed: false,
      });
    }
  } catch (error) {
    console.error('Payment Status Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: '查询支付状态失败' 
    }, { status: 500 });
  }
}
