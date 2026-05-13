---
title: "DOCTYPE 与浏览器渲染：从 HTML4 到 HTML5 的演变"
description: "DOCTYPE 声明如何影响浏览器渲染模式，从 HTML4 的复杂 DTD 到 HTML5 的简洁声明"
pubDate: 2018-09-16
updatedDate: 2026-05-13
tags: ["HTML5", "DOCTYPE", "浏览器原理", "前端基础"]
category: "浏览器原理"
---

## DOCTYPE 是什么

DOCTYPE（Document Type Declaration）是 HTML 文档开头的一个声明，它告诉浏览器应该使用哪个 HTML 或 XML 标准来解析当前文档。

DOCTYPE 必须位于 HTML 文档的最前面，在 `<html>` 标签之前。

## 严格模式与混杂模式

浏览器的渲染模式由 DOCTYPE 决定：

### 严格模式（Standards Mode）

当页面包含有效的 DOCTYPE 声明时，浏览器以最高标准解析和渲染页面，严格遵循 W3C 规范。

```js
document.compatMode === 'CSS1Compat'
```

在严格模式下：
- 盒模型遵循 W3C 标准（`width` 仅指 content 宽度）
- CSS 渲染更加一致和可预测
- JavaScript API 行为标准

### 混杂模式（Quirks Mode）

当 DOCTYPE 不存在或格式不正确时，浏览器以宽松的向后兼容方式显示页面。

```js
document.compatMode === 'BackCompat'
```

在混杂模式下：
- 盒模型表现为 IE 5.5 的行为（`width` 包含 padding 和 border）
- 表格字体大小的继承行为特殊
- 图片的垂直对齐方式不同

## 历史上的 DOCTYPE

### HTML 4.01 时代

HTML 4.01 提供了三种 DOCTYPE 声明：

```html
<!-- Strict：严格模式，不推荐使用的元素和属性 -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN"
  "http://www.w3.org/TR/html4/strict.dtd">

<!-- Transitional：过渡模式，允许使用已废弃的元素和属性 -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
  "http://www.w3.org/TR/html4/loose.dtd">

<!-- Frameset：用于框架页面 -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"
  "http://www.w3.org/TR/html4/frameset.dtd">
```

### XHTML 1.0

XHTML 是基于 XML 的 HTML，DOCTYPE 更加严格：

```html
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
```

### HTML5（现代）

HTML5 将 DOCTYPE 简化为一行：

```html
<!DOCTYPE html>
```

这个声明简洁明了，并且在所有现代浏览器中触发标准模式。

## 为什么 HTML5 的 DOCTYPE 如此简洁？

HTML5 的设计哲学是向后兼容和简化。DOCTYPE 不再引用 DTD（文档类型定义），因为 HTML5 不再基于 SGML。它只是一个"触发器"，告诉浏览器使用标准模式渲染。

## 现代开发实践

### 每个 HTML 文件都应包含 DOCTYPE

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>页面标题</title>
</head>
<body>
  ...
</body>
</html>
```

### 使用 box-sizing 统一盒模型

无论是否使用 DOCTYPE，都建议显式设置盒模型：

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

这样可以确保在所有浏览器中盒模型的行为一致。

## 总结

| 特性 | HTML4 Strict | HTML4 Transitional | HTML5 |
|------|-------------|-------------------|-------|
| DOCTYPE 长度 | 长 | 长 | 短 |
| 渲染模式 | 严格 | 近似严格 | 严格 |
| 基于 SGML | 是 | 是 | 否 |
| 需要 DTD 引用 | 是 | 是 | 否 |

现代开发只需记住一行：`<!DOCTYPE html>`。
