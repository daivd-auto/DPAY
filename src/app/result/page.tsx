'use client';

import { Suspense, useEffect, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiClient } from '@/services/api';
import { ORDER_STATUS_DISPLAY, POLLING_INTERVAL } from '@/utils/constants';
import type { RechargeOrder } from '@/types';

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500" />
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}

function ResultContent() {
  const router = useRouter();
  const params = useSearchParams();
  const orderNo = params.get('orderNo');

  const [order, setOrder] = useState<RechargeOrder | null>(null);
  const [error, setError] = useState('');

  const fetchStatus = useCallback(async () => {
    if (!orderNo) return;
    try {
      const res = await apiClient.getOrderStatus(orderNo);
      if (res.code === 0 && res.data) {
        setOrder(res.data);
        return res.data.rechargeState;
      }
      setError(res.message || '查询失败');
    } catch (e: any) {
      setError(e.message || '查询失败');
    }
    return null;
  }, [orderNo]);

  useEffect(() => {
    if (!orderNo) {
      setError('缺少订单号');
      return;
    }
    fetchStatus();
    // 轮询直到终态
    const timer = setInterval(async () => {
      const state = await fetchStatus();
      if (state && ['success', 'failed', 'refund'].includes(state)) {
        clearInterval(timer);
      }
    }, POLLING_INTERVAL);
    return () => clearInterval(timer);
  }, [orderNo, fetchStatus]);

  const status = order ? ORDER_STATUS_DISPLAY[order.rechargeState] : null;
  const isFinal = order && ['success', 'failed', 'refund'].includes(order.rechargeState);
  const isSuccess = order?.rechargeState === 'success';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 text-center">
        {error ? (
          <p className="text-red-600">{error}</p>
        ) : !order ? (
          <div className="py-8">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mx-auto" />
            <p className="text-gray-500 mt-4">查询订单中...</p>
          </div>
        ) : (
          <>
            {/* 状态图标 */}
            <div className="mb-4">
              {isSuccess ? (
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : isFinal ? (
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              ) : (
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                </div>
              )}
            </div>

            <h1 className={`text-xl font-bold mb-1 ${status?.color || 'text-gray-900'}`}>
              {status?.label || order.rechargeState}
            </h1>
            {!isFinal && <p className="text-sm text-gray-500 mb-4">充值处理中，请稍候...</p>}

            {/* 感谢语 */}
            <p className="text-sm text-gray-600 mb-4">
              {isSuccess
                ? '感谢您的支持，祝您使用愉快！🎉'
                : isFinal
                ? '如有疑问，请联系下方客服为您处理。'
                : '感谢您的支持！充值正在处理，请稍候。'}
            </p>

            <div className="bg-gray-50 rounded-lg p-4 text-left space-y-2 my-4 text-sm">
              <Row label="订单号" value={order.orderNo} />
              <Row label="充值号码" value={order.phone} />
              <Row label="金额" value={`₱${order.amount}`} />
              {order.remarks && <Row label="备注" value={order.remarks} />}
            </div>

            {/* 客服信息 */}
            <ServiceCard />

            <button
              onClick={() => router.push('/')}
              className="w-full py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600"
            >
              返回首页
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// 客服联系方式
const WECHAT_ID = 'feidaohuafei';
const TELEGRAM_ID = 'rcbc77';

function ServiceCard() {
  const [copied, setCopied] = useState(false);

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
    } catch {
      // 微信 WebView 等不支持 clipboard API 时的兜底
      const el = document.createElement('textarea');
      el.value = WECHAT_ID;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-left mb-4">
      <p className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1">
        <span>💬</span> 需要帮助？联系客服
      </p>

      {/* 微信客服 */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm">
          <span className="text-gray-500">微信客服：</span>
          <span className="font-semibold text-gray-900 break-all">{WECHAT_ID}</span>
        </div>
        <button
          onClick={copyWechat}
          className="shrink-0 ml-2 px-3 py-1 rounded-md bg-blue-500 text-white text-xs font-semibold hover:bg-blue-600"
        >
          {copied ? '已复制' : '复制'}
        </button>
      </div>

      {/* Telegram */}
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-gray-500">Telegram：</span>
          <span className="font-semibold text-gray-900">@{TELEGRAM_ID}</span>
        </div>
        <a
          href={`https://t.me/${TELEGRAM_ID}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 ml-2 px-3 py-1 rounded-md bg-sky-500 text-white text-xs font-semibold hover:bg-sky-600"
        >
          打开
        </a>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className="text-gray-900 text-right break-all">{value}</span>
    </div>
  );
}
