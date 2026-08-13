import { describe, expect, it, vi } from 'vitest';
import { QueryCache } from './queryCache.js';

describe('QueryCache', () => {
  it('deduplicates concurrent requests', async () => {
    const cache = new QueryCache();
    const queryFn = vi.fn(async () => 'value');
    const [first, second] = await Promise.all([
      cache.fetchQuery({ key: 'x', queryFn }),
      cache.fetchQuery({ key: 'x', queryFn }),
    ]);
    expect(first).toBe('value');
    expect(second).toBe('value');
    expect(queryFn).toHaveBeenCalledTimes(1);
  });

  it('respects stale time and force refresh', async () => {
    const cache = new QueryCache();
    const queryFn = vi.fn().mockResolvedValueOnce(1).mockResolvedValueOnce(2);
    expect(await cache.fetchQuery({ key: 'x', queryFn, staleTime: 10000 })).toBe(1);
    expect(await cache.fetchQuery({ key: 'x', queryFn, staleTime: 10000 })).toBe(1);
    expect(await cache.fetchQuery({ key: 'x', queryFn, staleTime: 10000, force: true })).toBe(2);
    expect(queryFn).toHaveBeenCalledTimes(2);
  });
});
