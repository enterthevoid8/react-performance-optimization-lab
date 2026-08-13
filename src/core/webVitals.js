import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals';

const subscribers = new Set();
const latest = new Map();
let initialized = false;

function emit(metric) {
  latest.set(metric.name, metric);
  subscribers.forEach((subscriber) => subscriber(new Map(latest)));
}

function initialize() {
  if (initialized) return;
  initialized = true;
  [onCLS, onFCP, onINP, onLCP, onTTFB].forEach((register) => register(emit, { reportAllChanges: true }));
}

export function subscribeToWebVitals(subscriber) {
  initialize();
  subscribers.add(subscriber);
  subscriber(new Map(latest));
  return () => subscribers.delete(subscriber);
}
