import { useMemo, useState } from 'react';
import { calculateVisibleRange } from '../../core/virtualization.js';

const ITEM_HEIGHT = 42;
const VIEWPORT_HEIGHT = 420;
const LARGE_ITEMS = Array.from({ length: 100_000 }, (_, index) => ({ id: index, label: `Record ${index.toLocaleString()}` }));

export default function VirtualizedListDemo() {
  const [scrollTop, setScrollTop] = useState(0);
  const [overscan, setOverscan] = useState(6);
  const [mode, setMode] = useState('virtual');
  const range = useMemo(() => calculateVisibleRange({ scrollTop, viewportHeight: VIEWPORT_HEIGHT, itemHeight: ITEM_HEIGHT, itemCount: LARGE_ITEMS.length, overscan }), [scrollTop, overscan]);
  const visibleItems = LARGE_ITEMS.slice(range.start, range.end);

  return (
    <div className="stack">
      <section className="panel toolbar">
        <button className={mode === 'virtual' ? 'selected' : ''} onClick={() => setMode('virtual')}>Virtualized 100,000</button>
        <button className={mode === 'full' ? 'selected' : ''} onClick={() => setMode('full')}>Full DOM 5,000</button>
        <label>Overscan <input type="range" min="0" max="20" value={overscan} onChange={(event) => setOverscan(Number(event.target.value))} /> {overscan}</label>
      </section>
      <section className="panel">
        <div className="status-row">
          <span>Total records: {mode === 'virtual' ? '100,000' : '5,000'}</span>
          <span>DOM rows: {mode === 'virtual' ? visibleItems.length : 5000}</span>
          {mode === 'virtual' && <span>Range: {range.start}–{range.end - 1}</span>}
        </div>
        {mode === 'virtual' ? (
          <div className="virtual-viewport" style={{ height: VIEWPORT_HEIGHT }} onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}>
            <div style={{ height: LARGE_ITEMS.length * ITEM_HEIGHT, position: 'relative' }}>
              <div style={{ transform: `translateY(${range.offsetTop}px)` }}>
                {visibleItems.map((item) => <div className="virtual-row" style={{ height: ITEM_HEIGHT }} key={item.id}>{item.label}<span>#{item.id}</span></div>)}
              </div>
            </div>
          </div>
        ) : (
          <div className="full-list">{LARGE_ITEMS.slice(0, 5000).map((item) => <div className="virtual-row" key={item.id}>{item.label}<span>#{item.id}</span></div>)}</div>
        )}
      </section>
      <section className="panel">
        <h2>Production considerations</h2>
        <ul className="check-list">
          <li>Use stable keys and measure dynamic row heights carefully.</li>
          <li>Overscan enough to avoid blank flashes, but not enough to defeat virtualization.</li>
          <li>Preserve keyboard navigation, screen-reader semantics, and scroll restoration.</li>
          <li>Pair virtualization with server pagination when the dataset itself is expensive to transfer.</li>
        </ul>
      </section>
    </div>
  );
}
