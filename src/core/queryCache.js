import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react';

const EMPTY = Object.freeze({ status: 'idle', data: null, error: null, updatedAt: 0 });

export class QueryCache {
  #entries = new Map();
  #listeners = new Map();
  #inFlight = new Map();

  getSnapshot = (key) => this.#entries.get(key) ?? EMPTY;

  subscribe = (key, listener) => {
    const listeners = this.#listeners.get(key) ?? new Set();
    listeners.add(listener);
    this.#listeners.set(key, listeners);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) this.#listeners.delete(key);
    };
  };

  #publish(key, entry) {
    this.#entries.set(key, Object.freeze(entry));
    this.#listeners.get(key)?.forEach((listener) => listener());
  }

  async fetchQuery({ key, queryFn, staleTime = 30_000, force = false }) {
    const current = this.getSnapshot(key);
    const fresh = current.status === 'success' && Date.now() - current.updatedAt < staleTime;
    if (!force && fresh) return current.data;
    if (this.#inFlight.has(key)) return this.#inFlight.get(key);

    this.#publish(key, { ...current, status: current.data ? 'refreshing' : 'loading', error: null });
    const promise = Promise.resolve()
      .then(queryFn)
      .then((data) => {
        this.#publish(key, { status: 'success', data, error: null, updatedAt: Date.now() });
        return data;
      })
      .catch((error) => {
        this.#publish(key, { ...current, status: 'error', error, updatedAt: Date.now() });
        throw error;
      })
      .finally(() => this.#inFlight.delete(key));

    this.#inFlight.set(key, promise);
    return promise;
  }

  invalidate(key) {
    const current = this.getSnapshot(key);
    if (current !== EMPTY) this.#publish(key, { ...current, updatedAt: 0 });
  }

  clear() {
    const keys = [...this.#entries.keys()];
    this.#entries.clear();
    keys.forEach((key) => this.#listeners.get(key)?.forEach((listener) => listener()));
  }
}

export const queryCache = new QueryCache();

export function useCachedQuery(key, queryFn, { staleTime = 30_000 } = {}) {
  const queryFnRef = useRef(queryFn);
  useLayoutEffect(() => {
    queryFnRef.current = queryFn;
  }, [queryFn]);
  const snapshot = useSyncExternalStore(
    (notify) => queryCache.subscribe(key, notify),
    () => queryCache.getSnapshot(key),
    () => queryCache.getSnapshot(key),
  );

  useEffect(() => {
    queryCache.fetchQuery({ key, staleTime, queryFn: () => queryFnRef.current() }).catch(() => {});
  }, [key, staleTime]);

  return {
    ...snapshot,
    refetch: () => queryCache.fetchQuery({ key, staleTime, force: true, queryFn: () => queryFnRef.current() }),
  };
}
