  import { defineConfig } from 'vite';
  import react from '@vitejs/plugin-react-swc';
  import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

  export default defineConfig({
  plugins: [
    react(),
    // 自定义插件：拦截 react-native 导入
    {
      name: 'react-native-web-alias',
      enforce: 'pre',
      resolveId(id, importer) {
        // 优先处理 codegenNativeComponent（必须在 react-native 替换之前）
        if (id === 'react-native/Libraries/Utilities/codegenNativeComponent' || 
            id.includes('react-native/Libraries/Utilities/codegenNativeComponent')) {
          return { id: path.resolve(__dirname, './src/utils/codegenNativeComponent.web.ts'), external: false };
        }
        // 处理 react-native-svg 的 transform 导入（精确匹配）
        // 当 extractTransform.js 导入 './transform' 时，id 会是完整路径
        if (id.includes('react-native-svg') && 
            (id.endsWith('/extract/transform') || 
             id.endsWith('/extract/transform.js') ||
             (id.includes('/extract/transform') && !id.includes('extractTransform')))) {
          return { id: path.resolve(__dirname, './src/utils/svgTransform.web.ts'), external: false };
        }
        // 处理相对路径导入（当 importer 是 extractTransform.js 且 id 是 './transform' 时）
        if (importer && importer.includes('extractTransform') && id === './transform') {
          return { id: path.resolve(__dirname, './src/utils/svgTransform.web.ts'), external: false };
        }
        // 处理 warn-once 模块
        if (id === 'warn-once') {
          return { id: path.resolve(__dirname, './src/utils/warnOnce.web.js'), external: false };
        }
        // 处理 react-native-linear-gradient
        if (id === 'react-native-linear-gradient') {
          return { id: path.resolve(__dirname, './src/utils/linearGradient.web.tsx'), external: false };
        }
        // 处理其他 react-native 导入
        if (id === 'react-native' || id.startsWith('react-native/')) {
          return { id: id.replace('react-native', 'react-native-web'), external: false };
        }
      },
      // 使用 load 钩子来替换模块内容
      load(id) {
        // 如果加载的是实际的 transform.js 文件，替换为我们的适配器
        if (id.includes('react-native-svg') && 
            (id.endsWith('/extract/transform.js') || 
             id.endsWith('/extract/transform') ||
             id.includes('/lib/extract/transform'))) {
          // 返回适配器的完整内容，而不是重新导入
          return `
export function parse(transform) {
  if (!transform || transform === '') {
    return null;
  }
  if (typeof transform === 'string') {
    try {
      const result = {};
      const translateMatch = transform.match(/translate\\(([^)]+)\\)/);
      const rotateMatch = transform.match(/rotate\\(([^)]+)\\)/);
      const scaleMatch = transform.match(/scale\\(([^)]+)\\)/);
      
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

export class SyntaxError extends Error {
  constructor(message) {
    super(message);
    this.name = 'SyntaxError';
  }
}
`;
        }
      },
    },
  ],
    resolve: {
    extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.jsx', '.js', '.json'],
      alias: {
      'react-native/Libraries/Utilities/codegenNativeComponent': path.resolve(__dirname, './src/utils/codegenNativeComponent.web.ts'),
      'warn-once': path.resolve(__dirname, './src/utils/warnOnce.web.js'),
      'buffer': 'buffer',
      'react-native': 'react-native-web',
      'react-native/': 'react-native-web/',
      'react-native-svg/lib/module/lib/extract/transform': path.resolve(__dirname, './src/utils/svgTransform.web.ts'),
      'react-native-svg/lib/extract/transform': path.resolve(__dirname, './src/utils/svgTransform.web.ts'),
        '@': path.resolve(__dirname, './src'),
      },
    },
  define: {
    'process.env': {},
    global: 'globalThis',
    __DEV__: JSON.stringify(true),
  },
  optimizeDeps: {
    exclude: ['react-native', 'react-native-linear-gradient', 'react-native-svg', 'warn-once'],
    include: ['react-native-web', 'buffer'],
  },
  ssr: {
    noExternal: ['react-native-web'],
  },
    build: {
      target: 'esnext',
    outDir: 'dist',
    rollupOptions: {
      input: path.resolve(__dirname, './src/index.web.tsx'),
    },
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    },
    server: {
      port: 3000,
      open: true,
    },
  });