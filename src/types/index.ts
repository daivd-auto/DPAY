// 运营商编码：0=GLOBE, 1=SMART, 3=DITO
export type OperatorCode = '0' | '1' | '3';

// 产品类型
export type Category = 'load' | 'data';

// 产品（来自后端 /api/recharge/plans）
export interface Product {
  planId: string;        // 如 "0-GOA-59"
  operator: OperatorCode;
  operatorName: string;  // GLOBE / SMART / DITO
  category: Category;    // load=话费 / data=流量
  categoryName: string;  // 话费 / 流量
  code: string;          // 产品族代码 GOA/SMC/DITO...
  amount: number;        // 售价 PHP
  name: string;          // 产品描述
}

// 充值订单
export interface RechargeOrder {
  orderNo: string;
  phone: string;
  operator: string;
  amount: number;
  payAmount: number;
  parameter: string;
  rechargeState: string;
  payStatus: string;
  productName?: string;
  category?: string;
  createTime: string;
  updateTime: string;
  remarks?: string;
}

// 支付信息
export interface PaymentInfo {
  orderNo: string;
  paymentUrl?: string;
  transactionId?: string;
}

// API 统一响应
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data?: T;
}
