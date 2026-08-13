import { useMemo, useState } from 'react';

const PRODUCTS = Array.from({ length: 25_000 }, (_, index) => ({
  id: index,
  name: `Product ${String(index).padStart(5, '0')}`,
  category: ['hardware', 'software', 'service'][index % 3],
  score: (index * 47) % 101,
}));

function deriveProducts(query, minimumScore) {
  const normalized = query.trim().toLowerCase();
  return PRODUCTS.filter(
    (product) => product.score >= minimumScore && (!normalized || product.name.toLowerCase().includes(normalized)),
  )
    .sort((a, b) => b.score - a.score || a.id - b.id)
    .slice(0, 100);
}

function time(factory) {
  const start = performance.now();
  const value = factory();
  return { value, duration: performance.now() - start };
}

export default function ExpensiveComputationDemo() {
  const [query, setQuery] = useState('');
  const [minimumScore, setMinimumScore] = useState(70);
  const [unrelated, setUnrelated] = useState(0);

  const naive = time(() => deriveProducts(query, minimumScore));
  const memoized = useMemo(() => time(() => deriveProducts(query, minimumScore)), [query, minimumScore]);

  return (
    <div className="stack">
      <section className="panel toolbar">
        <label>Search <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <label>Minimum score <input type="range" min="0" max="100" value={minimumScore} onChange={(event) => setMinimumScore(Number(event.target.value))} /> {minimumScore}</label>
        <button onClick={() => setUnrelated((value) => value + 1)}>Unrelated update {unrelated}</button>
      </section>
      <section className="comparison-grid">
        <article className="panel bad-example">
          <h2>Every render</h2>
          <div className="metric-value">{naive.duration.toFixed(2)} ms</div>
          <p>{naive.value.length} rows derived. Click the unrelated update to repeat all work.</p>
        </article>
        <article className="panel good-example">
          <h2>Dependency-based memoization</h2>
          <div className="metric-value">{memoized.duration.toFixed(2)} ms</div>
          <p>{memoized.value.length} rows derived only when query or threshold changes.</p>
        </article>
      </section>
      <section className="panel">
        <h2>Higher-leverage alternatives</h2>
        <div className="card-grid">
          <article className="concept-card"><h3>Change the algorithm</h3><p>Indexes, Maps, binary search, pre-sorted data, and normalized fields often beat memoization.</p></article>
          <article className="concept-card"><h3>Compute upstream</h3><p>Move stable aggregation to the server, build step, loader, or database.</p></article>
          <article className="concept-card"><h3>Compute less</h3><p>Paginate, virtualize, filter incrementally, and return only fields needed by the view.</p></article>
          <article className="concept-card"><h3>Schedule or offload</h3><p>Use transitions for rendering priority and Workers for CPU-heavy pure computation.</p></article>
        </div>
      </section>
    </div>
  );
}
