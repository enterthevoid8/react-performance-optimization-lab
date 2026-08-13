# Profiling and Measurement

## Start with a user-visible hypothesis

Examples:

- “Typing in provider search drops frames after 2,000 records.”
- “The dashboard route takes more than 2.5 seconds to show its primary heading on mid-tier Android.”
- “Opening the filter drawer produces a 300 ms interaction delay.”

A useful target names the interaction, population, percentile, environment, and threshold.

## Tool selection

| Question | Best starting tool |
|---|---|
| Which React components rendered and how expensive were they? | React DevTools Profiler / `<Profiler>` |
| What blocked the main thread? | Browser Performance panel and long-task entries |
| Why is the initial page slow for real users? | RUM + Core Web Vitals + server timings |
| Why is the bundle large? | Rollup visualizer and source-map explorer |
| Is memory growing across navigation? | Browser Memory panel and allocation timelines |
| Is the network serialized? | Network waterfall and server traces |

## React Profiler fields

- `actualDuration`: time spent rendering the profiled subtree for this update.
- `baseDuration`: estimated cost to render the full subtree without memoized skips.
- `phase`: mount, update, or nested update.
- `commitTime`: timestamp shared by components committed together.

Do not call state setters synchronously from the profiler callback in a production instrumentation path without considering feedback loops. This lab keeps only a tiny bounded history for demonstration.

## Core Web Vitals

- **LCP**: loading of the primary visible content.
- **INP**: responsiveness across click, tap, and keyboard interactions.
- **CLS**: unexpected visual instability.

Use field data as the primary truth. Lab tools are diagnostic and repeatable but cannot reproduce every device, extension, cache state, geography, and backend condition.

## Measurement errors to avoid

- Profiling a development build and treating absolute durations as production values.
- Recording one run after a warm cache and generalizing it.
- Comparing different data sizes or browser states.
- Measuring a micro-optimization while ignoring a larger network or layout bottleneck.
- Keeping the profiler open and assuming it has zero overhead.
- Optimizing average values while the slowest user segment gets worse.
