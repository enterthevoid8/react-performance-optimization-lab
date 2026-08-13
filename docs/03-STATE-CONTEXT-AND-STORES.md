# State, Context, and Stores

## Classify state first

- Local ephemeral UI state: input value, open/closed, hover, selection.
- Shared client state: auth session, feature flags, cart UI.
- Server state: remote data with freshness, retries, cache, and invalidation.
- URL state: filters, pagination, shareable navigation.
- Non-visual mutable values: refs, handles, timestamps.

Mixing these lifetimes creates broad subscriptions and duplicated caches.

## Context performance

Every consumer reading a context is eligible to update when the provider value changes. Improve context usage by:

- Splitting unrelated domains.
- Splitting frequently and rarely changing values.
- Stabilizing object/function provider values when necessary.
- Moving providers closer to actual consumers.
- Avoiding high-frequency pointer or animation state in broad context.

Context itself has no selector API. Selector-based external stores can expose stable snapshots through `useSyncExternalStore`.

## Store selector requirements

A selector optimization depends on stable snapshots. Returning a new object on every `getSnapshot` call can cause repeated rendering. Prefer primitive slices or memoized immutable objects.

## State normalization

For entity-heavy applications, store entities by ID and preserve references for unchanged records. A list can then pass stable IDs or stable entity objects to memoized rows.
