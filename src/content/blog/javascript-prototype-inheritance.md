---
title: "JavaScript 原型与继承：从 prototype 到 class"
description: "深入理解 JavaScript 原型链机制，掌握 prototype、__proto__、[[Prototype]] 的区别，以及 ES6 class 的底层原理"
pubDate: 2026-05-09
tags: ["JavaScript", "原型", "面向对象", "前端基础"]
category: "JavaScript"
---

## JavaScript 的原型机制

JavaScript 中的"继承"与传统的面向对象语言（如 Java、C++）不同——它不使用类，而是基于**原型**（Prototype）。

## 三个关键概念

在深入之前，先区分三个容易混淆的概念：

```js
function Person(name) {
  this.name = name;
}

// 1. Person.prototype — 构造函数的 prototype 属性
//    指向一个对象，这个对象的属性会被所有实例共享
Person.prototype.greet = function() {
  console.log(`Hello, I'm ${this.name}`);
};

const p = new Person('Tony');

// 2. p.__proto__ — 实例对象的 __proto__ 属性（已废弃，用 Object.getPrototypeOf）
//    指向构造函数的 prototype
console.log(p.__proto__ === Person.prototype); // true

// 3. [[Prototype]] — 内部的、不可见的原型链接
//    __proto__ 只是 [[Prototype]] 的 getter/setter
console.log(Object.getPrototypeOf(p) === Person.prototype); // true
```

## 原型链查找

当你访问一个对象的属性时，JavaScript 会沿着原型链向上查找：

```
p.__proto__ → Person.prototype → Object.prototype → null
```

```js
p.name;          // "Tony" — 自身属性
p.greet();       // "Hello, I'm Tony" — 来自 Person.prototype
p.toString();    // "[object Object]" — 来自 Object.prototype
p.nonExistent;   // undefined — 查找到 null 仍没找到
```

## 实现继承

### 方式一：原型链继承

```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function() {
  console.log(`${this.name} makes a sound`);
};

function Dog(name) {
  this.name = name;
}

// 将 Dog 的原型指向 Animal 的实例
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
  console.log(`${this.name} barks!`);
};

const dog = new Dog('旺财');
dog.speak(); // 旺财 makes a sound
dog.bark();  // 旺财 barks!
```

### 方式二：组合继承（最常用）

```js
function Parent(name) {
  this.name = name;
  this.colors = ['red', 'blue'];
}
Parent.prototype.sayName = function() {
  console.log(this.name);
};

function Child(name, age) {
  Parent.call(this, name); // 继承属性
  this.age = age;
}

Child.prototype = Object.create(Parent.prototype); // 继承方法
Child.prototype.constructor = Child;

Child.prototype.sayAge = function() {
  console.log(this.age);
};
```

### 方式三：ES6 class

```js
class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
}

class Student extends Person {
  constructor(name, grade) {
    super(name);
    this.grade = grade;
  }

  study() {
    console.log(`${this.name} is studying in grade ${this.grade}`);
  }
}

const s = new Student('Tony', 3);
s.greet(); // Hello, I'm Tony
s.study(); // Tony is studying in grade 3
```

## class 的底层

ES6 的 `class` 只是语法糖，底层仍然是原型链：

```js
class Person {}

// 等价于
function Person() {}

// class 的方法实际上定义在 prototype 上
console.log(typeof Person.prototype.greet); // function
```

## 实用技巧

### 1. 判断属性是自身还是原型

```js
const obj = { a: 1 };
Object.prototype.b = 2;

obj.a;           // 1 — 自身
obj.b;           // 2 — 来自原型

'a' in obj;      // true
'b' in obj;      // true
obj.hasOwnProperty('a'); // true
obj.hasOwnProperty('b'); // false
```

### 2. 创建纯对象

```js
const obj = {};
console.log(obj.toString); // [Function: toString] — 来自 Object.prototype

const clean = Object.create(null);
console.log(clean.toString); // undefined — 没有原型
```

### 3. instanceof 原理

```js
function Foo() {}
function Bar() {}
Bar.prototype = new Foo();

const obj = new Bar();

console.log(obj instanceof Bar);  // true
console.log(obj instanceof Foo);  // true — 原型链上也有 Foo.prototype
console.log(obj instanceof Object); // true
```

`instanceof` 的本质：检查构造函数的 `prototype` 是否在对象的原型链上。

## 总结

- 每个函数都有 `prototype`，每个对象都有 `[[Prototype]]`（`__proto__`）
- 属性查找沿着原型链向上，直到找到或到达 `null`
- `class` 是原型继承的语法糖
- 理解原型链是理解 JavaScript 的核心
