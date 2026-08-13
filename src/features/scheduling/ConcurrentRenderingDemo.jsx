import { memo, useDeferredValue, useMemo, useState, useTransition } from 'react';

const ITEMS = Array.from({ length: 12_000 }, (_, index) => `Search result ${index} — ${(index * 7919) % 100003}`);

const SlowResults = memo(function SlowResults({ query }) {
  const results = useMemo(() => {
    const normalized = query.toLowerCase();
    const found = ITEMS.filter((item) => item.toLowerCase().includes(normalized)).slice(0, 80);
    let checksum = 0;
    for (let index = 0; index < 700_000; index += 1) checksum = (checksum + index) % 99991;
    return { found, checksum };
  }, [query]);
  return <div className="result-list">{results.found.map((item) => <div key={item}>{item}</div>)}</div>;
});

export default function ConcurrentRenderingDemo() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [tab, setTab] = useState('all');
  const [isPending, startTransition] = useTransition();

  return (
    <div className="stack">
      <section className="panel">
        <h2>useDeferredValue: keep input urgent</h2>
        <label className="field">Search 12,000 records
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try 12 or result 8" />
        </label>
        <div className="status-row">
          <span>Immediate value: “{query}”</span>
          <span>Deferred value: “{deferredQuery}”</span>
          {query !== deferredQuery && <span className="badge">Updating results…</span>}
        </div>
        <SlowResults query={deferredQuery} />
      </section>
      <section className="panel">
        <h2>useTransition: mark non-urgent updates</h2>
        <div className="toolbar">
          {['all', 'active', 'archived', 'analytics'].map((nextTab) => (
            <button
              key={nextTab}
              className={tab === nextTab ? 'selected' : ''}
              onClick={() => startTransition(() => setTab(nextTab))}
            >
              {nextTab}
            </button>
          ))}
          {isPending && <span className="badge">Transition pending…</span>}
        </div>
        <ExpensiveTab tab={tab} />
      </section>
      <section className="panel callout">
        <strong>Important:</strong> transitions do not make work cheaper. They let React interrupt and prioritize updates so the interface stays responsive.
      </section>
    </div>
  );
}

function ExpensiveTab({ tab }) {
  const rows = useMemo(() => Array.from({ length: 900 }, (_, index) => `${tab} row ${index}`), [tab]);
  return <div className="dense-grid">{rows.map((row) => <span key={row}>{row}</span>)}</div>;
}
