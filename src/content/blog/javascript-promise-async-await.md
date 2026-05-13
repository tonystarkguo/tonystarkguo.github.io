---
title: "JavaScript Promise 与 Async/Await 异步编程指南"
description: "从回调地狱到 Promise 链再到 Async/Await，全面了解 JavaScript 异步编程的演进和最佳实践"
pubDate: 2026-05-12
tags: ["JavaScript", "Promise", "异步编程", "前端基础"]
category: "JavaScript"
---

## 异步编程的演进

JavaScript 是单线程语言，但通过异步操作可以处理耗时任务（网络请求、文件读写等）。异步编程经历了三个阶段的演进：

## 阶段一：回调函数（Callback）

```js
// 经典的回调地狱
getData(function(a) {
  getMoreData(a, function(b) {
    getMoreData(b, function(c) {
      getMoreData(c, function(d) {
        console.log(d);
      });
    });
  });
});
```

回调地狱的问题：

- 嵌套层次深，难以阅读
- 错误处理分散在每个回调中
- 难以进行流程控制

## 阶段二：Promise

Promise 是异步操作的最终结果的占位符，有三种状态：

- **pending**（进行中）
- **fulfilled**（已成功）
- **rejected**（已失败）

```js
const promise = fetch('/api/data');

promise
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### Promise 核心 API

```js
// 创建 Promise
function fetchData(url) {
  return new Promise((resolve, reject) => {
    fetch(url)
      .then(res => res.json())
      .then(data => resolve(data))
      .catch(err => reject(err));
  });
}

// 并行执行 — Promise.all
const [user, posts] = await Promise.all([
  fetch('/api/user').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
]);

// 竞速 — Promise.race（返回最快的一个）
const fastest = await Promise.race([
  fetch('/api/data'),
  new Promise((_, reject) =>
    setTimeout(() => reject(new Error('超时')), 3000)
  ),
]);

// 全部完成 — Promise.allSettled（不因失败而中断）
const results = await Promise.allSettled([
  fetch('/api/a'),
  fetch('/api/b'),
  fetch('/api/c'),
]);
```

## 阶段三：Async/Await

`async/await` 是 Generator 的语法糖，让异步代码看起来像同步代码：

```js
// Promise 链式写法
function getUser(id) {
  return fetch(`/api/users/${id}`)
    .then(res => res.json())
    .then(user => fetch(`/api/posts?author=${user.name}`))
    .then(res => res.json())
    .then(posts => {
      console.log(posts);
      return posts;
    })
    .catch(err => console.error(err));
}

// async/await 写法
async function getUser(id) {
  try {
    const res = await fetch(`/api/users/${id}`);
    const user = await res.json();

    const postsRes = await fetch(`/api/posts?author=${user.name}`);
    const posts = await postsRes.json();

    console.log(posts);
    return posts;
  } catch (err) {
    console.error(err);
  }
}
```

## 最佳实践

### 1. 避免不必要的串行请求

```js
// ❌ 两个独立请求被串行执行
async function bad() {
  const user = await fetch('/api/user').then(r => r.json());
  const posts = await fetch('/api/posts').then(r => r.json());
  return { user, posts };
}

// ✅ 并行执行
async function good() {
  const [user, posts] = await Promise.all([
    fetch('/api/user').then(r => r.json()),
    fetch('/api/posts').then(r => r.json()),
  ]);
  return { user, posts };
}
```

### 2. 错误处理

```js
// 顶层 try-catch
async function handler() {
  try {
    const data = await fetch('/api/data');
    // ...
  } catch (err) {
    // 统一处理
    if (err instanceof TypeError) {
      console.error('网络错误');
    } else {
      console.error('未知错误:', err);
    }
  }
}

// 或者在 Promise 层处理
async function handler() {
  const response = await fetch('/api/data');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}
```

### 3. 超时控制

```js
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('请求超时')), ms)
  );
  return Promise.race([promise, timeout]);
}

const data = await withTimeout(fetch('/api/data'), 5000);
```

## 总结

| 特性 | Callback | Promise | Async/Await |
|------|----------|---------|-------------|
| 可读性 | 差 | 中 | 好 |
| 错误处理 | 分散 | `.catch()` | `try/catch` |
| 并行执行 | 困难 | `Promise.all` | `Promise.all` |
| 调试体验 | 差 | 中 | 好 |

在现代 JavaScript 开发中，推荐使用 `async/await` 配合 `Promise.all` 处理所有异步场景。
