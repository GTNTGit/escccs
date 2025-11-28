# 跨平台开发指南

本项目已实现一套代码兼容 **App（iOS/Android）** 和 **Web** 端。

## 架构设计

### 核心思路
- ✅ 使用 **React Native** 作为基础框架
- ✅ 通过 **React Native Web** 在 Web 端运行
- ✅ 使用平台检测和适配层处理平台差异
- ✅ 共享业务逻辑和 UI 组件

## 平台检测

### 使用平台工具 (`src/utils/platform.ts`)

```typescript
import { isWeb, isNative, isIOS, isAndroid, platformSelect } from './utils/platform';

// 判断平台
if (isWeb) {
  // Web 特定代码
}

if (isNative) {
  // Native 特定代码
}

// 平台特定样式
const style = platformSelect({
  web: { width: '100vw' },
  ios: { paddingTop: 20 },
  android: { paddingTop: 10 },
  default: { paddingTop: 0 },
});
```

## 存储适配

### 跨平台存储 (`src/utils/storage.ts`)

自动适配 Web 和 Native：

```typescript
import { storage } from './utils/storage';

// 使用统一的 API，自动适配平台
await storage.setItem('key', 'value');
const value = await storage.getItem('key');
await storage.removeItem('key');
```

- **Web**: 使用 `localStorage`
- **Native**: 使用 `AsyncStorage`

## API 工具

### 已适配跨平台 (`src/utils/api.ts`)

- ✅ Token 管理使用跨平台存储
- ✅ Web 环境自动跳转登录页
- ✅ Native 环境通过导航处理
- ✅ 文件上传/下载适配不同平台

## 路由系统

### 双路由系统

**Native 端** (`src/navigation/AppNavigator.tsx`)
- 使用 `@react-navigation/native`
- Stack Navigator + Bottom Tabs

**Web 端** (`src/App.web.tsx`)
- 使用 `react-router-dom`
- 保持与 Native 相同的路由结构

## 入口文件

### 平台特定入口

- **Native**: `index.js` → `App.tsx`
- **Web**: `src/index.web.tsx` → `App.web.tsx`

## 运行项目

### Native（iOS/Android）

```bash
# iOS
npm run ios

# Android
npm run android

# 启动 Metro bundler
npm start
```

### Web

```bash
# 开发模式
npm run web

# 构建生产版本
npm run web:build
```

## 文件结构

```
src/
├── App.tsx              # Native 入口
├── App.web.tsx          # Web 入口
├── index.web.tsx        # Web 入口文件
├── utils/
│   ├── platform.ts     # 平台检测工具
│   ├── storage.ts      # 跨平台存储
│   └── api.ts          # 跨平台 API（已适配）
├── navigation/
│   └── AppNavigator.tsx # Native 导航
└── routes.tsx          # 路由配置（共享）
```

## 平台差异处理

### 1. 组件差异

某些组件在不同平台需要不同实现：

```typescript
import { isWeb } from './utils/platform';
import { View } from 'react-native';

// Web 可能需要特殊处理
if (isWeb) {
  // Web 特定逻辑
}
```

### 2. 样式差异

```typescript
import { platformSelect } from './utils/platform';

const styles = StyleSheet.create({
  container: {
    ...platformSelect({
      web: { minHeight: '100vh' },
      default: { flex: 1 },
    }),
  },
});
```

### 3. API 差异

```typescript
import { isWeb } from './utils/platform';

// 文件选择
if (isWeb) {
  // 使用 <input type="file">
} else {
  // 使用 react-native-image-picker
}
```

## 打包

### Native App

按照 `BUILD_APP.md` 中的步骤打包 iOS/Android app。

### Web

```bash
# 构建 Web 版本
npm run web:build

# 输出到 dist/ 目录
# 可以部署到任何静态服务器
```

## 最佳实践

1. **优先使用跨平台组件**
   - 使用 React Native 组件（View, Text, TouchableOpacity 等）
   - 这些组件在 Web 端会自动转换为 HTML

2. **平台特定代码隔离**
   - 使用 `.web.tsx` 和 `.native.tsx` 文件扩展名
   - 或使用 `platformSelect` 在运行时选择

3. **测试多端**
   - 确保在 iOS、Android 和 Web 上都测试
   - 注意样式在不同平台的差异

4. **性能优化**
   - Web 端注意包大小
   - Native 端注意内存使用

## 已知限制

1. **某些 Native 模块在 Web 不可用**
   - 需要使用平台检测或提供 Web 替代方案

2. **样式差异**
   - Web 支持更多 CSS 特性
   - Native 样式系统较简单

3. **导航差异**
   - Web 使用 URL 路由
   - Native 使用堆栈导航

## 下一步

1. ✅ 平台检测工具已创建
2. ✅ 存储适配层已创建
3. ✅ API 工具已适配
4. ⏳ 完善 Web 端路由配置
5. ⏳ 测试多端运行
6. ⏳ 优化打包配置

现在你可以用一套代码同时支持 App 和 Web 了！🎉

