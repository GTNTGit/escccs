# Git 版本管理指南

## 当前版本

- **标签**: `v0.1.0-style-fixed`
- **提交**: `95136a5`
- **描述**: 样式调整完成版本 - 统一内边距系统，与React版本UI对齐

## 常用 Git 命令

### 查看版本历史

```bash
# 查看提交历史
git log --oneline

# 查看带标签的历史
git log --oneline --decorate

# 查看所有标签
git tag -l

# 查看特定标签的详细信息
git show v0.1.0-style-fixed
```

### 回退到特定版本

```bash
# 回退到标签版本（只读，用于查看）
git checkout v0.1.0-style-fixed

# 回退到标签版本并创建新分支（推荐）
git checkout -b restore-v0.1.0-style-fixed v0.1.0-style-fixed

# 回退到主分支
git checkout main
```

### 创建新版本标签

```bash
# 创建带注释的标签
git tag -a v0.1.1 -m "版本描述"

# 创建轻量级标签
git tag v0.1.1

# 推送标签到远程（如果有远程仓库）
git push origin v0.1.1
```

### 创建新版本提交

```bash
# 1. 查看当前状态
git status

# 2. 添加更改的文件
git add .

# 或添加特定文件
git add src/pages/HomePage.tsx

# 3. 提交更改
git commit -m "feat: 功能描述

详细说明：
- 更改1
- 更改2"

# 4. 创建版本标签
git tag -a v0.1.1 -m "版本: 新功能 (日期)"
```

### 比较版本差异

```bash
# 比较两个标签之间的差异
git diff v0.1.0-style-fixed HEAD

# 比较特定文件的差异
git diff v0.1.0-style-fixed HEAD -- src/pages/HomePage.tsx

# 查看某个文件的更改历史
git log --follow -- src/pages/HomePage.tsx
```

### 分支管理

```bash
# 创建新分支
git checkout -b feature/new-feature

# 查看所有分支
git branch -a

# 切换分支
git checkout main

# 合并分支
git checkout main
git merge feature/new-feature

# 删除分支
git branch -d feature/new-feature
```

## 版本命名规范

建议使用语义化版本号：
- `v0.1.0` - 初始版本
- `v0.1.1` - 补丁版本（bug修复）
- `v0.2.0` - 次要版本（新功能）
- `v1.0.0` - 主要版本（重大更改）

标签命名格式：
- `v{版本号}-{描述}`，例如：`v0.1.0-style-fixed`

## 提交信息规范

使用约定式提交格式：

```
<type>(<scope>): <subject>

<body>

<footer>
```

类型（type）：
- `feat`: 新功能
- `fix`: 修复bug
- `docs`: 文档更改
- `style`: 代码格式（不影响代码运行）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

示例：
```
feat(HomePage): 统一内边距系统

- 统一所有组件的 paddingHorizontal 为 16px
- 移除 HomePage 容器的 paddingHorizontal
- 与原始 React 版本的 UI 对齐
```

## 备份策略

1. **本地备份**: 使用 git 标签和分支
2. **远程备份**: 推送到远程仓库（GitHub/GitLab等）
3. **文档备份**: 在 `src/BACKUP_VERSION_*.md` 中记录重要版本

## 当前版本信息

- **版本标签**: `v0.1.0-style-fixed`
- **提交哈希**: `95136a5`
- **创建时间**: 2025-11-27
- **主要特性**:
  - 统一内边距系统 (16px)
  - React Native 组件迁移完成
  - 跨平台支持 (iOS/Android/Web)
  - 样式与原始 React 版本对齐

## 快速回退

如果需要快速回退到当前版本：

```bash
# 查看所有更改
git status

# 丢弃所有未提交的更改
git reset --hard HEAD

# 或回退到特定标签
git reset --hard v0.1.0-style-fixed
```

**注意**: `git reset --hard` 会永久删除未提交的更改，请谨慎使用！

## 远程仓库（可选）

如果需要推送到远程仓库：

```bash
# 添加远程仓库
git remote add origin <repository-url>

# 推送代码
git push -u origin main

# 推送所有标签
git push origin --tags
```

