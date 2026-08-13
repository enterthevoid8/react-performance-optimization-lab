import { Profiler, useEffect, useMemo, useState } from 'react';
import { subscribeToWebVitals } from '../../core/webVitals.js';

function ProfiledTree({ density }) {
  const rows = useMemo(() => Array.from({ length: density }, (_, index) => ({ id: index, value: Math.sqrt(index * 991) })), [density]);
  return <div className="dense-grid">{rows.map((row) => <span key={row.id}>{row.value.toFixed(2)}</span>)}</div>;
}

export default function ProfilingDemo() {
  const [density, setDensity] = useState(500);
  const [records, setRecords] = useState([]);
  const [metrics, setMetrics] = useState(new Map());
  const [longTasks, setLongTasks] = useState(0);

  useEffect(() => subscribeToWebVitals(setMetrics), []);
  useEffect(() => {
    if (!('PerformanceObserver' in window)) return undefined;
    let observer;
    try {
      observer = new PerformanceObserver((list) => setLongTasks((value) => value + list.getEntries().length));
      observer.observe({ type: 'longtask', buffered: true });
    } catch { return undefined; }
    return () => observer.disconnect();
  }, []);

  function onRender(id, phase, actualDuration, baseDuration, startTime, commitTime) {
    setRecords((current) => [{ id, phase, actualDuration, baseDuration, startTime, commitTime }, ...current].slice(0, 8));
  }

  function measuredUpdate(nextDensity) {
    performance.mark('density-update-start');
    setDensity(nextDensity);
    requestAnimationFrame(() => {
      performance.mark('density-update-painted');
      performance.measure('density-update-to-next-frame', 'density-update-start', 'density-update-painted');
    });
  }

  return (
    <div className="stack">
      <section className="panel">
        <h2>Core Web Vitals snapshot</h2>
        <div className="metric-grid">{['LCP', 'INP', 'CLS', 'FCP', 'TTFB'].map((name) => { const metric = metrics.get(name); return <article className="metric-card" key={name}><strong>{name}</strong><span>{metric ? metric.value.toFixed(name === 'CLS' ? 3 : 0) : '—'}</span><small>{metric?.rating ?? 'collecting'}</small></article>; })}<article className="metric-card"><strong>Long tasks</strong><span>{longTasks}</span><small>observer count</small></article></div>
      </section>
      <section className="panel">
        <div className="row-between"><div><h2>React Profiler</h2><p>actualDuration is work for this update; baseDuration estimates an un-memoized full render.</p></div><label>Rows <input type="range" min="100" max="1800" step="100" value={density} onChange={(event) => measuredUpdate(Number(event.target.value))} /> {density}</label></div>
        <Profiler id="ProfiledTree" onRender={onRender}><ProfiledTree density={density} /></Profiler>
        <div className="table-wrap"><table><thead><tr><th>Phase</th><th>Actual</th><th>Base</th><th>Commit</th></tr></thead><tbody>{records.map((record, index) => <tr key={`${record.commitTime}-${index}`}><td>{record.phase}</td><td>{record.actualDuration.toFixed(2)} ms</td><td>{record.baseDuration.toFixed(2)} ms</td><td>{record.commitTime.toFixed(1)}</td></tr>)}</tbody></table></div>
      </section>
      <section className="panel"><h2>Measurement stack</h2><ul className="check-list"><li>Production RUM: user device, network, geography, and real navigation data.</li><li>Browser Performance: scripting, style, layout, paint, long tasks, React tracks.</li><li>React Profiler: which component rendered, why, and how long it took.</li><li>Bundle analyzer: initial, async, duplicated, and unused JavaScript.</li><li>Memory panel: detached DOM, listener leaks, retained caches, and heap growth.</li></ul></section>
    </div>
  );
}
