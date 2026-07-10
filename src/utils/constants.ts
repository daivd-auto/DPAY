// API 基础 URL
// 生产：留空 → 走相对路径 /api（同域，由 Nginx 转发）
// 开发：.env.local 设为 http://localhost:5000
export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:5000';

// 运营商显示信息
export const OPERATOR_INFO: Record<string, { name: string; color: string }> = {
  '0': { name: 'GLOBE', color: '#0066CC' },
  '1': { name: 'SMART', color: '#00A14B' },
  '3': { name: 'DITO', color: '#E2231A' },
};

// 产品类型
export const CATEGORIES = [
  { key: 'load', name: '话费充值' },
  { key: 'data', name: '流量套餐' },
];

// 订单状态显示
export const ORDER_STATUS_DISPLAY: Record<string, { label: string; color: string }> = {
  pending: { label: '待支付', color: 'text-yellow-600' },
  paid: { label: '待充值', color: 'text-blue-600' },
  charging: { label: '充值中', color: 'text-blue-600' },
  success: { label: '充值成功', color: 'text-green-600' },
  failed: { label: '充值失败', color: 'text-red-600' },
  refund: { label: '已退款', color: 'text-gray-600' },
};

// 订单状态轮询间隔 (ms)
export const POLLING_INTERVAL = 3000;
