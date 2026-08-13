import { Suspense, useDeferredValue, useMemo, useState } from 'react';
import { DEMOS } from './core/demoRegistry.js';
import { ErrorBoundary } from './core/ErrorBoundary.jsx';

function App() {
  const [selectedId, setSelectedId] = useState('overview');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const selected = DEMOS.find((demo) => demo.id === selectedId) ?? DEMOS[0];
  const Demo = selected.component;
  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    if (!normalized) return DEMOS;
    return DEMOS.filter((demo) =>
      `${demo.title} ${demo.summary} ${demo.category}`.toLowerCase().includes(normalized),
    );
  }, [deferredQuery]);

  const grouped = useMemo(
    () =>
      filtered.reduce((groups, demo) => {
        (groups[demo.category] ??= []).push(demo);
        return groups;
      }, {}),
    [filtered],
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">⚛</span>
          <div>
            <strong>React Performance Lab</strong>
            <small>React 19.2 · Vite 8 · JavaScript</small>
          </div>
        </div>
        <input
          className="nav-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search optimizations…"
          aria-label="Search optimization demos"
        />
        <nav aria-label="Performance demos">
          {Object.entries(grouped).map(([category, demos]) => (
            <section className="nav-group" key={category}>
              <h2>{category}</h2>
              {demos.map((demo) => (
                <button
                  className={selected.id === demo.id ? 'nav-item active' : 'nav-item'}
                  key={demo.id}
                  onClick={() => setSelectedId(demo.id)}
                >
                  <span>{demo.title}</span>
                  <small>{demo.summary}</small>
                </button>
              ))}
            </section>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="eyebrow">{selected.category}</p>
            <h1>{selected.title}</h1>
            <p>{selected.summary}</p>
          </div>
          <div className="header-badges">
            <span className="badge">Compiler: {__REACT_COMPILER_ENABLED__ ? 'ON' : 'OFF'}</span>
            <a className="badge link-badge" href="/docs/OPTIMIZATION_CATALOG.md" target="_blank" rel="noreferrer">
              Catalog ↗
            </a>
          </div>
        </header>
        <ErrorBoundary key={selected.id}>
          <Suspense fallback={<DemoSkeleton />}>
            <Demo />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

function DemoSkeleton() {
  return (
    <section className="panel skeleton-panel" aria-label="Loading demo">
      <div className="skeleton wide" />
      <div className="skeleton" />
      <div className="skeleton" />
    </section>
  );
}

export default App;
