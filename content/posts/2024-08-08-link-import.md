---
title: "CSS link和@import"
date: 2024-08-07T16:00:00.000Z
tags: ["CSS"]
---

## link 与 @import 的区别

1. **link** 是 XHTML 标签，`@import` 是 CSS 提供的引入方式
2. **页面加载时**：`link` 会同时被加载，`@import` 是等到页面被加载完再加载
3. **权重**：`link` 的权重要高于 `@import`

### 使用方式

**link 标签：**
```html
<link rel="stylesheet" type="text/css" href="style.css">
```

**@import 方式：**
```css
@import url("style.css");
```
