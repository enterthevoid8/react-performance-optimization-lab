# Bundles, Assets, and Third Parties

## JavaScript cost is more than transfer size

Downloaded JavaScript must be decompressed, parsed, compiled, and executed. A slower device can spend far longer on CPU than the network spent transferring compressed bytes.

## Splitting strategy

- Route boundary: screens not needed for first view.
- Feature boundary: rich editor, chart, map, payment flow.
- Interaction boundary: tool loaded only after intent.
- Role boundary: admin or internal functionality.

Avoid turning every component into a chunk. Requests, scheduling, duplication, and cache churn can outweigh savings.

## Third-party governance

Inventory owner, purpose, bytes, main-thread time, privacy/consent, failure behavior, and removal criteria. Load non-critical tags after interaction or idle time and isolate them where possible.

## Images and fonts

Serve the right dimensions and format. Reserve geometry. Prioritize the actual LCP resource, but lazy-load offscreen media. Subset fonts and avoid many weights.

## This repository

`npm run analyze` creates `stats.html`. `npm run build:budget` enforces simple raw output budgets. Real teams should track compressed initial-route budgets and compare changes in CI.
