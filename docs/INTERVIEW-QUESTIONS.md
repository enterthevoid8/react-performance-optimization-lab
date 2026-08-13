# React Performance Interview Questions

1. What is the difference between a component render and a DOM mutation?
2. When does `memo` skip rendering, and how can unstable props defeat it?
3. Why can a custom deep comparator be slower than rendering?
4. When is `useCallback` useful, and when is it pure overhead?
5. How does state colocation reduce work without memoization?
6. Why does a context value update affect all reading consumers?
7. How would you design selector-based subscriptions with `useSyncExternalStore`?
8. What does structural sharing mean for React performance?
9. What is the difference between `useTransition` and `useDeferredValue`?
10. Why do transitions improve responsiveness without making computation cheaper?
11. How does React 19.2 `Activity` differ from conditional unmounting?
12. How would you virtualize a fixed-height list?
13. What additional problems appear with dynamic row heights?
14. When should pagination accompany virtualization?
15. How do stable keys affect reconciliation and state preservation?
16. What is an effect waterfall and how do route loaders avoid it?
17. How would you deduplicate in-flight requests?
18. How do stale time and cache invalidation differ?
19. When is prefetching harmful?
20. How do dynamic imports affect initial and async bundles?
21. What is over-splitting and why can it hurt performance?
22. Why is compressed JavaScript size not the whole cost?
23. How do LCP, INP, and CLS map to user experience?
24. What is the difference between React Profiler actualDuration and baseDuration?
25. How would you identify a long main-thread task caused by React versus another script?
26. What causes layout thrashing?
27. Why are transform and opacity preferred for animation?
28. When should CSS `content-visibility` be used?
29. What workloads belong in a Web Worker?
30. What are transferables and why do they matter?
31. Why can SSR still produce a slow interactive page?
32. What causes hydration mismatches and extra work?
33. How can Server Components reduce client JavaScript?
34. What does React Compiler optimize automatically?
35. What important bottlenecks remain outside React Compiler’s scope?
36. How would you create a performance budget in CI?
37. Why should production RUM outrank a single Lighthouse run?
38. How would you investigate memory growth after repeatedly opening a modal?
39. What trade-offs does memoization introduce?
40. Describe a performance optimization you would reject and why.
