import axios, { AxiosInstance } from 'axios';
import { API_BASE } from '@/utils/constants';
import { ApiResponse, RechargeOrder, Product } from '@/types';

class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({
      baseURL,
      timeout: 15000,
      headers: { 'Content-Type': 'application/json' },
    });

    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        if (error.response?.data) return Promise.reject(error.response.data);
        return Promise.reject({ code: -1, message: error.message || '网络错误' });
      }
    );
  }

  // 号段识别运营商
  detectOperator(phone: string): Promise<ApiResponse<{ operatorCode: string; operator: string }>> {
    return this.client.get('/api/recharge/detect', { params: { phone } });
  }

  // 获取产品目录
  getProducts(operator?: string, category?: string): Promise<ApiResponse<Product[]>> {
    return this.client.get('/api/recharge/plans', { params: { operator, category } });
  }

  // 创建充值订单
  createOrder(phone: string, planId: string, deviceNo?: string): Promise<ApiResponse<RechargeOrder>> {
    return this.client.post('/api/recharge/create', { phone, planId, deviceNo });
  }

  // 获取支付链接
  createPayment(orderNo: string): Promise<ApiResponse<{ orderNo: string; paymentUrl: string }>> {
    return this.client.post('/api/payment/create', { orderNo });
  }

  // 查询订单状态
  getOrderStatus(orderNo: string): Promise<ApiResponse<RechargeOrder>> {
    return this.client.get(`/api/recharge/status/${orderNo}`);
  }
}

export const apiClient = new ApiClient(API_BASE);
