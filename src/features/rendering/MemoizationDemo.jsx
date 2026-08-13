import { memo, useCallback, useMemo, useState } from 'react';
import { RenderCounter } from '../../core/RenderCounter.jsx';

function burnCpu(seed) {
  let value = seed;
  for (let index = 0; index < 180_000; index += 1) value = (value * 1.000001 + index) % 9973;
  return value.toFixed(2);
}

function ExpensiveChild({ label, config, onSelect }) {
  const score = burnCpu(config.seed);
  return (
    <article className="demo-card">
      <div className="row-between">
        <h3>{label}</h3>
        <RenderCounter label="renders" compact />
      </div>
      <p>Computed score: {score}</p>
      <button onClick={() => onSelect(label)}>Select</button>
    </article>
  );
}

const MemoChild = memo(ExpensiveChild);

export default function MemoizationDemo() {
  const [counter, setCounter] = useState(0);
  const [theme, setTheme] = useState('calm');
  const [selection, setSelection] = useState('None');

  const stableConfig = useMemo(() => ({ seed: 43 }), []);
  const stableSelect = useCallback((value) => setSelection(value), []);

  return (
    <div className="stack">
      <section className="panel">
        <div className="toolbar">
          <button onClick={() => setCounter((value) => value + 1)}>Unrelated parent update: {counter}</button>
          <button onClick={() => setTheme((value) => (value === 'calm' ? 'contrast' : 'calm'))}>
            Theme token: {theme}
          </button>
          <span>Selection: {selection}</span>
        </div>
        <p className="note">Click the unrelated update and compare render counters.</p>
      </section>
      <section className="comparison-grid">
        <div className="panel bad-example">
          <h2>Before: memo defeated</h2>
          <p>An inline object and function are new references on every parent render.</p>
          <MemoChild
            label="Unstable props"
            config={{ seed: 43 }}
            onSelect={(value) => setSelection(value)}
          />
          <pre>{`<MemoChild
  config={{ seed: 43 }}
  onSelect={(value) => setSelection(value)}
/>`}</pre>
        </div>
        <div className="panel good-example">
          <h2>After: stable inputs</h2>
          <p>useMemo and useCallback are valuable because this memoized child is expensive.</p>
          <MemoChild label="Stable props" config={stableConfig} onSelect={stableSelect} />
          <pre>{`const config = useMemo(() => ({ seed: 43 }), []);
const onSelect = useCallback(setSelection, []);`}</pre>
        </div>
      </section>
      <section className="panel">
        <h2>Decision rules</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Tool</th><th>Use it when</th><th>Avoid it when</th></tr></thead>
            <tbody>
              <tr><td>memo</td><td>A component renders often with identical props and rendering is non-trivial.</td><td>Props always change or rendering is cheap.</td></tr>
              <tr><td>useMemo</td><td>A calculation is measurably expensive or a stable object unlocks memoization.</td><td>For every primitive or trivial expression.</td></tr>
              <tr><td>useCallback</td><td>A stable function matters to a memoized child or dependency.</td><td>The callback is not passed to an optimized consumer.</td></tr>
              <tr><td>Custom comparator</td><td>You can compare a small stable shape more cheaply than rendering.</td><td>It requires deep equality over large mutable structures.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
