# Network and Server State

## Avoid effect waterfalls

Independent requests should start together. Nested components that fetch only after mounting can serialize data discovery. Route loaders, server aggregation, or a query orchestration layer can begin work earlier.

## Cache dimensions

- Key: include every input that changes the response.
- Freshness: stale time and revalidation policy.
- Ownership: component, app session, service worker, browser HTTP cache, CDN.
- Invalidation: event, mutation, TTL, focus/reconnect, manual action.
- Capacity: size and eviction.

## In-flight deduplication

Store the promise for a key while it is pending. Concurrent consumers await the same promise. Remove it on settlement and publish one immutable snapshot.

## Cancellation and races

Abort requests for obsolete searches or route transitions. Even with cancellation, guard against responses resolving out of order. Keep request identity or version tokens where APIs cannot be aborted.

## Prefetching

Prefetch when probability and benefit exceed bandwidth and CPU cost. Pointer hover, focus, viewport proximity, and known navigation sequences are common signals. Respect reduced-data conditions.
