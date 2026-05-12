---
title: "js中的文档模式document.compatMode(浏览器标准模式和怪异模式)"
date: 2024-09-16T05:43:18.112Z
tags: ["js"]
---

盒子模型渲染模式的不同，使用 `window.top.document.compatMode` 可显示为什么模式。

IE对盒模型的渲染在 Standards Mode和Quirks Mode是有很大差别的，在Standards Mode下对于盒模型的解释和其他的标准浏览器是一样，但在Quirks Mode模式下则有很大差别，而在不声明Doctype的情况下，IE默认又是Quirks Mode。所以为兼容性考虑，我们可能需要获取当前的文档渲染方式。

## 类型

### BackCompat

```javascript
BackCompat：标准兼容模式关闭。浏览器客户区宽度是：document.body.clientWidth；
```

### CSS1Compat

```javascript
CSS1Compat：标准兼容模式开启。浏览器客户区宽度是document.documentElement.clientWidth。
```

## 兼容性写法

```javascript
if (document.compatMode == "BackCompat") {
  cWidth = document.body.clientWidth;
  cHeight = document.body.clientHeight;
  sWidth = document.body.scrollWidth;
  sHeight = document.body.scrollHeight;
  sLeft = document.body.scrollLeft;
  sTop = document.body.scrollTop;
}
else { //document.compatMode == "CSS1Compat"
  cWidth = document.documentElement.clientWidth;
  cHeight = document.documentElement.clientHeight;
  sWidth = document.documentElement.scrollWidth;
  sHeight = document.documentElement.scrollHeight;
  sLeft = document.documentElement.scrollLeft == 0 ? document.body.scrollLeft : document.documentElement.scrollLeft;
  sTop = document.documentElement.scrollTop == 0 ? document.body.scrollTop : document.documentElement.scrollTop;
}
```
