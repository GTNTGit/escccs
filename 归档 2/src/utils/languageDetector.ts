/**
 * 跨平台语言检测器
 * 兼容 i18next 25.x，支持 Web 和 Native
 */
import { storage } from './storage';
import { isWeb } from './platform';

// 动态导入 React Native 模块（仅在 Native 环境）
let NativeModules: any = null;
let Platform: any = null;

if (!isWeb) {
  try {
    const RN = require('react-native');
    NativeModules = RN.NativeModules;
    Platform = RN.Platform;
  } catch (e) {
    // 忽略错误
  }
}

const LANGUAGE_KEY = 'i18nextLng';

// 获取设备语言
const getDeviceLanguage = (): string => {
  let deviceLanguage = 'en';
  
  try {
    if (isWeb) {
      // Web 环境：从浏览器获取
      const browserLang = typeof navigator !== 'undefined' 
        ? navigator.language || (navigator as any).userLanguage 
        : 'en';
      deviceLanguage = browserLang.split('-')[0].toLowerCase();
    } else if (Platform && Platform.OS === 'ios') {
      // iOS
      const locale = NativeModules?.SettingsManager?.settings?.AppleLocale ||
                     NativeModules?.SettingsManager?.settings?.AppleLanguages?.[0];
      if (locale) {
        deviceLanguage = locale.split('-')[0].toLowerCase();
      }
    } else if (Platform && Platform.OS === 'android') {
      // Android
      const locale = NativeModules?.I18nManager?.localeIdentifier;
      if (locale) {
        deviceLanguage = locale.split('-')[0].toLowerCase();
      }
    }
  } catch (error) {
    console.warn('Failed to get device language:', error);
  }

  // 标准化语言代码
  const supportedLanguages = ['zh', 'en'];
  return supportedLanguages.includes(deviceLanguage) ? deviceLanguage : 'en';
};

const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  init: () => {},
  detect: async (callback: (lng: string) => void) => {
    try {
      // 1. 首先尝试从存储读取保存的语言
      const savedLanguage = await storage.getItem(LANGUAGE_KEY);
      if (savedLanguage) {
        callback(savedLanguage);
        return;
      }

      // 2. 从设备系统语言获取
      const deviceLanguage = getDeviceLanguage();
      callback(deviceLanguage);
    } catch (error) {
      console.error('Language detection error:', error);
      callback('en');
    }
  },
  cacheUserLanguage: async (lng: string) => {
    try {
      await storage.setItem(LANGUAGE_KEY, lng);
    } catch (error) {
      console.error('Failed to cache language:', error);
    }
  },
};

export default languageDetector;

