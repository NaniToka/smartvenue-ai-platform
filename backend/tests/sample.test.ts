import { describe, it, expect } from 'vitest';

function getBestGateMock(crowds: Record<string, number>) {
  return Object.entries(crowds).sort((a, b) => a[1] - b[1])[0][0];
}

describe('getBestGateMock', () => {
  it('picks gate with lowest crowd', () => {
    expect(getBestGateMock({ A: 80, B: 40, C: 60 })).toBe('B');
  });

  it('works with single gate', () => {
    expect(getBestGateMock({ A: 10 })).toBe('A');
  });

  it('handles another case', () => {
    expect(getBestGateMock({ Gate1: 55, Gate2: 20, Gate3: 75 })).toBe('Gate2');
  });
});
