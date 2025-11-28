# React Native 迁移指南

本项目已从 React Web 迁移到 React Native，保持了原有的 UI 样式和功能。

## 主要变更

### 1. 依赖更新

- ✅ 已安装 React Native 核心依赖
- ✅ 已安装 React Navigation 用于路由
- ✅ 已安装 AsyncStorage 用于本地存储
- ✅ 已安装 React Native 相关 UI 库

### 2. API 工具适配 (`src/utils/api.ts`)

**变更：**
- `localStorage` → `AsyncStorage` (异步 API)
- `window.location.href` → 移除（使用 React Navigation）
- `FormData` 和 `File` → React Native 文件上传格式
- `Blob` 下载 → React Native 文件系统

**使用方式：**
```typescript
import request, { tokenManager } from './utils/api';

// Token 管理（现在是异步的）
await tokenManager.setToken('token');
const token = await tokenManager.getToken();
await tokenManager.clearTokens();
```

### 3. 路由系统 (`src/navigation/AppNavigator.tsx`)

**变更：**
- `react-router-dom` → `@react-navigation/native`
- `BrowserRouter` → `NavigationContainer`
- `Routes/Route` → `Stack.Navigator` 和 `Tab.Navigator`
- `useNavigate()` → `navigation.navigate()`

**使用方式：**
```typescript
import { useNavigation } from '@react-navigation/native';

function MyComponent() {
  const navigation = useNavigation();
  navigation.navigate('Detail', { symbol: 'BTC/USDT' });
}
```

### 4. 样式系统 (`src/utils/rn-styles.ts`)

**变更：**
- CSS/Tailwind → `StyleSheet.create()`
- `className` → `style` prop
- CSS 渐变 → `react-native-linear-gradient`
- `div` → `View`
- `button` → `TouchableOpacity`
- `img` → `Image`

**使用方式：**
```typescript
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from './utils/rn-styles';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
    padding: spacing.md,
  },
});
```

### 5. 组件适配器 (`src/components/rn/RNComponents.tsx`)

提供了与 Web 组件类似的 API：
- `Button` - 按钮组件
- `Card` - 卡片组件
- `Input` - 输入框组件
- `RNModal` - 模态框组件
- `GradientView` - 渐变视图

### 6. i18n 配置 (`src/i18n.ts`)

**变更：**
- `i18next-browser-languagedetector` → `i18next-react-native-language-detector`
- `localStorage` 缓存 → AsyncStorage 缓存

### 7. 入口文件

**变更：**
- `main.tsx` (Web) → `index.js` (React Native)
- `createRoot` → `AppRegistry.registerComponent`

## 需要手动迁移的组件

以下组件需要将 Web 元素替换为 React Native 组件：

### HTML 元素替换

| Web | React Native |
|-----|--------------|
| `<div>` | `<View>` |
| `<span>` | `<Text>` |
| `<button>` | `<TouchableOpacity>` 或 `<Pressable>` |
| `<img>` | `<Image>` |
| `<input>` | `<TextInput>` |
| `<a>` | `<TouchableOpacity>` + `navigation.navigate()` |
| `<ul>/<li>` | `<View>` + `<Text>` |
| `<select>` | `<Picker>` 或第三方组件 |

### 样式属性替换

| Web CSS | React Native |
|---------|--------------|
| `display: flex` | `flexDirection: 'row'` 或 `'column'` |
| `flex: 1` | `flex: 1` |
| `margin: 10px` | `margin: 10` |
| `padding: 10px` | `padding: 10` |
| `border-radius: 8px` | `borderRadius: 8` |
| `background-color` | `backgroundColor` |
| `color` | `color` (仅用于 Text) |
| `font-size` | `fontSize` |
| `font-weight` | `fontWeight` |
| `text-align` | `textAlign` |

### 事件处理

| Web | React Native |
|-----|--------------|
| `onClick` | `onPress` |
| `onChange` | `onChangeText` (TextInput) |
| `onSubmit` | `onSubmitEditing` (TextInput) |

## 运行项目

```bash
# 安装依赖
npm install

# iOS
npm run ios

# Android
npm run android

# 启动 Metro bundler
npm start
```

## 注意事项

1. **异步存储**：所有 AsyncStorage 操作都是异步的，需要使用 `await`
2. **导航**：使用 React Navigation 进行页面跳转，而不是 `window.location`
3. **样式**：使用 StyleSheet 而不是 CSS 类
4. **图片**：使用 `require()` 或 URI 字符串，而不是 `import`
5. **字体**：需要单独配置字体文件
6. **图标**：使用 `react-native-vector-icons` 或 SVG

## 下一步工作

1. 逐步迁移各个页面组件
2. 替换所有 Web 元素为 React Native 组件
3. 更新样式为 StyleSheet
4. 测试所有功能
5. 优化性能和用户体验

