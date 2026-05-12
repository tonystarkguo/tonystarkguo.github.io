---
title: 'Vue 3 Composition API Deep Dive'
date: 2022-11-30
tags:
  - Vue.js
  - JavaScript
  - Frontend
---

Vue 3 introduced the Composition API, which offers better organization and reusability. Let's explore its capabilities.

## Setup Function

The setup function is the entry point:

```javascript
import { ref, computed, onMounted } from 'vue';

export default {
  setup() {
    const count = ref(0);
    const doubled = computed(() => count.value * 2);

    onMounted(() => {
      console.log('Component mounted');
    });

    const increment = () => {
      count.value++;
    };

    return { count, doubled, increment };
  }
}
```

## Lifecycle Hooks

Available hooks in Composition API:

```javascript
import { onMounted, onUpdated, onUnmounted } from 'vue';

onMounted(() => {
  console.log('Mounted!');
});

onUpdated(() => {
  console.log('Updated!');
});

onUnmounted(() => {
  console.log('Clean up!');
});
```

## Composables

Create reusable logic with composables:

```javascript
// useCounter.js
import { ref } from 'vue';

export function useCounter() {
  const count = ref(0);
  const increment = () => count.value++;
  return { count, increment };
}
```

Vue 3's Composition API makes code more maintainable!
