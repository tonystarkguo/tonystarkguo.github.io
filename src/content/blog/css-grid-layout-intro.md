---
title: "CSS Grid 布局入门：二维布局的强大工具"
description: "学习 CSS Grid 布局的核心概念，包括网格容器、轨道、区域和响应式布局实战"
pubDate: 2026-05-11
tags: ["CSS", "Grid", "布局", "前端基础"]
category: "CSS"
---

## Flexbox 与 Grid 的区别

Flexbox 是一维布局（行或列），Grid 是二维布局（行和列同时控制）。简单说：

- **Flexbox** — 适合内容在一维方向上的排列
- **Grid** — 适合页面整体布局和多区域排列

## 基本概念

```html
<div class="grid-container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
  <div class="item">4</div>
</div>
```

```css
.grid-container {
  display: grid;
  grid-template-columns: 200px 200px 200px; /* 三列，每列 200px */
  grid-template-rows: 100px 100px;           /* 两行，每行 100px */
  gap: 1rem;                                 /* 间距 */
}
```

## 容器属性

### 1. grid-template-columns / rows

```css
/* 固定尺寸 */
.container { grid-template-columns: 200px 1fr 300px; }

/* 使用 fr 单位（分数） */
.container { grid-template-columns: 1fr 2fr 1fr; }

/* 使用 repeat() */
.container { grid-template-columns: repeat(3, 1fr); }

/* 混合使用 */
.container {
  grid-template-columns: 200px repeat(2, 1fr) auto;
  grid-template-rows: auto 1fr auto;
}

/* minmax() — 最小最大 */
.container {
  grid-template-columns: repeat(3, minmax(200px, 1fr));
}
```

### 2. gap

```css
.container {
  gap: 1rem 2rem;    /* 行间距 1rem，列间距 2rem */
  row-gap: 1rem;
  column-gap: 2rem;
}
```

### 3. grid-template-areas

```css
.container {
  grid-template-areas:
    "header  header  header"
    "sidebar main    main"
    "footer  footer  footer";
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto 1fr auto;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }
```

## 项目属性

### 1. grid-column / grid-row

```css
.item {
  grid-column: 1 / 3;  /* 从第 1 条线到第 3 条线 */
  grid-row: 1 / 2;
}

/* 简写 */
.item {
  grid-column: 1 / 3;
  grid-column: 1 / span 2;  /* 从 1 开始跨 2 列 */
  grid-column: span 2 / 4;  /* 跨 2 列，结束于 4 */
}
```

### 2. justify-self / align-self

```css
.item {
  justify-self: center;  /* 水平对齐 */
  align-self: end;       /* 垂直对齐 */
}
```

## 实战案例

### 1. 响应式图片网格

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}
```

这行代码实现了：当容器宽度不足时自动换行，每列最小 250px，最大均分剩余空间。

### 2. 经典页面布局

```css
.page {
  display: grid;
  grid-template-areas:
    "header"
    "main"
    "footer";
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header { grid-area: header; }
.main   { grid-area: main; }
.footer { grid-area: footer; }
```

### 3. 仪表盘布局

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto auto auto;
  gap: 1rem;
}

.stat-card {
  grid-column: span 1;
}

.chart {
  grid-column: span 2;
  grid-row: span 2;
}

.table {
  grid-column: span 2;
}

@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
  .stat-card, .chart, .table {
    grid-column: span 1;
  }
}
```

## 浏览器支持

CSS Grid 在所有现代浏览器中都有良好支持。可以通过 [Can I Use](https://caniuse.com/css-grid) 查看最新支持情况。

## 总结

| 场景 | 推荐方案 |
|------|----------|
| 页面整体布局 | Grid |
| 组件内部排列 | Flexbox |
| 复杂多区域布局 | Grid |
| 一维列表/导航 | Flexbox |

实际项目中，Grid 和 Flexbox 通常是配合使用的——用 Grid 做页面大框架，用 Flexbox 做组件内部排列。
