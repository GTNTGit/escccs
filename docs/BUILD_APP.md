# 打包 App 指南

## React Native for Web vs React Native（原生）

### React Native for Web
- **用途**：在 Web 浏览器中运行 React Native 代码
- **不能直接打包成 app**：它只是让 React Native 代码在浏览器中运行
- **打包方式**：只能打包成 Web 应用（HTML/JS），不能直接生成 iOS/Android app

### React Native（原生）- ✅ 当前项目使用
- **用途**：开发真正的原生移动应用
- **可以直接打包成 app**：可以生成 iOS (.ipa) 和 Android (.apk/.aab) 应用
- **性能**：原生性能，访问设备 API

## 当前项目状态

✅ **你的项目使用的是 React Native（原生）**，可以直接打包成 app！

从 `package.json` 可以看到：
- `"react-native": "0.76.5"` - 原生 React Native
- `"main": "index.js"` - React Native 入口文件
- 已配置 iOS 和 Android 构建脚本

## 打包步骤

### iOS 打包

#### 1. 前置要求
```bash
# 需要 macOS 和 Xcode
# 安装 Xcode Command Line Tools
xcode-select --install

# 安装 CocoaPods（如果还没有）
sudo gem install cocoapods
```

#### 2. 安装 iOS 依赖
```bash
cd ios
pod install
cd ..
```

#### 3. 运行开发版本
```bash
npm run ios
```

#### 4. 打包发布版本

**方法一：使用 Xcode（推荐）**
1. 打开 `ios/项目名.xcworkspace`（注意是 .xcworkspace，不是 .xcodeproj）
2. 在 Xcode 中选择 Product → Archive
3. 等待构建完成
4. 在 Organizer 中点击 "Distribute App"
5. 选择分发方式（App Store、Ad Hoc、Enterprise 等）
6. 按照向导完成签名和导出

**方法二：命令行**
```bash
# 构建 Release 版本
cd ios
xcodebuild -workspace 项目名.xcworkspace \
  -scheme 项目名 \
  -configuration Release \
  -archivePath build/项目名.xcarchive \
  archive

# 导出 IPA
xcodebuild -exportArchive \
  -archivePath build/项目名.xcarchive \
  -exportPath build \
  -exportOptionsPlist ExportOptions.plist
```

### Android 打包

#### 1. 前置要求
```bash
# 安装 Android Studio
# 配置 ANDROID_HOME 环境变量
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

#### 2. 生成签名密钥（首次打包）
```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore \
  -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

#### 3. 配置签名（编辑 `android/gradle.properties`）
```properties
MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=my-key-alias
MYAPP_RELEASE_STORE_PASSWORD=*****
MYAPP_RELEASE_KEY_PASSWORD=*****
```

#### 4. 打包 APK
```bash
cd android
./gradlew assembleRelease
# APK 文件在: android/app/build/outputs/apk/release/app-release.apk
```

#### 5. 打包 AAB（Google Play 推荐）
```bash
cd android
./gradlew bundleRelease
# AAB 文件在: android/app/build/outputs/bundle/release/app-release.aab
```

## 使用 EAS Build（Expo Application Services）- 推荐

如果你想要更简单的打包流程，可以使用 EAS Build：

### 1. 安装 EAS CLI
```bash
npm install -g eas-cli
```

### 2. 登录 Expo
```bash
eas login
```

### 3. 配置项目
```bash
eas build:configure
```

### 4. 构建
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android

# 同时构建
eas build --platform all
```

## 项目配置检查清单

在打包前，确保以下配置正确：

### iOS (`ios/项目名/Info.plist`)
- ✅ Bundle Identifier
- ✅ Display Name
- ✅ Version 和 Build Number
- ✅ 权限配置（相机、位置等）

### Android (`android/app/build.gradle`)
- ✅ `applicationId`
- ✅ `versionCode` 和 `versionName`
- ✅ 签名配置
- ✅ 权限配置（`AndroidManifest.xml`）

### 通用配置
- ✅ App 图标
- ✅ 启动画面（Splash Screen）
- ✅ 应用名称

## 常见问题

### Q: React Native for Web 能打包成 app 吗？
**A:** 不能直接打包。需要使用 WebView 包装（如 Cordova、Capacitor），但性能不如原生。

### Q: 当前项目能打包成 app 吗？
**A:** ✅ **可以！** 你的项目使用的是 React Native（原生），可以直接打包。

### Q: 需要分别开发 iOS 和 Android 版本吗？
**A:** 不需要。React Native 是跨平台的，一套代码可以同时打包成 iOS 和 Android app。

### Q: 打包后的 app 性能如何？
**A:** React Native 编译成原生代码，性能接近原生 app，比 WebView 包装的 app 好很多。

## 下一步

1. ✅ 确保所有依赖已安装
2. ✅ 测试应用在模拟器/真机上运行正常
3. ✅ 配置应用图标和启动画面
4. ✅ 配置应用签名
5. ✅ 按照上述步骤打包

你的项目已经准备好打包成 app 了！🎉

