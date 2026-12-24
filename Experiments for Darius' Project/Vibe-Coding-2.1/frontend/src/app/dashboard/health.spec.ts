import { healthBand, healthText, totalText } from './health';

describe('health presentation', () => {
  it('distinguishes the three bands at their limits', () => {
    expect([100, 80, 79, 50, 49, 0].map(healthBand)).toEqual(['good', 'good', 'fair', 'fair', 'poor', 'poor']);
  });

  it('shows the score as a percentage', () => {
    expect([100, 67, 0].map(healthText)).toEqual(['100 %', '67 %', '0 %']);
  });

  it('shows an unknown score as N/A, in a band of its own', () => {
    expect(healthText(-1)).toBe('N/A');
    expect(healthBand(-1)).toBe('unknown');
  });

  it('shows totals with two decimals', () => {
    expect(totalText(41000, 'g')).toBe('41000.00 g');
    expect(totalText(109.21, 'kWh')).toBe('109.21 kWh');
    expect(totalText(0, 'g')).toBe('0.00 g');
  });
});
