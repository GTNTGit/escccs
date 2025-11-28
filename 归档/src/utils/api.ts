import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { storage } from './storage';
import { isWeb } from './platform';

// 类型声明（用于跨平台）
declare const window: any;
declare const process: any;

// API 响应数据结构
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  success: boolean;
}

// 请求配置接口
export interface RequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean; // 跳过认证
  skipErrorHandler?: boolean; // 跳过错误处理
  showLoading?: boolean; // 显示加载提示
  showError?: boolean; // 显示错误提示
}

// 获取 API 基础 URL
const getBaseURL = (): string => {
  if (isWeb) {
    // Web 环境使用环境变量或相对路径
    const webWindow = typeof window !== 'undefined' ? window : null;
    const apiBaseUrl = webWindow && (webWindow as any).__API_BASE_URL__;
    const envUrl = typeof process !== 'undefined' && process.env?.REACT_APP_API_BASE_URL;
    return apiBaseUrl || envUrl || '/api';
  }
  // Native 环境
  const nativeUrl = typeof process !== 'undefined' && process.env?.API_BASE_URL;
  return nativeUrl || 'http://localhost:3000/api';
};

// 创建 axios 实例
const apiClient: AxiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Token 存储键名
const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

/**
 * Token 管理工具（跨平台）
 */
export const tokenManager = {
  // 获取 token
  getToken: async (): Promise<string | null> => {
    try {
      return await storage.getItem(TOKEN_KEY);
    } catch (error) {
      console.error('获取 token 失败:', error);
      return null;
    }
  },

  // 设置 token
  setToken: async (token: string): Promise<void> => {
    try {
      await storage.setItem(TOKEN_KEY, token);
    } catch (error) {
      console.error('设置 token 失败:', error);
    }
  },

  // 获取 refresh token
  getRefreshToken: async (): Promise<string | null> => {
    try {
      return await storage.getItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('获取 refresh token 失败:', error);
      return null;
    }
  },

  // 设置 refresh token
  setRefreshToken: async (token: string): Promise<void> => {
    try {
      await storage.setItem(REFRESH_TOKEN_KEY, token);
    } catch (error) {
      console.error('设置 refresh token 失败:', error);
    }
  },

  // 清除 token
  clearTokens: async (): Promise<void> => {
    try {
      await storage.removeItem(TOKEN_KEY);
      await storage.removeItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('清除 token 失败:', error);
    }
  },

  // 检查是否已登录
  isAuthenticated: async (): Promise<boolean> => {
    const token = await tokenManager.getToken();
    return !!token;
  },
};

