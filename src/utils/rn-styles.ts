import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';

/**
 * React Native 样式工具
 * 用于将 Web 样式转换为 React Native 样式
 */

// 样式类型
type Style = ViewStyle | TextStyle | ImageStyle;

/**
 * 创建样式表
 */
export const createStyles = <T extends Record<string, Style>>(styles: T): T => {
  return StyleSheet.create(styles);
};

/**
 * 颜色工具
 */
export const colors = {
  // 主题色
  primary: '#22C55E',
  primaryDark: '#16A34A',
  primaryLight: '#4ADE80',
  
  // 状态色
  success: '#16A34A',
  danger: '#ef4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // 中性色
  white: '#ffffff',
  black: '#000000',
  gray50: '#f9fafb',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray300: '#d1d5db',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray600: '#4b5563',
  gray700: '#374151',
  gray800: '#1f2937',
  gray900: '#111827',
  
  // 背景色
  bgLight: '#ffffff',
  bgDark: '#1a1d29',
  cardBgLight: '#ffffff',
  cardBgDark: '#252938',
  
  // 边框色
  borderLight: 'rgba(0, 0, 0, 0.08)',
  borderDark: 'rgba(255, 255, 255, 0.12)',
  
  // 文本色
  textLight: '#1a1a1a',
  textDark: '#ffffff',
  textSecondaryLight: '#6b7280',
  textSecondaryDark: '#9ca3af',
};

/**
 * 间距工具
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

/**
 * 圆角工具
 */
export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

/**
 * 阴影工具 (iOS)
 */
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2, // Android
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};

/**
 * 常用样式组合
 */
export const commonStyles = createStyles({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  card: {
    backgroundColor: colors.cardBgLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.sm,
  },
  button: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    color: colors.textLight,
  },
});

/**
 * 响应式工具 (基于屏幕尺寸)
 */
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const screen = {
  width,
  height,
  isSmall: width < 375,
  isMedium: width >= 375 && width < 768,
  isLarge: width >= 768,
};

/**
 * 渐变工具 (需要 react-native-linear-gradient)
 */
export const gradients = {
  primary: ['#4ADE80', '#22C55E'],
  gold: ['#F59E0B', '#D97706'],
  tiffany: ['#5FD4D0', '#0ABAB5'],
};
