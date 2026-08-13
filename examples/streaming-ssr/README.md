# Streaming SSR Architecture Sketch

A full production Server Components or streaming SSR setup is best built through a framework that owns routing, asset discovery, hydration, and data integration. The core React primitive is `renderToPipeableStream` on Node or `renderToReadableStream` in Web Streams environments.

```jsx
import { renderToPipeableStream } from 'react-dom/server';

app.get('*', (request, response) => {
  let didError = false;
  const { pipe, abort } = renderToPipeableStream(<App url={request.url} />, {
    bootstrapScripts: ['/assets/client.js'],
    onShellReady() {
      response.statusCode = didError ? 500 : 200;
      response.setHeader('content-type', 'text/html');
      pipe(response);
    },
    onShellError(error) {
      response.statusCode = 500;
      response.send('<h1>Unable to render</h1>');
    },
    onError(error) {
      didError = true;
      console.error(error);
    },
  });

  setTimeout(abort, 10_000);
});
```

Key performance concerns: start independent data work early, stream useful boundaries, cache safely, emit correct asset hints, avoid hydration mismatches, keep client boundaries small, and measure server response plus interaction readiness.
