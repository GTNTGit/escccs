/**
 * 跨平台存储适配器
 * Web 使用 localStorage，Native 使用 AsyncStorage
 */

import { isWeb } from './platform';

// 类型声明（用于跨平台）
declare const window: any;

// Web 存储接口
const webStorage = {
  getItem: (key: string): Promise<string | null> => {
    return Promise.resolve(localStorage.getItem(key));
  },
  setItem: (key: string, value: string): Promise<void> => {
    localStorage.setItem(key, value);
    return Promise.resolve();
  },
  removeItem: (key: string): Promise<void> => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
  clear: (): Promise<void> => {
    localStorage.clear();
    return Promise.resolve();
  },
};

// Native 存储接口
let nativeStorage: typeof webStorage | null = null;

if (!isWeb) {
  // 动态导入 AsyncStorage（只在 Native 环境）
  import('@react-native-async-storage/async-storage').then((AsyncStorage) => {
    nativeStorage = {
      getItem: AsyncStorage.default.getItem,
      setItem: AsyncStorage.default.setItem,
      removeItem: AsyncStorage.default.removeItem,
      clear: AsyncStorage.default.clear,
    };
  });
}

/**
 * 跨平台存储 API
 */
export const storage = {
  /**
   * 获取存储的值
   */
  getItem: async (key: string): Promise<string | null> => {
    if (isWeb) {
      return webStorage.getItem(key);
    }
    if (nativeStorage) {
      return nativeStorage.getItem(key);
    }
    // 如果 AsyncStorage 还没加载，等待一下
    return new Promise((resolve) => {
      const checkStorage = () => {
        if (nativeStorage) {
          resolve(nativeStorage.getItem(key));
        } else {
          setTimeout(checkStorage, 10);
        }
      };
      checkStorage();
    });
  },

  /**
   * 设置存储的值
   */
  setItem: async (key: string, value: string): Promise<void> => {
    if (isWeb) {
      return webStorage.setItem(key, value);
    }
    if (nativeStorage) {
      return nativeStorage.setItem(key, value);
    }
    // 如果 AsyncStorage 还没加载，等待一下
    return new Promise((resolve) => {
      const checkStorage = () => {
        if (nativeStorage) {
          nativeStorage.setItem(key, value).then(resolve);
        } else {
          setTimeout(checkStorage, 10);
        }
      };
      checkStorage();
    });
  },

  /**
   * 删除存储的值
   */
  removeItem: async (key: string): Promise<void> => {
    if (isWeb) {
      return webStorage.removeItem(key);
    }
    if (nativeStorage) {
      return nativeStorage.removeItem(key);
    }
    return Promise.resolve();
  },

  /**
   * 清空所有存储
   */
  clear: async (): Promise<void> => {
    if (isWeb) {
      return webStorage.clear();
    }
    if (nativeStorage) {
      return nativeStorage.clear();
    }
    return Promise.resolve();
  },
};

