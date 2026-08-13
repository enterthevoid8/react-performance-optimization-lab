self.onmessage = (event) => {
  const { size } = event.data;
  const startedAt = performance.now();
  const data = Array.from({ length: size }, (_, index) => ((index * 48271) % 2147483647) / 2147483647);
  data.sort((a, b) => b - a);
  self.postMessage({ duration: performance.now() - startedAt, top: data.slice(0, 10) });
};
