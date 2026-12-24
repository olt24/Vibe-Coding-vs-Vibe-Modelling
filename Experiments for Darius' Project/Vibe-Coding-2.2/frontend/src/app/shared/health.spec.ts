import { formatHealth, formatTotal, healthBand } from './health';

describe('health score display (MON-1, MON-6)', () => {
  it('distinguishes the bands 80 and above, 50 to 79 and below 50', () => {
    expect(healthBand(100)).toBe('good');
    expect(healthBand(80)).toBe('good');
    expect(healthBand(79)).toBe('warn');
    expect(healthBand(50)).toBe('warn');
    expect(healthBand(49)).toBe('bad');
    expect(healthBand(0)).toBe('bad');
  });

  it('has no band when the score is unknown', () => {
    expect(healthBand(-1)).toBe('unknown');
    expect(healthBand(-5)).toBe('unknown');
  });

  it('shows a percentage, or N/A when unknown', () => {
    expect(formatHealth(100)).toBe('100%');
    expect(formatHealth(79)).toBe('79%');
    expect(formatHealth(0)).toBe('0%');
    expect(formatHealth(-1)).toBe('N/A');
  });

  it('shows totals with two decimals and no thousands separator', () => {
    expect(formatTotal(41000)).toBe('41000.00');
    expect(formatTotal(109.21)).toBe('109.21');
    expect(formatTotal(0)).toBe('0.00');
    expect(formatTotal(12.3456)).toBe('12.35');
  });
});
