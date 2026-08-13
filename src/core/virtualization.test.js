import { describe, expect, it } from 'vitest';
import { calculateVisibleRange } from './virtualization.js';

describe('calculateVisibleRange', () => {
  it('includes overscan without exceeding collection bounds', () => {
    expect(calculateVisibleRange({ scrollTop: 400, viewportHeight: 200, itemHeight: 40, itemCount: 100, overscan: 2 })).toEqual({ start: 8, end: 17, offsetTop: 320 });
  });
  it('handles the beginning and empty collections', () => {
    expect(calculateVisibleRange({ scrollTop: 0, viewportHeight: 100, itemHeight: 20, itemCount: 10, overscan: 3 })).toEqual({ start: 0, end: 8, offsetTop: 0 });
    expect(calculateVisibleRange({ scrollTop: 0, viewportHeight: 100, itemHeight: 20, itemCount: 0 })).toEqual({ start: 0, end: 0, offsetTop: 0 });
  });
});
