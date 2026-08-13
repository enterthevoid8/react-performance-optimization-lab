import { useEffect, useState } from 'react';
import { queryCache, useCachedQuery } from '../../core/queryCache.js';
import { fetchDashboard, getRequestCount, resetRequestCount } from './fakeApi.js';
import { RenderCounter } from '../../core/RenderCounter.jsx';

function NaiveConsumer({ name, refreshToken }) {
  const [data, setData] = useState(null);
  useEffect(() => { let active = true; fetchDashboard().then((value) => active && setData(value)); return () => { active = false; }; }, [refreshToken]);
  return <article className="demo-card"><RenderCounter label={`${name} renders`} compact /><p>{data ? `Request #${data.requestNumber} at ${data.generatedAt}` : 'Loading…'}</p></article>;
}

function CachedConsumer({ name }) {
  const query = useCachedQuery('dashboard', fetchDashboard, { staleTime: 20_000 });
  return <article className="demo-card"><RenderCounter label={`${name} renders`} compact /><p>{query.data ? `Shared request #${query.data.requestNumber} at ${query.data.generatedAt}` : query.status}</p><button onClick={query.refetch}>Force refetch</button></article>;
}

export default function ServerStateDemo() {
  const [refreshToken, setRefreshToken] = useState(0);
  const [version, setVersion] = useState(0);
  const reset = () => { resetRequestCount(); queryCache.clear(); setVersion((value) => value + 1); };
  return (
    <div className="stack" key={version}>
      <section className="toolbar panel"><button onClick={reset}>Reset experiment</button><span>Network requests: {getRequestCount()}</span></section>
      <section className="comparison-grid">
        <div className="panel bad-example"><h2>Before: component-owned fetching</h2><p>Two consumers create two requests and separate caches.</p><NaiveConsumer name="Widget A" refreshToken={refreshToken} /><NaiveConsumer name="Widget B" refreshToken={refreshToken} /><button onClick={() => setRefreshToken((value) => value + 1)}>Refresh both</button></div>
        <div className="panel good-example"><h2>After: shared query cache</h2><p>Concurrent subscribers reuse one in-flight promise and one snapshot.</p><CachedConsumer name="Widget A" /><CachedConsumer name="Widget B" /><button onClick={() => { queryCache.invalidate('dashboard'); setVersion((value) => value + 1); }}>Invalidate</button></div>
      </section>
      <section className="panel"><h2>Production cache checklist</h2><ul className="check-list"><li>Separate server state from local UI state.</li><li>Choose stale time based on business freshness, not guesswork.</li><li>Deduplicate in-flight requests and cancel obsolete work.</li><li>Prefetch likely navigation targets without blocking current interaction.</li><li>Use pagination, normalized entities, and selective subscriptions.</li></ul></section>
    </div>
  );
}
