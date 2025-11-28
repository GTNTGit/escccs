import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import languageDetector from './utils/languageDetector';

import zhTranslation from './locales/zh.json';
import enTranslation from './locales/en.json';

i18n
  .use(languageDetector) // 自定义 React Native 语言检测器
  .use(initReactI18next) // 初始化 react-i18next
  .init({
    resources: {
      zh: {
        translation: zhTranslation,
      },
      en: {
        translation: enTranslation,
      },
    },
    lng: 'zh', // 默认语言为中文
    fallbackLng: 'en', // 如果检测不到语言，使用英文
    defaultNS: 'translation',
    debug: false,
    interpolation: {
      escapeValue: false, // React 已经转义了
    },
    compatibilityJSON: 'v3', // 兼容旧版本 JSON 格式
  });

export default i18n;

