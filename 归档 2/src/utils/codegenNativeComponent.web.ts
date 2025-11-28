/**
 * Web 端 codegenNativeComponent 适配器
 * 在 Web 端，这个函数不需要做任何事情，返回一个空对象即可
 */
export default function codegenNativeComponent(componentName: string, options?: any) {
  // 在 Web 端，codegenNativeComponent 不需要实际功能
  // 返回一个空对象作为占位符
  return {} as any;
}


