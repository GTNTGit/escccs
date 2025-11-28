/**
 * warn-once 模块的 Web 适配器
 * 提供 ES 模块格式的默认导出
 */
const DEV = typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== "production";
const warnings = new Set();

function warnOnce(condition, ...rest) {
  if (DEV && condition) {
    const key = rest.join(" ");
    if (warnings.has(key)) {
      return;
    }
    warnings.add(key);
    console.warn(...rest);
  }
}

export default warnOnce;

