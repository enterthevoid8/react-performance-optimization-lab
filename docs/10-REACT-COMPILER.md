# React Compiler

React Compiler 1.0 can automatically memoize React components and expressions. This repository exposes a separate compiler mode so manual optimization demos can be compared without automatic intervention.

## Commands

```bash
npm run dev:compiler
npm run build:compiler
```

## What it can improve

- Repeated component calculations.
- Stable references that otherwise require manual `useMemo`/`useCallback`.
- Component re-render skipping based on analyzed dependencies.

## What it does not solve

- Slow APIs and network waterfalls.
- Oversized bundles or images.
- Large DOM and expensive layout/paint.
- Bad algorithms and unbounded data processing.
- Excessive state scope and incorrect architecture.
- Memory leaks and third-party script cost.

## Adoption process

1. Upgrade and satisfy Rules of React linting.
2. Establish production performance baselines.
3. Enable on a controlled branch or surface.
4. Run correctness, rendering, and performance regression tests.
5. Remove manual memoization only when evidence and maintainability justify it.
6. Use `"use memo"` or `"use no memo"` only as deliberate migration/escape-hatch tools.
