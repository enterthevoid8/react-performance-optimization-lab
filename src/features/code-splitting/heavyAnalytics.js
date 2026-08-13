export function analyzeDataset(size = 20_000) {
  const values = Array.from({ length: size }, (_, index) => Math.sin(index) * Math.cos(index / 2));
  const sum = values.reduce((total, value) => total + value, 0);
  const peak = Math.max(...values.slice(0, 50_000));
  return { size, sum: sum.toFixed(4), peak: peak.toFixed(4) };
}
