import { useState } from 'react';

const cards = Array.from({ length: 220 }, (_, index) => index);
const svg = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><defs><linearGradient id="g"><stop stop-color="#334155"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" fill="white" font-size="36" text-anchor="middle">Stable 16:9 image</text></svg>`);

export default function BrowserRenderingDemo() {
  const [optimizedAnimation, setOptimizedAnimation] = useState(true);
  return (
    <div className="stack">
      <section className="comparison-grid">
        <div className="panel">
          <h2>Stable image geometry</h2>
          <img className="responsive-image" src={`data:image/svg+xml,${svg}`} width="640" height="360" loading="lazy" decoding="async" alt="Demonstration of a reserved aspect ratio" />
          <p>Explicit dimensions reserve space and reduce layout shifts.</p>
        </div>
        <div className="panel">
          <h2>Compositor-friendly animation</h2>
          <button onClick={() => setOptimizedAnimation((value) => !value)}>Mode: {optimizedAnimation ? 'transform' : 'width'}</button>
          <div className="animation-track"><div className={optimizedAnimation ? 'animated-box transform-animation' : 'animated-box width-animation'} /></div>
          <p>{optimizedAnimation ? 'Transform typically avoids layout.' : 'Animating width repeatedly triggers layout.'}</p>
        </div>
      </section>
      <section className="panel">
        <h2>content-visibility + contain</h2>
        <p>Scroll this page: offscreen cards can skip rendering work until they approach the viewport.</p>
        <div className="content-visibility-grid">{cards.map((index) => <article key={index}><strong>Offscreen card {index}</strong><p>Contained layout and paint region with an intrinsic fallback size.</p></article>)}</div>
      </section>
      <section className="panel"><h2>Browser pipeline checklist</h2><ul className="check-list"><li>Batch DOM reads before DOM writes to avoid forced synchronous layout.</li><li>Animate transform and opacity; use will-change only briefly and selectively.</li><li>Reserve dimensions for images, ads, embeds, and async content.</li><li>Use CSS containment for isolated complex widgets.</li><li>Reduce paint-heavy shadows, filters, sticky layers, and large translucent regions.</li></ul></section>
    </div>
  );
}
