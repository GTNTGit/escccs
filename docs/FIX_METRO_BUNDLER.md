# 修复 Metro Bundler 连接问题

## 错误信息
```
No script URL provided. Make sure the packager is running or you have embedded a JS bundle in your application bundle.
```

## 解决方案

### 方案 1: 手动启动 Metro Bundler（推荐）

**重要**：Xcode 中没有直接的 "Start Metro" 按钮，需要手动启动。

1. **打开新的终端窗口**（保持 Xcode 打开）

2. **运行以下命令**：
   ```bash
   cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
   nvm use 22
   npm start
   ```

3. **等待 Metro 启动**：
   - 看到 "Welcome to Metro!" 消息
   - 看到 "Metro waiting on..." 消息

4. **在 Xcode 中运行应用**：
   - 点击运行按钮（▶️）
   - 或按 `Cmd + R`

### 方案 2: 手动启动 Metro Bundler

由于命令行启动 Metro 有已知问题，可以尝试：

1. **在新终端窗口运行**：
   ```bash
   cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
   nvm use 22
   npx react-native start --reset-cache
   ```

2. **或者使用 yarn**（如果安装了）：
   ```bash
   yarn start
   ```

3. **等待 Metro 启动成功**：
   - 看到 "Welcome to Metro!" 消息
   - 看到 "Metro waiting on..." 消息

4. **然后在 Xcode 中运行应用**

### 方案 3: 检查网络配置

确保模拟器可以访问 localhost：

1. **检查 Info.plist**：
   - 已配置 `NSAllowsLocalNetworking = true` ✅

2. **检查端口**：
   ```bash
   # 检查 8081 端口是否被占用
   lsof -ti:8081
   ```

3. **如果端口被占用**：
   ```bash
   # 杀死占用端口的进程
   kill -9 $(lsof -ti:8081)
   # 然后重新启动 Metro
   npm start
   ```

### 方案 4: 使用不同的端口

如果 8081 端口有问题，可以：

1. **修改启动命令**：
   ```bash
   npm start -- --port 8082
   ```

2. **修改 AppDelegate.swift**（临时方案）：
   ```swift
   override func bundleURL() -> URL? {
   #if DEBUG
     // 使用自定义端口
     let url = RCTBundleURLProvider.sharedSettings()
     url.jsBundleURL(forBundleRoot: "index", packagerHost: "localhost", enableDev: true, enableMinification: false)
   #else
     Bundle.main.url(forResource: "main", withExtension: "jsbundle")
   #endif
   }
   ```

### 方案 5: 检查防火墙和网络设置

1. **确保本地网络访问未被阻止**
2. **检查 macOS 防火墙设置**
3. **确保模拟器可以访问 localhost**

## 快速检查清单

运行前确保：

- [ ] Node.js 版本正确（v22.20.0）
- [ ] 在项目根目录运行命令
- [ ] Metro bundler 正在运行（端口 8081）
- [ ] Xcode 项目配置正确
- [ ] Info.plist 中 `NSAllowsLocalNetworking = true`

## 常见问题

### Q: Metro bundler 启动失败
**A**: 这是 React Native 0.76.5 的已知问题。使用 Xcode 的 "Start Metro" 按钮是最可靠的方法。

### Q: 应用显示红色错误屏幕
**A**: 
1. 确保 Metro bundler 正在运行
2. 在模拟器中按 `Cmd + R` 重新加载
3. 或摇动设备打开调试菜单，选择 "Reload"

### Q: 无法连接到 Metro bundler
**A**: 
1. 检查 `NSAllowsLocalNetworking` 配置
2. 确保模拟器和 Metro bundler 在同一网络
3. 尝试重启模拟器

## 调试步骤

1. **检查 Metro bundler 状态**：
   ```bash
   curl http://localhost:8081/status
   ```
   应该返回 `{"status":"running"}`

2. **检查 bundle URL**：
   在 Xcode 控制台查看 `bundleURL()` 返回的 URL

3. **查看详细日志**：
   在 Xcode 中查看控制台输出，查找错误信息

## 如果所有方法都失败

可以尝试使用 Release 模式（需要先构建 bundle）：

```bash
# 构建 JS bundle
npx react-native bundle --platform ios --dev false --entry-file index.js --bundle-output ios/main.jsbundle --assets-dest ios/

# 然后在 Xcode 中切换到 Release 配置运行
```

但这会失去热重载功能，只适合测试构建流程。

