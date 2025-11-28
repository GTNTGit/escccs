/**
 * 迷你线性图表组件
 * 用于 MarketList 中的小图表
 */
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface MiniLineChartProps {
  data: string; // SVG path 字符串，例如 "M0,30 L10,28 L20,25..."
  color: string;
  width?: number;
  height?: number;
  style?: ViewStyle;
}

export const MiniLineChart: React.FC<MiniLineChartProps> = ({
  data,
  color,
  width = 50,
  height = 24,
  style,
}) => {
  // 解析 SVG path 数据
  // 格式: "M0,30 L10,28 L20,25..."
  const parsePath = (pathStr: string) => {
    const points: { x: number; y: number }[] = [];
    const commands = pathStr.match(/[ML]\d+,\d+/g) || [];

    commands.forEach((cmd) => {
      const match = cmd.match(/([ML])(\d+),(\d+)/);
      if (match) {
        points.push({
          x: parseInt(match[2], 10),
          y: parseInt(match[3], 10),
        });
      }
    });

    return points;
  };

  const points = parsePath(data);
  if (points.length < 2) {
    return <View style={[{ width, height }, style]} />;
  }

  // 计算缩放比例以适应容器
  const pathWidth = Math.max(...points.map((p) => p.x));
  const pathHeight = Math.max(...points.map((p) => p.y));
  const scaleX = pathWidth > 0 ? width / pathWidth : 1;
  const scaleY = pathHeight > 0 ? height / pathHeight : 1;

  // 生成线条段
  const lineSegments = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const x1 = p1.x * scaleX;
    const y1 = p1.y * scaleY;
    const x2 = p2.x * scaleX;
    const y2 = p2.y * scaleY;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    lineSegments.push({
      x: x1,
      y: y1,
      width: length,
      angle,
    });
  }

  return (
    <View style={[{ width, height, position: 'relative', overflow: 'hidden' }, style]}>
      {lineSegments.map((segment, i) => (
        <View
          key={`line-${i}`}
          style={[
            {
              position: 'absolute',
              left: segment.x,
              top: segment.y,
              width: segment.width,
              height: 1.5,
              backgroundColor: color,
              transform: [{ rotate: `${segment.angle}deg` }],
              transformOrigin: '0 50%',
            },
          ]}
        />
      ))}
    </View>
  );
};

