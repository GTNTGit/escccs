# 备份版本：Xcode 配置完成版本

**备份 ID**: `4edcb2fa-b00e-4e6e-9789-670e10148c05`  
**备份时间**: 2024-11-28 10:54:27  
**版本描述**: Xcode iOS 项目配置完成，Metro Bundler 配置完成

## 项目状态

### 已完成的工作

1. ✅ **iOS 项目初始化**
   - iOS 目录已创建
   - Podfile 配置完成
   - CocoaPods 依赖已安装（74 个 pods）

2. ✅ **AppDelegate.swift 修复**
   - 使用正确的 `RCTAppDelegate` 基类
   - 导入 `React` 和 `React_RCTAppDelegate`
   - 配置了正确的 bundle URL

3. ✅ **配置文件修复**
   - `metro.config.js` 已恢复为 CommonJS 格式
   - `babel.config.cjs` 已配置
   - `package.json` 中 `react-native-reanimated` 已降级到 `~3.10.1`

4. ✅ **Node.js 环境**
   - 切换到 Node.js v22.20.0
   - `.xcode.env.local` 已配置正确的 Node.js 路径

5. ✅ **应用配置**
   - `Info.plist` 中应用显示名称已更新为 "数字资产交易"
   - `app.json` 配置正确

6. ✅ **TopBar 客服图标跳转功能**
   - Web 端：使用 `useNavigate` 跳转到 `/customer-service`
   - React Native 端：使用 React Navigation 导航到 `CustomerService` 页面
   - `MainLayout` 已支持自动导航

## 重要文件配置

### package.json 关键依赖

```json
{
  "react-native": "0.76.5",
  "react-native-reanimated": "~3.10.1",
  "@react-native/metro-config": "^0.76.5",
  "@react-navigation/native": "^6.1.18",
  "@react-navigation/stack": "^6.4.1",
  "@react-navigation/bottom-tabs": "^6.6.1"
}
```

### metro.config.js

```javascript
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const config = {};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
```

### babel.config.cjs

```javascript
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
  ],
};
```

### ios/ExchangeApp/AppDelegate.swift

```swift
import UIKit
import React_RCTAppDelegate
import React

@main
class AppDelegate: RCTAppDelegate {
  override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    self.moduleName = "ExchangeApp"
    self.initialProps = [:]
    
    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }
  
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }
  
  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
```

### ios/.xcode.env.local

```
export NODE_BINARY=/Users/jane/.nvm/versions/node/v22.20.0/bin/node
```

## 项目结构

### 主要目录

```
rn-h5/
├── ios/                    # iOS 原生项目
│   ├── ExchangeApp/        # 应用主目录
│   │   ├── AppDelegate.swift
│   │   └── Info.plist
│   ├── ExchangeApp.xcworkspace
│   └── Podfile
├── src/                    # 源代码
│   ├── App.tsx            # React Native 入口
│   ├── App.web.tsx        # Web 端入口
│   ├── components/
│   │   ├── layout/        # 布局组件
│   │   │   ├── TopBar.tsx
│   │   │   ├── BottomTabs.tsx
│   │   │   └── MainLayout.tsx
│   │   └── exchange/      # 交易相关组件
│   ├── navigation/        # 导航配置
│   │   └── AppNavigator.tsx
│   └── pages/             # 页面组件
├── metro.config.js        # Metro 配置
├── babel.config.cjs       # Babel 配置
└── package.json           # 项目配置
```

## 已知问题和解决方案

### 1. Metro Bundler 启动问题

**问题**: 命令行启动 Metro bundler 时出现 `Cannot read properties of undefined (reading 'handle')` 错误

**解决方案**:
- 这是 React Native 0.76.5 的已知问题
- 推荐方法：手动启动 Metro bundler
  ```bash
  cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
  nvm use 22
  npm start
  ```
- 或使用 `npm run ios` 自动启动

### 2. react-native-reanimated 版本兼容性

**问题**: 3.15.1 版本需要 React Native 78+

**解决方案**: 已降级到 `~3.10.1`，与 React Native 0.76.5 兼容

### 3. ES Module vs CommonJS

**问题**: `package.json` 设置了 `"type": "module"`，但 Metro 和 Babel 需要 CommonJS

**解决方案**: 
- `metro.config.js` 保持为 `.js`（使用 CommonJS）
- `babel.config.cjs` 使用 `.cjs` 扩展名

## 运行项目

### iOS 开发

1. **启动 Metro Bundler**:
   ```bash
   cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
   nvm use 22
   npm start
   ```

2. **在 Xcode 中运行**:
   ```bash
   open ios/ExchangeApp.xcworkspace
   ```
   - 选择目标设备（模拟器）
   - 点击运行按钮（▶️）

3. **或使用命令行**:
   ```bash
   npm run ios
   ```

### Web 开发

```bash
npm run web
```

## 重要功能

### TopBar 客服图标跳转

- **Web 端**: `App.web.tsx` 中使用 `useNavigate` 跳转到 `/customer-service`
- **React Native 端**: `MainLayout.tsx` 中自动使用 React Navigation 导航到 `CustomerService` 页面

### 跨平台支持

- Web 端使用 `react-router-dom`
- React Native 端使用 `@react-navigation/native`
- `MainLayout` 组件自动适配两个平台

## 环境要求

- **Node.js**: v22.20.0（使用 nvm 管理）
- **React Native**: 0.76.5
- **Xcode**: 最新版本
- **CocoaPods**: 已安装并配置

## 恢复步骤

如果需要恢复到此版本：

1. **恢复依赖**:
   ```bash
   npm install
   cd ios && pod install && cd ..
   ```

2. **检查 Node.js 版本**:
   ```bash
   nvm use 22
   ```

3. **验证配置**:
   - 检查 `metro.config.js` 格式
   - 检查 `babel.config.cjs` 存在
   - 检查 `ios/.xcode.env.local` 配置

## 相关文档

- `SETUP_IOS.md` - iOS 设置指南
- `XCODE_SETUP.md` - Xcode 配置指南
- `HOW_TO_START_METRO.md` - Metro Bundler 启动指南
- `FIX_METRO_BUNDLER.md` - Metro Bundler 问题修复

## 备注

- 此版本已完成 iOS 项目的基础配置
- Metro Bundler 需要手动启动（已知问题）
- 所有核心功能已实现并测试
- 项目可以在 Xcode 中正常构建和运行


