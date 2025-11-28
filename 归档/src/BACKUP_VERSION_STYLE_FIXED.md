# 版本备份：样式调整完成版本

**备份时间**: 2025-11-27 15:19:44  
**版本**: 0.1.0  
**状态**: 样式已调整，与 React 版本 UI 对齐

## 主要更改

### 1. 统一内边距系统
- 所有组件的 `paddingHorizontal` 统一为 `16px`（对应 Tailwind 的 `px-4`）
- 移除了 HomePage 容器的 `paddingHorizontal`，避免双重内边距
- 各组件自行控制内边距，保持一致性

### 2. 组件样式调整

#### HomePage (`src/pages/HomePage.tsx`)
- 移除 `paddingHorizontal: 16`（由组件自己控制）
- 保留 `paddingTop: 12`（对应 `pt-3`）
- 保留 `paddingBottom: 80`（为底部导航栏留出空间）
- 移除 `gap: 12`（由组件自己控制间距）

#### AssetCard (`src/components/exchange/AssetCard.tsx`)
- `paddingHorizontal: 12` → `16`

#### QuickLinks (`src/components/exchange/QuickLinks.tsx`)
- `paddingHorizontal: 12` → `16`

#### PromoCards (`src/components/exchange/PromoCards.tsx`)
- `paddingHorizontal: 12` → `16`

#### AnnouncementBar (`src/components/exchange/AnnouncementBar.tsx`)
- **完全重构**：从 HTML 标签转换为 React Native 组件
- 使用 `View`, `Text`, `TouchableOpacity` 替代 `div`, `button`
- 添加 `StyleSheet.create` 样式系统
- `paddingHorizontal: 16`（与 HomePage 统一）

#### MarketList (`src/components/exchange/MarketList.tsx`)
- `tabsContainer.paddingHorizontal: 12` → `16`
- `tableHeader` 和 `listContainer` 已为 `16`（无需更改）

## 技术栈

- React Native (跨平台)
- React Native Web (Web 支持)
- React Navigation (路由)
- Vite (Web 构建工具)
- TypeScript

## 文件清单

### 修改的文件
1. `src/pages/HomePage.tsx` - 移除容器内边距
2. `src/components/exchange/AssetCard.tsx` - 统一内边距
3. `src/components/exchange/QuickLinks.tsx` - 统一内边距
4. `src/components/exchange/PromoCards.tsx` - 统一内边距
5. `src/components/exchange/AnnouncementBar.tsx` - 重构为 React Native 组件
6. `src/components/exchange/MarketList.tsx` - 统一内边距

## 回退方法

如果需要回退到此版本，需要：

1. **恢复 HomePage 样式**：
   ```typescript
   container: {
     paddingTop: 12,
     paddingBottom: 80,
     gap: 0,
   }
   ```

2. **恢复组件内边距**：
   - 所有组件的 `paddingHorizontal` 应为 `16`

3. **恢复 AnnouncementBar**：
   - 确保使用 React Native 组件（`View`, `Text`, `TouchableOpacity`）
   - 使用 `StyleSheet.create` 样式系统

## 已知问题

- 无

## 下一步建议

- 测试各平台（iOS、Android、Web）的显示效果
- 验证滚动和布局在不同屏幕尺寸下的表现
- 检查底部导航栏遮挡问题是否已解决

## 备注

此版本主要解决了样式边距与原始 React 版本不一致的问题，通过统一内边距系统，确保 UI 在不同平台上的表现一致。

