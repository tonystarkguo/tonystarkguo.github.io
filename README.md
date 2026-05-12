# Tony Blog

一个基于 Hugo Blox Builder 的现代化个人技术博客。

## 🎨 预览

![预览截图](https://via.placeholder.com/800x400?text=Tony+Blog+Preview)

## ✨ 技术栈

| 项目 | 版本 | 说明 |
|------|------|------|
| **Hugo** | 0.161+ | 静态站点生成器 |
| **Hugo Blox Builder** | Latest | 现代化主题框架 |
| **TailwindCSS** | 4.x | CSS 框架 |
| **Markdown** | - | 内容编写格式 |

## 🚀 功能特性

- ✅ **响应式设计** - 完美适配各种设备
- ✅ **深色/浅色主题** - 一键切换
- ✅ **代码高亮** - 支持多种语言
- ✅ **文章搜索** - 全站搜索功能
- ✅ **社交链接** - 集成主流社交平台
- ✅ **RSS 订阅** - 支持内容订阅
- ✅ **数学公式** - MathJax 支持（可选）
- ✅ **图表支持** - Mermaid 图表（可选）

## 📖 快速开始

### 环境要求

- Hugo 版本 >= 0.161.0
- Node.js >= 22
- Go >= 1.19

### 安装依赖

```bash
# 安装 Hugo（macOS）
brew install hugo

# 安装 Node.js
brew install node

# 安装 Go
brew install go

# 安装 TailwindCSS CLI
npm install -g tailwindcss @tailwindcss/cli
```

### 克隆项目

```bash
git clone https://github.com/tonystarkguo/tonystarkguo.github.io.git
cd tonystarkguo.github.io

# 安装依赖
npm install
```

### 本地开发

```bash
# 启动开发服务器
hugo server

# 访问网站
open http://localhost:1313
```

### 构建生产版本

```bash
hugo
```

构建产物将输出到 `public/` 目录。

### 部署到 GitHub Pages

```bash
# 构建生产版本
hugo

# 推送到 gh-pages 分支
git subtree push --prefix public origin gh-pages
```

## 📁 项目结构

```
tonystarkguo.github.io/
├── config/
│   └── _default/
│       ├── hugo.yaml       # Hugo 配置
│       ├── params.yaml     # 主题参数
│       ├── menus.yaml      # 导航菜单
│       ├── module.yaml     # 模块配置
│       └── languages.yaml  # 语言配置
├── content/
│   ├── posts/              # 博客文章
│   └── about/              # 关于页面
├── static/                 # 静态资源
├── themes/
│   └── hugo-blox-builder/  # Hugo Blox 主题
├── go.mod                  # Go 模块配置
└── package.json            # npm 依赖
```

## ✍️ 创建内容

### 创建新文章

```bash
hugo new posts/your-post-title.md
```

### 文章 Front Matter 说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `title` | string | 文章标题 |
| `date` | datetime | 创建日期 |
| `tags` | array | 标签列表 |
| `categories` | array | 分类列表 |
| `draft` | bool | 是否草稿 |

## 🎨 主题配置

主要配置文件位于 `config/_default/params.yaml`：

```yaml
hugoblox:
  identity:
    name: "Tony"
    tagline: "Always Creative."
  
  theme:
    mode: system
    colors:
      primary: "indigo"
```

## 🛠️ 常用命令

```bash
# 启动开发服务器
hugo server

# 构建生产版本
hugo

# 更新模块
hugo mod tidy

# 创建新文章
hugo new posts/new-post.md
```

## 📄 许可证

本项目采用 CC BY-NC-SA 4.0 许可证。

---

**Always Creative.** ✨
