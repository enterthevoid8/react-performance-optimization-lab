import { Activity, useState } from 'react';
import { RenderCounter } from '../../core/RenderCounter.jsx';

function PreservedPanel() {
  const [notes, setNotes] = useState('This state survives hiding.');
  return (
    <article className="demo-card">
      <RenderCounter label="panel renders" compact />
      <label className="field">Draft
        <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows="4" />
      </label>
    </article>
  );
}

export default function ActivityDemo() {
  const [visible, setVisible] = useState(true);
  const [unmountVisible, setUnmountVisible] = useState(true);
  return (
    <div className="stack">
      <section className="toolbar panel">
        <button onClick={() => setVisible((value) => !value)}>Activity: {visible ? 'hide' : 'show'}</button>
        <button onClick={() => setUnmountVisible((value) => !value)}>Conditional: {unmountVisible ? 'unmount' : 'mount'}</button>
      </section>
      <section className="comparison-grid">
        <div className="panel good-example">
          <h2>Activity hidden mode</h2>
          <p>State is retained; hidden effects are cleaned up and hidden updates can be deprioritized.</p>
          <Activity mode={visible ? 'visible' : 'hidden'}><PreservedPanel /></Activity>
          {!visible && <div className="empty-state">Panel hidden but preserved</div>}
        </div>
        <div className="panel bad-example">
          <h2>Conditional unmount</h2>
          <p>State and DOM are discarded, then recreated on the next mount.</p>
          {unmountVisible ? <PreservedPanel /> : <div className="empty-state">Panel unmounted</div>}
        </div>
      </section>
      <section className="panel">
        <h2>Where Activity helps</h2>
        <ul className="check-list">
          <li>Tabs, drawers, and routes whose state should survive while hidden.</li>
          <li>Pre-rendering likely next screens at lower priority.</li>
          <li>Keeping expensive UI available without running hidden effects continuously.</li>
        </ul>
      </section>
    </div>
  );
}
