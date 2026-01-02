# React.memo

`React.memo` is a higher-order component in React used to **optimize performance** by preventing unnecessary re-renders of functional components.

---

## 📌 What is React.memo?

`React.memo` memoizes a component.  
This means the component will **re-render only when its props change**.

By default, React performs a **shallow comparison** of props.

---

## ✅ Basic Example

```jsx
import React from 'react';

const Children = React.memo(({ buttonName }) => {
  console.log('function call');
  return <button>{buttonName}</button>;
});

export default Children;
