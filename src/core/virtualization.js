export function calculateVisibleRange({
  scrollTop,
  viewportHeight,
  itemHeight,
  itemCount,
  overscan = 4,
}) {
  if (itemCount <= 0 || itemHeight <= 0) return { start: 0, end: 0, offsetTop: 0 };
  const firstVisible = Math.floor(scrollTop / itemHeight);
  const visibleCount = Math.ceil(viewportHeight / itemHeight);
  const start = Math.max(0, firstVisible - overscan);
  const end = Math.min(itemCount, firstVisible + visibleCount + overscan);
  return { start, end, offsetTop: start * itemHeight };
}
