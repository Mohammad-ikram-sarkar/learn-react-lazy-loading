# React Lazy Loading 🚀

React Lazy Loading is a performance optimization technique that allows components to be loaded only when they are needed. This helps reduce the initial bundle size and improves application load time.

---

## What is Lazy Loading?

Lazy loading means deferring the loading of components until they are actually required, such as when a user navigates to a specific route.

React provides built-in support for lazy loading using:
- React.lazy()
- Suspense

---

## Benefits

- Faster initial page load
- Reduced JavaScript bundle size
- Improved performance for large applications
- Better user experience

---

## Requirements

- React 16.6 or higher
- ES6 dynamic imports

---

## Basic Usage

### Using React.lazy()

```js
import React from 'react';

const LazyComponent = React.lazy(() => import('./LazyComponent'));
