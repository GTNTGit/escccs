# Metro Bundler 启动问题 - 临时解决方案

## 问题描述

启动 Metro bundler 时出现错误：
```
Cannot read properties of undefined (reading 'handle').
TypeError: Cannot read properties of undefined (reading 'handle')
```

这是 **React Native 0.76.5 的已知 bug**，影响命令行启动 Metro bundler。

## ✅ 推荐解决方案：使用 Xcode 自动启动

**最可靠的方法**：直接在 Xcode 中运行项目，Xcode 会自动处理 Metro bundler 的启动。

### 步骤：

1. **在 Xcode 中打开项目**：
   ```bash
   open ios/ExchangeApp.xcworkspace
   ```

2. **选择目标设备**（模拟器）

3. **直接点击运行按钮（▶️）**

4. **如果出现错误提示**：
   - Xcode 可能会显示一个对话框
   - 或者应用会显示红色错误屏幕
   - **在模拟器中按 `Cmd + R` 重新加载**
   - Xcode 通常会自动启动 Metro bundler

5. **检查 Xcode 控制台**：
   - 查看是否有 Metro bundler 自动启动的消息
   - 应用应该能够正常加载

## 方案 2: 使用 npx 直接启动（有时有效）

```bash
cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
nvm use 22
npx react-native start --reset-cache
```

## 方案 3: 降级 React Native CLI（不推荐）

如果必须使用命令行启动，可以尝试：

```bash
npm install -g react-native@0.76.5
npx react-native start
```

但这不是推荐方案，因为可能影响其他功能。

## 方案 4: 使用 Expo CLI（如果适用）

如果你的项目支持 Expo：

```bash
npx expo start
```

## 方案 5: 手动启动 Metro（绕过 CLI）

如果以上方法都不行，可以尝试直接使用 Metro：

```bash
cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
nvm use 22
node node_modules/metro/src/index.js --config metro.config.js
```

## 验证 Metro 是否运行

### 方法 1: 检查端口
```bash
lsof -ti:8081
```
如果返回进程 ID，说明 Metro 正在运行。

### 方法 2: 访问状态页面
在浏览器中打开：http://localhost:8081/status

应该看到：`{"status":"running"}`

### 方法 3: 查看终端输出
如果 Metro 正常运行，会看到：
- "Welcome to Metro!"
- "Metro waiting on..."

## 在 Xcode 中运行的最佳实践

1. **先启动 Xcode 项目**：
   ```bash
   open ios/ExchangeApp.xcworkspace
   ```

2. **直接运行**（不要先启动 Metro）：
   - 点击运行按钮（▶️）
   - Xcode 会自动处理 Metro bundler

3. **如果应用显示错误**：
   - 在模拟器中按 `Cmd + R` 重新加载
   - 或摇动设备打开调试菜单，选择 "Reload"

4. **检查 Xcode 控制台**：
   - 查看是否有 Metro 相关的日志
   - 查看应用加载状态

## 为什么推荐使用 Xcode？

1. **自动处理**：Xcode 会自动启动和管理 Metro bundler
2. **更稳定**：避免了命令行启动的已知 bug
3. **集成更好**：与 iOS 开发流程无缝集成
4. **错误提示更清晰**：Xcode 会显示更详细的错误信息

## 长期解决方案

这个问题在 React Native 0.77+ 版本中已修复。如果问题持续存在，可以考虑：

1. **等待官方修复**：关注 React Native 更新
2. **升级 React Native**：升级到 0.77+ 版本（需要测试兼容性）
3. **使用稳定版本**：降级到更稳定的 React Native 版本（如 0.74.x）

## 相关文档

- [如何启动 Metro Bundler](./HOW_TO_START_METRO.md)
- [iOS 设置指南](./SETUP_IOS.md)
- [Xcode 配置指南](./XCODE_SETUP.md)

