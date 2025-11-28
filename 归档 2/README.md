  # 数字资产交易首页设计

  This is a code bundle for 数字资产交易首页设计. The original project is available at https://www.figma.com/design/wFo7rJZHlIMXYBIUMGncmf/%E6%95%B0%E5%AD%97%E8%B5%84%E4%BA%A7%E4%BA%A4%E6%98%93%E9%A6%96%E9%A1%B5%E8%AE%BE%E8%AE%A1.

  ## 📚 项目文档

  所有项目文档已整理到 [`docs/`](./docs/) 目录下，包括：
  - [iOS 设置指南](./docs/SETUP_IOS.md) - 在 Xcode 中运行项目
  - [Xcode 配置指南](./docs/XCODE_SETUP.md) - Xcode 详细配置
  - [如何启动 Metro Bundler](./docs/HOW_TO_START_METRO.md) - Metro bundler 启动方法
  - [跨平台开发指南](./docs/CROSS_PLATFORM.md) - Web 和 Native 端开发
  - [更多文档...](./docs/README.md)

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
  ## API 插件使用

  项目已集成统一的 API 调用插件，位于 `src/utils/api.ts` 和 `src/services/api.ts`。

  ### 配置

  1. 创建 `.env` 文件（参考 `.env.example`）：
  ```
  VITE_API_BASE_URL=http://localhost:3000/api
  ```

  ### 基础用法

  ```typescript
  import request from '@/utils/api';
  import api from '@/services/api';

  // GET 请求
  const data = await request.get('/user/info');

  // POST 请求
  const result = await api.user.login({ username: 'user', password: 'pass' });

  // 文件上传
  await request.upload('/upload', file, (progress) => {
    console.log(`上传进度: ${progress}%`);
  });
  ```

  ### 功能特性

  - ✅ 自动 Token 管理
  - ✅ 请求/响应拦截器
  - ✅ 统一错误处理
  - ✅ 文件上传/下载
  - ✅ TypeScript 类型支持
  - ✅ 自动重试机制（Token 刷新）

  详细使用示例请参考 `src/utils/api.example.ts`。
  