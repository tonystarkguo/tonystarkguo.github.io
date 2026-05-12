---
title: 'Understanding CSS Grid Layout'
date: 2020-09-20
tags:
  - CSS
  - Layout
  - Frontend
---

CSS Grid is a powerful layout system that allows you to create complex web layouts with ease. Let's dive into the fundamentals.

## Basic Grid Setup

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

## Grid Areas

You can name grid areas for cleaner code:

```css
.container {
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}
```

## Auto-fit and Auto-fill

Create responsive grids without media queries:

```css
.container {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

CSS Grid makes creating modern layouts simpler than ever!
