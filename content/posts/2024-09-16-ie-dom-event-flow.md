---
title: "ie和dom事件流的区别"
date: 2024-09-16T07:24:46.056Z
tags: ["js"]
---

# ie和dom事件流的区别

## 1.事件流的区别

IE采用冒泡型事件，Netscape使用捕获型事件，DOM使用先捕获后冒泡型事件。

示例：

```html
<body>
<div>
<button id="bt">点击这里</button>
</div>
</body>
```

**冒泡型事件模型**： button→div→body (IE事件流)

**捕获型事件模型**： body→div→button (Netscape事件流)

**DOM事件模型**： body→div→button→button→div→body (先捕获后冒泡)

## 2.事件侦听函数的区别

IE使用:
```javascript
[Object].attachEvent("name_of_event_handler", fnHandler); //绑定函数
[Object].detachEvent("name_of_event_handler", fnHandler); //移除绑定
```

DOM使用：
```javascript
[Object].addEventListener("name_of_event", fnHandler, bCapture); //绑定函数
[Object].removeEventListener("name_of_event", fnHandler, bCapture); //移除绑定
```

bCapture参数用于设置事件绑定的阶段，true为捕获阶段，false为冒泡阶段。

**阻止冒泡**
```javascript
ev.stopPropagation();
```

**阻止默认事件**
```javascript
event.cancelBubble
```
