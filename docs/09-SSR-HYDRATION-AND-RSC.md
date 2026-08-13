# SSR, Hydration, and Server Components

## Client rendering

A client-only SPA can be excellent after startup, but the browser must download and execute enough JavaScript before React produces meaningful content.

## Server rendering

SSR sends initial HTML. Streaming can reveal ready regions progressively. Hydration attaches client behavior. SSR improves content delivery only when server latency, caching, data fetching, and client bundle size are also controlled.

## Hydration costs and mismatches

The browser still executes client component code during hydration. Mismatched server/client output can trigger warnings and replacement work. Sources include time, random values, locale differences, browser-only branches, and invalid HTML nesting.

## Server Components

Server Components can keep non-interactive rendering and data access on the server, reducing client JavaScript. They require framework/bundler integration; they are not simply a hook added to a client-only Vite SPA.

## Architectural optimizations

- Render static content without shipping its component logic to the client.
- Keep client boundaries around actual interaction.
- Stream independent regions through Suspense boundaries.
- Cache data and rendered output at valid lifetimes.
- Avoid sequential server fetches just as you avoid client waterfalls.
- Use static generation for stable content.

See `examples/streaming-ssr/` for a focused architectural sketch.
