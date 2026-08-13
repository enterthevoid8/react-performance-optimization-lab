# Complete React Performance Optimization Catalog

This catalog is organized by bottleneck. “All possible” is not a fixed list—new browser and React capabilities continue to appear—but this repository covers the major optimization families used in modern production React applications.

## 1. Measurement and governance

- Define interaction and loading budgets before implementation.
- Collect field Core Web Vitals: LCP, INP, CLS, plus TTFB and FCP.
- Segment RUM by route, device, connection, browser, geography, and release.
- Use React DevTools Profiler to inspect commit duration and render causes.
- Use React Performance tracks in the browser Performance panel.
- Add `<Profiler>` only around targeted subtrees for programmatic measurement.
- Use User Timing marks/measures around business interactions.
- Observe long tasks and break work above roughly one frame budget.
- Profile production builds; development StrictMode changes behavior.
- Test CPU/network throttling and representative low-end devices.
- Analyze initial and async bundles, duplicated modules, and source maps.
- Track memory growth, detached DOM, listeners, timers, and retained caches.
- Add bundle, image, request-count, and performance regression budgets in CI.
- Compare medians and percentiles across multiple runs, not one screenshot.
- Validate perceived responsiveness, not only synthetic benchmark totals.

## 2. React render-frequency reduction

- Colocate state with the smallest consumer subtree.
- Extract frequently changing regions into components.
- Pass stable children into wrappers rather than recreating expensive content.
- Split contexts by domain and update frequency.
- Stabilize provider object/function values when useful.
- Use selector-based external stores for fine-grained subscriptions.
- Subscribe to primitives or stable immutable slices.
- Avoid mirroring props to state through effects.
- Derive values during render when possible.
- Avoid updating state to the same semantic value.
- Batch related updates; React batches common async updates automatically.
- Avoid `flushSync` except when immediate DOM synchronization is required.
- Keep high-frequency pointer/scroll state outside broad application context.
- Use refs for values that do not affect visual output.
- Unsubscribe listeners and cancel timers/requests on cleanup.
- Avoid component definitions inside another component’s render.
- Preserve element type and stable keys to prevent remounts.
- Do not change keys merely to “refresh” components unless reset is intended.

## 3. Render-cost reduction and memoization

- Use `memo` for expensive components that often receive identical props.
- Use `useMemo` for measurably expensive pure calculations.
- Use `useMemo` to stabilize object/array props only when it unlocks a skip.
- Use `useCallback` when function identity matters to a memoized consumer or dependency.
- Prefer smaller primitive props over broad objects.
- Preserve structural sharing in immutable updates.
- Avoid deep cloning entire state trees.
- Avoid deep custom comparators unless proven cheaper than rendering.
- Ensure custom comparators include function props to avoid stale closures.
- Move constants and invariant JSX outside component bodies when appropriate.
- Precompute indexes and normalized fields for repeated lookup/filter operations.
- Replace repeated O(n) lookups with Map/Set where the workload justifies it.
- Cache at the correct lifetime: render, component, module, request, session, CDN.
- Bound caches with TTL/LRU/size limits and explicit invalidation.
- Use React Compiler for automatic memoization where compatible.
- Use compiler directives only as targeted escape hatches.

## 4. Scheduling and responsiveness

- Keep input updates urgent.
- Wrap expensive non-urgent state updates in `startTransition`/`useTransition`.
- Use `useDeferredValue` when a slow subtree can lag behind an immediate value.
- Show pending or stale visual states without blocking input.
- Break long synchronous work into chunks with yields.
- Use requestAnimationFrame for frame-aligned visual writes.
- Use idle time for non-essential work with a timeout and fallback.
- Avoid chaining many microtasks that starve rendering.
- Move CPU-heavy pure work to Web Workers.
- Use transferables for large ArrayBuffers to avoid copying.
- Pool workers for repeated tasks; terminate unused workers.
- Prioritize visible/interactive work over prefetch and analytics.
- Use `Activity` for hidden preserved UI and lower-priority hidden work.

## 5. Lists, tables, trees, and large collections

- Virtualize large scrollable collections.
- Tune overscan based on scroll speed and row complexity.
- Paginate or cursor-load data instead of transferring everything.
- Use infinite loading with backpressure and request deduplication.
- Render progressively in chunks for non-scroll layouts.
- Use stable domain keys, never mutable array positions for changing lists.
- Memoize expensive row components when row props are stable.
- Avoid inline object/style/function churn only when it defeats row memoization.
- Keep selection/focus state keyed by stable IDs.
- Index hierarchical data rather than recursively scanning entire trees.
- Collapse or unmount deeply hidden branches when state preservation is unnecessary.
- Use `content-visibility: auto` for large offscreen document sections.
- Preserve accessibility semantics and keyboard behavior under virtualization.

## 6. Effects, events, subscriptions, and observers

