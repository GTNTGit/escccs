/**
 * Web 端 SVG transform 适配器
 * react-native-svg 的 transform.js 使用 CommonJS，但 extractTransform.js 使用 ES 模块导入
 * 这个适配器提供 ES 模块格式的导出
 */

// 简单的 transform 解析器（Web 端版本）
export function parse(transform: string | number | undefined | null): any {
  if (!transform || transform === '') {
    return null;
  }
  
  if (typeof transform === 'string') {
    // 解析 transform 字符串
    try {
      const result: any = {};
      const translateMatch = transform.match(/translate\(([^)]+)\)/);
      const rotateMatch = transform.match(/rotate\(([^)]+)\)/);
      const scaleMatch = transform.match(/scale\(([^)]+)\)/);
      
      if (translateMatch) {
        const values = translateMatch[1].split(',').map(v => parseFloat(v.trim()));
        result.translateX = values[0] || 0;
        result.translateY = values[1] || 0;
      }
      if (rotateMatch) {
        result.rotate = parseFloat(rotateMatch[1]);
      }
      if (scaleMatch) {
        const values = scaleMatch[1].split(',').map(v => parseFloat(v.trim()));
        result.scaleX = values[0] || 1;
        result.scaleY = values[1] || values[0] || 1;
      }
      
      return Object.keys(result).length > 0 ? result : null;
    } catch (e) {
      return null;
    }
  }
  
  return null;
}

// 导出 SyntaxError 类
export class SyntaxError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SyntaxError';
  }
}


