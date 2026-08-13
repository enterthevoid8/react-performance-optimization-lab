# React Performance Optimization Lab

A runnable, production-oriented ReactJS repository covering performance from beginner to advanced: unnecessary renders, expensive computation, context design, concurrency, React 19.2 `Activity`, large lists, event-rate control, data caching, code splitting, browser layout/paint, Web Workers, profiling, Core Web Vitals, React Compiler, SSR/hydration strategy, and performance governance.

## Key takeaways

1. **Measure before optimizing.** React DevTools, browser Performance, production RUM, Web Vitals, bundle analysis, and memory profiles answer different questions.
2. **Eliminate work before caching work.** Colocation, smaller component boundaries, request deduplication, virtualization, and better algorithms usually have more leverage than blanket memoization.
3. **Responsiveness and raw speed are different.** `useTransition` and `useDeferredValue` improve scheduling; they do not reduce total computation.
4. **React is only one layer.** JavaScript delivery, server latency, image bytes, layout, paint, memory, and third-party code frequently dominate page performance.
5. **Every optimization has a cost.** Memoization uses memory and comparison work; splitting adds requests; workers add messaging; caches add invalidation complexity.

## Stack

- React 19.2.7
- Vite 8.1.5
- JavaScript / JSX
- React Compiler 1.0.0 as an optional mode
- Vitest + Testing Library
- web-vitals
- Rollup Visualizer
- ESLint + Prettier

## Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

### React Compiler mode

The default mode keeps compiler optimization off so manual before/after comparisons remain visible.

```bash
npm run dev:compiler
npm run build:compiler
```

### Quality and performance scripts

```bash
npm run check          # lint + tests + production build + raw bundle budgets
npm run analyze        # produces stats.html
npm run benchmark      # algorithmic benchmark examples
npm run test:coverage
npm run preview
```

For Lighthouse CI after a build:

```bash
npx @lhci/cli autorun
```

## Interactive modules

| Module | Main concepts |
|---|---|
| Optimization Decision Framework | Measurement hierarchy, bottleneck categories, verification |
| memo, useMemo & useCallback | Referential equality, custom comparators, memoization cost model |
| State Colocation | Render boundaries, composition, frequently changing state |
| Context & Store Selectors | Context splitting, provider stability, `useSyncExternalStore` |
| Expensive Computation | Derived values, algorithms, indexing, upstream computation |
| Transitions & Deferred Values | Urgent/non-urgent updates, interruption, responsiveness |
| React 19.2 Activity | Hidden UI, preserved state, deferred hidden work |
| Virtualization | Visible ranges, overscan, DOM size, progressive rendering |
| Event Rate Control | Debounce, throttle, rAF, passive listeners |
| Server-State Cache | Stale time, in-flight dedupe, invalidation, shared snapshots |
| Code Splitting | Dynamic import, prefetch on intent, chunk boundaries, budgets |
| Browser Rendering | Layout/paint/compositing, `content-visibility`, image geometry |
| Web Workers | Off-main-thread CPU work and serialization trade-offs |
| Profiling | React Profiler, User Timing, long tasks, Core Web Vitals |
| Anti-Patterns | Remounts, unstable keys, waterfalls, unbounded caches, over-memoization |

## Repository structure

```text
src/
  core/                 reusable profiling, cache, hook, and virtualization utilities
  features/             lazy-loaded before/after performance labs
  workers/              off-main-thread computation
  test/                 test environment
scripts/                bundle budgets and benchmarks
docs/                   comprehensive reference material
examples/               architecture examples outside the SPA runtime
```

## Suggested learning path

1. Overview and profiling
2. State colocation and component boundaries
3. Memoization and context
4. Expensive computation and large lists
5. Concurrency and Activity
6. Events, Workers, and browser rendering
7. Network cache, code splitting, SSR/hydration
8. Production checklist and governance

## Important development-mode note

The app uses `StrictMode`. Development React may intentionally invoke renders and effects more than once to expose unsafe behavior. Compare absolute timings using a production build (`npm run build && npm run preview`) and test on representative lower-end hardware.

## Documentation

- [Complete optimization catalog](docs/OPTIMIZATION_CATALOG.md)
- [Profiling and measurement](docs/01-PROFILING-AND-MEASUREMENT.md)
- [Rendering and memoization](docs/02-RENDERING-AND-MEMOIZATION.md)
- [State, context, and stores](docs/03-STATE-CONTEXT-AND-STORES.md)
- [Scheduling and concurrency](docs/04-SCHEDULING-AND-CONCURRENCY.md)
- [Lists and large data](docs/05-LISTS-AND-LARGE-DATA.md)
- [Network and server state](docs/06-NETWORK-AND-SERVER-STATE.md)
- [Bundles and assets](docs/07-BUNDLES-ASSETS-AND-THIRD-PARTIES.md)
- [Browser and main-thread work](docs/08-BROWSER-AND-MAIN-THREAD.md)
- [SSR, hydration, and Server Components](docs/09-SSR-HYDRATION-AND-RSC.md)
- [React Compiler](docs/10-REACT-COMPILER.md)
- [Production checklist](docs/PRODUCTION-CHECKLIST.md)
- [Interview questions](docs/INTERVIEW-QUESTIONS.md)

## GitHub initialization

```bash
git init
git add .
git commit -m "feat: add comprehensive React performance optimization lab"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```
