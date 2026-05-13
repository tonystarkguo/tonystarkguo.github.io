---
title: "addEventListener 完整指南：事件绑定、移除与内存管理"
description: "从 onclick 到 addEventListener，深入理解 JavaScript 事件绑定的不同方式及其最佳实践"
pubDate: 2018-09-16
updatedDate: 2026-05-13
tags: ["JavaScript", "事件绑定", "前端基础", "内存管理"]
category: "JavaScript"
---

## 事件绑定的三种方式

在 JavaScript 中，给元素绑定事件有三种常见方式。它们的行为和使用场景各不相同。

### 方式一：HTML 内联绑定

```html
<button onclick="handleClick()">点击</button>
```

这种方式将 JS 和 HTML 耦合在一起，不推荐使用。它违反了关注点分离的原则，且无法绑定多个同类型事件。

### 方式二：DOM 属性赋值

```js
const btn = document.getElementById('myBtn');

btn.onclick = function () {
  alert(1);
};

btn.onclick = function () {
  alert(2);
};
// 执行上面的代码只会 alert 2
```

这种方式用后面的函数覆盖前面的函数。**同一事件类型只能绑定一个处理函数**。

### 方式三：addEventListener（推荐）

```js
const btn = document.getElementById('myBtn');

btn.addEventListener('click', function () {
  alert(1);
}, false);

btn.addEventListener('click', function () {
  alert(2);
}, false);
// 先 alert 1，再 alert 2
```

`addEventListener` 可以为同一元素绑定多个同类型事件处理函数，按绑定顺序依次执行。

## removeEventListener 与内存管理

绑定事件后如果不再需要，应当及时移除。否则会导致内存泄漏。

```js
function handler() {
  console.log('clicked');
}

// 添加
btn.addEventListener('click', handler);

// 移除（必须是同一个函数引用）
btn.removeEventListener('click', handler);
```

注意：匿名函数无法移除。

```js
// ❌ 无法移除
btn.addEventListener('click', () => console.log('clicked'));
btn.removeEventListener('click', () => console.log('clicked')); // 不是同一个函数引用
```

## 现代选项

```js
element.addEventListener('click', handler, {
  capture: false,  // 在冒泡阶段触发
  once: true,      // 只执行一次后自动移除
  passive: true    // 承诺不会调用 preventDefault()
});
```

### passive 的作用

对于 `touchstart`、`wheel` 等事件，浏览器需要等待处理函数执行完毕才能确定是否需要滚动。设置 `passive: true` 告诉浏览器：我不会阻止默认行为，可以立即滚动。

```js
// 显著提升滚动性能
document.addEventListener('wheel', handler, { passive: true });
```

## 兼容性写法

对于需要兼容老旧浏览器的场景：

```js
function addEvent(element, event, handler) {
  if (element.addEventListener) {
    element.addEventListener(event, handler, false);
  } else if (element.attachEvent) {
    // IE 8 及以下
    element.attachEvent('on' + event, handler);
  } else {
    element['on' + event] = handler;
  }
}
```

> 注意：现代项目（2020+）已不需要兼容 IE 8，直接使用 `addEventListener` 即可。

## 事件对象

```js
btn.addEventListener('click', function (e) {
  console.log(e.type);        // "click"
  console.log(e.target);      // 实际触发事件的元素
  console.log(e.currentTarget); // 当前绑定监听器的元素
  console.log(e.clientX);     // 点击的 X 坐标
  console.log(e.clientY);     // 点击的 Y 坐标
  console.log(e.bubbles);     // 是否冒泡
  console.log(e.cancelable);  // 是否可取消
});
```

### 事件委托中的 target vs currentTarget

```html
<ul id="list">
  <li><span>项目 1</span></li>
  <li><span>项目 2</span></li>
</ul>
```

```js
document.getElementById('list').addEventListener('click', e => {
  console.log(e.target);      // 可能是 <span> 或 <li>
  console.log(e.currentTarget); // 始终是 <ul>
});
```

## 实际应用建议

1. **优先使用 `addEventListener`**，它是标准且灵活的方式
2. **使用 `once: true`** 替代手动 `removeEventListener`（如弹窗关闭、一次性引导）
3. **使用事件委托** 管理大量子元素的事件
4. **对于滚动类事件使用 `passive: true`** 提升性能
5. **组件销毁时清理监听器**，避免内存泄漏
