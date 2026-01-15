import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/server/db';

// 支付记录类型
interface PaymentRecord {
  id: string;
  orderId: string;
  txid: string;
  addressIn: string;
  addressOut: string;
  valueCoin: number;
  valueFwd: number;
  confirmations: number;
  pending: boolean;
  status: 'pending' | 'confirmed' | 'done';
  createdAt: string;
  updatedAt: string;
}

// 获取所有支付记录
function getPayments(): PaymentRecord[] {
  return readData<PaymentRecord[]>('payments', []);
}

// 保存支付记录
function savePayments(payments: PaymentRecord[]): void {
  writeData('payments', payments);
}

// CryptAPI Webhook 处理
// 文档: https://docs.cryptapi.io/get-started/custom-payment-flow
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // CryptAPI 发送的参数
    const orderId = searchParams.get('order_id') || '';
    const uuid = searchParams.get('uuid') || '';
    const txidIn = searchParams.get('txid_in') || '';
    const txidOut = searchParams.get('txid_out') || '';
    const addressIn = searchParams.get('address_in') || '';
    const addressOut = searchParams.get('address_out') || '';
    const valueCoin = parseFloat(searchParams.get('value_coin') || '0');
    const valueFwd = parseFloat(searchParams.get('value_forwarded_coin') || '0');
    const confirmations = parseInt(searchParams.get('confirmations') || '0');
    const pending = searchParams.get('pending') === '1';

    console.log('Payment Webhook Received:', {
      orderId,
      uuid,
      txidIn,
      valueCoin,
      confirmations,
      pending,
    });

    // 获取现有支付记录
    const payments = getPayments();
    
    // 查找是否已存在该交易
    const existingIndex = payments.findIndex(p => p.txid === txidIn);
    
    const paymentRecord: PaymentRecord = {
      id: uuid || `payment_${Date.now()}`,
      orderId,
      txid: txidIn,
      addressIn,
      addressOut,
      valueCoin,
      valueFwd,
      confirmations,
      pending,
      status: pending ? 'pending' : (confirmations >= 1 ? 'confirmed' : 'done'),
      createdAt: existingIndex >= 0 ? payments[existingIndex].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      // 更新现有记录
      payments[existingIndex] = paymentRecord;
    } else {
      // 添加新记录
      payments.push(paymentRecord);
    }

    savePayments(payments);

    // 返回 *ok* 告诉 CryptAPI 已成功处理
    // 这很重要，否则 CryptAPI 会重复发送 webhook
    return new NextResponse('*ok*', {
      status: 200,
      headers: { 'Content-Type': 'text/plain' },
    });
  } catch (error) {
    console.error('Webhook Error:', error);
    return new NextResponse('error', { status: 500 });
  }
}
