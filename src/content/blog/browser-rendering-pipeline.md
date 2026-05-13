---
title: "浏览器渲染原理：从 HTML 到像素的完整流程"
description: "深入理解浏览器如何将 HTML、CSS 和 JavaScript 转换为我们看到的页面，包括 DOM 树、CSSOM、渲染树和绘制流程"
pubDate: 2026-05-10
tags: ["浏览器原理", "性能优化", "渲染", "前端基础"]
category: "浏览器原理"
---

## 概览

当你在浏览器中输入一个 URL 并按下回车后，浏览器需要经历以下关键步骤才能将页面呈现到屏幕上：

1. 解析 HTML 构建 **DOM 树**
2. 解析 CSS 构建 **CSSOM 树**
3. 将 DOM + CSSOM 合并为 **渲染树（Render Tree）**
4. **布局（Layout）** — 计算每个节点的位置和大小
5. **绘制（Paint）** — 将像素填充到屏幕上

```
HTML → DOM ─┐
            ├→ Render Tree → Layout → Paint → Display
CSS  → CSSOM─┘
```

## 1. 构建 DOM 树

浏览器从服务器收到 HTML 后，开始解析 HTML 并构建 DOM 树。

```html
<!DOCTYPE html>
<html>
  <head>
    <title>示例页面</title>
  </head>
  <body>
    <div class="container">
      <h1>你好</h1>
      <p>这是一个段落。</p>
    </div>
  </body>
</html>
```

对应的 DOM 树结构：

```
Document
├── html
│   ├── head
│   │   └── title → "示例页面"
│   └── body
│       └── div.container
│           ├── h1 → "你好"
│           └── p → "这是一个段落。"
```

**关键规则**：`<script>` 标签会阻塞 DOM 解析，因为 JS 可能会修改 DOM。

```html
<!-- 阻塞解析，必须下载并执行 -->
<script src="app.js"></script>

<!-- 异步下载，不阻塞解析，下载完成后执行 -->
<script src="app.js" async></script>

<!-- 异步下载，不阻塞解析，等 DOM 解析完后按顺序执行 -->
<script src="app.js" defer></script>
```

## 2. 构建 CSSOM 树

CSS 解析同样重要，因为浏览器需要知道每个元素的样式才能渲染。

```css
body { font-size: 16px; }
h1 { color: #333; font-size: 2em; }
p { color: #666; }
```

对应的 CSSOM 树：

```
body
├── h1 { color: #333; font-size: 2em; }
└── p { color: #666; }
```

**关键规则**：CSS 不会阻塞 DOM 构建，但会阻塞渲染——浏览器必须等到 CSSOM 构建完成才开始渲染。

这也是为什么 `<link rel="stylesheet">` 放在 `<head>` 中而不是 `<body>` 末尾的原因之一。

## 3. 构建渲染树（Render Tree）

渲染树只包含**需要在屏幕上可见的内容**。以下元素不会出现在渲染树中：

- `<head>` 及其子元素
- `display: none` 的元素
- 其他不可见的节点

```html
<div>
  <h1 style="display: none;">隐藏标题</h1>
  <p>可见段落</p>
</div>
```

渲染树只包含 `div` 和 `p`。注意：`visibility: hidden` 和 `opacity: 0` 的元素**仍然会出现在渲染树中**，因为它们占据空间。

## 4. 布局（Layout）

布局阶段计算每个节点的精确位置和大小。这个过程也叫 **reflow**。

```css
.box {
  width: 200px;
  height: 100px;
  margin: 20px;
  padding: 10px;
}
```

浏览器会根据这些信息计算出 `box` 在页面上的实际位置和尺寸。

**触发 reflow 的操作**：

- 改变窗口大小
- 添加/删除 DOM 节点
- 修改 `width`、`height`、`margin`、`padding` 等影响布局的属性
- 调用 `offsetWidth`、`getComputedStyle()` 等方法（会强制同步布局）

## 5. 绘制（Paint）

绘制阶段将渲染树的每个节点转换为屏幕上的实际像素。

**触发 repaint 的操作**：

- 改变 `color`、`background-color`
- 改变 `border`、`box-shadow`
- 改变 `outline`

**注意**：repaint 比 reflow 开销小，但频繁的 repaint 也会影响性能。

## 性能优化实践

### 使用 transform 和 opacity 做动画

这两个属性不会触发 reflow 或 repaint（由 GPU 加速）：

```css
/* ✅ 好 — 使用 transform */
.slide {
  transition: transform 0.3s;
}
.slide:hover {
  transform: translateX(100px);
}

/* ❌ 差 — 使用 left/top */
.slide-bad {
  transition: left 0.3s;
}
.slide-bad:hover {
  left: 100px;
}
```

### 批量 DOM 操作

```js
// ❌ 多次 reflow
element.style.width = '100px';
element.style.height = '200px';
element.style.margin = '10px';

// ✅ 一次 reflow
element.style.cssText = 'width: 100px; height: 200px; margin: 10px;';

// ✅ 或者用 class
element.classList.add('active');
```

### 使用 will-change 提示浏览器

```css
.animated {
  will-change: transform, opacity;
}
```

## 总结

理解浏览器渲染流程是前端性能优化的基础。记住几个关键原则：

1. **CSS 放 head，JS 放 body 底部**（或用 defer）
2. **用 transform/opacity 做动画**，避免 left/top
3. **批量 DOM 操作**，减少 reflow 次数
4. **避免强制同步布局**（在 JS 中读取布局属性前写入）
