# Xcode 项目配置完整指南

## 1. 打开项目

```bash
cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
open ios/ExchangeApp.xcworkspace
```

**重要**：必须打开 `.xcworkspace` 文件，不是 `.xcodeproj`！

## 2. 配置开发者账号和签名

### 步骤：
1. 在 Xcode 左侧导航栏，点击最顶部的项目名称 "ExchangeApp"
2. 选择 "ExchangeApp" target（不是项目）
3. 点击 "Signing & Capabilities" 标签

### 配置选项：

**对于模拟器（开发测试）：**
- ✅ 勾选 "Automatically manage signing"
- Team: 选择 "None" 或你的 Apple ID
- Bundle Identifier: `com.yourcompany.ExchangeApp`（确保唯一）

**对于真机（需要开发者账号）：**
- ✅ 勾选 "Automatically manage signing"
- Team: 选择你的开发者账号
- Bundle Identifier: `com.yourcompany.ExchangeApp`（确保唯一）
- Xcode 会自动管理证书和配置文件

## 3. 配置应用信息

### 在 "General" 标签中：

- **Display Name**: `数字资产交易`（已配置）
- **Bundle Identifier**: `com.yourcompany.ExchangeApp`
- **Version**: `0.1.0`
- **Build**: `1`（每次构建时自动递增）

### 在 "Info" 标签中：

- **Bundle display name**: `数字资产交易`（已配置）
- **Bundle name**: `ExchangeApp`

## 4. 选择目标设备

### 在 Xcode 顶部工具栏：

1. 点击设备选择器（显示 "ExchangeApp > iPhone 15 Pro"）
2. 选择目标设备：
   - **模拟器**：iPhone 15 Pro, iPhone 15, iPhone 14 Pro 等
   - **真机**：你的 iPhone 设备（需要连接并信任）

## 5. 配置构建设置（可选）

### 在 "Build Settings" 标签中：

**搜索并检查以下设置：**

1. **iOS Deployment Target**:
   - 设置为 `13.4` 或更高（React Native 0.76.5 要求）

2. **Swift Language Version**:
   - 设置为 `Swift 5`

3. **Node.js 路径**（如果构建失败）:
   - 搜索 "NODE_BINARY"
   - 设置为：`/Users/jane/.nvm/versions/node/v22.20.0/bin/node`
   - 或使用环境变量：`$(NODE_BINARY)`

## 6. 运行项目

### 方法一：使用 Xcode（推荐）

1. **确保 Metro Bundler 已启动**（可选，Xcode 会自动处理）：
   ```bash
   # 在终端运行（如果命令行启动失败，Xcode 会自动启动）
   npm start
   ```

2. **在 Xcode 中**：
   - 选择目标设备
   - 点击运行按钮（▶️）或按 `Cmd + R`
   - 等待构建完成

3. **如果提示启动 Metro Bundler**：
   - 点击 "Start Metro" 按钮
   - Xcode 会自动启动 Metro bundler

### 方法二：使用命令行

```bash
# 在项目根目录
npm run ios
```

这会自动：
- 启动 Metro bundler
- 构建 iOS 应用
- 在模拟器中启动

## 7. 常见问题解决

### 问题 1: "No such module 'xxx'"

**解决方案**：
```bash
cd ios
pod install
cd ..
```

### 问题 2: "Command PhaseScriptExecution failed"

**检查 Node.js 路径**：
1. 在 Xcode 中：Build Settings → User-Defined → NODE_BINARY
2. 设置为：`/Users/jane/.nvm/versions/node/v22.20.0/bin/node`
3. 或确保 `.xcode.env.local` 文件存在且正确

### 问题 3: "Metro bundler connection failed"

**解决方案**：
1. 在 Xcode 中点击 "Start Metro" 按钮
2. 或手动启动：
   ```bash
   npm start
   ```

### 问题 4: 真机调试需要开发者账号

**解决方案**：
1. 在 Xcode 中：Preferences → Accounts
2. 添加你的 Apple ID
3. 在 Signing & Capabilities 中选择你的账号

### 问题 5: 构建失败 - "Undefined symbols"

**解决方案**：
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
# 在 Xcode 中：Product → Clean Build Folder (Cmd + Shift + K)
```

## 8. 调试配置

### 启用调试菜单：

在模拟器或真机上：
- 按 `Cmd + D`（iOS 模拟器）
- 或摇动设备（真机）

### 调试选项：

- **Reload**: 重新加载应用
- **Debug**: 打开 Chrome DevTools
- **Show Inspector**: 显示元素检查器
- **Enable Hot Reloading**: 启用热重载

### 查看日志：

在 Xcode 底部控制台查看：
- React Native 日志
- 原生代码日志
- 错误信息

## 9. 性能优化

### 在 "Build Settings" 中：

1. **Optimization Level**:
   - Debug: `None [-Onone]`
   - Release: `Fastest, Smallest [-Os]`

2. **Swift Compiler - Code Generation**:
   - Debug Information Format: `DWARF`（Debug）/ `DWARF with dSYM File`（Release）

## 10. 发布配置

### 准备发布到 App Store：

1. **选择 Release 配置**：
   - Product → Scheme → Edit Scheme
   - Run → Build Configuration → Release

2. **Archive**：
   - Product → Archive
   - 等待构建完成

3. **分发**：
   - 在 Organizer 中点击 "Distribute App"
   - 选择分发方式（App Store、Ad Hoc、Enterprise）
   - 按照向导完成签名和导出

## 11. 项目结构检查清单

运行前确保：

- ✅ `ios/ExchangeApp.xcworkspace` 存在
- ✅ `ios/Podfile` 存在且正确
- ✅ `ios/Pods/` 目录存在（运行 `pod install` 后）
- ✅ `.xcode.env.local` 配置了正确的 Node.js 路径
- ✅ `Info.plist` 中的 Bundle Display Name 正确
- ✅ `app.json` 中的 name 和 displayName 正确

## 12. 快速启动命令

```bash
# 1. 切换到正确的 Node.js 版本
nvm use 22

# 2. 安装 iOS 依赖（首次或更新后）
cd ios && pod install && cd ..

# 3. 在 Xcode 中打开项目
open ios/ExchangeApp.xcworkspace

# 4. 在 Xcode 中点击运行按钮（▶️）
```

## 13. 有用的 Xcode 快捷键

- `Cmd + R`: 运行项目
- `Cmd + B`: 构建项目
- `Cmd + .`: 停止运行
- `Cmd + Shift + K`: 清理构建文件夹
- `Cmd + D`: 打开调试菜单（在模拟器中）
- `Cmd + K`: 清理控制台
- `Cmd + 0`: 显示/隐藏左侧导航栏
- `Cmd + Option + 0`: 显示/隐藏右侧检查器

## 14. 下一步

项目成功运行后，你可以：

1. **开发功能**：
   - 修改 `src/` 目录下的代码
   - 使用热重载快速查看更改

2. **调试**：
   - 使用 React Native Debugger
   - 使用 Xcode 调试原生代码

3. **测试**：
   - 在不同设备上测试
   - 测试不同 iOS 版本

4. **优化**：
   - 性能分析
   - 内存检查
   - 网络请求监控

## 需要帮助？

如果遇到问题：
1. 检查 Xcode 控制台的错误信息
2. 查看 Metro bundler 的输出
3. 检查 Node.js 版本：`node --version`（应该是 v22.20.0）
4. 重新安装依赖：`cd ios && pod install && cd ..`

