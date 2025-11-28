# 版本备份：布局固定完成版本

**备份时间**: 2025-11-27 16:09:35  
**版本**: 0.1.1  
**状态**: TopBar 和 BottomTabs 固定定位完成，底部留白优化

## 主要更改

### 1. 组件标签迁移完成
- **TopBar.tsx**: 完全迁移到 React Native 组件
  - `header` → `View` (使用 SafeAreaView 处理安全区域)
  - `div` → `View`
  - `button` → `TouchableOpacity`
  - `input` → `TextInput`
  - `span` → `Text` / `View`
  - 保留所有样式和功能（VIP 边框、搜索框、图标按钮等）

- **BottomTabs.tsx**: 完全迁移到 React Native 组件
  - `nav` → `View` (使用 SafeAreaView 处理安全区域)
  - `div` → `View`
  - `button` → `TouchableOpacity`
  - `span` → `Text`
  - 跨平台路由导航支持（Web 端使用 react-router-dom，Native 端使用 React Navigation）

- **MainLayout.tsx**: 兼容 React Native
  - 使用动态导入处理跨平台路由
  - Web 端使用 `Outlet`，Native 端使用 `children`
  - 正确处理路由路径映射

### 2. 固定定位实现

#### TopBar.tsx
- **Web 端**: 使用 `position: 'fixed'` 固定在视口顶部
- **Native 端**: 使用 `position: 'absolute'` 固定在屏幕顶部
- 使用 `SafeAreaView` 处理 iOS 刘海屏等安全区域
- 添加 `zIndex: 50` 确保在最上层

#### BottomTabs.tsx
- **Web 端**: 使用 `position: 'fixed'` 固定在视口底部
- **Native 端**: 使用 `position: 'absolute'` 固定在屏幕底部
- 使用 `SafeAreaView` 处理 iOS 底部安全区域
- 添加 `zIndex: 50` 确保在最上层

### 3. 布局优化

#### MainLayout.tsx
- 使用 `View` 容器替代 `Fragment`，确保布局结构正确
- 内容区域添加 `paddingTop` 和 `paddingBottom`：
  - `paddingTop`: 60px (Web) / 56px (Native) - 为 TopBar 留出空间
  - `paddingBottom`: 60px (Web) / 56px (Native) - 为 BottomTabs 留出空间
- 避免内容被固定的头部和底部遮挡

#### HomePage.tsx
- 移除了 `paddingBottom: 80`，避免与 MainLayout 的 paddingBottom 叠加
- 保留 `paddingTop: 12` 保持顶部间距
- 优化底部留白，避免滚动到底部时留白过多

### 4. 跨平台路由处理

#### BottomTabs.tsx
- Web 端：直接导入 `react-router-dom` 的 `useLocation` 和 `useNavigate`
- Native 端：使用 `@react-navigation/native` 的 `useNavigation` 和 `useRoute`
- 实现路径与路由名称的双向映射
- 统一的导航处理函数 `handleNavigate`

## 技术栈

- React Native (跨平台)
- React Native Web (Web 支持)
- React Navigation (Native 路由)
- React Router DOM (Web 路由)
- SafeAreaView (安全区域处理)
- TypeScript

## 文件清单

### 修改的文件
1. `src/components/exchange/TopBar.tsx` - 迁移到 React Native，实现固定定位
2. `src/components/exchange/BottomTabs.tsx` - 迁移到 React Native，实现固定定位和跨平台路由
3. `src/components/layout/MainLayout.tsx` - 兼容 React Native，优化布局结构
4. `src/pages/HomePage.tsx` - 优化底部留白

### 新增的文件
1. `GIT_VERSION_MANAGEMENT.md` - Git 版本管理指南

## 回退方法

如果需要回退到此版本，需要：

1. **恢复 TopBar 固定定位**：
   ```typescript
   header: {
     position: 'absolute', // Native 端
     // Web 端通过内联样式设置为 'fixed'
   }
   ```

2. **恢复 BottomTabs 固定定位**：
   ```typescript
   nav: {
     position: 'absolute', // Native 端
     // Web 端通过内联样式设置为 'fixed'
   }
   ```

3. **恢复 MainLayout 布局**：
   ```typescript
   <View style={{ flex: 1 }}>
     {/* TopBar */}
     <View style={[
       { flex: 1 },
       showTopBar && { paddingTop: isWeb ? 60 : 56 },
       isMainPage && { paddingBottom: isWeb ? 60 : 56 },
     ]}>
       {/* Content */}
     </View>
     {/* BottomTabs */}
   </View>
   ```

4. **恢复 HomePage 样式**：
   ```typescript
   container: {
     paddingTop: 12,
     // 不设置 paddingBottom，由 MainLayout 统一处理
   }
   ```

## 已知问题

- 无

## 下一步建议

- 测试各平台（iOS、Android、Web）的固定定位效果
- 验证安全区域处理是否正确（特别是 iOS 设备）
- 检查不同屏幕尺寸下的布局表现
- 优化滚动性能（如果内容较多）

## 备注

此版本主要完成了 TopBar 和 BottomTabs 的固定定位实现，确保它们不会随内容滚动。同时优化了底部留白，提升了用户体验。所有组件都已迁移到 React Native，保持了跨平台兼容性。

