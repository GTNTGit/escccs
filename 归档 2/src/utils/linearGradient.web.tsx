/**
 * Web 端 LinearGradient 适配器
 * 使用 CSS linear-gradient 替代 react-native-linear-gradient
 */
import React from 'react';
import { View, ViewStyle } from 'react-native';

export interface LinearGradientProps {
  colors: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  locations?: number[];
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
  [key: string]: any;
}

const LinearGradient: React.FC<LinearGradientProps> = ({
  colors,
  start = { x: 0, y: 0 },
  end = { x: 0, y: 1 },
  locations,
  style,
  children,
  ...props
}) => {
  // 计算角度（从 start 到 end）
  const angle = Math.atan2(end.y - start.y, end.x - start.x) * (180 / Math.PI);
  const cssAngle = angle + 90; // CSS 角度从顶部开始

  // 构建 CSS gradient
  let gradientColors = colors;
  if (locations && locations.length === colors.length) {
    gradientColors = colors.map((color, index) => {
      const location = locations[index] * 100;
      return `${color} ${location}%`;
    });
  }

  // 在 Web 端，将所有样式合并为单个对象，避免数组索引问题
  // 使用 backgroundImage 而不是 background
  const gradientStyleObj: any = {
    backgroundImage: `linear-gradient(${cssAngle}deg, ${gradientColors.join(', ')})`,
  };

  // 处理样式合并 - 将所有样式合并为单个对象，避免数组
  let mergedStyle: any = { ...gradientStyleObj };
  
  if (style) {
    if (Array.isArray(style)) {
      // 如果是数组，将所有样式对象合并
      style.forEach(s => {
        if (s && typeof s === 'object') {
          mergedStyle = { ...mergedStyle, ...s };
        }
      });
    } else if (style && typeof style === 'object') {
      // 如果是对象，直接合并
      mergedStyle = { ...mergedStyle, ...style };
    }
  }

  return (
    <View style={mergedStyle} {...props}>
      {children}
    </View>
  );
};

export default LinearGradient;


