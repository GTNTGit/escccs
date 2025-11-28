/**
 * API 接口定义
 * 统一管理所有 API 接口地址
 */

import request from '../utils/api';

// ==================== 用户相关 ====================
export const userApi = {
  // 登录
  login: (data: { username: string; password: string }) =>
    request.post('/user/login', data, { skipAuth: true }),

  // 注册
  register: (data: { username: string; password: string; email?: string }) =>
    request.post('/user/register', data, { skipAuth: true }),

  // 获取用户信息
  getUserInfo: () => request.get('/user/info'),

  // 更新用户信息
  updateUserInfo: (data: any) => request.put('/user/info', data),

  // 退出登录
  logout: () => request.post('/user/logout'),
};

// ==================== 钱包相关 ====================
export const walletApi = {
  // 获取资产列表
  getAssets: (type?: 'spot' | 'futures' | 'options') =>
    request.get('/wallet/assets', { params: { type } }),

  // 获取所有资产
  getAllAssets: () => request.get('/wallet/assets/all'),

  // 获取资产详情
  getAssetDetail: (symbol: string) =>
    request.get(`/wallet/assets/${symbol}`),

  // 充值
  deposit: (data: { symbol: string; amount: number; network?: string }) =>
    request.post('/wallet/deposit', data),

  // 提现
  withdraw: (data: {
    symbol: string;
    amount: number;
    address: string;
    network?: string;
  }) => request.post('/wallet/withdraw', data),

  // 转账
  transfer: (data: {
    from: 'spot' | 'futures' | 'options';
    to: 'spot' | 'futures' | 'options';
    symbol: string;
    amount: number;
  }) => request.post('/wallet/transfer', data),

  // 获取账单列表
  getBills: (params?: {
    type?: string;
    symbol?: string;
    page?: number;
    pageSize?: number;
  }) => request.get('/wallet/bills', { params }),
};

// ==================== 交易相关 ====================
export const tradeApi = {
  // 获取交易对列表
  getTradingPairs: (category?: string) =>
    request.get('/trade/pairs', { params: { category } }),

  // 获取交易对详情
  getTradingPairDetail: (symbol: string) =>
    request.get(`/trade/pairs/${symbol}`),

  // 获取 K 线数据
  getKLineData: (symbol: string, interval: string, params?: any) =>
    request.get(`/trade/kline/${symbol}`, {
      params: { interval, ...params },
    }),

  // 获取订单簿
  getOrderBook: (symbol: string) =>
    request.get(`/trade/orderbook/${symbol}`),

  // 获取最新成交
  getTrades: (symbol: string, limit?: number) =>
    request.get(`/trade/trades/${symbol}`, { params: { limit } }),

  // 下单
  placeOrder: (data: {
    symbol: string;
    side: 'buy' | 'sell';
    type: 'limit' | 'market';
    amount: number;
    price?: number;
  }) => request.post('/trade/order', data),

  // 撤销订单
  cancelOrder: (orderId: string) =>
    request.post(`/trade/order/${orderId}/cancel`),

  // 批量撤销订单
  cancelAllOrders: (symbol?: string) =>
    request.post('/trade/order/cancel-all', { symbol }),

  // 获取订单列表
  getOrders: (params?: {
    symbol?: string;
    status?: string;
    page?: number;
    pageSize?: number;
  }) => request.get('/trade/orders', { params }),

  // 获取订单详情
  getOrderDetail: (orderId: string) =>
    request.get(`/trade/orders/${orderId}`),
};

// ==================== 投资相关 ====================
export const investApi = {
  // 获取理财产品列表
  getInvestPlans: () => request.get('/invest/plans'),

  // 获取投资记录
  getInvestments: (params?: {
    status?: string;
    page?: number;
    pageSize?: number;
  }) => request.get('/invest/records', { params }),

  // 购买理财产品
  purchasePlan: (data: { planId: string; amount: number }) =>
    request.post('/invest/purchase', data),

  // 赎回
  redeem: (data: { recordId: string }) =>
    request.post('/invest/redeem', data),
};

// ==================== 其他 ====================
export const commonApi = {
  // 上传文件
  uploadFile: (file: File, onProgress?: (progress: number) => void) =>
    request.upload('/common/upload', file, onProgress),

  // 获取公告列表
  getAnnouncements: (params?: { page?: number; pageSize?: number }) =>
    request.get('/common/announcements', { params }),

  // 获取公告详情
  getAnnouncementDetail: (id: string) =>
    request.get(`/common/announcements/${id}`),
};

// 导出所有 API
export default {
  user: userApi,
  wallet: walletApi,
  trade: tradeApi,
  invest: investApi,
  common: commonApi,
};

