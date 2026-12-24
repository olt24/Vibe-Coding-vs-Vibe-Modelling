/** Presentation of the global metrics on the dashboard (SRS MON-1, MON-6). */

export type HealthBand = 'good' | 'fair' | 'poor' | 'unknown';

/** Each band has a word besides its colour, so the bands do not differ by colour alone. */
export const BAND_LABELS: Record<HealthBand, string> = {
  good: 'Good',
  fair: 'Fair',
  poor: 'Poor',
  unknown: 'Unknown'
};

/** 80 and above is good, 50 to 79 fair, below 50 poor; -1 means unknown. */
export function healthBand(score: number): HealthBand {
  if (score < 0) {
    return 'unknown';
  }
  if (score >= 80) {
    return 'good';
  }
  return score >= 50 ? 'fair' : 'poor';
}

export function healthText(score: number): string {
  return score < 0 ? 'N/A' : `${score} %`;
}

export function totalText(value: number, unit: string): string {
  return `${value.toFixed(2)} ${unit}`;
}
