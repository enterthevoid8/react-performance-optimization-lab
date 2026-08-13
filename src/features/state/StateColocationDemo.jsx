import { memo, useState } from 'react';
import { RenderCounter } from '../../core/RenderCounter.jsx';

function HeavyDashboard({ label }) {
  let total = 0;
  for (let index = 0; index < 220_000; index += 1) total = (total + Math.sqrt(index + 1)) % 10_000;
  return (
    <article className="demo-card">
      <div className="row-between"><h3>{label}</h3><RenderCounter label="renders" compact /></div>
      <p>Dashboard checksum: {total.toFixed(1)}</p>
    </article>
  );
}

const MemoHeavyDashboard = memo(HeavyDashboard);

function LocalSearchBox() {
  const [query, setQuery] = useState('');
  return (
    <label className="field">
      Locally owned input
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type quickly" />
      <small>Only this component re-renders: {query.length} characters</small>
    </label>
  );
}

export default function StateColocationDemo() {
  const [liftedQuery, setLiftedQuery] = useState('');
  const [unrelated, setUnrelated] = useState(0);
  return (
    <div className="stack">
      <section className="comparison-grid">
        <div className="panel bad-example">
          <h2>Before: state lifted too high</h2>
          <label className="field">
            Parent-owned input
            <input value={liftedQuery} onChange={(event) => setLiftedQuery(event.target.value)} placeholder="Type quickly" />
          </label>
          <HeavyDashboard label="Expensive sibling" />
        </div>
        <div className="panel good-example">
          <h2>After: state colocated</h2>
          <LocalSearchBox />
          <MemoHeavyDashboard label="Isolated expensive sibling" />
        </div>
      </section>
      <section className="panel">
        <div className="row-between">
          <div><h2>Component boundaries are scheduling boundaries</h2><p>Extracting a changing region lets React skip unrelated siblings naturally.</p></div>
          <button onClick={() => setUnrelated((value) => value + 1)}>Parent update {unrelated}</button>
        </div>
        <ul className="check-list">
          <li>Keep form state in the smallest component that needs it.</li>
          <li>Prefer children composition when a wrapper owns frequently changing state.</li>
          <li>Separate high-frequency state (pointer position) from low-frequency state (account data).</li>
          <li>Do not mirror props into state through an effect unless synchronization is genuinely required.</li>
        </ul>
      </section>
    </div>
  );
}
