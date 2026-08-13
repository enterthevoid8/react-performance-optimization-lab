# Production React Performance Checklist

## Before optimization

- [ ] Name the slow user journey and target percentile.
- [ ] Reproduce with realistic data and production build.
- [ ] Capture React, browser, network, and field evidence.
- [ ] Identify whether the bottleneck is frequency, cost, scheduling, delivery, browser work, memory, or backend.

## Rendering

- [ ] State is colocated and broad contexts are split.
- [ ] Stable keys preserve intended identity.
- [ ] Derived data is not synchronized through unnecessary effects.
- [ ] Memoization is limited to measured expensive paths.
- [ ] Store selectors return stable primitive/immutable snapshots.

## Interaction

- [ ] Urgent input remains responsive.
- [ ] Non-urgent expensive updates use transitions/deferred values when useful.
- [ ] Long CPU work is chunked or moved to Workers.
- [ ] Scroll/pointer/resize handlers are rate-limited.
- [ ] Animations avoid layout where possible and support reduced motion.

## Lists and data

- [ ] Large collections are paginated, virtualized, or progressively rendered.
- [ ] Requests are concurrent where independent and deduplicated where identical.
- [ ] Obsolete requests are aborted and races are handled.
- [ ] Cache freshness and invalidation are explicit.
- [ ] Payloads include only required fields.

## Delivery

- [ ] Initial JavaScript and CSS meet budgets.
- [ ] Heavy routes/features are split at useful boundaries.
- [ ] Third-party scripts have owners, budgets, and loading policies.
- [ ] Images use correct dimensions, formats, priority, and stable geometry.
- [ ] Fonts are subset and limited.

## Validation

- [ ] Production RUM shows improvement without harming another segment.
- [ ] React commit time and browser long tasks improved where expected.
- [ ] Memory remains stable across repeated workflows.
- [ ] Accessibility and behavior remain correct.
- [ ] A regression test, budget, or dashboard protects the gain.
