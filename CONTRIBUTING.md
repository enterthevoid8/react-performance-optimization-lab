# Contributing

1. Add a focused demo under `src/features/<category>`.
2. Include a measurable before/after comparison or an explicit trade-off.
3. Keep the demo lazy-loaded through `src/core/demoRegistry.js`.
4. Add pure utility tests where possible.
5. Run `npm run check`.
6. Document when the optimization is useful and when it is harmful.

Avoid adding dependencies merely to demonstrate a wrapper API. Prefer platform and React primitives unless a library demonstrates a production pattern that would otherwise be unrealistic.
