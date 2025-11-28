/**
 * 平台检测工具
 * 用于判断当前运行环境
 */

// 类型声明
declare const window: any;

// 跨平台 Platform 检测
const getPlatformOS = (): string => {
  // Web 环境
  if (typeof window !== 'undefined') {
    return 'web';
  }
  
  // Native 环境
  try {
    const { Platform } = require('react-native');
    return Platform.OS;
  } catch {
    return 'web'; // 默认
  }
};

const platformOS = getPlatformOS();

// 判断是否为 Web 环境
export const isWeb = platformOS === 'web';

// 判断是否为移动端（iOS/Android）
export const isNative = platformOS === 'ios' || platformOS === 'android';

// 判断是否为 iOS
export const isIOS = platformOS === 'ios';

// 判断是否为 Android
export const isAndroid = platformOS === 'android';

// 获取平台名称
export const getPlatform = (): 'web' | 'ios' | 'android' => {
  return platformOS as 'web' | 'ios' | 'android';
};

// 平台特定的样式
export const platformSelect = <T>(options: {
  web?: T;
  ios?: T;
  android?: T;
  default?: T;
}): T | undefined => {
  if (isWeb && options.web !== undefined) return options.web;
  if (isIOS && options.ios !== undefined) return options.ios;
  if (isAndroid && options.android !== undefined) return options.android;
  return options.default;
};

