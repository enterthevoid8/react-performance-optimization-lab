# Rendering and Memoization

## React work model

A state update schedules rendering. Rendering computes a next tree. Reconciliation compares identity and keys. Commit applies necessary host changes. A component function running does not mean every DOM node is rewritten.

## First reduce render frequency

1. Move state closer to where it changes.
2. Split high-frequency and low-frequency consumers.
3. Preserve stable component types and keys.
4. Avoid duplicate state and synchronization effects.
5. Use selector subscriptions for broad stores.

## Then reduce render cost

`memo` is useful when all are true:

- The component renders frequently.
- It often receives identical props.
- Its render is measurably expensive.
- Prop comparison is cheaper than rendering.

`useMemo` is useful for expensive pure derivation or for stabilizing a reference that enables a meaningful skip. `useCallback` is primarily useful when callback identity affects an optimized child, an effect, or an external subscription.

## Referential equality trap

```jsx
const Row = memo(function Row({ options }) { /* ... */ });

// New reference every render, so Row cannot skip.
<Row options={{ compact: true }} />
```

Use a module constant, a memoized value, or preferably smaller primitive props when the reference stability has measurable value.

## Custom comparators

A comparator must compare every prop affecting output, including functions that close over state. Deep equality can freeze the app as data grows. Benchmark comparator cost against the render it replaces.

## Structural sharing

Immutable updates should preserve references for unchanged branches. Rebuilding all nested objects defeats selector and memo optimizations even when values are semantically unchanged.

## React Compiler

Compiler mode can automatically memoize components and expressions. It reduces boilerplate but does not remove the need for sound state boundaries, immutable data, good algorithms, or browser/network optimization.
