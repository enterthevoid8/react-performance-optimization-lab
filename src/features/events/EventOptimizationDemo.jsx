import { useEffect, useRef, useState } from 'react';
import { useDebouncedValue, useRafState, useThrottledCallback } from '../../core/hooks.js';

export default function EventOptimizationDemo() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 350);
  const [rawMoves, setRawMoves] = useState(0);
  const [throttledMoves, setThrottledMoves] = useState(0);
  const [position, setPosition] = useRafState({ x: 0, y: 0 });
  const scrollBoxRef = useRef(null);
  const [scrollEvents, setScrollEvents] = useState(0);
  const throttledMove = useThrottledCallback(() => setThrottledMoves((value) => value + 1), 100);

  useEffect(() => {
    const node = scrollBoxRef.current;
    if (!node) return undefined;
    const onScroll = () => setScrollEvents((value) => value + 1);
    node.addEventListener('scroll', onScroll, { passive: true });
    return () => node.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="stack">
      <section className="comparison-grid">
        <div className="panel">
          <h2>Debounce bursty intent</h2>
          <label className="field">Search/API input <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <p>Immediate: “{query}”</p><p>Debounced: “{debouncedQuery}”</p>
        </div>
        <div className="panel">
          <h2>Throttle continuous streams</h2>
          <div className="pointer-zone" onPointerMove={(event) => { setRawMoves((value) => value + 1); throttledMove(); setPosition({ x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY }); }}>
            Move pointer here<div className="pointer-dot" style={{ transform: `translate(${position.x}px, ${position.y}px)` }} />
          </div>
          <p>Raw events: {rawMoves} · Throttled work: {throttledMoves}</p>
        </div>
      </section>
      <section className="panel">
        <h2>Passive native scroll listener</h2>
        <div className="scroll-box" ref={scrollBoxRef}>{Array.from({ length: 60 }, (_, index) => <p key={index}>Scrollable row {index}</p>)}</div>
        <p>Observed events: {scrollEvents}</p>
      </section>
      <section className="panel two-column">
        <div><h3>Use requestAnimationFrame for</h3><ul className="check-list"><li>Visual updates tied to frames</li><li>Pointer-following UI</li><li>Coalescing repeated style changes</li></ul></div>
        <div><h3>Use requestIdleCallback carefully for</h3><ul className="check-list"><li>Non-essential analytics</li><li>Cache warming</li><li>Low-priority indexing with a timeout fallback</li></ul></div>
      </section>
    </div>
  );
}
