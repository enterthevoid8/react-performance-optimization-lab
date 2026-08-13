const layers = [
  ['1. User impact', 'Define the interaction or loading problem and a measurable target.'],
  ['2. Evidence', 'Use React DevTools, browser Performance, Web Vitals, production RUM, and bundle reports.'],
  ['3. Root cause', 'Render frequency, render cost, main-thread CPU, network, layout/paint, memory, or server latency.'],
  ['4. Narrow fix', 'Apply the smallest optimization that attacks the measured bottleneck.'],
  ['5. Verify', 'Compare before/after under representative devices, data sizes, and production builds.'],
  ['6. Guardrail', 'Add tests, budgets, telemetry, and comments explaining non-obvious optimizations.'],
];

const priorities = [
  { name: 'Eliminate unnecessary work', examples: 'Remove duplicate requests, derived effect state, remounts, and rendering outside the viewport.' },
  { name: 'Reduce work per update', examples: 'Cheaper algorithms, indexing, memoization, smaller subtrees, CSS containment.' },
  { name: 'Schedule work better', examples: 'Transitions, deferred values, chunking, requestAnimationFrame, idle callbacks.' },
  { name: 'Move work elsewhere', examples: 'Web Workers, server computation, build-time generation, CDN transforms.' },
  { name: 'Deliver less code/data', examples: 'Code splitting, tree shaking, compression, pagination, image sizing, caching.' },
];

export default function OverviewDemo() {
  return (
    <div className="stack">
      <section className="panel callout">
        <h2>Performance is a system property</h2>
        <p>
          React rendering is only one layer. A fast component can still live inside a slow page caused by JavaScript
          parsing, network waterfalls, layout shifts, expensive paint, oversized images, or an overloaded API.
        </p>
      </section>
      <section className="panel">
        <h2>Recommended optimization order</h2>
        <div className="timeline">
          {layers.map(([title, detail]) => (
            <article key={title}>
              <strong>{title}</strong>
              <span>{detail}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>Five levers</h2>
        <div className="card-grid">
          {priorities.map((priority) => (
            <article className="concept-card" key={priority.name}>
              <h3>{priority.name}</h3>
              <p>{priority.examples}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="panel two-column">
        <div>
          <h2>Good optimization targets</h2>
          <ul className="check-list">
            <li>Repeated expensive renders with unchanged inputs</li>
            <li>Slow interactions and long main-thread tasks</li>
            <li>Large DOM trees and offscreen content</li>
            <li>Network waterfalls and duplicated requests</li>
            <li>Large initial JavaScript and image payloads</li>
          </ul>
        </div>
        <div>
          <h2>Warning signs</h2>
          <ul className="warning-list">
            <li>Adding useMemo everywhere without profiling</li>
            <li>Custom deep equality checks that cost more than rendering</li>
            <li>Testing only in development StrictMode</li>
            <li>Optimizing microbenchmarks while ignoring UX metrics</li>
            <li>Using index keys for changing collections</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
