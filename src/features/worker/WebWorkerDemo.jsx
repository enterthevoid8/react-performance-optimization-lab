import { useEffect, useRef, useState } from 'react';

function sortOnMainThread(size) {
  const startedAt = performance.now();
  const data = Array.from({ length: size }, (_, index) => ((index * 48271) % 2147483647) / 2147483647);
  data.sort((a, b) => b - a);
  return { duration: performance.now() - startedAt, top: data.slice(0, 10) };
}

export default function WebWorkerDemo() {
  const [size, setSize] = useState(300_000);
  const [result, setResult] = useState(null);
  const [ticks, setTicks] = useState(0);
  const workerRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => setTicks((value) => value + 1), 100);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => () => workerRef.current?.terminate(), []);

  function runWorker() {
    workerRef.current?.terminate();
    const worker = new Worker(new URL('../../workers/sort.worker.js', import.meta.url), { type: 'module' });
    workerRef.current = worker;
    setResult({ mode: 'worker', pending: true });
    worker.onmessage = (event) => setResult({ mode: 'worker', ...event.data });
    worker.postMessage({ size });
  }

  function runMain() {
    setResult({ mode: 'main', pending: true });
    const value = sortOnMainThread(size);
    setResult({ mode: 'main', ...value });
  }

  return (
    <div className="stack">
      <section className="panel toolbar"><label>Items <input type="range" min="50000" max="700000" step="50000" value={size} onChange={(event) => setSize(Number(event.target.value))} /> {size.toLocaleString()}</label><button onClick={runMain}>Sort on main thread</button><button onClick={runWorker}>Sort in Worker</button></section>
      <section className="comparison-grid">
        <article className="panel"><h2>Responsiveness heartbeat</h2><div className="metric-value">{ticks}</div><p>A main-thread sort may pause this counter; a Worker should not.</p></article>
        <article className="panel"><h2>Latest result</h2>{!result ? <p>Run an experiment.</p> : result.pending ? <p>Working…</p> : <><div className="metric-value">{result.duration.toFixed(1)} ms</div><p>Mode: {result.mode}</p><small>{result.top.map((value) => value.toFixed(4)).join(', ')}</small></>}</article>
      </section>
      <section className="panel callout"><strong>Trade-off:</strong> Workers add startup, serialization, memory, and architectural complexity. Transfer ArrayBuffers for large binary payloads and use a worker pool for repeated jobs.</section>
    </div>
  );
}
