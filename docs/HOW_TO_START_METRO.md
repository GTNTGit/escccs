# 如何启动 Metro Bundler

## 重要说明

**Xcode 中没有直接的 "Start Metro" 按钮**。需要手动启动 Metro bundler。

## 方法 1: 使用命令行启动（推荐）

### 步骤：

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
   - 终端显示 "To reload the app press 'r'"

4. **在 Xcode 中运行应用**：
   - 点击运行按钮（▶️）
   - 或按 `Cmd + R`

## 方法 2: 使用 npm run ios（自动启动）

### 步骤：

1. **在终端运行**：
   ```bash
   cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
   nvm use 22
   npm run ios
   ```

2. **这会自动**：
   - 启动 Metro bundler
   - 构建 iOS 应用
   - 在模拟器中启动应用

## 方法 3: 在 Xcode 中配置自动启动（高级）

如果你想在 Xcode 中自动启动 Metro，可以添加 Build Phase：

1. **在 Xcode 中**：
   - 点击项目名称 "ExchangeApp"（左侧导航栏最顶部）
   - 选择 "ExchangeApp" target
   - 点击 "Build Phases" 标签
   - 点击 "+" 按钮，选择 "New Run Script Phase"

2. **添加脚本**：
   ```bash
   # 检查 Metro 是否运行
   if ! lsof -ti:8081 > /dev/null; then
     echo "Starting Metro bundler..."
     cd "$SRCROOT/.."
     npm start &
   fi
   ```

3. **将脚本移到最前面**：
   - 拖拽脚本到 "Dependencies" 之前

## 方法 4: 使用 VS Code 终端

如果你使用 VS Code：

1. **打开集成终端**：
   - 按 `Ctrl + `` (反引号)
   - 或菜单：Terminal → New Terminal

2. **运行**：
   ```bash
   npm start
   ```

3. **保持终端打开**，然后在 Xcode 中运行应用

## 验证 Metro 是否运行

### 检查方法：

1. **查看终端输出**：
   - 应该看到 "Welcome to Metro!" 消息

2. **检查端口**：
   ```bash
   lsof -ti:8081
   ```
   如果返回进程 ID，说明 Metro 正在运行

3. **访问状态页面**：
   在浏览器中打开：http://localhost:8081/status
   应该看到：`{"status":"running"}`

## 常见问题

### Q: npm start 失败怎么办？

**A**: 尝试：
```bash
# 清理缓存
npm start -- --reset-cache

# 或使用 npx
npx react-native start --reset-cache
```

### Q: 端口 8081 被占用？

**A**: 
```bash
# 查找占用端口的进程
lsof -ti:8081

# 杀死进程
kill -9 $(lsof -ti:8081)

# 然后重新启动
npm start
```

### Q: 应用仍然无法连接 Metro？

**A**: 
1. 确保 Metro bundler 正在运行
2. 在模拟器中按 `Cmd + R` 重新加载
3. 检查 `Info.plist` 中 `NSAllowsLocalNetworking = true`

## 快速参考

### 启动 Metro：
```bash
cd /Users/jane/code/exchange/exchange-new/exchange-react/rn-h5
nvm use 22
npm start
```

### 停止 Metro：
在运行 Metro 的终端中按 `Ctrl + C`

### 重新加载应用：
- 在模拟器中按 `Cmd + R`
- 或在 Metro 终端中按 `r`

### 打开调试菜单：
- 在模拟器中按 `Cmd + D`
- 或摇动设备（真机）

