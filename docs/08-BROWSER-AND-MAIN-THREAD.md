# Browser and Main-Thread Performance

## Rendering pipeline

JavaScript can mutate styles or DOM. The browser may recalculate style, perform layout, paint pixels, and composite layers. Not every update requires every stage.

## Layout thrashing

Reading geometry after a write can force the browser to synchronously flush style/layout. In loops, repeated read-write alternation multiplies cost. Gather reads first, compute, then apply writes.

## Animation

Transform and opacity can often be handled during compositing. Width, height, top, and left commonly affect layout. `will-change` can promote resources but consumes memory and should not be applied broadly.

## Observers

Use IntersectionObserver and ResizeObserver rather than high-frequency manual polling. Observer callbacks still require restraint; batch expensive work.

## Workers

Workers cannot directly manipulate the DOM. They are best for pure computation, parsing, image processing, search indexing, and transformations. Account for startup and message serialization.

## Memory

Performance degrades when long sessions retain detached nodes, event listeners, large closures, caches, media resources, or workers. Reproduce navigation/open-close cycles and inspect retained objects.
