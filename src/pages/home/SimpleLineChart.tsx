/**
 * 简单的线性图表组件
 * 使用 View 和绝对定位替代 SVG，兼容 React Native Web
 */
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface SimpleLineChartProps {
  data: number[];
  color: string;
  width?: number;
  height?: number;
  showArea?: boolean;
  showDot?: boolean;
  style?: ViewStyle;
}

export const SimpleLineChart: React.FC<SimpleLineChartProps> = ({
  data,
  color,
  width = 160,
  height = 70,
  showArea = true,
  showDot = true,
  style,
}) => {
  if (!data || data.length < 2) {
    return <View style={[{ width, height }, style]} />;
  }

  const padding = 8;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const chartWidth = width;
  const chartHeight = height - padding * 2;

  // 计算点坐标
  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * chartWidth;
    const y = padding + ((max - value) / range) * chartHeight;
    return { x, y, value };
  });

  // 生成线条段
  const lineSegments = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    lineSegments.push({
      x: p1.x,
      y: p1.y,
      width: length,
      angle,
    });
  }

  // 生成区域填充（使用多个小矩形模拟）
  const areaRects = [];
  if (showArea) {
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const avgY = (p1.y + p2.y) / 2;
      const bottomY = height - padding;
      const rectHeight = bottomY - avgY;
      const rectWidth = (chartWidth / (data.length - 1)) * 0.8;

      areaRects.push({
        x: p1.x - rectWidth / 2,
        y: avgY,
        width: rectWidth,
        height: rectHeight,
        opacity: 0.15 - (i / points.length) * 0.1, // 渐变透明度
      });
    }
  }

  return (
    <View style={[{ width, height, position: 'relative', overflow: 'hidden' }, style]}>
      {/* 区域填充 */}
      {showArea &&
        areaRects.map((rect, i) => (
          <View
            key={`area-${i}`}
            style={[
              {
                position: 'absolute',
                left: rect.x,
                top: rect.y,
                width: rect.width,
                height: rect.height,
                backgroundColor: color,
                opacity: rect.opacity,
              },
            ]}
          />
        ))}

      {/* 线条 */}
      {lineSegments.map((segment, i) => (
        <View
          key={`line-${i}`}
          style={[
            {
              position: 'absolute',
              left: segment.x,
              top: segment.y,
              width: segment.width,
              height: 2.5,
              backgroundColor: color,
              transform: [{ rotate: `${segment.angle}deg` }],
              transformOrigin: '0 50%',
            },
          ]}
        />
      ))}

      {/* 终点圆点 */}
      {showDot && points.length > 0 && (
        <View
          style={[
            {
              position: 'absolute',
              left: points[points.length - 1].x - 3,
              top: points[points.length - 1].y - 3,
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: color,
            },
          ]}
        />
      )}
    </View>
  );
};

