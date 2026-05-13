---
title: "CSS 引入方式与优先级：link、@import 与 !important 深度解析"
description: "对比 link 和 @import 两种 CSS 引入方式的差异，以及 !important 和 CSS 优先级规则"
pubDate: 2018-08-08
updatedDate: 2026-05-13
tags: ["CSS", "优先级", "性能优化", "前端基础"]
category: "CSS"
---

## CSS 引入方式

在 HTML 中引入 CSS 主要有两种方式。

### link 标签

```html
<link rel="stylesheet" href="style.css">
```

`link` 是 HTML 标签，属于 XHTML 规范的一部分。浏览器在解析 HTML 时会并行加载 link 引用的 CSS 文件。

### @import 规则

```css
@import url("style.css");

/* 或者 */
@import "style.css";
```

`@import` 是 CSS 提供的规则，只能在 CSS 文件内部或 `<style>` 标签中使用。

## link 与 @import 的核心区别

### 1. 加载时机

- **link**：浏览器在解析 HTML 时同时开始下载 CSS，支持并行加载
- **@import**：在 CSS 文件被下载和解析之后，浏览器才会开始下载 `@import` 引用的 CSS

这意味着 `@import` 可能导致 CSS 的串行加载，增加页面的渲染阻塞时间。

```html
<!-- 并行加载（推荐） -->
<link rel="stylesheet" href="a.css">
<link rel="stylesheet" href="b.css">
<link rel="stylesheet" href="c.css">
```

```css
/* 串行加载（不推荐） */
@import url("a.css");  /* a.css 下载完后才加载 b.css */
@import url("b.css");
@import url("c.css");
```

### 2. 使用场景

- **link**：在 HTML 中引入外部样式表
- **@import**：在 CSS 文件中引入其他样式表（如模块化样式、主题切换）

### 3. DOM 可操作性

`link` 是 DOM 元素，可以通过 JavaScript 操作：

```js
// 动态加载/移除样式
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'theme.css';
document.head.appendChild(link);

// 移除
link.remove();
```

`@import` 无法通过 DOM 操作动态添加或移除。

### 4. 兼容性

- **link**：所有浏览器都支持
- **@import**：IE5+ 支持

在现代开发中，这个差异已经不重要。

## CSS 优先级（Specificity）

当多个规则作用于同一元素时，浏览器根据优先级决定使用哪个规则。

### 优先级从高到低

| 选择器类型 | 示例 | 权重 |
|-----------|------|------|
| `!important` | `color: red !important` | 最高 |
| 内联样式 | `style="color: red"` | 1,0,0,0 |
| ID 选择器 | `#header` | 0,1,0,0 |
| 类/属性/伪类 | `.nav`, `[href]`, `:hover` | 0,0,1,0 |
| 元素/伪元素 | `div`, `::before` | 0,0,0,1 |
| 通配符 | `*` | 0,0,0,0 |

### !important 的使用建议

```css
/* 强制覆盖 */
.override {
  color: red !important;
}
```

`!important` 应该谨慎使用：

- **适合场景**：第三方库样式覆盖、用户自定义样式（浏览器插件）
- **避免场景**：日常样式编写、团队项目中的"样式竞争"

滥用 `!important` 会导致样式难以维护，最终陷入"谁更重要"的军备竞赛。

## 现代 CSS 层叠（@layer）

CSS 层叠规则（Cascade Layers）是 2022+ 浏览器引入的新特性，提供了一种更优雅的方式控制样式优先级：

```css
@layer reset, base, components, utilities;

@layer reset {
  * { margin: 0; padding: 0; box-sizing: border-box; }
}

@layer base {
  body { font-family: sans-serif; line-height: 1.6; }
}

@layer components {
  .btn { padding: 0.5rem 1rem; border-radius: 4px; }
}

@layer utilities {
  .text-center { text-align: center; }
  .hidden { display: none; }
}
```

层叠顺序：后面的层优先级更高。这种方式比 `!important` 更加可控和可维护。
