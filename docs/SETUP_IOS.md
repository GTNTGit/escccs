# 在 Xcode 中运行项目指南

## 前置要求

1. **macOS 系统**（必须）
2. **Xcode**（从 App Store 安装最新版本）
3. **Xcode Command Line Tools**
4. **CocoaPods**（iOS 依赖管理工具）
5. **Node.js**（>= 18，已安装）

## 步骤 1: 安装 CocoaPods

```bash
# 安装 CocoaPods
sudo gem install cocoapods

# 验证安装
pod --version
```

## 步骤 2: 检查 iOS 项目

项目已经包含 `ios` 目录，无需初始化。如果 `ios` 目录不存在，请按照以下步骤初始化：

### 如果 ios 目录不存在，初始化步骤：

```bash
# 在项目根目录下
cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5

# 创建一个临时目录来获取 iOS 模板
cd ..
mkdir temp-rn-init
cd temp-rn-init

# 使用相同的项目名称初始化一个新项目（仅用于获取 iOS 模板）
npx @react-native-community/cli@latest init ExchangeApp --skip-install

# 复制 iOS 目录到你的项目
cp -r ExchangeApp/ios ../rn-h5/

# 清理临时目录
cd ..
rm -rf temp-rn-init

# 回到项目目录
cd rn-h5
```

**注意**：当前项目已经包含 `ios` 目录，可以直接跳过此步骤。

## 步骤 3: 安装 iOS 依赖（必须）

```bash
# 进入 iOS 目录
cd ios

# 安装 CocoaPods 依赖
pod install

# 返回项目根目录
cd ..
```

## 步骤 4: 在 Xcode 中打开项目

```bash
# 打开 Xcode workspace（注意：必须打开 .xcworkspace，不是 .xcodeproj）
open ios/ExchangeApp.xcworkspace
```

**重要**：一定要打开 `.xcworkspace` 文件，而不是 `.xcodeproj` 文件！

## 步骤 5: 配置 Xcode 项目

1. **选择目标设备**：
   - 在 Xcode 顶部工具栏，点击设备选择器
   - 选择 "iPhone 15 Pro" 或你的真机设备
   - 如果使用真机，需要配置开发者账号

2. **配置开发者账号**（如果使用真机）：
   - 点击项目名称（左侧导航栏最顶部）
   - 选择 "Signing & Capabilities" 标签
   - 在 "Team" 下拉菜单中选择你的 Apple ID
   - Xcode 会自动管理证书和配置文件

3. **配置 Bundle Identifier**：
   - 在 "Signing & Capabilities" 中
   - 确保 Bundle Identifier 是唯一的（例如：`com.yourcompany.exchangeapp`）

## 步骤 6: 启动 Metro Bundler

在运行应用之前，需要先启动 Metro bundler（React Native 的 JavaScript 打包器）：

```bash
# 在项目根目录
npm start
```

或者在新终端窗口运行：

```bash
cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
npm start
```

## 步骤 7: 在 Xcode 中运行

1. **确保 Metro bundler 正在运行**（步骤 6）

2. **在 Xcode 中点击运行按钮**：
   - 点击左上角的 "Play" 按钮（▶️）
   - 或按快捷键 `Cmd + R`

3. **等待构建完成**：
   - 首次构建可能需要几分钟
   - Xcode 会编译原生代码并启动模拟器/真机

## 替代方法：使用命令行运行

如果你更喜欢使用命令行：

```bash
# 在项目根目录
npm run ios
```

这会自动：
- 启动 Metro bundler（如果没有运行）
- 构建 iOS 应用
- 在模拟器中启动应用

## 常见问题

### 1. "No such module 'xxx'" 错误

```bash
cd ios
pod install
cd ..
```

### 2. "Command PhaseScriptExecution failed" 错误

检查 Node.js 路径：
```bash
which node
```

在 Xcode 中设置：
- Build Settings → User-Defined → NODE_BINARY
- 设置为你的 Node.js 路径

### 3. CocoaPods 安装失败

```bash
# 更新 CocoaPods
sudo gem install cocoapods --pre

# 清理并重新安装
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

### 4. 模拟器无法启动

```bash
# 列出可用模拟器
xcrun simctl list devices

# 指定模拟器运行
npm run ios -- --simulator="iPhone 15 Pro"
```

### 5. 真机调试问题

- 确保设备已连接并信任电脑
- 在设备上：设置 → 通用 → VPN与设备管理 → 信任开发者
- 在 Xcode 中配置正确的开发者账号和证书

### 6. Metro Bundler 启动错误：`Cannot read properties of undefined (reading 'handle')`

这是一个已知的 React Native 0.76.5 版本问题。临时解决方案：

**方案 A：直接使用 Xcode 运行（推荐）**
1. 在 Xcode 中打开项目：`open ios/ExchangeApp.xcworkspace`
2. 直接点击运行按钮（▶️）
3. Xcode 会自动启动 Metro bundler

**方案 B：使用旧版本的 Metro**
```bash
# 降级到稳定版本
npm install metro@0.80.0 --save-dev
npm start
```

**方案 C：等待官方修复**
这个问题通常在 React Native 0.77+ 版本中已修复，可以考虑升级 React Native 版本。

## 项目配置检查

运行前确保以下配置正确：

1. **app.json**：
   ```json
   {
     "name": "ExchangeApp",
     "displayName": "数字资产交易"
   }
   ```

2. **package.json**：
   - `"main": "index.js"` ✅
   - `"react-native": "0.76.5"` ✅

3. **index.js**：
   - 正确注册了 App 组件 ✅

## 下一步

项目运行成功后，你可以：
- 在 Xcode 中调试原生代码
- 使用 React Native Debugger 调试 JavaScript
- 配置应用图标和启动画面
- 准备发布到 App Store

