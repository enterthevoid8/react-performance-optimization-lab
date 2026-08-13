import { performance } from 'node:perf_hooks';

function benchmark(name, fn, iterations = 20) {
  for (let index = 0; index < 5; index += 1) fn();
  const samples = [];
  for (let index = 0; index < iterations; index += 1) {
    const start = performance.now(); fn(); samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  const median = samples[Math.floor(samples.length / 2)];
  const p95 = samples[Math.floor(samples.length * .95)];
  console.log(`${name.padEnd(34)} median=${median.toFixed(3)}ms p95=${p95.toFixed(3)}ms`);
}

const items = Array.from({ length: 100_000 }, (_, index) => ({ id: index, score: (index * 47) % 101 }));
const index = new Map(items.map((item) => [item.id, item]));
benchmark('Array.find lookup', () => items.find((item) => item.id === 90_000));
benchmark('Map lookup', () => index.get(90_000));
benchmark('Filter + sort 100k', () => items.filter((item) => item.score > 80).sort((a, b) => b.score - a.score), 8);
benchmark('Visible slice only', () => items.slice(42_000, 42_040));
console.log('\nUse algorithmic benchmarks only to guide hypotheses; validate actual user interactions in the browser.');
