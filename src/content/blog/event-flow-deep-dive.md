---
title: "JavaScript 事件机制：从冒泡、捕获到事件委托"
description: "深入理解 DOM 事件流的三个阶段——捕获、目标、冒泡，以及事件委托在实际开发中的应用"
pubDate: 2018-09-16
updatedDate: 2026-05-13
tags: ["JavaScript", "DOM", "事件机制", "前端基础"]
category: "JavaScript"
---

## 事件流概述

当我们点击页面上的一个按钮时，这个点击事件并不是直接在按钮上触发的——它会经历一个完整的事件流过程。理解这个流程，是掌握前端事件处理的基础。

DOM 事件流分为三个阶段：

1. **捕获阶段（Capturing Phase）**：事件从 `window` → `document` → `<html>` → `<body>` 逐层向下传播
2. **目标阶段（Target Phase）**：事件到达实际触发事件的元素
3. **冒泡阶段（Bubbling Phase）**：事件从目标元素逐层向上传播回 `document`

```
window → document → html → body → parent → child (捕获)
                                                    ↓
window ← document ← html ← body ← parent ← child (冒泡)
```

## 历史背景：IE 与 Netscape 的分歧

早期的浏览器厂商对事件传播模型有不同理解：

- **IE 采用冒泡型事件**：从内向外传播（目标 → 外层）
- **Netscape 采用捕获型事件**：从外向内传播（外层 → 目标）

W3C 的 DOM Level 2 标准折中采用了两者的方案：先捕获后冒泡。现代浏览器都遵循这一标准。

## addEventListener 的第三个参数

```js
// false（默认）：在冒泡阶段触发
element.addEventListener('click', handler, false);

// true：在捕获阶段触发
element.addEventListener('click', handler, true);

// 现代写法：使用对象配置
element.addEventListener('click', handler, {
  capture: false,
  once: true,     // 只触发一次后自动移除
  passive: true   // 不会调用 preventDefault()
});
```

## 事件委托（Event Delegation）

事件委托利用事件冒泡的特性，将子元素的事件监听器设置在其父元素上。这是实际开发中最常用的技术。

### 为什么使用事件委托？

```js
// 不好的做法：给每个 li 添加监听器
document.querySelectorAll('li').forEach(li => {
  li.addEventListener('click', handleClick);
});

// 好的做法：在父元素 ul 上监听
document.querySelector('ul').addEventListener('click', e => {
  if (e.target.tagName === 'LI') {
    handleClick(e);
  }
});
```

事件委托的优势：
- **减少内存消耗**：只需一个监听器，而不是成百上千个
- **动态元素支持**：通过 JS 新增的子元素自动享有事件处理能力
- **简化代码维护**：统一管理事件逻辑

## 现代 API

### event.composedPath()

获取事件传播的完整路径：

```js
element.addEventListener('click', e => {
  console.log(e.composedPath());
  // [button, div, body, html, document, Window]
});
```

### event.stopPropagation() vs event.preventDefault()

```js
// 阻止事件继续传播（不会触发父元素的事件）
e.stopPropagation();

// 阻止默认行为（如链接跳转、表单提交）
e.preventDefault();

// 阻止同一元素上同类型事件的后续传播
e.stopImmediatePropagation();
```

## 实际应用

在现代前端框架中，事件委托被广泛使用：

- **React**：17 版本之前将所有事件代理到 `document`，17 之后改为代理到根容器
- **Vue**：使用 `@click` 语法糖，底层仍然基于 DOM 事件系统
- **jQuery**：`.on()` 方法支持选择器过滤，内部就是事件委托

理解原生事件机制，有助于你更好地使用任何前端框架。
