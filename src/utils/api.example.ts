/**
 * API 使用示例
 * 这个文件展示了如何使用 API 插件
 */

import request, { tokenManager } from './api';
import api from '../services/api';

// ==================== 基础用法 ====================

// 1. GET 请求
async function exampleGet() {
  try {
    const data = await request.get('/user/info');
    console.log('用户信息:', data);
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }
}

// 2. POST 请求
async function examplePost() {
  try {
    const result = await api.user.login({
      username: 'user123',
      password: 'password123',
    });
    console.log('登录成功:', result);
    
    // 保存 token
    if (result.token) {
      tokenManager.setToken(result.token);
    }
  } catch (error) {
    console.error('登录失败:', error);
  }
}

// 3. 带参数的 GET 请求
async function exampleGetWithParams() {
  try {
    const assets = await api.wallet.getAssets('spot');
    console.log('现货资产:', assets);
  } catch (error) {
    console.error('获取资产失败:', error);
  }
}

// 4. 文件上传
async function exampleUpload() {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      try {
        const result = await request.upload(
          '/common/upload',
          file,
          (progress) => {
            console.log(`上传进度: ${progress}%`);
          }
        );
        console.log('上传成功:', result);
      } catch (error) {
        console.error('上传失败:', error);
      }
    }
  };
}

// 5. 文件下载
async function exampleDownload() {
  try {
    await request.download('/common/export', 'report.xlsx');
    console.log('下载完成');
  } catch (error) {
    console.error('下载失败:', error);
  }
}

// ==================== 在 React 组件中使用 ====================

import { useState, useEffect } from 'react';

export function ExampleComponent() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const data = await api.wallet.getAllAssets();
      setAssets(data);
    } catch (error) {
      console.error('加载资产失败:', error);
      // 可以在这里显示错误提示
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    try {
      const result = await api.user.login({
        username: 'user123',
        password: 'password123',
      });
      
      if (result.token) {
        tokenManager.setToken(result.token);
        console.log('登录成功');
      }
    } catch (error: any) {
      alert(error.message || '登录失败');
    }
  };

  return (
    <div>
      {loading ? (
        <div>加载中...</div>
      ) : (
        <div>
          {assets.map((asset: any) => (
            <div key={asset.symbol}>{asset.symbol}: {asset.amount}</div>
          ))}
        </div>
      )}
      <button onClick={handleLogin}>登录</button>
    </div>
  );
}

// ==================== Token 管理 ====================

// 检查是否已登录
if (tokenManager.isAuthenticated()) {
  console.log('用户已登录');
} else {
  console.log('用户未登录');
}

// 设置 token
tokenManager.setToken('your-token-here');

// 获取 token
const token = tokenManager.getToken();

// 清除 token（退出登录时）
tokenManager.clearTokens();

