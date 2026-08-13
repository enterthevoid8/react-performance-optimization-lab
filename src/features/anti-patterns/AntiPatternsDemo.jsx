import { useState } from 'react';

const antiPatterns = [
  ['Index keys in mutable lists', 'State can attach to the wrong row after insertions, removals, or sorting.', 'Use stable domain identifiers.'],
  ['Component definitions inside render', 'A new component type remounts on every parent render.', 'Define components at module scope.'],
  ['Effect-derived state', 'Creates an extra render and synchronization bugs.', 'Derive during render or memoize expensive derivation.'],
  ['Global context for high-frequency state', 'Every consumer can re-render for pointer, scroll, or keystroke updates.', 'Colocate, split contexts, or use selector-based stores.'],
  ['Deep custom memo comparator', 'The comparison can be slower than rendering and can hide stale closures.', 'Compare a small immutable shape or redesign props.'],
  ['Unbounded caches', 'Memory grows throughout long sessions.', 'Use LRU, TTL, size bounds, invalidation, and cleanup.'],
  ['Fetch waterfall', 'Child requests begin only after parent data arrives.', 'Start independent requests together or use route loaders/server aggregation.'],
  ['Layout read/write interleaving', 'Forces repeated synchronous layout.', 'Batch reads, then writes; use rAF for visual updates.'],
  ['Premature eager loading', 'Initial bundles and network contention grow.', 'Load probable critical resources; defer the rest.'],
  ['Optimizing development mode only', 'StrictMode and source maps distort timings.', 'Validate production builds on representative devices.'],
];

export default function AntiPatternsDemo() {
  const [expanded, setExpanded] = useState(null);
  return (
    <div className="stack">
      <section className="panel">
        <h2>Common failure modes</h2>
        <div className="accordion">{antiPatterns.map(([name, impact, fix], index) => <article key={name}><button onClick={() => setExpanded((value) => value === index ? null : index)}><span>{name}</span><span>{expanded === index ? '−' : '+'}</span></button>{expanded === index && <div><p><strong>Impact:</strong> {impact}</p><p><strong>Better:</strong> {fix}</p></div>}</article>)}</div>
      </section>
      <section className="panel callout"><strong>Review principle:</strong> an optimization should have a hypothesis, evidence, a measurable result, and an understood maintenance cost.</section>
    </div>
  );
}
