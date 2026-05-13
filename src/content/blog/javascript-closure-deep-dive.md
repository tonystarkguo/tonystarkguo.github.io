---
title: "JavaScript 闭包深入理解：原理、应用与常见陷阱"
description: "从词法作用域出发，深入理解 JavaScript 闭包的工作原理、实际应用场景以及常见的内存泄漏陷阱"
pubDate: 2026-05-14
tags: ["JavaScript", "闭包", "前端基础", "内存管理"]
category: "JavaScript"
---

## 什么是闭包

闭包（Closure）是 JavaScript 中最核心也最常被误解的概念之一。简单来说，**闭包是一个函数和其词法环境的组合**，它让函数可以访问并操作其外部作用域中的变量。

```js
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

在这个例子中，`inner` 函数就是一个闭包。即使 `outer` 函数已经执行完毕并返回，`inner` 仍然可以访问 `outer` 中定义的 `count` 变量。

## 词法作用域（Lexical Scoping）

理解闭包的前提是理解词法作用域。JavaScript 采用词法作用域——函数的作用域在**函数定义时就确定了**，而不是在函数调用时。

```js
function createAdder(x) {
  return function(y) {
    return x + y;
  };
}

const add5 = createAdder(5);
const add10 = createAdder(10);

console.log(add5(3));  // 8
console.log(add10(3)); // 13
```

`add5` 和 `add10` 各自保存了不同的 `x` 值，这就是词法作用域的力量。

## 闭包的实际应用

### 1. 数据私有化

闭包最常见的用途是模拟私有变量：

```js
function createBankAccount(initialBalance) {
  let balance = initialBalance; // 外部无法直接访问

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount > balance) return "余额不足";
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);
account.deposit(500);   // 1500
account.withdraw(200);  // 1300
console.log(account.balance); // undefined — 无法直接访问
```

### 2. 函数柯里化（Currying）

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...moreArgs) {
      return curried.apply(this, args.concat(moreArgs));
    };
  };
}

function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);
console.log(curriedSum(1)(2)(3));     // 6
console.log(curriedSum(1, 2)(3));     // 6
console.log(curriedSum(1)(2, 3));     // 6
```

### 3. 防抖与节流

```js
// 防抖（debounce）
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// 节流（throttle）
function throttle(fn, interval) {
  let lastTime = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastTime >= interval) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}
```

### 4. 循环中的经典问题

```js
// ❌ 错误写法 — 所有按钮点击都输出 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// ✅ 使用 let（块级作用域）
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// ✅ 使用 IIFE + var（传统方式）
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}
```

## 闭包与内存泄漏

闭包会保持对外部变量的引用，如果不注意，可能导致内存泄漏：

```js
// ⚠️ 问题：largeArray 被意外保持引用
function processItems(items) {
  const largeArray = new Array(10000).fill("data");

  return function() {
    // 即使只用到 items，largeArray 也不会被 GC 回收
    console.log(items.length);
  };
}

// ✅ 解决：只保留需要的数据
function processItems(items) {
  const largeArray = new Array(10000).fill("data");
  const count = items.length; // 提取需要的值

  return function() {
    console.log(count); // 只引用 count，largeArray 可以被 GC 回收
  };
}
```

## 总结

闭包是 JavaScript 的基石之一。掌握闭包不仅能帮你写出更优雅的代码，还能避免很多常见的陷阱。关键点：

- 闭包 = 函数 + 词法环境
- 闭包可以访问定义时所在作用域的变量
- 常用于数据私有化、柯里化、防抖节流等场景
- 注意不必要的变量引用可能导致内存泄漏
