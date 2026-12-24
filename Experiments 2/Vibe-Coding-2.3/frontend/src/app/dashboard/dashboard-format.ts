import { Machine } from '../core/models';

/** Entries in the dashboard machine preview (SRS Table 1.3). */
export const PREVIEW_COUNT = 3;

export type HealthBand = 'good' | 'fair' | 'poor' | 'unknown';

/** 80 and above is good, 50 to 79 fair, below 50 poor; a negative score is unknown. */
export function healthBand(score: number): HealthBand {
  if (score < 0) {
    return 'unknown';
  }
  if (score >= 80) {
    return 'good';
  }
  return score >= 50 ? 'fair' : 'poor';
}

export function formatHealth(score: number): string {
  return score < 0 ? 'N/A' : `${score} %`;
}

export function formatTotal(value: number, unit: string): string {
  return `${value.toFixed(2)} ${unit}`;
}

/** The first PREVIEW_COUNT machines in registration order (not line order). */
export function previewMachines(machines: Machine[]): Machine[] {
  return [...machines].sort((a, b) => a.registrationIndex - b.registrationIndex).slice(0, PREVIEW_COUNT);
}
