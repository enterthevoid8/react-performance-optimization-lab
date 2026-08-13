import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

export function useDebouncedValue(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function useThrottledCallback(callback, interval = 100) {
  const callbackRef = useRef(callback);
  const lastRunRef = useRef(0);
  const trailingTimerRef = useRef(null);

  useLayoutEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => () => window.clearTimeout(trailingTimerRef.current), []);

  return useCallback(
    (...args) => {
      const now = performance.now();
      const remaining = interval - (now - lastRunRef.current);
      if (remaining <= 0) {
        window.clearTimeout(trailingTimerRef.current);
        lastRunRef.current = now;
        callbackRef.current(...args);
        return;
      }
      window.clearTimeout(trailingTimerRef.current);
      trailingTimerRef.current = window.setTimeout(() => {
        lastRunRef.current = performance.now();
        callbackRef.current(...args);
      }, remaining);
    },
    [interval],
  );
}

export function useRafState(initialValue) {
  const [value, setValue] = useState(initialValue);
  const frameRef = useRef(null);
  const nextValueRef = useRef(initialValue);

  const setRafValue = useCallback((nextValue) => {
    nextValueRef.current =
      typeof nextValue === 'function' ? nextValue(nextValueRef.current) : nextValue;
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      setValue(nextValueRef.current);
    });
  }, []);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);
  return [value, setRafValue];
}

export function useOnlineStatus() {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener('online', notify);
      window.addEventListener('offline', notify);
      return () => {
        window.removeEventListener('online', notify);
        window.removeEventListener('offline', notify);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}
