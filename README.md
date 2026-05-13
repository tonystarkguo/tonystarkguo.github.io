# Tony Blog

个人技术博客 — 前端开发、JavaScript、CSS、浏览器原理等技术分享。

## 技术栈

- [Astro 6](https://astro.build/) — 静态站点生成
- [TypeScript](https://www.typescriptlang.org/) — 类型安全
- [GitHub Pages](https://pages.github.com/) — 免费托管
- [GitHub Actions](https://github.com/features/actions) — 自动构建部署

## 本地开发

```bash
pnpm install      # 安装依赖
pnpm run dev      # 启动开发服务器 (http://localhost:4321)
pnpm run build    # 构建生产版本
pnpm run preview  # 预览构建结果
```

## 项目结构

```
src/
├── content/blog/     # 博客文章 (Markdown)
├── layouts/          # 页面布局
├── pages/            # 页面路由
├── components/       # 可复用组件
└── styles/           # 全局样式
public/               # 静态资源 (图片、字体等)
```

## 撰写新文章

在 `src/content/blog/` 下创建 `.md` 文件：

```markdown
---
title: "文章标题"
description: "SEO 描述"
pubDate: 2026-01-01
tags: ["JavaScript", "前端"]
category: "JavaScript"
---

正文内容...
```

## 部署

推送到 `hexo` 分支会自动触发 GitHub Actions 构建并部署到 GitHub Pages。

## License

MIT
