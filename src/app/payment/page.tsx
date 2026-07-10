'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/services/api';
import { OPERATOR_INFO } from '@/utils/constants';
import type { RechargeOrder } from '@/types';

export default function PaymentPage() {
  const router = useRouter();
  const [order, setOrder] = useState<(RechargeOrder & { productName?: string }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('currentOrder');
    if (saved) {
      try {
        setOrder(JSON.parse(saved));
      } catch {
        setError('订单信息加载失败');
      }
    } else {
      setError('未找到订单信息');
    }
    setLoading(false);
  }, []);

  const handlePayment = async () => {
    if (!order) return;
    setPaying(true);
    setError('');
    try {
      const res = await apiClient.createPayment(order.orderNo);
      if (res.code === 0 && res.data?.paymentUrl) {
        window.location.href = res.data.paymentUrl;
      } else {
        setError(res.message || '获取支付链接失败');
        setPaying(false);
      }
    } catch (e: any) {
      setError(e.message || '支付链接获取失败');
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-md p-6 max-w-md text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={() => router.push('/')} className="px-6 py-2 bg-gray-200 rounded-lg">
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const operator = order ? OPERATOR_INFO[order.operator] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-5">确认订单</h1>

        <div className="bg-blue-50 rounded-lg p-4 space-y-3 mb-5">
          <Row label="充值号码" value={order!.phone} />
          <Row label="运营商" value={operator?.name || order!.operator} />
          {order!.productName && <Row label="产品" value={order!.productName} />}
          <div className="pt-3 border-t border-blue-200 flex justify-between items-center">
            <span className="text-gray-700 font-semibold">应付金额</span>
            <span className="text-2xl font-bold text-blue-600">₱{order!.amount}</span>
          </div>
        </div>

        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        <button
          onClick={handlePayment}
          disabled={paying}
          className="w-full py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 mb-3"
        >
          {paying ? '跳转支付中...' : '确认支付'}
        </button>
        <button
          onClick={() => router.push('/')}
          disabled={paying}
          className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold"
        >
          返回修改
        </button>

        <p className="text-xs text-gray-400 text-center mt-4">即将跳转至安全支付页面</p>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-600">{label}</span>
      <span className="font-semibold text-gray-900">{value}</span>
    </div>
  );
}