- Remove effects that merely derive render data.
- Narrow effect dependencies by restructuring code, not suppressing lint rules.
- Keep subscriptions stable and read latest non-reactive values via appropriate APIs.
- Debounce search, validation, and autosave intent.
- Throttle continuous scroll/resize/pointer work.
- Use passive listeners for scroll/touch listeners that never call `preventDefault`.
- Prefer IntersectionObserver to repeated scroll geometry polling.
- Prefer ResizeObserver to repeated size polling.
- Centralize or delegate large sets of similar DOM interactions where suitable.
- Remember React already delegates many synthetic events internally.
- Avoid allocating thousands of closures only when profiling shows allocation/GC cost.
- Cancel stale fetches with AbortController.
- Guard against race conditions from out-of-order responses.

## 7. Network, data, and server-state optimization

- Begin independent requests concurrently to avoid waterfalls.
- Deduplicate identical in-flight requests.
- Cache server state separately from local UI state.
- Select stale time based on data volatility.
- Use background revalidation for acceptable stale data.
- Prefetch likely navigation targets on high-confidence intent.
- Avoid aggressive prefetch on constrained networks or data saver.
- Abort obsolete search and route requests.
- Normalize entities and update only changed records.
- Use selectors to avoid broad cache subscriber updates.
- Paginate and request only required fields.
- Compress JSON and consider compact protocols for very large payloads.
- Use HTTP caching: Cache-Control, ETag, immutable asset fingerprints.
- Serve static assets via CDN close to users.
- Aggregate chatty APIs through a backend-for-frontend when appropriate.
- Stream server-rendered HTML and data to improve progressive display.
- Avoid serial request chains created by nested client effects.

## 8. JavaScript delivery and bundle optimization

- Use production builds and modern output targets.
- Route-split screens with dynamic imports.
- Feature-split editors, charts, maps, modals, and admin-only tools.
- Import heavy libraries on interaction or intent.
- Prefetch likely next chunks; preload only critical resources.
- Avoid over-splitting into excessive tiny chunks.
- Inspect duplicate dependencies across async chunks.
- Prefer modular imports over broad barrel imports when tree shaking suffers.
- Ensure package side effects metadata is correct.
- Remove polyfills not needed by supported browsers.
- Replace large libraries with platform APIs or smaller focused modules when justified.
- Lazy-load third-party scripts and gate them by consent/need.
- Self-host or subset fonts; minimize weights and character ranges.
- Use compression and immutable hashed filenames.
- Add hard or warning bundle budgets to CI.

## 9. Image, font, and media optimization

- Use responsive `srcset`/`sizes` and correctly sized source images.
- Prefer AVIF/WebP with fallback where appropriate.
- Set width/height or aspect-ratio to reserve layout space.
- Lazy-load below-the-fold images.
- Eager-load and prioritize the real LCP image; do not lazy-load it.
- Use `decoding="async"` for non-critical images.
- Preload only the confirmed critical image/font.
- Avoid CSS background images for important responsive content when `<img>` is better.
- Compress SVGs and avoid enormous path complexity.
- Use video poster images, deferred media loading, and adaptive streams.
- Use `font-display` and metric-compatible fallbacks to reduce invisible text and shifts.

## 10. Browser layout, paint, and compositing

- Batch DOM reads, then writes.
- Avoid forced synchronous layout in loops.
- Animate transform and opacity rather than layout properties.
- Use `will-change` sparingly and temporarily.
- Apply CSS `contain` to independent complex widgets.
- Use `content-visibility` for large offscreen sections.
- Reduce DOM depth and node count.
- Avoid giant paint regions, excessive blur, filters, shadows, and transparency.
- Limit expensive sticky/fixed layers and overlapping composited surfaces.
- Prefer CSS over JavaScript for simple visual state and animations.
- Honor `prefers-reduced-motion`.
- Reserve async content dimensions to reduce CLS.

## 11. SSR, hydration, and architecture

- Server-render meaningful initial content when startup performance or SEO requires it.
- Stream HTML instead of waiting for the full tree.
- Place Suspense boundaries around independently ready regions.
- Avoid sending client JavaScript for static content.
- Use Server Components through a supported framework/bundler integration.
- Keep interactive client islands small.
- Prevent hydration mismatches that force client replacement work.
- Delay non-critical hydration only through supported framework patterns.
- Cache server rendering and data at suitable request/CDN lifetimes.
- Preload discovered critical assets without flooding bandwidth.
- Use static generation for stable pages and incremental regeneration where supported.

## 12. Memory and lifecycle

- Remove listeners, observers, intervals, animation frames, and workers.
- Abort requests and discard obsolete results.
- Bound caches and history buffers.
- Avoid retaining large data in closures and detached nodes.
- Revoke object URLs.
- Release media streams, sockets, and subscriptions.
- Use WeakMap/WeakSet where object-key lifetime should not be extended.
- Profile long-session navigation and repeated open/close flows.

## 13. React-specific cautions

- `memo`, `useMemo`, and `useCallback` are optimizations, not correctness tools.
- Hook dependency lint warnings should be resolved through design, not blindly disabled.
- Suspense-enabled data fetching without a framework integration remains specialized.
- Transitions cannot control text inputs directly; update the input urgently and defer downstream work.
- Development StrictMode intentionally surfaces unsafe behavior and changes counts.
- React Compiler reduces manual memoization needs but does not fix network, DOM, algorithm, or browser bottlenecks.
