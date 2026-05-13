---
title: "CSS Flexbox 布局完全指南：从基础到实战"
description: "全面讲解 CSS Flexbox 布局模型，包括容器属性、项目属性以及常见的居中、自适应布局实战案例"
pubDate: 2026-05-13
tags: ["CSS", "Flexbox", "布局", "前端基础"]
category: "CSS"
---

## 为什么需要 Flexbox

在 Flexbox 出现之前，CSS 布局主要依赖 `float`、`inline-block` 和 `position`。这些方式在处理复杂布局时常常需要 hack，比如清除浮动、处理空白间隙等。

Flexbox（Flexible Box Layout）是 CSS3 引入的一维布局模型，专门用于在**单个方向**上高效地排列和对齐元素。

## 基本概念

Flexbox 由两个核心部分组成：

- **容器（Flex Container）**：设置了 `display: flex` 的元素
- **项目（Flex Items）**：容器的直接子元素

```html
<div class="container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
```

```css
.container {
  display: flex;
}
```

## 容器属性

### 1. flex-direction — 主轴方向

控制项目的排列方向：

```css
.row { flex-direction: row; }           /* 默认：从左到右 */
.row-reverse { flex-direction: row-reverse; } /* 从右到左 */
.column { flex-direction: column; }     /* 从上到下 */
.column-reverse { flex-direction: column-reverse; } /* 从下到上 */
```

### 2. justify-content — 主轴对齐

```css
.start    { justify-content: flex-start; }    /* 默认：靠左 */
.center   { justify-content: center; }        /* 居中 */
.end      { justify-content: flex-end; }      /* 靠右 */
.space-between { justify-content: space-between; } /* 两端对齐 */
.space-around  { justify-content: space-around; }  /* 等间距 */
.space-evenly  { justify-content: space-evenly; }  /* 完全等间距 */
```

### 3. align-items — 交叉轴对齐

```css
.stretch  { align-items: stretch; }   /* 默认：拉伸 */
.start    { align-items: flex-start; } /* 顶部对齐 */
.center   { align-items: center; }    /* 垂直居中 */
.end      { align-items: flex-end; }  /* 底部对齐 */
.baseline { align-items: baseline; }  /* 基线对齐 */
```

### 4. flex-wrap — 换行

```css
.nowrap   { flex-wrap: nowrap; }   /* 默认：不换行 */
.wrap     { flex-wrap: wrap; }     /* 换行 */
.wrap-reverse { flex-wrap: wrap-reverse; } /* 反向换行 */
```

### 5. gap — 间距

```css
.container {
  display: flex;
  gap: 1rem;          /* 行列间距 */
  row-gap: 1rem;      /* 行间距 */
  column-gap: 2rem;   /* 列间距 */
}
```

## 项目属性

### 1. flex-grow — 放大比例

```css
.item { flex-grow: 0; }  /* 默认：不放大 */
.item { flex-grow: 1; }  /* 占据剩余空间 */
.item { flex-grow: 2; }  /* 按比例占更多 */
```

### 2. flex-shrink — 缩小比例

```css
.item { flex-shrink: 1; }  /* 默认：空间不足时缩小 */
.item { flex-shrink: 0; }  /* 不缩小 */
```

### 3. flex-basis — 基准大小

```css
.item { flex-basis: 200px; }  /* 初始宽度 */
.item { flex-basis: auto; }   /* 默认：根据内容 */
```

### 4. align-self — 单个项目对齐

覆盖 `align-items` 的设置：

```css
.item:nth-child(2) {
  align-self: flex-end;
}
```

## 实战案例

### 完美居中

```css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
```

### 圣杯布局（三栏自适应）

```css
.holy-grail {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.content {
  display: flex;
  flex: 1;
}

.sidebar {
  flex: 0 0 200px;
}

.main {
  flex: 1;
}
```

### 导航栏布局

```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
}

.nav-brand {
  font-weight: 700;
  font-size: 1.25rem;
}
```

### 卡片列表

```css
.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.card {
  flex: 1 1 300px; /* 基准 300px，可放大缩小 */
  max-width: 400px;
}
```

## 实用技巧

1. **`margin: auto` 在 Flexbox 中有奇效** — 自动吸收剩余空间
2. **`flex: 1` 是 `flex: 1 1 0` 的简写** — 最常用
3. **`flex: none` 等价于 `flex: 0 0 auto`** — 固定大小
4. **文本溢出处理** — 配合 `min-width: 0` 解决 flex 子项溢出问题

## 浏览器支持

Flexbox 目前得到所有现代浏览器的完整支持，包括 IE11（部分支持）。在实际项目中可以放心使用。