// 请求拦截器
apiClient.interceptors.request.use(
  async (config: any) => {
    // 添加 token
    const token = await tokenManager.getToken();
    if (token && !config.skipAuth) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 添加请求时间戳（防止缓存）
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now(),
      };
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  async (response: AxiosResponse<ApiResponse>) => {
    const { data } = response;

    // 如果后端返回的数据结构是 { code, message, data }
    if (data && typeof data === 'object' && 'code' in data) {
      // 业务成功
      if (data.code === 200 || data.success) {
        return response;
      }

      // Token 过期或无效
      if (data.code === 401 || data.code === 403) {
        await tokenManager.clearTokens();
        // Web 环境跳转到登录页
        if (isWeb) {
          const webWindow = typeof window !== 'undefined' ? window : null;
          if (webWindow) {
            webWindow.location.href = '/login';
          }
        }
        // Native 环境需要通过导航跳转，这里只清除 token
        // 导航跳转应该在组件中处理
        return Promise.reject(new Error(data.message || '未授权，请重新登录'));
      }

      // 其他业务错误
      return Promise.reject(new Error(data.message || '请求失败'));
    }

    return response;
  },
  async (error: AxiosError<ApiResponse>) => {
    const { response, config } = error;

    // 网络错误
    if (!response) {
      return Promise.reject(new Error('网络错误，请检查网络连接'));
    }

    // HTTP 状态码错误处理
    switch (response.status) {
      case 401:
        // Token 过期，尝试刷新
        const refreshToken = await tokenManager.getRefreshToken();
        if (refreshToken && config && !(config as any).__retry) {
          (config as any).__retry = true;
          try {
            // 这里可以调用刷新 token 的接口
            // const newToken = await refreshTokenApi(refreshToken);
            // await tokenManager.setToken(newToken);
            // 重新发送原请求
            // return apiClient(config);
          } catch (refreshError) {
            await tokenManager.clearTokens();
            // Web 环境跳转到登录页
            if (isWeb && typeof window !== 'undefined') {
              window.location.href = '/login';
            }
            return Promise.reject(new Error('登录已过期，请重新登录'));
          }
        } else {
          await tokenManager.clearTokens();
          // Web 环境跳转到登录页
          if (isWeb && typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          return Promise.reject(new Error('未授权，请重新登录'));
        }
        break;

      case 403:
        return Promise.reject(new Error('没有权限访问该资源'));

      case 404:
        return Promise.reject(new Error('请求的资源不存在'));

      case 500:
        return Promise.reject(new Error('服务器错误，请稍后重试'));

      case 502:
      case 503:
      case 504:
        return Promise.reject(new Error('服务暂时不可用，请稍后重试'));

      default:
        const message = response.data?.message || `请求失败 (${response.status})`;
        return Promise.reject(new Error(message));
    }

    return Promise.reject(error);
  }
);

/**
 * 通用请求方法
 */
export const request = {
  /**
   * GET 请求
   */
  get: <T = any>(url: string, config?: RequestConfig): Promise<T> => {
    return apiClient
      .get<ApiResponse<T>>(url, config)
      .then((response) => {
        const data = response.data;
        // 如果返回的是 ApiResponse 格式，提取 data 字段
        if (data && typeof data === 'object' && 'data' in data) {
          return (data as ApiResponse<T>).data as T;
        }
        return data as T;
      });
  },

  /**
   * POST 请求
   */
  post: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> => {
    return apiClient
      .post<ApiResponse<T>>(url, data, config)
      .then((response) => {
        const responseData = response.data;
        if (responseData && typeof responseData === 'object' && 'data' in responseData) {
          return (responseData as ApiResponse<T>).data as T;
        }
        return responseData as T;
      });
  },

  /**
   * PUT 请求
   */
  put: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> => {
    return apiClient
      .put<ApiResponse<T>>(url, data, config)
      .then((response) => {
        const responseData = response.data;
        if (responseData && typeof responseData === 'object' && 'data' in responseData) {
          return (responseData as ApiResponse<T>).data as T;
        }
        return responseData as T;
      });
  },

  /**
   * PATCH 请求
   */
  patch: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> => {
    return apiClient
      .patch<ApiResponse<T>>(url, data, config)
      .then((response) => {
        const responseData = response.data;
        if (responseData && typeof responseData === 'object' && 'data' in responseData) {
          return (responseData as ApiResponse<T>).data as T;
        }
        return responseData as T;
      });
  },

  /**
   * DELETE 请求
   */
  delete: <T = any>(url: string, config?: RequestConfig): Promise<T> => {
    return apiClient
      .delete<ApiResponse<T>>(url, config)
      .then((response) => {
        const responseData = response.data;
        if (responseData && typeof responseData === 'object' && 'data' in responseData) {
          return (responseData as ApiResponse<T>).data as T;
        }
        return responseData as T;
      });
  },

  /**
   * 文件上传 (React Native 版本)
   * @param url 上传地址
   * @param uri 文件 URI (React Native 文件路径)
   * @param onProgress 上传进度回调
   * @param config 请求配置
   */
  upload: <T = any>(
    url: string,
    uri: string | { uri: string; type?: string; name?: string },
    onProgress?: (progress: number) => void,
    config?: RequestConfig
  ): Promise<T> => {
    const formData = new FormData();
    
    if (typeof uri === 'string') {
      formData.append('file', {
        uri,
        type: 'application/octet-stream',
        name: 'file',
      } as any);
    } else {
      formData.append('file', {
        uri: uri.uri,
        type: uri.type || 'application/octet-stream',
        name: uri.name || 'file',
      } as any);
    }

    return apiClient
      .post<ApiResponse<T>>(url, formData, {
        ...config,
        headers: {
          'Content-Type': 'multipart/form-data',
          ...config?.headers,
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(progress);
          }
        },
      })
      .then((response) => {
        const responseData = response.data;
        if (responseData && typeof responseData === 'object' && 'data' in responseData) {
          return (responseData as ApiResponse<T>).data as T;
        }
        return responseData as T;
      });
  },

  /**
   * 文件下载 (React Native 版本)
   * 注意：React Native 中文件下载需要使用 react-native-fs 或其他文件系统库
   */
  download: async (url: string, filename?: string, config?: RequestConfig): Promise<string> => {
    // React Native 中需要返回文件路径，而不是直接下载
    // 这里返回响应数据，实际下载逻辑需要在调用处实现
    const response = await apiClient.get(url, {
      ...config,
      responseType: 'blob',
    });
    // 返回 blob 数据，调用者可以使用 react-native-fs 保存文件
    return response.data;
  },
};

/**
 * 导出 axios 实例（用于特殊需求）
 */
export { apiClient };

/**
 * 导出默认请求方法
 */
export default request;

