import { useRef, useState } from 'react';

let analyticsPromise;
function preloadAnalytics() {
  analyticsPromise ??= import('./heavyAnalytics.js');
  return analyticsPromise;
}

export default function CodeSplittingDemo() {
  const [status, setStatus] = useState('Heavy analytics chunk not requested.');
  const [result, setResult] = useState(null);
  const requestedAt = useRef(null);

  async function runAnalytics() {
    requestedAt.current = performance.now();
    setStatus('Loading chunk and calculating…');
    const module = await preloadAnalytics();
    setResult(module.analyzeDataset());
    setStatus(`Ready in ${(performance.now() - requestedAt.current).toFixed(1)} ms`);
  }

  return (
    <div className="stack">
      <section className="panel">
        <h2>Interaction-triggered import</h2>
        <p>{status}</p>
        <button onPointerEnter={preloadAnalytics} onFocus={preloadAnalytics} onClick={runAnalytics}>Run analytics</button>
        {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
        <p className="note">Hover or focus starts a speculative prefetch; click uses the same promise.</p>
      </section>
      <section className="panel">
        <h2>Chunking hierarchy</h2>
        <div className="timeline">
          <article><strong>Route-level</strong><span>Lazy-load screens users may never visit.</span></article>
          <article><strong>Feature-level</strong><span>Editors, charts, maps, modals, and admin tools.</span></article>
          <article><strong>Interaction-level</strong><span>Import only when intent is detected.</span></article>
          <article><strong>Library-level</strong><span>Prefer modular imports and avoid accidental barrel-file fan-out.</span></article>
        </div>
      </section>
      <section className="panel two-column">
        <div><h3>Do</h3><ul className="check-list"><li>Inspect compressed chunk sizes</li><li>Set bundle budgets</li><li>Preload only high-confidence next resources</li><li>Handle stale chunk load failures</li></ul></div>
        <div><h3>Avoid</h3><ul className="warning-list"><li>Hundreds of tiny request-bound chunks</li><li>Duplicated dependencies across chunks</li><li>Loading analytics before consent or need</li><li>Assuming tree shaking fixes side-effectful modules</li></ul></div>
      </section>
    </div>
  );
}
