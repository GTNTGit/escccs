/**
 * react-native-svg Web 端适配器
 * 解决 Svg 组件在 Web 端的导入问题
 */
import * as RNSvg from 'react-native-svg';

// 在 Web 端，react-native-svg 的导出结构可能不同
// 尝试多种方式获取 Svg 组件
const getSvgComponent = () => {
  // 方法1: 从命名导出获取
  if (RNSvg.Svg && typeof RNSvg.Svg === 'function') {
    return RNSvg.Svg;
  }
  
  // 方法2: 从默认导出获取
  const defaultExport = (RNSvg as any).default;
  if (defaultExport) {
    if (typeof defaultExport === 'function') {
      return defaultExport;
    }
    if (defaultExport.Svg && typeof defaultExport.Svg === 'function') {
      return defaultExport.Svg;
    }
  }
  
  // 方法3: 尝试从 elements 获取
  const elements = (RNSvg as any).elements;
  if (elements && elements.Svg && typeof elements.Svg === 'function') {
    return elements.Svg;
  }
  
  // 方法4: 如果都不行，返回整个模块（Vite 可能会处理）
  return RNSvg;
};

export const Svg = getSvgComponent();
export const Path = RNSvg.Path;
export const Circle = RNSvg.Circle;
export const Defs = RNSvg.Defs;
export const LinearGradient = RNSvg.LinearGradient;
export const Stop = RNSvg.Stop;

