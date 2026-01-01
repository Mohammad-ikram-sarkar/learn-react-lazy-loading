# React `useMemo` Hook

## 📌 What is `useMemo`?

`useMemo` is a React Hook that **memoizes** (caches) the result of a calculation so that it is **only recalculated when its dependencies change**.

It helps improve performance by avoiding expensive computations on every render.

---

## 🧠 Why use `useMemo`?

React components re-render often. If a component performs:
- heavy calculations
- data filtering
- sorting large arrays

those calculations may run **every render**, even when the inputs haven’t changed.

`useMemo` prevents unnecessary recalculations.

---

## 🧩 Syntax

```js
const memoizedValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
